import React from "react";
import { motion } from "framer-motion";
import { Calendar, ArrowRight } from "lucide-react";

export default function FeaturedEvent({ event, onEventClick }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  if (!event) return null;

  return (
    <section className="py-16 bg-gradient-to-b from-[#F8FAFC] via-white to-[#F1F5F9]">
      <div className="container mx-auto px-4">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-[Monterch_Serif] font-bold text-[#0F172A] mb-3">
            Featured <span className="text-[#88181C]">Event</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-xl mx-auto font-[Open_Sans]">
            Don’t miss our upcoming highlight event
          </p>
        </motion.div>

        {/* Card */}
        <motion.div
          className="max-w-6xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-[#A55155]/10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="grid md:grid-cols-2">
            {/* Image */}
            <motion.div
              className="relative h-64 md:h-100"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <img
                src={event.image}
                alt={event.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-5 left-5 bg-[#88181C] text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md">
                {event.category}
              </div>
            </motion.div>

            {/* Content */}
            <div className="p-10 flex flex-col justify-center bg-gradient-to-b from-white to-[#F8FAFC]">
              <motion.h3
                className="text-3xl md:text-4xl font-bold text-[#4A0E10] mb-4 font-[Rubik]"
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.2 }}
              >
                {event.title}
              </motion.h3>

              <motion.div
                className="flex items-center text-gray-600 mb-6 text-base font-[Open_Sans]"
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.25 }}
              >
                <Calendar className="w-5 h-5 mr-2 text-[#A55155]" />
                <span>{formatDate(event.date)}</span>
              </motion.div>

              <motion.p
                className="text-gray-700 text-base leading-relaxed mb-8 font-[Open_Sans]"
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.3 }}
              >
                {event.description}
              </motion.p>

              {/* Buttons */}
              <motion.div
                className="flex flex-col sm:flex-row gap-4"
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.35 }}
              >
                <button
                  onClick={() => onEventClick(event)}
                  className="px-8 py-3 text-white bg-gradient-to-r from-[#0F172A] to-[#4A0E10] hover:from-[#1E293B] hover:to-[#A55155] rounded-lg flex items-center justify-center font-medium transition-all shadow-md"
                >
                  View Details
                  <ArrowRight className="w-5 h-5 ml-2" />
                </button>

                <button className="px-8 py-3 border border-[#A55155] text-[#A55155] bg-white hover:bg-[#FDF2F2] rounded-lg font-medium transition-all">
                  Register Now
                </button>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
