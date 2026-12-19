import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router';
import { getOrders, setOrders } from '../Redux/OrderSlice';

const MyOrder = () => {
  const navigate = useNavigate();
  const orders = useSelector(getOrders);
  const {username} = JSON.parse(sessionStorage.getItem('user') || '{}');
  const order = orders.filter((item) => item.username === username);
  const dispatch = useDispatch();

  const fetchData = async () => {
    try {
      const res = await fetch(`${import.meta.env.VITE_BASE_URL}/orders`);
      const data = await res.json();
      dispatch(setOrders(data));
    } catch (error) {
      console.error('Failed to fetch orders', error);
    }
  };

  useEffect(() => {
    fetchData();
  },                
  []);

  if (orders.length === 0) {
    return (
      <div className="max-w-4xl mx-auto mt-10 text-center text-gray-600">
        <h2 className="text-xl font-semibold">No orders found</h2>
        <p className="mt-2">Start shopping to place your first order!</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <h2 className="text-2xl font-bold mb-6">My Orders</h2>
      <div className="space-y-4">
        {order.map((order) => (
          <div
            key={order.id}
            className="border border-gray-200 rounded-lg p-4 shadow-sm bg-white flex flex-col md:flex-row md:items-center md:justify-between"
          >
            <div className="space-y-1">
              <p><strong>Order ID:</strong> #{order.id}</p>
              <p><strong>Date:</strong> {new Date(order.orderDate).toLocaleDateString('en-IN')}</p>
              <p><strong>Status:</strong> 
                <span className={`ml-2 px-2 py-1 text-xs rounded-full ${
                  order.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                  order.status === 'Shipped' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  {order.status}
                </span>
              </p>
              <p><strong>Total:</strong> ₹{order.total}</p>
            </div>
            <button
              onClick={() => navigate(`/myorder/details/${order.id}`)}
              className="mt-4 md:mt-0 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm"
            >
              View Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyOrder;
