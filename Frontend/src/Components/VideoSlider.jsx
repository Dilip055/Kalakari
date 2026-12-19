import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination, Autoplay } from "swiper/modules";

const products = [
  {
    video: "https://cdn.shopify.com/videos/c/o/v/e16cd798ec314475bebbc5add669e246.mp4#t=0.1",
  },
  {
    video: "https://cdn.shopify.com/videos/c/o/v/103683ccd3ed465984176a40a01073b4.mp4#t=0.1",
  },
  {
    video: "https://cdn.shopify.com/videos/c/o/v/571735409c3645348bafdbb2351ebe66.mp4#t=0.1",
  },
  {
    video: "https://cdn.shopify.com/videos/c/o/v/2b4fc01626574de886fd13c20b22897e.mp4#t=0.1",
  },
  {
    video: "https://cdn.shopify.com/videos/c/o/v/718d40cd771842068570bc1dca9ce855.mp4#t=0.1",
  },
  {
    video: "https://cdn.shopify.com/videos/c/o/v/fdc147ae4f0d4a2cb0efaad700436a15.mp4#t=0.1",
  },
  {
    video: "https://cdn.shopify.com/videos/c/o/v/ac2945902b2c45d6b26d4bd114c1610f.mp4#t=0.1",
  },
  {
    video: "https://cdn.shopify.com/videos/c/o/v/53c9ec34d56c4415813390edf8f7ff35.mp4",
  },
  {
    video: "https://manyavar.scene7.com/is/content/manyavar/SB17128_422-WINE_201_05-06-2024-12-10-0x900-1500k"
  }
];

const VideoSlider = () => {
  return (
    <div className="container mx-auto px-4 py-10">
      <h2 className='text-customBrown text-center sm:text-2xl text-xl'>Watch our latest videos</h2>
      <Swiper
        modules={[Pagination, Autoplay]}
        loop={true}
        spaceBetween={20}
        slidesPerView={2}
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        breakpoints={{
          1024: { slidesPerView: 6 },
          768: { slidesPerView: 2 },
          480: { slidesPerView: 2 },
        }}
        className="pb-6"
      >
        {products.map((item, index) => (
          <SwiperSlide key={index}> {/* Adjust height */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden mt-6">
              <video className="w-full h-[320px] object-cover rounded-t-lg" muted loop autoPlay>
                <source src={item.video} type="video/mp4" />
              </video>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default VideoSlider;
