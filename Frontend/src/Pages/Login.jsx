import axios from "axios";
import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { toast } from "react-toastify";

const Login = () => {
  const redirect = useNavigate();
  const location = useLocation();
  const redirectUrl = location.state?.path || "/";
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
    if(!formData.email || !formData.password) {
      toast.error("Please fill all the fields")
      return;
    }
    else if(!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(formData.email)) {
      toast.error("Please enter a valid email address")
      return;
    }
    else if(formData.password.length < 6) {
      toast.error("Password must be at least 6 characters")
      return;
    }
    else{
      try {
        const response = await axios.get(`${import.meta.env.VITE_BASE_URL}/users?email=${formData.email}`);
        if (response.data.length === 0) {
          toast.error("User not found. Please register.");
          return;
        }
        const user = response.data[0];
        sessionStorage.setItem("user", JSON.stringify(user));
        toast.success("Logged in successfully");
        setFormData({ email: "", password: "" });
        redirect(redirectUrl);
        
      } catch (err) {
        const errorMessage = err.response ? err.response.data.message : err.message;
        toast.error(`Error logging in: ${errorMessage}`);
      }
    }
  };

  return (
    <div className="py-24 flex items-center justify-center">
      <div className=" p-8 max-w-sm w-full">
        <h2 className="text-center text-2xl font-semibold text-gray-800">SIGN IN</h2>
        <form onSubmit={handleSubmit} className="mt-4">
          <label className="block text-gray-600 text-sm font-medium mb-2">Email</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange}
            className="w-full border p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400"/>

          <label className="block text-gray-600 text-sm font-medium mt-3 mb-2">Password</label>
          <input type="password" name="password" value={formData.password} onChange={handleChange}
            className="w-full border p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400"/>

          <button type="submit" className="w-full bg-customBrown text-white py-2 rounded-md mt-4">
            LOGIN
          </button>
        </form>
        <p className="text-center text-sm text-gray-600 mt-4">
          Don't have an account? <Link to="/register" className="text-blue-500">Create Account</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
