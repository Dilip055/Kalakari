import React, { useEffect } from "react";
import { FaTrash } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import {
  selectCartItems,
  clearCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  selectTotalPrice,
  TotalPrice,
} from "../Redux/CartSlice";
import { useLocation, useNavigate } from "react-router";
import { toast } from "react-toastify";


const CartPage = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  const subTotal = useSelector(selectTotalPrice)
  const Navigate = useNavigate()
  const location = useLocation()
  const handleIncrease = (id) => {
    dispatch(increaseQuantity(id));
  };

  const handleDecrease = (id) => {
    dispatch(decreaseQuantity(id));
  };

 
  const handleClearCart = () => {
    dispatch(clearCart());
  }
  const handleCheckout = () => {
    if(sessionStorage.getItem("user") !== null){
      Navigate("/checkout")
  }else{
    Navigate("/login" ,{state: { path: location.pathname}})
  }
}
const handleSelectItem = () => {
  toast.error("Please select an item to proceed to checkout")
}
   
useEffect(() => {
    dispatch(TotalPrice())
   },[cartItems, dispatch])
 

  return (
    <div className="max-w-7xl mx-auto p-6 mt-5 border-b-2 pb-24">
      <h1 className="text-3xl mb-3">Shopping Cart</h1>
      <div className="grid grid-cols-3 gap-8">
        <div className="col-span-2 bg-white p-6">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full">
              <h1 className="text-2xl">Your cart is empty</h1>
              
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="flex items-center border-b pb-4 mb-4 gap-5">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-24 h-24 rounded-lg mr-4"
                />
                <div className="flex-1">
                  <h2 className="text-lg mb-2">{item.title}</h2>
                  <p className="text-gray-600 text-sm">
                    ₹{item.price.toLocaleString()}
                  </p>
                  <p className="text-gray-600 text-sm mt-2">
                    Total: ₹{(item.price * item.qty).toLocaleString()}
                  </p>
                  <div className="flex items-center mt-5">
                    <button
                      className="px-3 py-1 bg-gray-200 rounded-full"
                      onClick={() => handleDecrease(item)}
                    >
                      -
                    </button>
                    <span className="mx-2 font-bold">{item.qty}</span>
                    <button
                      className="px-3 py-1 bg-gray-200 rounded-full"
                      onClick={() => handleIncrease(item)}
                    >
                      +
                    </button>
                    <button
                      className="text-red-500 ml-5"
                      onClick={() => dispatch(removeFromCart(item))}
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Order Summary Section */}
        <div>
          <h2 className="text-xl mb-4">Order Summary</h2>
          <div className="flex justify-between pb-2 mb-2">
            <span>Subtotal:</span>
            <span>₹ {subTotal.toLocaleString()}</span>
          </div>
          <div className="flex justify-between border-b pb-2 mb-2">
            <span>Shipping:</span>
            <span>₹ {subTotal > 0 && subTotal > 1000 ? "500.00" : "0.00"}</span>
          </div>
          <div className="flex justify-between text-lg font-bold">
            <span>Grand Total:</span>
            <span>₹ {subTotal > 0 && subTotal > 1000 ? (subTotal+500).toFixed(2) : (subTotal).toFixed(2)}</span>
          </div>
          <div className="mt-8 flex gap-4">
            <button onClick={handleClearCart} className="border-2 border-black text-black py-2 rounded w-full">
              Clear Cart
            </button>
            {
              cartItems.length > 0 ?  <button onClick={handleCheckout} className="bg-customBrown text-white py-2 rounded w-full">
              Proceed to Checkout
            </button> : <button onClick={handleSelectItem} className="bg-customBrown text-white py-2 rounded w-full">Proceed to Checkout</button>

            }
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
