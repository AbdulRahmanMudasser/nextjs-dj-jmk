"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ChevronDown, Mail, Phone, MapPin } from "lucide-react";
import { FaYoutube, FaLinkedin, FaInstagram } from "react-icons/fa";
import Link from "next/link";

const menuItems = [
  { label: "About Us", path: "/aboutUs" },
  { label: "Institutions", links: ["Jamia Schools", "Madrasa", "Library"] },
  {
    label: "Curriculum",
    links: ["Islamic Studies", "Matric", "Dars-e-Nizami"],
  },
  { label: "Media", links: ["Gallery", "Videos", "Events"] },
  { label: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [topBarVisible, setTopBarVisible] = useState(true);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 50);
      setTopBarVisible(!(currentScrollY > lastScrollY && currentScrollY > 50));
      lastScrollY = currentScrollY;
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Top Bar */}
      <div
        className={`bg-[#4A0E10]  text-white font-[Open_Sans] text-xs sm:text-sm font-medium px-4 py-3 border-b border-white/10 transition-all duration-500 ease-in-out ${
          topBarVisible
            ? "translate-y-0 opacity-100"
            : "-translate-y-full opacity-0"
        } fixed top-0 left-0 w-full z-[1000]`}
      >
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 md:gap-12">
          {/* Left: Contact Info */}
          <div className="flex flex-wrap justify-center md:justify-start items-center gap-x-6 gap-y-1">
            <div className="flex items-center gap-2 hover:text-[#FFDADA] transition-colors duration-300">
              <Mail className="w-4 h-4 text-white group-hover:text-[#FFDADA] transition-colors duration-300" />
              <span>info@jmk.edu.pk</span>
            </div>
            <div className="flex items-center gap-2 hover:text-[#FFDADA] transition-colors duration-300">
              <Phone className="w-4 h-4 text-white group-hover:text-[#FFDADA] transition-colors duration-300" />
              <span>+92 300 1234567</span>
            </div>
            <div className="hidden md:flex items-center gap-2 hover:text-[#FFDADA] transition-colors duration-300">
              <MapPin className="w-4 h-4 text-white group-hover:text-[#FFDADA] transition-colors duration-300" />
              <span>Lahore, Pakistan</span>
            </div>
          </div>

          {/* Right: Social Icons */}
          <div className="hidden md:flex gap-4 items-center">
            <a
              href="https://youtube.com"
              target="_blank"
              className="text-white hover:text-[#FFDADA] transition-all duration-300 transform hover:scale-110"
            >
              <FaYoutube className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              className="text-white hover:text-[#FFDADA] transition-all duration-300 transform hover:scale-110"
            >
              <FaLinkedin className="w-5 h-5" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              className="text-white hover:text-[#FFDADA] transition-all duration-300 transform hover:scale-110"
            >
              <FaInstagram className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      {/* Navbar */}
      <header
        className={`mt-[-15px] fixed left-0 w-full z-[999] transition-all duration-300 pt-2 backdrop-blur bg-gradient-to-r from-white/20 to-[#232835] shadow-md ${
          topBarVisible ? "top-12" : "top-0"
        } ${
          scrolled
            ? "backdrop-blur bg-gradient-to-r from-white/20 to-[#232835] shadow-md"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl  mx-auto flex justify-between items-center px-4 py-3">
          {/* Logo + Brand */}
          <div className="flex items-center gap-4">
            <Image
              src="/JMK Logo.svg"
              alt="JMK Logo"
              width={50}
              height={50}
              className="rounded-full border-2 border-[#88181C]/30 shadow-md"
            />
            <div className="flex flex-col leading-tight py-1">
              <span className="text-[20px] font-[Monterch_Serif] font-bold text-white">
                Jamia Muhamdia Karimia
              </span>
              <span className="text-2xl font-[Monterch_Serif]  text-[#97020B] font-bold mx-auto">
                جامعہ محمدیہ کریمیہ
              </span>
            </div>
          </div>

          {/* Menu */}
          <nav className="hidden md:flex items-center gap-6 text-lg font-[Rubik] font-medium text-white">
            {menuItems.map((item, idx) => (
              <div key={idx} className="relative">
                {item.links ? (
                  <>
                    <button
                      type="button"
                      className="flex items-center gap-1 hover:text-[#97020B] transition-colors duration-300 cursor-pointer"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveDropdown((prev) =>
                          prev === idx ? null : idx
                        );
                      }}
                    >
                      {item.label}
                      <ChevronDown className="w-4 h-4 transition-transform duration-300" />
                    </button>

                    {/* Dropdown */}
                    {activeDropdown === idx && (
                      <div className="absolute top-full left-0 mt-2 w-44 bg-white text-[#0F172A] shadow-lg border border-[#97020B]/40 rounded-md py-2 z-50 font-[Open_Sans] animate-fadeIn">
                        {item.links.map((link, subIdx) => (
                          <Link
                            key={subIdx}
                            href={
                              link.toLowerCase() === "contact"
                                ? "/contact"
                                : `/page/${link
                                    .toLowerCase()
                                    .replace(/\s+/g, "-")}`
                            }
                            className="block px-4 py-1.5 hover:bg-[#97020B]/10 hover:text-[#97020B] transition-colors duration-300"
                            onClick={() => setActiveDropdown(null)}
                          >
                            {link}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  // Regular link like "Contact"
                  <Link
                    href={item.path}
                    className="hover:text-[#97020B] transition-colors duration-300"
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}

            {/* Apply Now Button */}
            <a
              href="#"
              className="ml-4 bg-gradient-to-r from-[#88181C] to-[#210809] text-white px-4 py-2 rounded-md hover:from-[#97020B]  transition-all duration-300 font-bold shadow-md"
            >
              Apply Now
            </a>
          </nav>
        </div>
      </header>
    </>
  );
}

// Main headings / titles (brand name) → Monterch Serif

// Subheadings (menu items) → Rubik / Montserrat with varied weights

// Body text (contact info) → Open Sans..
// Use White Color as bg
// with this color 88181c
//  of Text on it..#4AOE10..Use this Color as text
// color on white bg and
//  also as bg of card if any,,#97020B
//  Use this Color as bg
// of cards of courses,
//  vision and mission if any#A55155
//  Use this Color as text
// color on white bg and
//  also as bg of card if any#88181C..digest this alwayt for fonts family..and color scheme
