import React from "react";
import { assets } from "../../assets/assets";

const Footer = () => {
  return (
    <div>
      <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm">
        <div>
          <img className="mb-5 w-32" src={assets.logo} alt="" />
          <p className="w-full md:w-2/3 text-gray-600">
            Stay ahead with fresh styles, bold designs, and everyday comfort.
            Our store is all about keeping your wardrobe updated with the latest
            fashion trends that match your vibe and personality.
          </p>
        </div>
        <div>
            <p className="text-xl font-medium mb-5">COMPANY</p>
            <ul className="flex flex-col gap-1 text-gray-600">
                <li>Home</li>
                <li>Delivery</li>
                <li>About us</li>
                <li>Privacy policy</li>
            </ul>
        </div>
        <div>
            <p className="text-xl font-medium mb-5">GET IN TOUCH</p>
            <ul className="flex flex-col gap-1 text-gray-600">
                <li><span className="font-semibold text-gray-800">Address:</span> 123 Main Street, City, Country</li>
                <li><span className="font-semibold text-gray-800">Phone no:</span> +1 123-456-7890</li>
                <li> <span className="font-semibold text-gray-800">Email:</span> contactforever@gmail.com</li>
            </ul>
        </div>
      </div>
      <div>
        <hr /> 
          <p className="text-sm text-center py-5 text-gray-800">Copyright 2026@ Forever.com .All rights reserved.</p>
      </div>
 </div>
  );
};

export default Footer;
