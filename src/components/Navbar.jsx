import React from "react";

import { FaFacebookF, FaTiktok, FaInstagram } from "react-icons/fa";
import { NavLink } from "react-router-dom";

import momoLogo from "../assets/momo-logo.png";
import { useAuth0 } from "@auth0/auth0-react";

const Navbar = () => {
  const { isAuthenticated, logout } = useAuth0();
  return (
    <nav className="w-full px-10 py-4 flex justify-between items-center bg-white shadow-md">
      <div className="flex items-center gap-2 px-5 py-2 rounded-lg">
        <img
          src={momoLogo}
          alt="Momos Logo"
          className="h-12 w-auto object-contain"
        />
        <span className="text-xl font-bold text-green-600">momos</span>
      </div>
      <div className="text-[#6B7888]">
        <NavLink className="py-2 px-3 " to="/about">
          About Us
        </NavLink>
        <NavLink className="py-2 px-3 " to="/menu">
          Our Menu
        </NavLink>
        <NavLink className="py-2 px-3 " to="/services">
          Our Services
        </NavLink>
        <NavLink className="py-2 px-3 " to="/allergy-advice">
          Allergy Advice
        </NavLink>
        <NavLink className="py-2 px-3 " to="/cart">
          Cart
        </NavLink>
        <NavLink className="py-2 px-3 " to="/profile">
          Profile
        </NavLink>
      </div>

      {/* Social Icons */}
      <div className="flex gap-4 text-gray-600 text-lg">
        <FaFacebookF className="cursor-pointer hover:text-[#095a58] transition" />
        <FaTiktok className="cursor-pointer hover:text-[#095a58] transition" />
        <FaInstagram className="cursor-pointer hover:text-[#095a58] transition" />
      </div>

      <NavLink
        to="/contact"
        className="py-2 px-6 rounded-full bg-[#D95103] text-white font-semibold "
      >
        Contact Us
      </NavLink>
      {isAuthenticated ? (
        <button className="py-2 px-6 rounded-lg bg-[#D95103] text-white font-semibold   onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}">
          Log Out
        </button>
      ) : (
        <NavLink className="py-2 px-3 " to="/login">
          Login
        </NavLink>
      )}
    </nav>
  );
};

export default Navbar;
