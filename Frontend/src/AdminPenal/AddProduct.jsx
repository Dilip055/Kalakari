import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router';
import { toast } from 'react-toastify';
import { getProducts } from '../Redux/ProductSlice';

const AddProduct = () => {
  const { id } = useParams();
  const products = useSelector(getProducts);
  const itemEdit = products.find((item) => item.id === id);

  const redirect = useNavigate();
  const [loading, setLoading] = useState(false);
  const [product, setProduct] = useState({
    title: '',
    price: '',
    category: '',
    image: '',
    images: [],
    stock: '',
    brand: '',
    description: '',
    video: '',
    rating: '', // ✅ Added rating field
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = async (e) => {
    const img = e.target.files[0];
    const ext = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml', 'image/avif'];

    if (!img) return toast.error('Please select an image');
    if (img.size > 1024 * 1024 * 5) return toast.error('Image size should be less than 5MB');
    if (!ext.includes(img.type)) return toast.error('Invalid image type');

    const data = new FormData();
    data.append('file', img);
    data.append('upload_preset', 'Kalakari');
    data.append('cloud_name', 'dk7s7qpyu');
    data.append('folder', 'productImg');

    try {
      const res = await axios.post('https://api.cloudinary.com/v1_1/dk7s7qpyu/image/upload', data);
      setProduct((prev) => ({ ...prev, image: res.data.secure_url }));
      toast.success('Main image uploaded');
    } catch {
      toast.error('Failed to upload image. Please try again.');
    }
  };

  const handleMultipleImagesChange = async (e) => {
    const files = [...e.target.files];
    const urls = [];

    for (let file of files) {
      if (file.size > 1024 * 1024 * 5) {
        toast.error('One of the images exceeds 5MB.');
        return;
      }

      const data = new FormData();
      data.append('file', file);
      data.append('upload_preset', 'Kalakari');
      data.append('cloud_name', 'dk7s7qpyu');
      data.append('folder', 'productImg');

      try {
        const res = await axios.post('https://api.cloudinary.com/v1_1/dk7s7qpyu/image/upload', data);
        urls.push(res.data.secure_url);
      } catch {
        toast.error('Failed to upload one of the images');
      }
    }

    setProduct((prev) => ({ ...prev, images: urls }));
    toast.success('Additional images uploaded');
  };

  const handleVideoChange = async (e) => {
    const video = e.target.files[0];
    const allowedTypes = ['video/mp4', 'video/webm', 'video/ogg'];

    if (!video) return toast.error('Please select a video file');
    if (!allowedTypes.includes(video.type)) return toast.error('Invalid video format.');
    if (video.size > 1024 * 1024 * 20) return toast.error('Video size should be less than 20MB');

    const data = new FormData();
    data.append('file', video);
    data.append('upload_preset', 'Kalakari');
    data.append('cloud_name', 'dk7s7qpyu');
    data.append('resource_type', 'video');

    try {
      const res = await axios.post('https://api.cloudinary.com/v1_1/dk7s7qpyu/video/upload', data);
      setProduct((prev) => ({ ...prev, video: res.data.secure_url }));
      toast.success('Video uploaded successfully');
    } catch {
      toast.error('Failed to upload video');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (!product.image) {
      toast.error('Please upload a main image.');
      setLoading(false);
      return;
    }

    if (product.images.length === 0) {
      toast.error('Please upload at least one additional image.');
      setLoading(false);
      return;
    }

    if (product.rating < 1 || product.rating > 5) {
      toast.error('Rating must be between 1 and 5.');
      setLoading(false);
      return;
    }

    const apiUrl = `${import.meta.env.VITE_BASE_URL}/products`;

    try {
      if (id) {
        await axios.put(`${apiUrl}/${id}`, {
          ...product,
          updatedAt: new Date(),
        });
        toast.success('Product updated successfully!');
      } else {
        await axios.post(apiUrl, {
          ...product,
          createdAt: new Date(),
        });
        toast.success('Product added successfully!');
      }

      redirect('/admin/viewproduct');
      setProduct({
        title: '',
        price: '',
        category: '',
        image: '',
        images: [],
        stock: '',
        brand: '',
        description: '',
        video: '',
        rating: '', // ✅ Reset rating
      });
    } catch (error) {
      console.log(error);
      toast.error(id ? 'Failed to update product.' : 'Failed to add product.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id && itemEdit) {
      setProduct(itemEdit);
    } else if (!id) {
      setProduct({
        title: '',
        price: '',
        category: '',
        image: '',
        images: [],
        stock: '',
        brand: '',
        description: '',
        video: '',
        rating: '', // ✅ Reset
      });
    }
  }, [id, itemEdit]);

  return (
    <div className="max-w-lg mx-auto p-6 bg-white shadow-md rounded-lg mt-0 max-h-[80vh] overflow-auto">
      <h2 className="text-2xl mb-4">{id ? 'Edit Product' : 'Add Product'}</h2>
      <form onSubmit={handleSubmit} className="space-y-4" encType="multipart/form-data">
        <div className="flex gap-4 flex-wrap">
          <input type="text" name="title" placeholder="Title" value={product.title} onChange={handleChange} required className="w-full p-2 border rounded" />
          <input type="number" name="price" placeholder="Price" value={product.price} onChange={handleChange} required className="w-full p-2 border rounded" />
        </div>

        <select name="category" value={product.category} onChange={handleChange} required className="w-full p-2 border rounded">
          <option value="">Select Category</option>
          <option value="Sarees">Sarees</option>
          <option value="Lehengas">Lehengas</option>
          <option value="Kurtis">Kurtis</option>
        </select>

        <div className="flex gap-4 flex-col">
          <div>
            <label className="block w-full border border-gray-300 rounded py-2 px-4 cursor-pointer">
              {product.image ? 'Image Uploaded' : 'Choose Image'}
              <input type="file" onChange={handleImageChange} className="hidden" />
            </label>
            {product.image && (
              <div className="mt-2">
                <img src={product.image} alt="Product" className="h-32 w-32 object-cover rounded" />
              </div>
            )}
          </div>

          <div>
            <label className="block w-full border border-gray-300 rounded py-2 px-4 cursor-pointer">
              {product.images.length > 0 ? 'Images Uploaded' : 'Choose Multiple Images'}
              <input type="file" multiple onChange={handleMultipleImagesChange} className="hidden" />
            </label>
            {product.images.length > 0 && (
              <div className="mt-2 grid grid-cols-3 gap-2">
                {product.images.map((img, index) => (
                  <img key={index} src={img} alt={`Preview ${index}`} className="w-20 h-20 object-cover rounded" />
                ))}
              </div>
            )}
          </div>

          <div>
            <label className="block w-full border border-gray-300 rounded py-2 px-4 cursor-pointer">
              {product.video ? 'Video Uploaded' : 'Choose Video File'}
              <input type="file" accept="video/*" onChange={handleVideoChange} className="hidden" />
            </label>
            {product.video && (
              <div className="mt-2">
                <video src={product.video} controls className="w-full h-48 rounded shadow" />
              </div>
            )}
          </div>
        </div>

        <div className="flex gap-4 flex-wrap">
          <input type="number" name="stock" placeholder="Stock" value={product.stock} onChange={handleChange} required className="w-full p-2 border rounded" />
          <input type="text" name="brand" placeholder="Brand" value={product.brand} onChange={handleChange} required className="w-full p-2 border rounded" />
          {/* ✅ Rating Input */}
          <input type="number" name="rating" placeholder="Rating (1 to 5)" min="1" max="5" value={product.rating} onChange={handleChange} required className="w-full p-2 border rounded" />
        </div>

        <textarea name="description" placeholder="Description" value={product.description} onChange={handleChange} required className="w-full p-2 border rounded" />

        <button type="submit" disabled={loading} className={`w-full bg-blue-500 text-white py-2 rounded ${loading ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-600'}`}>
          {loading ? 'Saving...' : id ? 'Update Product' : 'Add Product'}
        </button>
      </form>
    </div>
  );
};

export default AddProduct;
