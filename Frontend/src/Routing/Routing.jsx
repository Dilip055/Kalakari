import React, { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router';

import App from '../App';
import Header from '../Components/Header';
import Home from '../Pages/Home';
import ProductDetails from '../Components/ProductDetails';
import Shop from '../Pages/Shop';
import Login from '../Pages/Login';
import Register from '../Pages/Register';
import AdminPanel from '../AdminPenal/AdminPanel';
import AdminLogin from '../AdminPenal/AdminLogin';
import AddProduct from '../AdminPenal/AddProduct';
import ViewProduct from '../AdminPenal/ViewProduct';
import CartPage from '../Pages/CartPage';
import WishList from '../Pages/WishList';
import ProtectedRoute from '../Components/HiddenLinks';
import CheckOut from '../Pages/CheckOut';
import Payment from '../Pages/Payment';
import ThankYou from '../Pages/ThankYou';
import Orders from '../AdminPenal/Orders';
import OrderDetails from '../AdminPenal/OrderDetails';
import MyOrder from '../Pages/MyOrder';
import MyOrderDetails from '../Pages/MyOrderdetails';
import History from '../Pages/History';
import Contact from '../Pages/Contact';

// ✅ Title update component logic inside Routing file
const TitleUpdate = () => {
  const location = useLocation();
  const validRoutes = ['/', '/shop', '/login', '/register', '/cart', '/contact', '/wishlist', '/history', '/myorder', '/admin', '/adminlogin'];
  useEffect(() => {
    const titleMap = {
      '/': 'Kalakari',
      '/shop': 'Shop',
      '/login': 'Login',
      '/register': 'Register',
      '/cart': 'Cart',
      '/contact': 'Contact',
      '/wishlist': 'Wish List',
      '/history': 'History',
      '/myorder': 'My Order',
      '/admin': 'Admin',
      '/adminlogin': 'Admin Login',
    };
  
    let newTitle = titleMap[location.pathname] || "Kalakari";
    const isValidRoute = validRoutes.some((route) => location.pathname.startsWith(route));
    if (!isValidRoute) {
      newTitle = 'Page Not Found';
    }
    document.title = newTitle;
  }, [location]);
}

const Routing = () => {
  return (
    <>
      <TitleUpdate />
      <Routes>
        <Route path="/" element={<App />}>
          <Route element={<Header />}>
            <Route index element={<Home />} />
            <Route path="/product/details" element={<ProductDetails />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/wishlist" element={<WishList />} />
            <Route path="/history" element={<History />} />
            <Route path="/checkout" element={<ProtectedRoute><CheckOut /></ProtectedRoute>} />
            <Route path="/payment" element={<ProtectedRoute><Payment /></ProtectedRoute>} />
            <Route path="/thankyou" element={<ProtectedRoute><ThankYou /></ProtectedRoute>} />
            <Route path="/myorder" element={<ProtectedRoute><MyOrder /></ProtectedRoute>} />
            <Route path="/myorder/details/:id" element={<ProtectedRoute><MyOrderDetails /></ProtectedRoute>} />
          </Route>

          <Route path="/admin" element={<AdminPanel />}>
            <Route path="addproduct" element={<AddProduct />} />
            <Route path="edit/product/:id" element={<AddProduct />} />
            <Route path="viewproduct" element={<ViewProduct />} />
            <Route path="orders" element={<Orders />} />
            <Route path="orders/:id" element={<OrderDetails />} />
          </Route>

          <Route path="/adminlogin" element={<AdminLogin />} />
        </Route>
      </Routes>
    </>
  );
};

export default Routing;
