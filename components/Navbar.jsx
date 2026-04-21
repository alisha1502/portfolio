// components/Navbar.jsx
"use client"

import { useState, useEffect } from "react";
import { personalInfo } from "@/data/portfolio";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300
      ${scrolled
        ? "bg-white/90 backdrop-blur-md shadow-md py-3"
        : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">

        {/* Logo */}
        <a
        
          href="#hero"
          className="text-xl font-bold text-gray-900 hover:text-blue-600 transition-colors"
        >
          {personalInfo.name.split(" ")[0]}
          <span className="text-blue-600">.</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-gray-600 hover:text-blue-600 transition-colors text-sm font-medium"
            >
              {link.label}
            </a>
          ))}
          <a
          
            href={`mailto:${personalInfo.email}`}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
          >
            Hire Me
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-700"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t px-6 py-4 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <a
            
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-gray-600 hover:text-blue-600 transition-colors font-medium"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}