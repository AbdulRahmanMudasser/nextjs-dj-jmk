'use client';

import { Mail, Phone, MapPin } from 'lucide-react';
import { FaYoutube, FaLinkedin, FaInstagram } from 'react-icons/fa';

const TopBar = () => {
  return (
    <div className="bg-emerald-700 text-white text-sm px-4 py-2">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Left Section */}
        <div className="flex flex-wrap gap-4 items-center">
          <div className="flex items-center gap-1">
            <Mail className="w-4 h-4" />
            <span>info@jmk.edu.pk</span>
          </div>
          <div className="flex items-center gap-1">
            <Phone className="w-4 h-4" />
            <span>+92 300 1234567</span>
          </div>
          <div className="flex items-center gap-1">
            <MapPin className="w-4 h-4" />
            <span>Lahore, Pakistan</span>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex gap-3 items-center">
          <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">
            <FaYoutube className="w-4 h-4 hover:text-red-500 transition" />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
            <FaLinkedin className="w-4 h-4 hover:text-blue-400 transition" />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
            <FaInstagram className="w-4 h-4 hover:text-pink-400 transition" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
