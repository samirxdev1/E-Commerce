import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";
import { FaRegCircleCheck } from "react-icons/fa6";


const Footer = () => {
  return (
    <footer className="grid grid-cols-1 md:grid-cols-3 items-start bg-black text-white shadow-[20px_20px_30px_rgba(0,0,0,0.12)] px-8 py-10 md:px-16 gap-8">
  <div className="col">
    <h4 className="text-sm pb-5">Contact</h4>
    <p className="text-[13px] mb-2">
      <strong>Email:</strong> sportzy1780@gmail.com
    </p>
    <p className="text-[13px] mb-2">
      <strong>Mobile:</strong> 1234567890
    </p>
  </div>

  <div className="follow flex flex-col items-center text-center">
    <h4 className="text-sm pb-5">
      <strong>Follow Us On:</strong>
    </h4>
    <div className="flex gap-3">
      <FaFacebookF className="cursor-pointer hover:text-[#088178]" />
      <FaTwitter className="cursor-pointer hover:text-[#088178]" />
      <FaInstagram className="cursor-pointer hover:text-[#088178]" />
      <FaYoutube className="cursor-pointer hover:text-[#088178]" />
    </div>
  </div>

  <div className="links flex flex-col items-start md:items-end">
    <h4 className="text-sm pb-5">
      <strong>Quick Links</strong>
    </h4>
    <a href="/" className="text-[13px] text-white mb-2 hover:text-[#088178] no-underline">Home</a>
    <a href="/shop" className="text-[13px] text-white mb-2 hover:text-[#088178] no-underline">Shop</a>
    <a href="/about" className="text-[13px] text-white mb-2 hover:text-[#088178] no-underline">About</a>
    <a href="/contact" className="text-[13px] text-white mb-2 hover:text-[#088178] no-underline">Contact</a>
  </div>

  <div className="copy w-full text-center col-span-1 md:col-span-3">
    <p className="text-[13px]">
      <FaRegCircleCheck className="inline mr-1" /> ALL rights reserved by SportZY
    </p>
  </div>
</footer>
  );
};

export default Footer;