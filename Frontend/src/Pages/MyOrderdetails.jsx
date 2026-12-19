import React from 'react';
import { useParams, useNavigate } from 'react-router';
import { useSelector } from 'react-redux';
import { getOrders } from '../Redux/OrderSlice';

const MyOrderDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const orders = useSelector(getOrders);

  const order = orders.find((item) => item.id === id);

  if (!order) {
    return <p className="text-center mt-10 text-gray-600">Loading order details...</p>;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => navigate(-1)}
          className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded text-sm"
        >
          ← Back to My Orders
        </button>
      </div>

      <h2 className="text-2xl font-bold mb-4">My Order Details</h2>

      {/* Order Info */}
      <div className="bg-white shadow rounded-lg p-6 mb-6">
        <div className="space-y-2">
          <p><strong>Order ID:</strong> #{order.id}</p>
          <p><strong>Date:</strong> {new Date(order.orderDate).toLocaleString('en-IN')}</p>
          <p><strong>Payment Method:</strong> {order.PaymentMethod}</p>
          <p><strong>Total:</strong> ₹ {order.total}</p>
          <p>
            <strong>Status:</strong>{' '}
            <span className={`ml-2 px-2 py-1 text-xs rounded-full ${
              order.status === 'Delivered'
                ? 'bg-green-100 text-green-700'
                : order.status === 'Shipped'
                ? 'bg-yellow-100 text-yellow-700'
                : 'bg-red-100 text-red-700'
            }`}>
              {order.status}
            </span>
          </p>
        </div>
      </div>

      {/* Cart Items Table */}
      <div>
        <strong className="block mb-2 text-lg">Items in this Order:</strong>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left border border-gray-200">
            <thead className="bg-gray-100 text-sm">
              <tr>
                <th className="px-4 py-2 border-b">Sr. No.</th>
                <th className="px-4 py-2 border-b">Image</th>
                <th className="px-4 py-2 border-b">Title</th>
                <th className="px-4 py-2 border-b">Price</th>
                <th className="px-4 py-2 border-b">Quantity</th>
                <th className="px-4 py-2 border-b">Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {order.cartItems?.map((item, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-4 py-2 border-b">{index + 1}</td>
                  <td className="px-4 py-2 border-b">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-16 h-20 object-cover rounded"
                    />
                  </td>
                  <td className="px-4 py-2 border-b">{item.title}</td>
                  <td className="px-4 py-2 border-b">₹{item.price}</td>
                  <td className="px-4 py-2 border-b">{item.qty}</td>
                  <td className="px-4 py-2 border-b">₹{item.price * item.qty}</td>
                </tr>
              ))}
              <tr className="bg-gray-50 font-semibold">
                <td colSpan={5} className="px-4 py-2 border-b text-right">Total</td>
                <td className="px-4 py-2 border-b">₹{order.total}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default MyOrderDetails;
