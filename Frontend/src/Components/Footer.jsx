import React from 'react';

const Footer = () => {
  return (
    <>
      <footer className="bg-[url('/src/assets/MainBanner/footerBanner.webp')] bg-cover bg-center  text-customBrown pt-10 pb-96">
        <div className="max-w-screen-xl mx-auto px-4">

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

            {/* Top Category */}
            <div className="space-y-4">
              <h2 className="text-lg font-semibold hidden md:block">Top Category</h2>
              <button className="text-lg font-semibold md:hidden w-full text-left" aria-controls="top-category" aria-expanded="false">
                Top Category
                <span className="inline-block ml-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 28 16" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1.57 1.59L14.33 14.36l12.76-12.77" strokeWidth="2" stroke="#000" fill="none"></path>
                  </svg>
                </span>
              </button>
              <div id="top-category" className="hidden md:block">
                <ul className="list-none space-y-2">
                  <li><a href="/collections/suit-sets" className="text-gray-800 hover:text-white">Suit Sets</a></li>
                  <li><a href="/collections/kurta-sets" className="text-gray-800 hover:text-white">Kurta Sets</a></li>
                  <li><a href="/collections/dresses" className="text-gray-800 hover:text-white">Dresses</a></li>
                  <li><a href="/collections/co-ords" className="text-gray-800 hover:text-white">Co-ord Sets</a></li>
                  <li><a href="/collections/saree" className="text-gray-800 hover:text-white">Sarees</a></li>
                  <li><a href="/collections/lehenga" className="text-gray-800 hover:text-white">Lehenga</a></li>
                </ul>
              </div>
            </div>

            {/* Information */}
            <div className="space-y-4">
              <h2 className="text-lg font-semibold hidden md:block">Information</h2>
              <button className="text-lg font-semibold md:hidden w-full text-left" aria-controls="information" aria-expanded="false">
                Information
                <span className="inline-block ml-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 28 16" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1.57 1.59L14.33 14.36l12.76-12.77" strokeWidth="2" stroke="#000" fill="none"></path>
                  </svg>
                </span>
              </button>
              <div id="information" className="hidden md:block">
                <ul className="list-none space-y-2">
                  <li><a href="/pages/about-us" className="text-gray-800 hover:text-white">About Us</a></li>
                  <li><a href="/pages/ambraee-reviews" className="text-gray-800 hover:text-white">Customer Reviews</a></li>
                  <li><a href="/pages/exchange-cancellation-and-refund-policy" className="text-gray-800 hover:text-white">Return, Exchange, Refund And Cancellation</a></li>
                  <li><a href="/blogs/news" className="text-gray-800 hover:text-white">Blogs</a></li>
                  <li><a href="/pages/bulk-order-wholesale" className="text-gray-800 hover:text-white">Bulk Order / Wholesale</a></li>
                  
                </ul>
              </div>
            </div>

            {/* Get Support */}
            <div className="space-y-4">
              <h2 className="text-lg font-semibold hidden md:block">Get Support</h2>
              <button className="text-lg font-semibold md:hidden w-full text-left" aria-controls="get-support" aria-expanded="false">
                Get Support
                <span className="inline-block ml-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 28 16" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1.57 1.59L14.33 14.36l12.76-12.77" strokeWidth="2" stroke="#000" fill="none"></path>
                  </svg>
                </span>
              </button>
              <div id="get-support" className="hidden md:block">
                <ul className="list-none space-y-2">
                  <li><a href="/pages/contact-us" className="text-gray-800 hover:text-white">Contact Us</a></li>
                  <li><a href="https://ambraee.com/apps/ecoreturns" className="text-gray-800 hover:text-white">Submit for Returns & Exchanges</a></li>
                  <li><a href="mailto:colloboration@ambraee.com" className="text-gray-800 hover:text-white">Media Query</a></li>
                  <li><a href="https://ambreeonline.myshopify.com/apps/shipway_track" className="text-gray-800 hover:text-white">Track Your Orders</a></li>
                  <li><a href="/account/addresses" className="text-gray-800 hover:text-white">Your Addresses</a></li>
                </ul>
              </div>
            </div>

            {/* Connect with Us */}
            <div className="space-y-4">
              <h2 className="text-lg font-semibold hidden md:block">Connect with us</h2>
              <button className="text-lg font-semibold md:hidden w-full text-left" aria-controls="newsletter" aria-expanded="false">
                Connect with us
                <span className="inline-block ml-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 28 16" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1.57 1.59L14.33 14.36l12.76-12.77" strokeWidth="2" stroke="#000" fill="none"></path>
                  </svg>
                </span>
              </button>
              <div id="newsletter" className="hidden md:block">
                <form method="post" action="/contact#newsletter-footer" className="space-y-4">
                  <input type="email" name="contact[email]" placeholder="Enter your email" className="w-full px-4 py-2 border border-gray-600 rounded-md text-gray-800" required />
                  <button type="submit" className="w-full bg-blue-600 text-white px-4 py-2 rounded-md">
                    Subscribe
                  </button>
                </form>
                <div className="mt-4">
                  <ul className="flex space-x-4">
                    <li><a href="https://instagram.com/ambraee_" target="_blank" className="text-gray-800 hover:text-white">Instagram</a></li>
                    <li><a href="https://www.facebook.com/ambraee" target="_blank" className="text-gray-800 hover:text-white">Facebook</a></li>
                    <li><a href="https://youtube.com/@ambraee?si=micmOItZS1HmkKxh" target="_blank" className="text-gray-800 hover:text-white">YouTube</a></li>
                    <li><a href="https://www.pinterest.com/ambraeeclothing/" target="_blank" className="text-gray-800 hover:text-white">Pinterest</a></li>
                  </ul>
                </div>
              </div>
            </div>

          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
