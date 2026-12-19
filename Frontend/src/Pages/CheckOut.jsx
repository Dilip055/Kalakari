import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { selectShippingAddress, store_address } from '../redux/CheckOutSlice';
import { selectCartItems, selectTotalPrice } from '../Redux/CartSlice';
import { useNavigate } from 'react-router';

const CheckOut = () => {
  const dispatch = useDispatch();
  const shippingAddress = useSelector(selectShippingAddress);
  const cartItem = useSelector(selectCartItems);
  const Total = useSelector(selectTotalPrice);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    lastName: '',
    address1: '',
    address2: '',
    city: '',
    state: 'Gujarat',
    pin: '',
    phone: '',
    country: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = (e) => {
    e.preventDefault();
    dispatch(store_address(form));
    navigate('/payment');
  };

  useEffect(() => {
    if (shippingAddress) {
      const isDifferent = JSON.stringify(form) !== JSON.stringify(shippingAddress);
      if (isDifferent) {
        setForm({ ...shippingAddress });
      }
    }
  }, [shippingAddress]);

  return (
    <div className="flex flex-col md:flex-row justify-between p-4 md:p-8 gap-8 max-w-7xl mx-auto mt-5 mb-5">
      {/* LEFT SIDE - FORM */}
      <div className="w-full md:w-2/3 space-y-6">
        <div>
          <h2 className="text-xl">Delivery Address</h2>
          <form onSubmit={handleSave}>
            <div className="flex gap-2 mt-2">
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={form.name}
                onChange={handleChange}
                className="w-1/2 border p-2 rounded"
              />
              <input
                type="tel"
                name="phone"
                placeholder="Phone"
                value={form.phone}
                onChange={handleChange}
                className="w-1/2 border p-2 rounded"
              />
            </div>
            <div className='flex gap-2 mt-2'>
            <input
              type="text"
              name="address1"
              placeholder="Address Line 1"
              value={form.address1}
              onChange={handleChange}
              className="w-full border p-2 mt-2 rounded"
            />
            <input
              type="text"
              name="address2"
              placeholder="Address Line 2"
              value={form.address2}
              onChange={handleChange}
              className="w-full border p-2 mt-2 rounded"
            />

            </div>
            
           

            <div className="flex gap-2 mt-2">
              <input
                type="text"
                name="city"
                placeholder="City"
                value={form.city}
                onChange={handleChange}
                className="w-full border p-2 mt-2 rounded"
              />
              <select
                name="state"
                value={form.state}
                onChange={handleChange}
                className="w-full border p-2 mt-2 rounded"
              >
                <option>Gujarat</option>
                <option>Maharashtra</option>
                <option>Rajasthan</option>
              </select>
              
            </div>
            <div className='flex gap-2 mt-2'>
            <input
                type="text"
                name="pin"
                placeholder="PIN code"
                value={form.pin}
                onChange={handleChange}
                className="w-full border p-2 mt-2 rounded"
              />
            <input
              type="text"
              name="country"
              placeholder="Country"
              value={form.country}
              onChange={handleChange}
              className="w-full border p-2 mt-2 rounded"
            />
            </div>
            

            <button className="bg-customBrown px-4 py-2 mt-4 rounded text-sm text-white">
              Save and Continue
            </button>
          </form>
        </div>
      </div>

      {/* RIGHT SIDE - SUMMARY */}
      <div className="w-full md:w-1/3 bg-gray-50 p-4 border rounded">
        <div className="space-y-2">
          <h2 className="text-xl mb-5">Order Summary</h2>
          {cartItem.map((item) => (
            <div key={item.id} className="flex items-start gap-5">
              <img
                src={item.image}
                alt={item.title}
                className="w-16 h-20 object-cover rounded"
              />
              <div className="text-sm">
                <p>{item.title}</p>
                <p>₹{item.price}</p>
                <p>Qty: {item.qty}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-sm border-t-2 pt-3 mt-5">
          <div className="flex justify-between font-semibold mt-2 text-lg">
            <span>Total</span>
            <span>₹{Total}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckOut;
