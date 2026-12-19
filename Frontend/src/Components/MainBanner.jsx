import React from "react";
import Slider from "react-slick";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import B1 from "/src/assets/MainBanner/Banner1.webp";
import B2 from "/src/assets/MainBanner/Banner2.webp";
import B3 from "/src/assets/MainBanner/Banner3.webp";
import B4 from "/src/assets/MainBanner/Banner4.webp";
import B5 from "/src/assets/MainBanner/Banner5.jpg";
import B6 from "/src/assets/MainBanner/Banner6.webp";
import B7 from "/src/assets/MainBanner/Banner7.webp";
import B8 from "/src/assets/MainBanner/Banner8.webp";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Left Arrow Component
const PrevArrow = ({ onClick }) => {
  return (
    <button
      className="absolute top-1/2 left-2 z-10 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-1 sm:p-2 rounded-full"
      onClick={onClick}
    >
      <FaChevronLeft className="text-sm sm:text-xl" />
    </button>
  );
};

// Right Arrow Component
const NextArrow = ({ onClick }) => {
  return (
    <button
      className="absolute top-1/2 right-2 z-2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white sm:p-2 sm:rounded-full  p-1 rounded-full"
      onClick={onClick}
    >
      <FaChevronRight className="text-sm sm:text-xl" />
    </button>
  );
};

const MainBanner = () => {
  const settings = {          
    infinite: true,       
    speed: 500,          
    slidesToShow: 1,      
    slidesToScroll: 1,    
    autoplay: true,       
    autoplaySpeed: 3000,  
    arrows: true,        
    prevArrow: <PrevArrow />, 
    nextArrow: <NextArrow /> 
  };

  return (
    <>
    <div className="w-full overflow-hidden relative"> {/* Ensures no overflow */}
      <Slider {...settings} className="w-full">
        {[B1, B2, B3, B4, B5].map((src, index) => (
          <div key={index} className="w-full">
            <img src={src} alt={`Banner ${index + 1}`} className="w-full h-auto object-cover" />
          </div>
        ))}
      </Slider>
    </div>
    <div className="flex justify-center gap-1 sm:py-14 pt-5 pb-5 flex-wrap">
        <div><img src={B6} alt="" className="w-full sm:h-80 h-30" /></div>
        <div><img src={B7} alt="" className="w-full sm:h-80 h-30"/></div>
    </div>
    <div>
        <img src={B8} alt="" className="w-full h-auto"/>
    </div>
    
    </>
  );
};

export default MainBanner;
