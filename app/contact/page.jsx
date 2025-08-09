"use client";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";

export default function ContactSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16 relative mt-28">
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-[Monterch_Serif] font-bold text-[#88181C]">
          Contact Us
        </h2>
        <p className="text-[#4A0E10] font-[Open_Sans] max-w-2xl mx-auto mt-2">
          Feel free to reach out to us or send a direct message below.
        </p>
      </div>

      {/* Grid */}
      <div className="grid md:grid-cols-2 gap-10">
        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-2xl hover:scale-[1.01] transition-all duration-300 p-8 border border-[#A55155]/20">
          <h3 className="text-2xl font-[Rubik] font-semibold text-[#88181C] mb-6 text-center">
            Send Us a Message
          </h3>
          <form className="space-y-6">
            {/* Name Fields */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-[Open_Sans] font-medium text-[#4A0E10] mb-1">
                  First Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your first name"
                  className="w-full px-4 py-2 border border-[#A55155]/30 rounded-md focus:outline-none focus:ring-2 focus:ring-[#88181C] transition"
                />
              </div>
              <div>
                <label className="block text-sm font-[Open_Sans] font-medium text-[#4A0E10] mb-1">
                  Last Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your last name"
                  className="w-full px-4 py-2 border border-[#A55155]/30 rounded-md focus:outline-none focus:ring-2 focus:ring-[#88181C] transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-[Open_Sans] font-medium text-[#4A0E10] mb-1">
                Phone Number
              </label>
              <input
                type="tel"
                placeholder="Enter your phone number"
                className="w-full px-4 py-2 border border-[#A55155]/30 rounded-md focus:outline-none focus:ring-2 focus:ring-[#88181C] transition"
              />
            </div>

            <div>
              <label className="block text-sm font-[Open_Sans] font-medium text-[#4A0E10] mb-1">
                Email Address
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-2 border border-[#A55155]/30 rounded-md focus:outline-none focus:ring-2 focus:ring-[#88181C] transition"
              />
            </div>

            <div>
              <label className="block text-sm font-[Open_Sans] font-medium text-[#4A0E10] mb-1">
                Subject
              </label>
              <input
                type="text"
                placeholder="Subject of your message"
                className="w-full px-4 py-2 border border-[#A55155]/30 rounded-md focus:outline-none focus:ring-2 focus:ring-[#88181C] transition"
              />
            </div>

            <div>
              <label className="block text-sm font-[Open_Sans] font-medium text-[#4A0E10] mb-1">
                Message
              </label>
              <textarea
                rows="5"
                placeholder="Type your message here..."
                className="w-full px-4 py-2 border border-[#A55155]/30 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-[#88181C] transition"
              ></textarea>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#88181C] to-[#A55155] text-white py-3 px-6 rounded-lg font-[Rubik] font-semibold shadow-lg hover:from-[#A55155] hover:to-[#88181C] hover:shadow-[#A55155]/40 hover:scale-[1.03] transition-all duration-300"
            >
              <Send size={18} />
              Send Message
            </button>
          </form>
        </div>

        {/* Contact Info Cards */}
        <div className="space-y-6">
          {[
            {
              icon: <Phone className="text-[#88181C] mt-1" />,
              title: "Phone Numbers",
              content: [
                "+92 300 1234567",
                "+92 301 7654321",
                "+92 345 1112233",
              ],
            },
            {
              icon: <Mail className="text-[#88181C] mt-1" />,
              title: "Email",
              content: ["info@jamia-karimia.org"],
            },
            {
              icon: <MapPin className="text-[#88181C] mt-1" />,
              title: "Head Office",
              content: [
                "Main Boulevard, Jamia Karimia Campus, Lahore, Pakistan",
              ],
            },
            {
              icon: <Clock className="text-[#88181C] mt-1" />,
              title: "Office Hours",
              content: ["Mon - Fri: 9 AM – 5 PM", "Sat - Sun: Closed"],
            },
          ].map((card, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-xl shadow-md border border-[#A55155]/20 hover:shadow-lg hover:scale-[1.01] transition-all duration-300 group"
            >
              <div className="flex items-start gap-4">
                {card.icon}
                <div>
                  <h4 className="text-lg font-[Rubik] font-semibold text-[#88181C] mb-1 group-hover:text-[#A55155] transition duration-300">
                    {card.title}
                  </h4>
                  {card.content.map((text, i) => (
                    <p
                      key={i}
                      className="text-[#4A0E10]/80 font-[Open_Sans] text-sm"
                    >
                      {text}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
