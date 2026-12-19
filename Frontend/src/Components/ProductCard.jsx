import React, { useState } from "react";
import { FaRegHeart, FaHeart } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router";
import { addToCart, addToWishList, selectWishListItems } from "../Redux/CartSlice";

const ProductCard = ({ data }) => {
  const dispatch = useDispatch();
  const wishListItem = useSelector(selectWishListItems);
  const isInWishlist = wishListItem.some((item) => item.id === data.id);
  const [isHovered, setIsHovered] = useState(false);

  const handleCart = () => {
    dispatch(addToCart(data));
  };

  const handleWishList = () => {
    dispatch(addToWishList(data));
  };

  return (
    <div
      className={`relative group border rounded-lg overflow-hidden shadow-md transition-all duration-[1000ms] ${
        data.stock > 0 ? "opacity-100" : "opacity-50"
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Wishlist Icon */}
      <button
        onClick={handleWishList}
        className="z-10 absolute sm:top-4 sm:right-4 top-2 right-2 bg-white p-2 rounded-full shadow-md text-gray-600 hover:text-red-500"
      >
        {isInWishlist ? (
          <FaHeart className="sm:text-xl text-xs text-red-500" />
        ) : (
          <FaRegHeart className="sm:text-xl text-xs" />
        )}
      </button>

      {/* Stock */}
      <span
        className={`absolute top-0 left-0 z-10 ${
          data.stock > 0 ? "bg-customBrown" : "bg-white text-black"
        } text-white text-xs font-semibold px-2 py-1`}
      >
        {data.stock > 0 ? "In Stock" : "Out of Stock"}
      </span>

      {/* Product Image */}
      <Link to="/product/details" state={data}>
        <img
          src={isHovered ? data.image : data.images[0]}
          alt="Product"
          className="w-full h-auto transition-transform duration-[1000ms] transform group-hover:scale-105"
        />
      </Link>

      {/* Quick View Button */}
      <div className="absolute bottom-0 w-full bg-customBrown text-white text-center py-2 opacity-0 group-hover:opacity-100 transition-opacity duration-[1000ms]">
        <button onClick={handleCart}>Add to Cart</button>
      </div>

      {/* Product Info */}
      <div className="p-4">
        <h4 className="sm:text-lg text-xs font-semibold text-gray-800">
          {data.title}
        </h4>
        <p className="text-gray-600 sm:text-sm text-xs mt-1">₹ {data.price}</p>
      </div>
    </div>
  );
};

export default ProductCard;
