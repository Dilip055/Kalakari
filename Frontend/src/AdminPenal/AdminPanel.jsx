import React from "react";
import { FiLogOut, FiPlusCircle, FiEye, FiEdit } from "react-icons/fi";
import { Link, Outlet, useNavigate } from "react-router";
import logo from "/src/assets/Images/Logo/logo.png";
import { toast } from "react-toastify";

const AdminPanel = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    sessionStorage.removeItem("user");  
    toast.success("Logged out successfully");
    navigate("/");  
  };

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <div className="sm:w-64 bg-customBrown text-white h-screen flex-shrink-0 overflow-y-auto">
        <div className="text-xl font-semibold text-white px-4 py-6 text-center">
          Admin Panel
        </div>

        {/* Sidebar Links */}
        <div className="flex flex-col items-center space-y-6 mt-4">
          <Link
            title="Add Product"
            to="/admin/addproduct"
            className="text-white hover:border-b-2 hover:border-white px-4 py-2 w-full text-center flex items-center gap-2 transition-all duration-200 ease-in-out"
          >
            <FiPlusCircle className="text-xl" />
            <span className="hidden md:block">Add Product</span>
          </Link>
          <Link
            title="View Products"
            to="/admin/viewproduct"
            className="text-white hover:border-b-2 hover:border-white px-4 py-2 w-full text-center flex items-center gap-2 transition-all duration-200 ease-in-out"
          >
            <FiEye className="text-xl" />
            <span className="hidden md:block">View Products</span>
          </Link>
          <Link
            title="Edit Product"
            to="/admin/orders"
            className="text-white hover:border-b-2 px-4 py-2 w-full text-center flex items-center gap-2 transition-all duration-200 ease-in-out"
          >
            <FiEdit className="text-xl" />
            <span className="hidden md:block">Orders</span>
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Top Header */}
        <div className="flex items-center justify-between bg-white p-4 border-b shadow-md">
          <div className="flex justify-center items-center p-4">
            <img src={logo} alt="AMBRAEE Logo" className="w-32" />
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-customBrown text-white px-6 py-2 rounded-md"
          >
            Logout <FiLogOut />
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-6 bg-gray-100">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
