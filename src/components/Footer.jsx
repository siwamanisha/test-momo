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
    <footer className="bg-gray-100 text-gray-600 pt-10 pb-6">
      <div className="max-w-7xl mx-auto px-6">
        {/* Top Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {/* Logo + Description */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img
                src="/src/assets/momo-logo.png"
                alt="Momos Logo"
                className="w-8 h-8"
              />
              <h2 className="text-xl font-semibold text-teal-700">momos</h2>
            </div>
            <p className="text-sm leading-relaxed text-gray-500">
              Momos is an online platform offering 20+ delicious momo varieties.
              Explore our menu, place orders easily, and enjoy freshly made
              momos delivered with quality and flavor. Simple, fast, and tasty!
            </p>
          </div>

          {/* Empty column for spacing - removed for mobile */}
          <div className="hidden md:block"></div>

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
            <div className="flex flex-wrap gap-3">
              <a
                href="https://www.facebook.com/manishasiwa.75"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center bg-gray-300 rounded-full hover:bg-teal-600 hover:text-white cursor-pointer transition"
              >
                <FaFacebookF size={14} />
              </a>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center bg-gray-300 rounded-full hover:bg-teal-600 hover:text-white cursor-pointer transition"
              >
                <FaLinkedinIn size={14} />
              </a>

              <a
                href="https://www.instagram.com/si.ahsinam/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center bg-gray-300 rounded-full hover:bg-teal-600 hover:text-white cursor-pointer transition"
              >
                <FaInstagram size={14} />
              </a>
              <a
                href="https://www.tiktok.com/@maneeshasiwa220"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center bg-gray-300 rounded-full hover:bg-teal-600 hover:text-white cursor-pointer transition"
              >
                <FaTiktok size={14} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-300 my-6"></div>

        {/* Bottom Section */}
        <div className="text-center text-sm text-gray-500">
          Copyright © 2026 Everest Momo Pvt Ltd. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
