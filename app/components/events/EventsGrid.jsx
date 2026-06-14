import React from "react";
import { motion } from "framer-motion";
import { Calendar, MapPin, ArrowRight } from "lucide-react";

const EventsGrid = ({ events, onEventClick }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  if (events.length === 0) {
    return (
      <motion.div
        className="text-center py-16"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-6xl mb-4">📅</div>
        <h3 className="text-2xl font-semibold text-gray-900 mb-2">
          No Events Found
        </h3>
        <p className="text-gray-500">
          We couldn't find any events in this category. Check back soon for
          updates!
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {events.map((event, index) => (
        <motion.div
          key={event.id}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: index * 0.1 }}
          whileHover={{ y: -5 }}
          className="bg-white rounded-xl shadow-md overflow-hidden cursor-pointer hover:shadow-lg transition-all duration-300 group"
          onClick={() => onEventClick(event)}
        >
          {/* Image */}
          <div className="relative overflow-hidden">
            <motion.img
              src={event.image}
              alt={event.title}
              className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute top-4 right-4 bg-white/80 text-gray-800 px-3 py-1 rounded-full text-xs font-medium shadow">
              {event.category}
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3 line-clamp-2 group-hover:text-indigo-600 transition-colors">
              {event.title}
            </h3>

            <div className="flex items-center text-gray-500 mb-3">
              <Calendar className="w-4 h-4 mr-2 text-indigo-500" />
              <span className="text-sm">{formatDate(event.date)}</span>
            </div>

            <p className="text-gray-500 text-sm line-clamp-3 leading-relaxed">
              {event.description}
            </p>
          </div>

          {/* Footer */}
          <div className="p-6 pt-0">
            <button className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium border border-gray-300 rounded-lg text-gray-700 bg-white transition-all duration-300 hover:bg-indigo-600 hover:text-white">
              Learn More
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default EventsGrid;
