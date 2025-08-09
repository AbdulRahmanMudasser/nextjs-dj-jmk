import { Mail, MapPin, Phone } from "lucide-react";
import { FaFacebookF, FaTwitter, FaYoutube, FaInstagram } from "react-icons/fa";
import Image from "next/image";

export default function Footer() {
  return (
<footer className="bg-[#4A0E10] text-[#F8FAFC] text-sm font-[Open_Sans]">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
        {/* Column 1 - About */}
        <div>
          <div className="flex items-center gap-4 mb-3">
            <Image
              src="/JMK Logo.svg"
              alt="JMK Logo"
              width={50}
              height={50}
              className="rounded-full border border-white/20 shadow-sm"
            />
            <div className="leading-tight">
              <span className="text-lg font-[Monterch_Serif] font-bold text-gray-300">
                Jamia Muhamdia Karimia
              </span>
              <div className="text-[26px] font-[Monterch_Serif] font-bold text-white leading-snug">
                جامعہ محمدیہ کریمیہ
              </div>
            </div>
          </div>

          <p className="mt-2 leading-relaxed text-gray-300">
            Excellence in Islamic education since 1985. Nurturing scholars and
            leaders across Pakistan through comprehensive Islamic and modern
            education.
          </p>

          <div className="mt-7 space-y-2 text-gray-200">
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-white" />
              <span>Main Campus, Karachi, Pakistan</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-5 h-5 text-gray-200" />
              <span>+92-21-XXXXXXX</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-5 h-5 text-gray-200" />
              <span>info@jamiamuhammadi.edu.pk</span>
            </div>
          </div>
        </div>

        {/* Column 2 - Quick Links */}
        <div>
          <h3 className="text-lg font-[Rubik] font-semibold mb-3 text-[#F8FAFC]">
            Quick Links
          </h3>
          <ul className="space-y-2 text-gray-200 font-[Open_Sans]">
            {[
              "About Us",
              "Academic Programs",
              "Admissions",
              "Campus Life",
              "News & Events",
              "Alumni",
            ].map((text, i) => (
              <li key={i}>
                <a
                  href="#"
                  className="relative group inline-block hover:text-[#88181C] transition-colors duration-300"
                >
                  <span className="group-hover:underline underline-offset-4 decoration-[#A55155] transition-all">
                    {text}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3 - Academic Programs */}
        <div>
          <h3 className="text-lg font-[Rubik] font-semibold mb-3 text-[#F8FAFC]">
            Academic Programs
          </h3>
          <ul className="space-y-2 text-gray-200 font-[Open_Sans]">
            {[
              "Dars-e-Nizami",
              "Modern Education",
              "Teacher Training",
              "Online Courses",
              "Research Programs",
              "Continuing Education",
            ].map((program, i) => (
              <li key={i}>
                <a
                  href="#"
                  className="relative group inline-block hover:text-[#88181C] transition duration-300"
                >
                  <span className="group-hover:underline underline-offset-4 decoration-[#A55155] transition-all">
                    {program}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4 - Campuses and Social Media */}
        <div>
          <h3 className="text-lg font-[Rubik] font-semibold mb-3 text-[#F8FAFC]">
            Our Campuses
          </h3>
          <ul className="space-y-2 text-gray-200 mb-4 font-[Open_Sans]">
            {[
              "Karachi Campus",
              "Lahore Campus",
              "Islamabad Campus",
              "All Campuses",
            ].map((campus, i) => (
              <li key={i}>
                <a
                  href="#"
                  className="relative group inline-block hover:text-[#88181C] transition duration-300"
                >
                  <span className="group-hover:underline underline-offset-4 decoration-[#A55155] transition-all">
                    {campus}
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <h4 className="text-lg font-[Rubik] font-semibold mb-2 text-[#F8FAFC]">
            Follow Us
          </h4>
          <div className="flex items-center gap-3">
            {[FaFacebookF, FaTwitter, FaYoutube, FaInstagram].map(
              (Icon, idx) => (
                <Icon
                  key={idx}
                  className="w-8 h-8 p-2 rounded-md bg-white/10 text-white hover:bg-[#A55155] hover:text-white transform hover:scale-110 transition-all duration-300 cursor-pointer"
                />
              )
            )}
          </div>
        </div>
      </div>

      {/* Divider Line */}
      <div className="border-t border-white/10" />

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between text-gray-300 text-[10px] sm:text-sm space-y-2 sm:space-y-0 sm:space-x-6 text-center sm:text-left font-[Open_Sans]">
        <p className="text-gray-400">
          © 2025 Jamia Muhammdia Karimia. All rights reserved.
        </p>

        <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
          {["Privacy Policy", "Terms of Service", "Student Portal"].map(
            (item, i) => (
              <a
                key={i}
                href="#"
                className="hover:text-[#88181C] transition duration-300 ease-in-out hover:underline underline-offset-4"
              >
                {item}
              </a>
            )
          )}
        </div>
      </div>
    </footer>
  );
}
