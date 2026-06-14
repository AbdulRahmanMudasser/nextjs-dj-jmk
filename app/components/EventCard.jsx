import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';

const EventCard = ({ event, onClick, index = 0 }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'long', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="h-full"
    >
      <div 
        className="h-full overflow-hidden bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer border border-gray-200"
        onClick={() => onClick(event)}
      >
        {/* Image */}
        <div className="relative overflow-hidden">
          <motion.img 
            src={event.image} 
            alt={event.title}
            className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
            whileHover={{ scale: 1.05 }}
          />
          {/* Badge */}
          <div className="absolute top-4 right-4">
            <span className="inline-block px-3 py-1 text-sm font-medium bg-white/90 text-gray-800 rounded-full shadow-sm">
              {event.category}
            </span>
          </div>
        </div>
        
        {/* Content */}
        <div className="p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-3 line-clamp-2 group-hover:text-indigo-600 transition-colors">
            {event.title}
          </h3>
          
          <div className="flex items-center text-gray-500 mb-3">
            <Calendar className="w-4 h-4 mr-2 text-indigo-500" />
            <span className="text-sm">{formatDate(event.date)}</span>
          </div>
          
          <p className="text-gray-600 line-clamp-3 leading-relaxed">
            {event.description}
          </p>
        </div>
        
        {/* Footer */}
        <div className="p-6 pt-0">
          <button 
            className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 rounded-lg font-medium text-gray-800 hover:bg-indigo-600 hover:text-white transition-all duration-300"
          >
            Learn More
            <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default EventCard;
