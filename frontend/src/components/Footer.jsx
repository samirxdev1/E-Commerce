import React from "react";
import youtubeIcon from "../assets/youtube.svg";
import instagramIcon from "../assets/instagram.svg";
import facebookIcon from "../assets/facebook.svg";
import xIcon from "../assets/x.svg";

const Footer = () => {
  return (
    <footer className="bg-gray-200 py-10">
      <div className="max-w-6xl mx-auto flex justify-between px-10">


        <div>
          <p className="text-xl font-semibold mb-4">
            Quick Links :<hr className="border-gray-400 mt-1"></hr>
          </p>

          <div className="flex flex-col gap-2">
            <a href="#profile" className="hover:underline">Profile</a>
            <a href="#cart" className="hover:underline">Cart</a>
            <a href="#wishlist" className="hover:underline">Wishlist</a>
            <a href="#products" className="hover:underline">Products</a>
          </div>
        </div>


        <div className="text-center">
          <p className="text-xl font-semibold mb-4">
            Follow Us On :<hr className="border-gray-400 mt-1"></hr>
          </p>

          <div className="flex gap-6 justify-center">
            <a href="https://youtube.com" target="_blank" rel="noreferrer">
              <img src={youtubeIcon} alt="YouTube" className="w-8 h-8 hover:scale-110 transition-transform" />
            </a>

            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              <img src={instagramIcon} alt="Instagram" className="w-8 h-8 hover:scale-110 transition-transform" />
            </a>

            <a href="https://facebook.com" target="_blank" rel="noreferrer">
              <img src={facebookIcon} alt="Facebook" className="w-8 h-8 hover:scale-110 transition-transform" />
            </a>

            <a href="https://x.com" target="_blank" rel="noreferrer">
              <img src={xIcon} alt="X" className="w-8 h-8 hover:scale-110 transition-transform" />
            </a>
          </div>
        </div>

        <div className="text-right">
          <p className="text-xl font-semibold mb-4">
            Contact Us On :<hr className="border-gray-400 mt-1"></hr>
          </p>

          <p>Email: abc123@gmail.com</p>
          <p>Mobile: 1234567890</p>
        </div>

      </div>

      <p className="text-xs text-gray-500 text-center mt-10">
        © All rights reserved by PrebuiltUI
      </p>
    </footer>
  )
}

export default Footer;