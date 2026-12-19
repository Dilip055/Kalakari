import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import { toast } from "react-toastify";

const Register = () => {
  const redirect = useNavigate();
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    if (!formData.username || !formData.email || !formData.password) {
      toast.error("Please fill all the fields");
      return;
    } else if (formData.username.length < 6) {
      toast.error("Username must be at least 6 characters");
      return;
    } else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(formData.email)) {
      toast.error("Please enter a valid email address");
      return;
    } else if (formData.password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    } else {
      try {
        // Check if the user already exists
        const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/users?email=${formData.email}`);
        
        if (res.data.length > 0 && res.data[0].email === formData.email) {
          toast.error("User already exists");
          return;  // Stop further execution
        }
  
        // If no user exists, proceed to register
        const createUserRes = await axios.post(`${import.meta.env.VITE_BASE_URL}/users`, {
          ...formData,
          createdAt: new Date(),
        });
  
        console.log(createUserRes.data);
        toast.success("User created successfully");
  
        // Redirect to login page
        redirect("/login"); // useNavigate hook
      } catch (err) {
        toast.error(`Error creating account: ${err.message}`);
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="p-8 max-w-sm w-full">
        <h2 className="text-center text-2xl font-semibold text-gray-800">CREATE ACCOUNT</h2>
        <form onSubmit={handleSubmit} className="mt-4">
          <label className="block text-gray-600 text-sm font-medium mt-3">Username</label>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            className="w-full border p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400"
          />

          <label className="block text-gray-600 text-sm font-medium mt-3">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400"
          />

          <label className="block text-gray-600 text-sm font-medium mt-3">Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className="w-full border p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400"
          />

          <button
            type="submit"
            className="w-full bg-customBrown text-white py-2 rounded-md mt-4 hover:bg-gray-700 transition"
          >
            CREATE
          </button>
        </form>
        <p className="text-center text-sm text-gray-600 mt-4">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-500">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
