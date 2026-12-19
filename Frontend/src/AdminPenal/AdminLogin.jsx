import React, { useState } from "react";
import { useNavigate } from "react-router"; // For navigation
import { toast } from "react-toastify"; // For showing success or error messages
import logo from "/src/assets/Images/Logo/logo.png"; // Ensure the path is correct
import axios from "axios";

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async(e) => {
    e.preventDefault();

    // Basic validation
    if (!email || !password) {
      toast.error("Please enter both email and password.");
      return;
    }
    else{
        try{
            const response = await axios.get(`${import.meta.env.VITE_BASE_URL}/admin?email=${email}`);
            if(response.data.length === 0) {
                toast.error("Invalid email or password");
                return;
            }
            else if(response.data[0].password === password) {
                sessionStorage.setItem("adminuser", email); // Store user session
                toast.success("Admin Login successful");
                navigate("/admin"); // Redirect to admin dashboard after successful login
            }
        }
        catch(err) {
            toast.error("Error logging in", err.message);
        }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white p-8 rounded-md shadow-md">
        <div className="flex justify-center mb-6">
          <img src={logo} alt="AMBRAEE Logo" className="w-32" />
        </div>
        <h2 className="text-center text-2xl font-semibold text-gray-700 mb-4">Admin Login</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-customBrown focus:border-customBrown"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-customBrown focus:border-customBrown"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button
            type="submit"
            className="w-full py-2 px-4 bg-customBrown text-white font-semibold rounded-md focus:outline-none hover:bg-customBrown-dark"
          >
            Login
          </button>
        </form>
        <div className="text-center mt-4">
          <p className="text-sm text-gray-600">
            Don't have an account?{" "}
            <a href="/signup" className="text-customBrown hover:underline">
              Sign up
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
