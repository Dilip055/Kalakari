import React from 'react';
import { Link } from 'react-router';

const ThankYou = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className="bg-white shadow-md rounded-lg p-8 text-center">
        <h1 className="text-3xl font-bold text-green-600 mb-4">Thank You!</h1>
        <p className="text-lg mb-6">Your payment was successful and your order has been placed.</p>
        <Link
          to="/"
          className="px-6 py-2 bg-customBrown text-white rounded hover:opacity-90 transition"
        >
          Go to Home
        </Link>
      </div>
    </div>
  );
};

export default ThankYou;
