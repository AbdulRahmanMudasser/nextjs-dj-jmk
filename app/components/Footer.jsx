import { Mail, MapPin, Phone } from 'lucide-react';
import { FaFacebookF, FaTwitter, FaYoutube, FaInstagram } from 'react-icons/fa';
import Image from 'next/image';
export default function Footer() {
  return (
    <footer className="bg-[#135b3d] text-white text-sm">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
        {/* Column 1 - About */}
        <div>
            <div className="flex items-center gap-4">
                    <Image
                      src="/logo.png" // Replace with your actual logo path
                      alt="JMK Logo"
                      width={50}
                      height={50}
                    />
                    <div className="flex flex-col leading-tight">
                      <span className="text-md font-bold text-white">
                        Jamia Muhamdia Karimia
                      </span>
                      <span className="text-sm text-bold text-white font-serif">
                        جامعہ محمدیہ کریمیہ
                      </span>
                    </div>
                  </div>
          <p className="mt-2 leading-relaxed text-gray-200">
            Excellence in Islamic education since 1985. Nurturing scholars and leaders across Pakistan through
            comprehensive Islamic and modern education.
          </p>

          <div className="mt-4 space-y-2 text-gray-300">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-yellow-400" />
              <span>Main Campus, Karachi, Pakistan</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-yellow-400" />
              <span>+92-21-XXXXXXX</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-yellow-400" />
              <span>info@jamiamuhammadi.edu.pk</span>
            </div>
          </div>
        </div>

        {/* Column 2 - Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Quick Links</h3>
          <ul className="space-y-2 text-gray-200">
            <li>About Us</li>
            <li>Academic Programs</li>
            <li>Admissions</li>
            <li>Campus Life</li>
            <li>News & Events</li>
            <li>Alumni</li>
          </ul>
        </div>

        {/* Column 3 - Academic Programs */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Academic Programs</h3>
          <ul className="space-y-2 text-gray-200">
            <li>Dars-e-Nizami</li>
            <li>Modern Education</li>
            <li>Teacher Training</li>
            <li>Online Courses</li>
            <li>Research Programs</li>
            <li>Continuing Education</li>
          </ul>
        </div>

        {/* Column 4 - Campuses + Social */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Our Campuses</h3>
          <ul className="space-y-2 text-gray-200 mb-4">
            <li>Karachi Campus</li>
            <li>Lahore Campus</li>
            <li>Islamabad Campus</li>
            <li>All Campuses</li>
          </ul>

          <h4 className="text-md font-semibold mb-1">Follow Us</h4>
          <div className="flex items-center gap-3 text-gray-100">
            <FaFacebookF className="bg-white/10 p-2 rounded-md w-8 h-8 hover:bg-white/20 transition" />
            <FaTwitter className="bg-white/10 p-2 rounded-md w-8 h-8 hover:bg-white/20 transition" />
            <FaYoutube className="bg-white/10 p-2 rounded-md w-8 h-8 hover:bg-white/20 transition" />
            <FaInstagram className="bg-white/10 p-2 rounded-md w-8 h-8 hover:bg-white/20 transition" />
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-white/20" />

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center text-gray-300">
        <p>© 2025 Jamia Muhammadi Karimia. All rights reserved.</p>
        <div className="flex gap-4 mt-2 sm:mt-0">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms of Service</a>
          <a href="#" className="hover:text-white">Student Portal</a>
        </div>
      </div>
    </footer>
  );
}
