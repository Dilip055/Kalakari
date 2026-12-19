import React from 'react';
import Marquee from "react-fast-marquee";

const TopMarquee = () => {
  return (
    <Marquee speed={50} gradient={false} className="bg-customBrown text-white py-1">
      <div className="flex gap-20 px-9 sm:text-sm text-xs">
        <span>UPTO 85% OFF + EXTRA 10% OFF ON PREPAID ORDERS</span>
        <span>UPTO 85% OFF + EXTRA 10% OFF ON PREPAID ORDERS</span>
        <span>UPTO 85% OFF + EXTRA 10% OFF ON PREPAID ORDERS</span>
        <span>UPTO 85% OFF + EXTRA 10% OFF ON PREPAID ORDERS</span>
      </div>
    </Marquee>
  );
};

export default TopMarquee;
