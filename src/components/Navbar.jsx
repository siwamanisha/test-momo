import React, { useState } from "react";
import {
  FaFacebookF,
  FaTiktok,
  FaInstagram,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { NavLink } from "react-router-dom";
import momoLogo from "../assets/momo-logo.png";
import { useAuth0 } from "@auth0/auth0-react";

const Navbar = () => {
  const { isAuthenticated, logout } = useAuth0();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="w-full bg-white shadow-md fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex justify-between items-center h-16">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <img
            src={momoLogo}
            alt="Momos Logo"
            className="h-12 w-auto object-contain"
          />
          <span className="text-xl font-bold text-green-600">momos</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-4 text-[#6B7888]">
          <NavLink className="py-2 px-3" to="/about">
            About Us
          </NavLink>
          <NavLink className="py-2 px-3" to="/menu">
            Our Menu
          </NavLink>
          <NavLink className="py-2 px-3" to="/services">
            Our Services
          </NavLink>
          <NavLink className="py-2 px-3" to="/allergy-advice">
            Allergy Advice
          </NavLink>
          <NavLink className="py-2 px-3" to="/cart">
            Cart
          </NavLink>
          <NavLink className="py-2 px-3" to="/profile">
            Profile
          </NavLink>
        </div>

        {/* Social Icons - desktop */}
        <div className="hidden md:flex items-center gap-2">
          <div className="w-9 h-9 flex items-center justify-center bg-gray-300 rounded-full hover:bg-teal-600 hover:text-white cursor-pointer transition">
            <FaFacebookF size={14} />
          </div>
          <div className="w-9 h-9 flex items-center justify-center bg-gray-300 rounded-full hover:bg-teal-600 hover:text-white cursor-pointer transition">
            <FaTiktok size={14} />
          </div>
          <div className="w-9 h-9 flex items-center justify-center bg-gray-300 rounded-full hover:bg-teal-600 hover:text-white cursor-pointer transition">
            <FaInstagram size={14} />
          </div>
        </div>

        {/* Contact/Login buttons */}
        <div className="hidden md:flex items-center gap-2">
          <NavLink
            to="/contact"
            className="py-2 px-6 rounded-full bg-[#D95103] text-white font-semibold"
          >
            Contact Us
          </NavLink>
          {isAuthenticated ? (
            <button
              onClick={() =>
                logout({ logoutParams: { returnTo: window.location.origin } })
              }
              className="py-2 px-6 rounded-lg bg-[#D95103] text-white font-semibold"
            >
              Log Out
            </button>
          ) : (
            <NavLink className="py-2 px-3" to="/login">
              Login
            </NavLink>
          )}
        </div>

        {/* Hamburger - Mobile */}
        <div className="md:hidden flex items-center">
          <button onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-md">
          <div className="flex flex-col gap-3 px-4 py-4 text-[#6B7888]">
            <NavLink onClick={() => setMenuOpen(false)} to="/about">
              About Us
            </NavLink>
            <NavLink onClick={() => setMenuOpen(false)} to="/menu">
              Our Menu
            </NavLink>
            <NavLink onClick={() => setMenuOpen(false)} to="/services">
              Our Services
            </NavLink>
            <NavLink onClick={() => setMenuOpen(false)} to="/allergy-advice">
              Allergy Advice
            </NavLink>
            <NavLink onClick={() => setMenuOpen(false)} to="/cart">
              Cart
            </NavLink>
            <NavLink onClick={() => setMenuOpen(false)} to="/profile">
              Profile
            </NavLink>

            {/* Social Icons */}
            <div className="flex gap-2 mt-2">
              <FaFacebookF size={18} className="cursor-pointer" />
              <FaTiktok size={18} className="cursor-pointer" />
              <FaInstagram size={18} className="cursor-pointer" />
            </div>

            <NavLink
              onClick={() => setMenuOpen(false)}
              to="/contact"
              className="py-2 px-4 mt-2 rounded-full bg-[#D95103] text-white font-semibold text-center"
            >
              Contact Us
            </NavLink>
            {isAuthenticated ? (
              <button
                onClick={() => {
                  logout({
                    logoutParams: { returnTo: window.location.origin },
                  });
                  setMenuOpen(false);
                }}
                className="py-2 px-4 mt-2 rounded-lg bg-[#D95103] text-white font-semibold w-full"
              >
                Log Out
              </button>
            ) : (
              <NavLink
                onClick={() => setMenuOpen(false)}
                className="py-2 px-4 mt-2 rounded-lg bg-gray-200 text-black font-semibold w-full text-center"
                to="/login"
              >
                Login
              </NavLink>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
