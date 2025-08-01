"use client";

import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

const menuItems = [
  { label: "About Us", links: ["Mission", "Founder", "History"] },
  { label: "Institutions", links: ["Jamia Schools", "Madrasa", "Library"] },
  {
    label: "Curriculum",
    links: ["Islamic Studies", "Matric", "Dars-e-Nizami"],
  },
  { label: "Media", links: ["Gallery", "Videos", "Events"] },
  { label: "Contact", links: ["Email", "Phone", "Map"] },
];

export const Navbar = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-40 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo and Title */}
        <div className="flex items-center gap-4">
          <Image
            src="/logo.png" // Replace with your actual logo path
            alt="JMK Logo"
            width={50}
            height={50}
          />
          <div className="flex flex-col leading-tight">
            <span className="text-lg font-semibold text-emerald-700">
              Jamia Muhamdia Karimia
            </span>
            <span className="text-lg text-emerald-700 font-serif">
              جامعہ محمدیہ کریمیہ
            </span>
          </div>
        </div>

        {/* Menu Items */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-800">
          {menuItems.map((item, idx) => (
            <div
              key={idx}
              className="relative group"
              onMouseEnter={() => setActiveDropdown(idx)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="flex items-center gap-1 hover:text-emerald-700">
                {item.label}
                <ChevronDown className="w-4 h-4" />
              </button>
              {/* Dropdown */}
              {activeDropdown === idx && (
                <div className="absolute top-full left-0 mt-2 w-40 bg-white shadow-lg border rounded-md py-2 z-50">
                  {item.links.map((link, subIdx) => (
                    <a
                      key={subIdx}
                      href="#"
                      className="block px-4 py-1.5 text-gray-700 hover:bg-emerald-50 hover:text-emerald-700"
                    >
                      {link}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* Apply Now Button */}
          <a
            href="#"
            className="ml-4 bg-emerald-700 text-white px-4 py-2 rounded-md hover:bg-emerald-800 transition"
          >
            Apply Now
          </a>
        </div>
      </div>
    </nav>
  );
};

