import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { selectCartItems, selectTotalPrice } from '../Redux/CartSlice';
import { selectShippingAddress } from '../redux/CheckOutSlice';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router';
import axios from 'axios';
import { loadStripe } from '@stripe/stripe-js';
import {
  Elements
} from '@stripe/react-stripe-js';
import StripeCheckoutForm from '../Components/StripeCheckoutForm';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

const Payment = () => {
  const navigate = useNavigate();
  const cartItems = useSelector(selectCartItems);
  const total = useSelector(selectTotalPrice);
  const shippingAddress = useSelector(selectShippingAddress);
  const { username, email } = JSON.parse(sessionStorage.getItem('user') || '{}');

  const [selectedMethod, setSelectedMethod] = useState('');
  const [showPopup, setShowPopup] = useState(false);

  const orderData = {
    username,
    email,
    cartItems,
    total,
    shippingAddress,
    PaymentMethod: selectedMethod,
    status: selectedMethod === 'cod' ? 'placed' : 'paid',
    orderDate: new Date().toISOString(),
    orderTime: new Date().toLocaleTimeString(),
    createdAt: new Date().toISOString(),
  };

  const handlePaymentMethod = (e) => {
    setSelectedMethod(e.target.value);
    setShowPopup(true);
  };

  const closePopup = () => {
    setShowPopup(false);
    setSelectedMethod('');
  };

  const handleCOD = async () => {
    try {
      const res = await axios.post(`${import.meta.env.VITE_BASE_URL}/orders`, orderData);
      console.log(resizeBy.data)
      toast.success('Order placed with Cash on Delivery!');
      closePopup();
      navigate('/thankyou');
    } catch (err) {
      toast.error('Failed to place order');
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6 bg-white rounded shadow my-12">
      <h2 className="text-2xl font-semibold">Choose Payment Method</h2>

      <div className="border rounded divide-y">
        <label className="flex items-center p-3">
          <input
            type="radio"
            name="payment"
            value="cod"
            onChange={handlePaymentMethod}
            className="mr-2"
          />
          Cash on Delivery
        </label>
        <label className="flex items-center p-3">
          <input
            type="radio"
            name="payment"
            value="online"
            onChange={handlePaymentMethod}
            className="mr-2"
          />
          Pay Online (Card)
        </label>
      </div>

      {showPopup && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
          <div className="bg-white p-6 rounded-md shadow-lg w-full max-w-md">
            {selectedMethod === 'cod' ? (
              <>
                <h3 className="text-xl font-semibold mb-4">Confirm COD</h3>
                <p>Place your order using Cash on Delivery?</p>
                <div className="mt-4 flex justify-end gap-4">
                  <button onClick={closePopup} className="px-4 py-2 bg-gray-300 rounded">
                    Cancel
                  </button>
                  <button onClick={handleCOD} className="px-4 py-2 bg-green-600 text-white rounded">
                    Confirm
                  </button>
                </div>
              </>
            ) : (
              <>
                <h3 className="text-xl font-semibold mb-4">Pay by Card</h3>
                <Elements stripe={stripePromise}>
                  <StripeCheckoutForm orderData={orderData} closePopup={closePopup} />
                </Elements>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Payment;
