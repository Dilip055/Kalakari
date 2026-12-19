import React, { useEffect, useState } from 'react';
import ProductCard from '../Components/ProductCard';
import ReactPaginate from 'react-paginate';
import { useDispatch, useSelector } from 'react-redux';
import { getProducts, setProducts } from '../Redux/ProductSlice';
import { applyFilter, selectFilterProducts } from '../Redux/FilterSlice';

const Shop = () => {
  const dispatch = useDispatch();
  const products = useSelector(getProducts);
  const filteredProducts = useSelector(selectFilterProducts);

  const [loading, setLoading] = useState(true);
  const itemsPerPage = 8;
  const [currentItems, setCurrentItems] = useState([]);
  const [pageCount, setPageCount] = useState(0);
  const [itemOffset, setItemOffset] = useState(0);

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [selectedPriceRanges, setSelectedPriceRanges] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_BASE_URL}/products`);
        const data = await res.json();
        dispatch(setProducts(data));
      } catch (error) {
        console.error('Failed to fetch products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [dispatch]);

  useEffect(() => {
    if (products.length > 0) {
      dispatch(applyFilter({
        price: selectedPriceRanges,
        category: selectedCategory,
        brand: selectedBrand,
        search: "",
        products: products,
      }));
    }
  }, [selectedPriceRanges, selectedCategory, selectedBrand, products, dispatch]);

  useEffect(() => {
    const endOffset = itemOffset + itemsPerPage;
    setCurrentItems(filteredProducts.slice(itemOffset, endOffset));
    setPageCount(Math.ceil(filteredProducts.length / itemsPerPage));
  }, [itemOffset, filteredProducts]);

  const handlePageClick = (event) => {
    const newOffset = (event.selected * itemsPerPage) % filteredProducts.length;
    setItemOffset(newOffset);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const categories = ['All', ...new Set(products.map((p) => p.category))];
  const brands = ['All', ...new Set(products.map((p) => p.brand))];
  const priceRanges = ['Under ₹2500', '₹5000 - ₹8000', '₹8000 - ₹10000', 'Above ₹10000'];

  return (
    <div>
      <div className="flex gap-6">
        {/* Sidebar Filters */}
        <aside className="w-64 border-r-2 p-4 hidden md:block">
          {/* Category */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-1">Category</label>
            <select
              className="w-full p-2 border rounded"
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                setItemOffset(0);
              }}
            >
              {categories.map((category) => (
                <option key={category}>{category}</option>
              ))}
            </select>
          </div>

          {/* Brand */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-1">Brand</label>
            <select
              className="w-full p-2 border rounded"
              value={selectedBrand}
              onChange={(e) => {
                setSelectedBrand(e.target.value);
                setItemOffset(0);
              }}
            >
              {brands.map((brand) => (
                <option key={brand}>{brand}</option>
              ))}
            </select>
          </div>

          {/* Price */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">Price</label>
            {priceRanges.map((range) => (
              <div key={range} className="flex items-center mb-1">
                <input
                  type="checkbox"
                  id={range}
                  value={range}
                  checked={selectedPriceRanges.includes(range)}
                  onChange={(e) => {
                    const value = e.target.value;
                    if (e.target.checked) {
                      setSelectedPriceRanges((prev) => [...prev, value]);
                    } else {
                      setSelectedPriceRanges((prev) =>
                        prev.filter((r) => r !== value)
                      );
                    }
                    setItemOffset(0);
                  }}
                  className="mr-2"
                />
                <label htmlFor={range}>{range}</label>
              </div>
            ))}
          </div>

          {/* Reset */}
          <div className="mt-4">
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSelectedBrand('All');
                setSelectedPriceRanges([]);
                setItemOffset(0);
                dispatch(applyFilter({
                  price: [],
                  category: 'All',
                  brand: 'All',
                  search: "",
                  products: products
                }));
              }}
              className="w-full bg-gray-200 hover:bg-gray-300 text-black font-semibold py-2 px-4 rounded"
            >
              Reset Filters
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-auto">
          <h2 className="text-2xl font-bold text-center mb-8 mt-8">Shop</h2>

          {/* Loading or No Products */}
          {loading ? (
            <div className="flex justify-center items-center mt-6">
              <div className="animate-spin rounded-full h-10 w-10 border-t-4 border-b-4 border-gray-600"></div>
            </div>
          ) : filteredProducts.length === 0 ? (
            <p className="text-center mt-6">No products found.</p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {currentItems.map((product) => (
                <ProductCard key={product.id} data={product} />
              ))}
            </div>
          )}

          {/* Pagination */}
          <div className="mt-8 flex justify-center">
            <ReactPaginate
              previousLabel={'← Previous'}
              nextLabel={'Next →'}
              breakLabel={'...'}
              pageCount={pageCount}
              onPageChange={handlePageClick}
              containerClassName={'flex list-none gap-2'}
              pageClassName={'px-3 py-1 border rounded hover:bg-gray-200 cursor-pointer'}
              activeClassName={'bg-customBrown text-white'}
              previousClassName={'px-3 py-1 border rounded hover:bg-gray-200 cursor-pointer'}
              nextClassName={'px-3 py-1 border rounded hover:bg-gray-200 cursor-pointer'}
              disabledClassName={'opacity-50 cursor-not-allowed'}
            />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Shop;
