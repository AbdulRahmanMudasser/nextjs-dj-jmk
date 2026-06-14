import React from "react";
import Image from "next/image";
import { BookOpen, Users, Book, Heart } from "lucide-react";

export default function IslamicFacilities() {
  const facilities = [
    {
      icon: BookOpen,
      title: "Hifz & Tajweed Hall",
      description: "Dedicated space for Qur’an memorization under expert guidance.",
      image: "/muslim-boys.jpg", // children memorizing
    },
    {
      icon: Users,
      title: "Halaqah Circles",
      description: "Collaborative study circles for tafseer, hadith, and reflection.",
 
       image: "/Youth-Girls.jpg", // focused reading
    },
    {
      icon: Book,
      title: "Qur’anic Recitation Sessions",
      description: "Focused memorization sessions to refine recitation and tajweed.",
           image: "/muslim-students.jpg", // classroom

    },
    {
      icon: Heart,
      title: "Traditional Classroom",
      description: "Teacher-led Qur’an lessons in a humble madrasa setting.",
           image: "/females.jpg", // group study
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-green-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-green-800 mb-4">Madrasa Facilities</h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            Explore our faith-centered learning spaces crafted for spiritual and academic growth.
          </p>
        </div>

        {/* Alternating Image-Text Layout */}
        <div className="space-y-20">
          {facilities.map((facility, index) => (
            <div
              key={index}
              className={`flex flex-col md:flex-row items-center gap-8 ${
                index % 2 !== 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Image */}
              <div className="relative w-full md:w-1/2 rounded-xl overflow-hidden shadow-lg group">
                <img
                  src={facility.image}
                  alt={facility.title}
                  className="w-full h-72 object-cover transform group-hover:scale-105 transition duration-500"
                />
                <div className="absolute top-4 left-4 bg-white/80 p-3 rounded-full shadow-lg">
                  <facility.icon className="h-6 w-6 text-green-700" />
                </div>
              </div>

              {/* Text */}
              <div className="w-full md:w-1/2">
                <h3 className="text-2xl font-bold text-green-900 mb-3">{facility.title}</h3>
                <p className="text-gray-700 leading-relaxed mb-4">{facility.description}</p>
                <button className="px-5 py-2 bg-green-700 text-white rounded-lg shadow hover:bg-green-800 transition">
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
