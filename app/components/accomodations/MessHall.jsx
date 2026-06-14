import React from "react";
import { Utensils, Clock, Star, Users } from "lucide-react";

export default function MessHall() {
  const images = [
    "https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    "https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    "https://images.pexels.com/photos/2788792/pexels-photo-2788792.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    "https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
  ];

  return (
    <section id="dining" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <div className="flex justify-center items-center mb-4">
            <h2 className="text-4xl font-bold text-gray-900">
              Dining Excellence
            </h2>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Nourish your body and soul with our diverse, nutritious meals
            prepared fresh daily. Our spacious dining hall brings students
            together over quality food in a welcoming atmosphere.
          </p>
        </div>

        {/* Image Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {images.map((image, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-lg shadow-lg"
            >
              <img
                src={image}
                alt={`Dining hall ${index + 1}`}
                className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300"></div>
            </div>
          ))}
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <Clock className="h-10 w-10 text-teal-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Extended Hours</h3>
            <p className="text-gray-600">
              Open from 6 AM to 10 PM to accommodate all schedules
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <Star className="h-10 w-10 text-teal-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Quality Cuisine</h3>
            <p className="text-gray-600">
              Fresh, locally-sourced ingredients with diverse menu options
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <Users className="h-10 w-10 text-teal-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Social Space</h3>
            <p className="text-gray-600">
              Comfortable seating areas fostering community connections
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
