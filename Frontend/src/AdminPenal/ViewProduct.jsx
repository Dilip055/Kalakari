import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { useDispatch, useSelector } from 'react-redux';
import { getProducts, setProducts } from '../Redux/ProductSlice';
import { Link } from 'react-router';
import { FaPen, FaTrash } from 'react-icons/fa';

const ViewProduct = () => {
  const dispatch = useDispatch();
  const products = useSelector(getProducts);
 
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/products`);
      dispatch(setProducts(res.data));
    } catch (err) {
      toast.error(err.message || 'Failed to fetch products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [dispatch]);

  

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        setDeletingId(id);
        await axios.delete(`${import.meta.env.VITE_BASE_URL}/products/${id}`);
        toast.success('Product deleted');
        fetchProducts();
      } catch (err) {
        toast.error(err.message || 'Delete failed');
      } finally {
        setDeletingId(null);
      }
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-6 bg-white shadow-md rounded-lg mt-10">
      <h2 className="text-2xl mb-4">View Products</h2>

      {loading ? (
        <p className="text-center text-gray-500">Loading products...</p>
      ) : (
        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-200">
              <th className="border p-2">Image</th>
              <th className="border p-2">Title</th>
              <th className="border p-2">Price</th>
              <th className="border p-2">Category</th>
              <th className="border p-2">Stock</th>
              <th className="border p-2">Brand</th>
              <th className="border p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.length === 0 ? (
              <tr className="text-center">
                <td colSpan="7" className="border p-2 text-red-500">
                  No products available
                </td>
              </tr>
            ) : (
              products.map((product) => (
                <tr key={product._id} className="text-center">
                  <td className="border p-2">
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.title}
                        className="h-16 w-16 object-cover mx-auto"
                      />
                    ) : (
                      <span>No Image</span>
                    )}
                  </td>
                  <td className="border p-2">{product.title}</td>
                  <td className="border p-2">₹{product.price}</td>
                  <td className="border p-2">{product.category}</td>
                  <td className="border p-2">{product.stock}</td>
                  <td className="border p-2">{product.brand}</td>
                  <td className="border p-2">
                   <Link to={`/admin/edit/product/${product.id}`}><button
                      className="bg-yellow-500 text-white px-2 py-1 rounded mr-2 hover:bg-yellow-600"
                    >
                      <FaPen />
                    </button></Link>
                    <button
                      onClick={() => handleDelete(product.id)}
                      disabled={deletingId === product.id}
                      className="bg-red-500 text-white px-2 py-2 rounded hover:bg-red-600 disabled:opacity-50"
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ViewProduct;
