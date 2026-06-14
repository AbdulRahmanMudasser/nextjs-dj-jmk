"use client";

import { motion } from "framer-motion";
import {
  Calendar,
  MapPin,
  Users,
  Clock,
  X,
  ExternalLink,
  Mail,
} from "lucide-react";

export default function EventDetailsModal({ event, isOpen, onClose }) {
  if (!isOpen || !event) return null;

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatTime = () => "6:00 PM - 9:00 PM";

  return (
    <div className=" fixed mt-20 inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-2">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="bg-white rounded-xl overflow-hidden shadow-lg w-full max-w-2xl max-h-[85vh] flex flex-col"
      >
        {/* Image */}
        <div className="relative h-48 sm:h-56">
          <img
            src={event.image}
            alt={event.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <span className="absolute top-3 left-3 bg-[#88181C] text-white text-xs px-2 py-0.5 rounded-full">
            {event.category}
          </span>
          <button
            onClick={onClose}
            className="absolute top-3 right-3 bg-white/20 hover:bg-white/30 p-1.5 rounded-full text-white transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 overflow-y-auto text-sm sm:text-base">
          <h2 className="text-xl sm:text-2xl font-bold text-[#4A0E10] mb-4">
            {event.title}
          </h2>

          {/* Event Info */}
          <div className="grid sm:grid-cols-2 gap-4 mb-6 text-gray-700">
            <div className="space-y-2">
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-2 text-[#A55155]" />
                <span>{formatDate(event.date)}</span>
              </div>
              <div className="flex items-center">
                <Clock className="w-4 h-4 mr-2 text-[#A55155]" />
                <span>{formatTime()}</span>
              </div>
              <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-2 text-[#A55155]" />
                <span>JMK Campus Center</span>
              </div>
              <div className="flex items-center">
                <Users className="w-4 h-4 mr-2 text-[#A55155]" />
                <span>200+ attendees</span>
              </div>
            </div>

            {/* Actions */}
            <div>
              <h4 className="text-base font-semibold text-[#4A0E10] mb-2">
                Quick Actions
              </h4>
              <div className="space-y-2">
                <button className="w-full flex items-center justify-center gap-2 bg-[#88181C] hover:bg-[#A55155] text-white py-2 rounded-lg text-sm transition">
                  <ExternalLink className="w-4 h-4" />
                  Register
                </button>
                <button className="w-full flex items-center justify-center gap-2 border border-[#88181C] text-[#88181C] py-2 rounded-lg hover:bg-[#88181C] hover:text-white text-sm transition">
                  <Mail className="w-4 h-4" />
                  Contact
                </button>
              </div>
            </div>
          </div>

          {/* About */}
          <h4 className="text-lg font-semibold text-[#4A0E10] mb-2">
            About
          </h4>
          <p className="mb-4 text-gray-700 leading-relaxed">{event.details}</p>

          {/* Info Box */}
          <div className="bg-[#fef6f6] border border-[#A55155]/30 rounded-lg p-4">
            <h4 className="text-base font-semibold text-[#4A0E10] mb-1">
              Registration
            </h4>
            <p className="mb-3 text-gray-700 text-sm">
              Free for JMK students & community. Limited seats — register early!
            </p>
            <div className="flex flex-col sm:flex-row gap-2">
              <button className="flex-1 bg-[#88181C] hover:bg-[#A55155] text-white py-2 rounded-lg text-sm transition">
                Register Now
              </button>
              <button className="flex-1 border border-[#88181C] text-[#88181C] hover:bg-[#88181C] hover:text-white py-2 rounded-lg text-sm transition">
                Add to Calendar
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
