import React, { useState, useEffect } from "react";
import { FaHeart, FaMapMarkerAlt, FaShoppingBag } from "react-icons/fa";
import { FaRegHeart, FaTruckFast } from "react-icons/fa6";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router";
import StarRatings from "react-star-ratings";
import {
  addToCart,
  addToWishList,
  decreaseQuantity,
  increaseQuantity,
  selectCartItems,
} from "../Redux/CartSlice";

// Format delivery date helper
const formatDate = (offset = 0) => {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return `${date.getDate()} ${date.toLocaleString("en-US", { month: "short" })}`;
};

const ProductDetails = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  const product = location.state;

  useEffect(() => {
    if (!product) navigate("/");
  }, [product, navigate]);

  if (!product) return <div className="text-center py-20 text-red-500">Product not found.</div>;

  const cartItem = useSelector(selectCartItems);
  const item = cartItem.find((item) => item.id === product.id);
  const itemIndex = cartItem.findIndex((item) => item.id === product.id);
  const [selectedMedia, setSelectedMedia] = useState(product?.images?.[0] || product?.video || "");

  // Cart handlers
  const handleCart = () => dispatch(addToCart(product));
  const handleWishlist = () => dispatch(addToWishList(product));
  const handleDecrease = () => dispatch(decreaseQuantity(item));
  const handleIncrease = () => dispatch(increaseQuantity(item));

  const handleShare = async () => {
    try {
      const response = await fetch(selectedMedia);
      const blob = await response.blob();
      const file = new File([blob], "product.jpg", { type: blob.type });

      const shareData = {
        title: product.title,
        text: `${product.title}\nPrice: ₹${product.price}\n${product.description}`,
        files: [file],
      };

      if (navigator.share && navigator.canShare({ files: [file] })) {
        await navigator.share(shareData);
        console.log("Shared successfully!");
      } else {
        alert("Sharing is not supported on this device.");
      }
    } catch (error) {
      console.error("Error sharing product:", error);
    }
  };

  const deliveryDate = [
    { icon: <FaShoppingBag />, title: "Order Placed", date: formatDate(0) },
    { icon: <FaTruckFast />, title: "Order Ready", date: `${formatDate(0)} - ${formatDate(2)}` },
    { icon: <FaMapMarkerAlt />, title: "Delivered", date: `${formatDate(2)} - ${formatDate(3)}` },
  ];

  const allMedia = [...(product.images || []), product.video].filter(Boolean);

  return (
    <div className="max-w-[1200px] mx-auto px-4 py-10 sm:py-20 flex flex-col md:flex-row gap-8">
      {/* Media Section */}
      <div className="flex gap-6 flex-col md:flex-row w-full md:w-1/2">
        {/* Thumbnails */}
        <div className="flex md:flex-col gap-2 overflow-x-auto md:overflow-y-auto w-fit md:w-20 max-h-[400px] pr-1">
          {allMedia.map((media, index) => (
            <div
              key={index}
              className={`w-full h-auto border rounded-md cursor-pointer relative ${
                selectedMedia === media ? "border-black" : "border-gray-200"
              }`}
              onClick={() => setSelectedMedia(media)}
            >
              {/\.(mp4|webm|ogg)$/i.test(media) ? (
                <video className="w-full h-full object-cover rounded-md" muted loop>
                  <source src={media} type="video/mp4" />
                </video>
              ) : (
                <img
                  src={media}
                  alt={`Media ${index + 1}`}
                  className="w-full h-full object-cover rounded-md"
                />
              )}
            </div>
          ))}
        </div>

        {/* Selected Media Preview */}
        <div className="flex">
          {/\.(mp4|webm|ogg)$/i.test(selectedMedia) ? (
            <video
              className="w-full h-full object-cover border rounded-md"
              
              autoPlay
              loop
              muted
            >
              <source src={selectedMedia} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          ) : (
            <img
              src={selectedMedia}
              alt="Selected Product"
              className="w-full h-full object-cover border rounded-md"
            />
          )}
        </div>
      </div>

      {/* Product Info */}
      <div className="flex-1 flex flex-col gap-2">
        <h1 className="text-2xl">{product.title}</h1>
        <p className="text-gray-600">{product.description}</p>

        <div className="flex items-center gap-3">
          <StarRatings
            rating={Number(product.rating) || 0}
            starRatedColor="gold"
            numberOfStars={5}
            name="rating"
            starDimension="20px"
            starSpacing="2px"
          />
          <p className="text-gray-700">{Number(product.rating)?.toFixed?.(1) || "0.0"} ratings</p>
        </div>

        <div className="flex flex-col gap-1">
          <div className="flex items-center space-x-3">
            <span className="text-md sm:text-2xl font-bold text-gray-900">₹ {product.price}.00</span>
            <span className="sm:text-base text-red-600 text-sm sm:font-medium">MRP (Inclusive of all taxes)</span>
          </div>
          <div className="flex items-center space-x-6 mt-3 mb-1">
            <span className="text-green-600 font-medium text-sm">✔ Free Delivery</span>
            <span className="text-yellow-600 font-medium text-sm">↩ 7 Days Return</span>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <span className="text-xl text-gray-900">Size: Free Size</span>
        </div>

        {/* Cart/Wishlist Buttons */}
        <div className="flex items-center gap-2 sm:gap-4 mt-4 flex-wrap">
          <button
            onClick={handleWishlist}
            className="border border-gray-400 px-2 py-2 sm:px-4 sm:py-3 rounded hover:bg-pink-100 transition text-pink-600 bg-white"
          >
            <FaRegHeart className="text-xl" />
          </button>

          <button
            onClick={handleShare}
            className="border border-gray-400 px-2 py-2 sm:px-4 sm:py-3 text-sm sm:text-md rounded hover:bg-blue-100 transition text-blue-600 bg-white"
          >
            Share
          </button>

          {itemIndex !== -1 ? (
            <div className="flex items-center gap-3">
              <button className="px-3 py-1 bg-gray-200 rounded-full" onClick={handleDecrease}>-</button>
              <span className="font-bold">{item.qty}</span>
              <button className="px-3 py-1 bg-gray-200 rounded-full" onClick={handleIncrease}>+</button>
            </div>
          ) : (
            <button
              className="bg-customBrown text-white  sm:text-md px-2 py-2 sm:px-4 sm:py-3 rounded-md hover:bg-brown-700 transition font-semibold tracking-wide shadow"
              onClick={handleCart}
            >
              ADD TO CART
            </button>
          )}
        </div>

        {/* Specifications */}
        <div className="mt-6 border px-6 py-5 rounded-md bg-white shadow-sm">
          <h2 className="text-lg font-semibold mb-4 text-gray-800">Specifications</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-10 text-sm text-gray-700">
            <li><strong>Saree Length:</strong> 5.5 meters</li>
            <li><strong>Blouse Len.:</strong> 0.8 m (Unstitched)</li>
            <li><strong>Occasion:</strong> Festive, Wedding</li>
            <li><strong>Wash Care:</strong> Dry Clean Recommended</li>
          </ul>
        </div>

        {/* Delivery Timeline */}
        <div className="mt-6 border px-10 py-6 rounded-md grid grid-cols-1 md:grid-cols-3 gap-6 text-sm bg-gray-50">
          {deliveryDate.map((item, index) => (
            <div className="flex flex-col items-center text-center" key={index}>
              <span className="text-3xl mb-2 text-gray-800">{item.icon}</span>
              <p className="font-medium">{item.title}</p>
              <p className="text-gray-500">{item.date}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
