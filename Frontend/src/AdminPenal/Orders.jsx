import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getOrders, setOrders } from '../Redux/OrderSlice';
import { Link } from 'react-router';

const Orders = () => {
  const orders = useSelector(getOrders);
  const dispatch = useDispatch();

  const FetchOrder = async () => {
    try {
      const res = await fetch(`${import.meta.env.VITE_BASE_URL}/orders`);
      const data = await res.json();
      console.log(data);    
      dispatch(setOrders(data));
    } catch (error) {
      console.error('Failed to fetch orders', error);
    }
  };

  useEffect(() => {
    FetchOrder();
  }, [dispatch]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-semibold mb-6 text-center">My Orders</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 bg-white shadow rounded-lg">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Order ID</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Date</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Username</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Payment</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Total</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Status</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {orders.map((order) => (
              <tr key={order.id} className="hover:bg-gray-50 transition">
                <td className="px-6 py-4 text-sm text-gray-900 font-medium">#{order.id}</td>
                <td className="px-6 py-4 text-sm text-gray-700">
                  {new Date(order.orderDate).toLocaleString('en-IN', {
                    weekday: 'short',
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit',
                    hour12: true,
                  })}
                </td>
                <td className="px-6 py-4 text-sm text-gray-700">{order.username}</td>
                <td className="px-6 py-4 text-sm text-red-500">{order.PaymentMethod}</td>
                <td className="px-6 py-4 text-sm text-gray-800 font-semibold">₹ {order.total}</td>
                <td className="px-6 py-4 text-sm">
                  <span
                    className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${
                      order.status === 'Delivered'
                        ? 'bg-green-100 text-green-700'
                        : order.status === 'Shipped'
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {order.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm">
                <Link to={`/admin/orders/${order.id}`}>
                  <button className="px-4 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition text-sm">
                    View
                  </button>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Orders;
