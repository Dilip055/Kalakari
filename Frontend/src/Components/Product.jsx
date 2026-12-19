import React, { useEffect, useState } from 'react';
import { Link } from 'react-router'; // ✅ Import Link
import ProductCard from './ProductCard';

const Product = () => {
  const [products, setProducts] = useState([]); // State to store fetched data

  useEffect(() => {
    const fetchApi = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_BASE_URL}/products`);
        const data = await res.json();
        setProducts(data); // Store product data in state
      } catch (err) {
        console.error("Error fetching products:", err);
      }
    };

    fetchApi();
  }, []);

  return (
    <div className='py-10 px-4 mx-auto'>
      <h2 className='text-customBrown text-center sm:text-2xl text-xl'>NEW ARRIVALS</h2>
      <p className='text-center my-1 sm:text-[16px] text-xs opacity-50'>
        A curated collection of the latest trends and timeless elegance.
      </p>
      
      {/* Display product cards */}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
        {products.length > 0 ? (
          products.slice(0, 4).map((product) => (  // ✅ FIXED: Remove unnecessary {}
            <ProductCard key={product.id} data={product} />
          ))
        ) : (
          <p className="text-center col-span-full">Loading products...</p>
        )}
      </div>

      {/* View All Button */}
      <div className="flex justify-end mt-10">
        <Link to="/shop">
          <button className="bg-customBrown text-white px-6 py-2 rounded-md hover:bg-blue-700 transition">
            View All
          </button>
        </Link>
      </div>
    </div>
  );
};

export default Product;
