import React from "react";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaTwitter,
  FaYoutube,
  FaInstagram,
  FaTiktok,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-100 text-gray-600 pt-14 pb-6">
      <div className="max-w-7xl mx-auto px-6">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Logo + Description */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">
                <img
                  src="/src/assets/momo-logo.png"
                  alt="Momos Logo"
                  className="w-8 h-8"
                />
              </span>
              <h2 className="text-xl font-semibold text-teal-700">momos</h2>
            </div>
            <p className="text-sm leading-relaxed text-gray-500">
              Lorem ipsum dolor sit amet consectetur. Elit sem tempor egestas
              molestie. Volutpat quis egestas porttitor turpis sit in. Lorem
              nunc nullam morbi urna amet suspendisse nullam ac vivamus.
            </p>
          </div>

          {/* Empty column for spacing (like image layout) */}
          <div></div>

          {/* Momos Links */}
          <div>
            <h3 className="text-lg font-semibold text-teal-700 mb-4">momos</h3>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-teal-600 cursor-pointer">About Us</li>
              <li className="hover:text-teal-600 cursor-pointer">Our Menu</li>
              <li className="hover:text-teal-600 cursor-pointer">
                Our Services
              </li>
              <li className="hover:text-teal-600 cursor-pointer">Contact Us</li>
            </ul>
          </div>

          {/* Legals + Social */}
          <div>
            <h3 className="text-lg font-semibold text-teal-700 mb-4">Legals</h3>
            <ul className="space-y-2 text-sm mb-6">
              <li className="hover:text-teal-600 cursor-pointer">
                Terms & Conditions
              </li>
              <li className="hover:text-teal-600 cursor-pointer">
                Privacy Policy
              </li>
              <li className="hover:text-teal-600 cursor-pointer">Support</li>
            </ul>

            <h3 className="text-lg font-semibold text-teal-700 mb-4">
              Follow Us
            </h3>
            <div className="flex gap-3">
              <div className="w-9 h-9 flex items-center justify-center bg-gray-300 rounded-full hover:bg-teal-600 hover:text-white cursor-pointer transition">
                <FaFacebookF size={14} />
              </div>
              <div className="w-9 h-9 flex items-center justify-center bg-gray-300 rounded-full hover:bg-teal-600 hover:text-white cursor-pointer transition">
                <FaLinkedinIn size={14} />
              </div>
              <div className="w-9 h-9 flex items-center justify-center bg-gray-300 rounded-full hover:bg-teal-600 hover:text-white cursor-pointer transition">
                <FaTwitter size={14} />
              </div>
              <div className="w-9 h-9 flex items-center justify-center bg-gray-300 rounded-full hover:bg-teal-600 hover:text-white cursor-pointer transition">
                <FaYoutube size={14} />
              </div>
              <div className="w-9 h-9 flex items-center justify-center bg-gray-300 rounded-full hover:bg-teal-600 hover:text-white cursor-pointer transition">
                <FaInstagram size={14} />
              </div>
              <div className="w-9 h-9 flex items-center justify-center bg-gray-300 rounded-full hover:bg-teal-600 hover:text-white cursor-pointer transition">
                <FaTiktok size={14} />
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-300 my-8"></div>

        {/* Bottom Section */}
        <div className="text-center text-sm text-gray-500">
          Copyright © 2023 Everest Momo Pvt Ltd. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
