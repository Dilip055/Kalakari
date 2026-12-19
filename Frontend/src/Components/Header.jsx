import React, { useEffect, useState } from "react";
import TopMarquee from "./TopMarquee";
import { FiSearch, FiHeart, FiShoppingCart, FiMenu, FiX } from "react-icons/fi";
import logo from "/src/assets/Images/Logo/logo.png";
import sale from "/src/assets/SocialIcon/sale.webp";
import { Link, Outlet, useNavigate } from "react-router";
import { motion, AnimatePresence } from "framer-motion";
import Footer from "./Footer";
import { toast } from "react-toastify";
import { ShowonLogin, ShowonLogout } from "./HiddenLinks";
import { useDispatch, useSelector } from "react-redux";
import { selectCartItems, selectWishListItems } from "../Redux/CartSlice";
import {
  applyFilter,
  selectFilterBrands,
  selectFilterCategories,
  selectFilterPriceRanges,
} from "../Redux/FilterSlice";
import { getProducts, setProducts } from "../Redux/ProductSlice";

const Header = () => {
  const dispatch = useDispatch();
  const redirect = useNavigate();

  const cartlist = useSelector(selectCartItems);
  const wishlistItem = useSelector(selectWishListItems);

  const selectedBrands = useSelector(selectFilterBrands);
  const selectedCategories = useSelector(selectFilterCategories);
  const selectedPrices = useSelector(selectFilterPriceRanges);
  const products = useSelector(getProducts);

  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");

  const handleLogout = () => {
    if (sessionStorage.getItem("user") !== null) {
      sessionStorage.removeItem("user");
      toast.success("Logged out successfully");
      redirect("/");
    }
  };

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_BASE_URL}/products`);
        const data = await res.json();
        dispatch(setProducts(data));
      } catch (error) {
        console.error("Failed to fetch products:", error);
      }
    };
    fetchProducts();
  }, [dispatch]);

  useEffect(() => {
    dispatch(
      applyFilter({
        price: selectedPrices,
        category: selectedCategories,
        brand: selectedBrands,
        search: search,
        products,
      })
    );
  }, [selectedBrands, selectedCategories, selectedPrices, search, products, dispatch]);

  return (
    <>
      {/* Top Scrolling Marquee */}
      <TopMarquee />

      {/* Main Header */}
      <header className="border-b border-gray-200 my-1 py-2 top-0 sticky z-50 bg-white shadow-md">
        <div className="container mx-auto px-10 py-3 flex items-center justify-between relative">
          {/* 🔍 Search Bar */}
          <div className="relative flex-1 max-w-xs hidden md:flex">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search"
              className="w-full pl-10 py-2 bg-gray-100 rounded-md outline-none"
            />
          </div>

          {/* 🏷️ Logo - Centered */}
          <div className="absolute transform -translate-x-3 sm:left-1/2 sm:transform sm:-translate-x-1/2 text-3xl font-semibold tracking-wide">
            <img src={logo} alt="AMBRAEE Logo" className="w-32" />
          </div>

          {/* 📌 Icons & Mobile Menu Button */}
          <div className="flex items-center gap-5 flex-1 justify-end relative">
            <ShowonLogout>
              <Link to="/login">
                <button className="hidden md:flex items-center gap-2 bg-customBrown text-white px-8 py-2">
                  Login
                </button>
              </Link>
            </ShowonLogout>

            <ShowonLogin>
              <button
                onClick={() => handleLogout()}
                className="hidden md:flex items-center gap-2 bg-customBrown text-white px-8 py-2"
              >
                Logout
              </button>
              <button
                onClick={() => redirect("/myorder")}
                className="hidden md:flex items-center gap-2 bg-customBrown text-white px-8 py-2"
              >
                MyOrders
              </button>
            </ShowonLogin>

            <Link to="/wishlist">
              <FiHeart className="text-xl cursor-pointer" />
              <span className="absolute -top-3 sm:right-6 right-16 text-xs text-white bg-customBrown rounded-full px-2 py-1">
                {wishlistItem.length}
              </span>
            </Link>

            <Link to="/cart">
              <FiShoppingCart className="text-xl cursor-pointer" />
              <span className="absolute -top-3 sm:-right-4 right-6 text-xs text-white bg-customBrown rounded-full px-2 py-1">
                {cartlist.length}
              </span>
            </Link>

            {/* 🍔 Mobile Menu Button */}
            <button className="md:hidden text-2xl" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </div>

        {/* 🔽 Navigation - Desktop */}
        <nav className="container mx-auto px-4 py-3 hidden md:flex justify-center space-x-6 text-sm font-medium">
          <Link to="/" className="hover:border-b-2 hover:border-customBrown hover:text-gray-500 transition-all duration-100 ease-in-out">
            Home
          </Link>
          <Link to="/">
            <img src={sale} alt="" className="w-25 h-6" />
          </Link>
          <Link to="/history" className="hover:border-b-2 hover:border-customBrown hover:text-gray-500 transition-all duration-100 ease-in-out">
            About Us
          </Link>
          <Link to="/shop" className="hover:border-b-2 hover:border-customBrown hover:text-gray-500 transition-all duration-100 ease-in-out">
            Shop All
          </Link>
         
          <Link to="/contact" className="hover:border-b-2 hover:border-customBrown hover:text-gray-500 transition-all duration-100 ease-in-out">
            Contact Us
          </Link>
        </nav>

        {/* 📱 Mobile Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="md:hidden z-10 absolute top-16 left-0 pl-6 pr-6 w-full bg-white transition-all duration-500 shadow-md flex flex-col item-start py-4 space-y-4 text-sm font-medium"
            >
              <Link to="/" className="hover:border-b-2 hover:border-customBrown">Home</Link>
              <Link to="/history" className="hover:border-b-2 hover:border-customBrown">About Us</Link>
              <Link to="/shop" className="hover:border-b-2 hover:border-customBrown">Shop All</Link>
             
              <Link to="/contact" className="hover:border-b-2 hover:border-customBrown">Contact Us</Link>
              <ShowonLogout>
                <Link to="/login">
                  <button className="sm:hidden flex items-center gap-2 bg-customBrown text-white px-8 py-2">Login</button>
                </Link>
              </ShowonLogout>
              <ShowonLogin>
                <div className="sm:hidden flex items-center justify-center gap-5">
                  <button onClick={() => handleLogout()} className="bg-customBrown text-white px-8 py-2">Logout</button>
                  <button onClick={() => redirect("/myorder")} className="bg-customBrown text-white px-8 py-2">MyOrders</button>
                </div>
              </ShowonLogin>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <Outlet />
      <Footer />
    </>
  );
};

export default Header;
