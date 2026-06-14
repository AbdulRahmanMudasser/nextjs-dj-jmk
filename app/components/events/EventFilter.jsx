import React from "react";
import { motion } from "framer-motion";
import { categories } from "../../data/events";

const EventFilter = ({ activeCategory, onCategoryChange }) => {
  return (
    <motion.div
      className="flex flex-wrap gap-3 justify-center mb-12"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {categories.map((category, index) => (
        <motion.div
          key={category}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: index * 0.1 }}
        >
          <button
            onClick={() => onCategoryChange(category)}
            className={`px-6 py-2 rounded-full text-sm font-medium border transition-all duration-300 
              ${
                activeCategory === category
                  ? "bg-indigo-600 text-white border-indigo-600 shadow-lg hover:bg-indigo-700"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
              }`}
          >
            {category}
          </button>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default EventFilter;
