import React from 'react';
import contact from '/src/assets/Contact/contact.jpg'

const History = () => {
  return (
    <div className="bg-white min-h-screen">
      {/* Saree Banner */}
      <div className="w-full h-[250px] md:h-[400px] overflow-hidden">
        <img
          src={contact}
          alt="Saree Banner"
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* History Content */}
      <div className="px-6 py-12 md:px-20 lg:px-40">
        <h2 className="text-3xl md:text-4xl text-center font-bold text-gray-800 mb-8">
          Our History
        </h2>

        <div className="space-y-6 text-gray-700 text-sm md:text-base leading-relaxed">
          <p>
            Founded in 2020, Kalakari began with a simple mission: to deliver high-quality, stylish, and affordable sarees and ethnic wear to people around the world. What started as a small idea in a garage has now grown into a leading eCommerce brand trusted by thousands of customers globally.
          </p>

          <p>
            Over the years, we’ve evolved from selling just a handful of sarees to offering a full range of fashion, lifestyle, and traditional attire. Our dedication to innovation, customer satisfaction, and sustainability has been at the heart of our journey.
          </p>

          <p>
            We believe in empowering communities, supporting artisans, and using technology to bridge gaps. Every milestone we've achieved has been possible because of our amazing team and our loyal customers.
          </p>

          <p>
            As we move forward, we remain committed to our values and continue striving to bring you the best ethnic shopping experience possible.
          </p>
        </div>

        <div className="mt-12 text-center">
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            Thank you for being a part of our story.
          </h3>
          <p className="text-gray-600">— The Kalakari Team</p>
        </div>
      </div>
    </div>
  );
};

export default History;
