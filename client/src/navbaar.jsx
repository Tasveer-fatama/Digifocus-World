import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "/logo.png"; // Adjust path if needed

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("Home");

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Courses", href: "/courses" },
    { name: "Services", href: "/services" },
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className="bg-[#001F2B]/95 backdrop-blur-md shadow-lg border-b border-teal-900 fixed w-full z-50 font-[Poppins]">
      <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center cursor-pointer">
          <img
            src={logo}
            alt="Logo"
            className="h-24 w-auto md:h-14 object-contain transition-transform duration-300 hover:scale-105"
          />
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-6 text-white font-medium">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className={`relative px-4 py-2 rounded-lg transition-all duration-300 ${
                  activeLink === link.name
                    ? "text-[#00A6A6] font-semibold"
                    : "hover:text-[#F6A623]"
                }`}
                onClick={() => setActiveLink(link.name)}
              >
                {link.name}
                <span
                  className={`absolute bottom-0 left-0 w-0 h-0.5 bg-[#00A6A6] transition-all duration-300 ${
                    activeLink === link.name ? "w-full" : "group-hover:w-full"
                  }`}
                ></span>
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA Button */}
        <div className="hidden md:block">
          <button className="bg-[#00A6A6] text-white px-6 py-2 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 hover:bg-[#F6A623] hover:text-[#001F2B] border border-[#00A6A6]/30 shadow-lg hover:shadow-[#00A6A6]/30">
            Get Started
          </button>
        </div>

        {/* Hamburger Icon */}
        <button
          className="md:hidden text-white p-2 rounded-lg hover:bg-[#00334E]/80 transition-colors duration-200 border border-[#004B61]"
          onClick={() => setOpen(!open)}
        >
          {open ? (
            <X size={26} className="transition-transform duration-300 rotate-90" />
          ) : (
            <Menu size={26} className="transition-transform duration-300" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-[#001F2B]/95 backdrop-blur-md border-t border-teal-900 font-[Poppins] animate-slideDown">
          <ul className="py-2">
            {navLinks.map((link) => (
              <li key={link.name} className="border-b border-[#00334E] last:border-b-0">
                <a
                  href={link.href}
                  className={`block px-6 py-4 transition-all duration-300 font-medium ${
                    activeLink === link.name
                      ? "text-[#00A6A6] bg-[#00A6A6]/10 border-r-4 border-[#00A6A6]"
                      : "text-white hover:text-[#F6A623] hover:bg-[#002F43]"
                  }`}
                  onClick={() => {
                    setActiveLink(link.name);
                    setOpen(false);
                  }}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          {/* Mobile CTA Button */}
          <div className="px-6 py-4 border-t border-teal-900">
            <button className="w-full bg-[#00A6A6] text-white py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-[1.02] hover:bg-[#F6A623] hover:text-[#001F2B] active:scale-[0.98] border border-[#00A6A6]/30">
              Get Started
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
