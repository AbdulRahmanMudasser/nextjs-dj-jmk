import React from "react";
import { BookOpen, Users, PenTool, Heart } from "lucide-react";

export default function RecreationalFacilities() {
  const facilities = [
    {
      icon: BookOpen,
      title: "Hifz & Tajweed Hall",
      description:
        "Dedicated space for Qur’an memorization with expert Qaris guiding students in perfecting their recitation and tajweed.",
      image: "/muslim-boys.jpg",
    },
    {
      icon: Users,
      title: "Halaqah Circles",
      description:
        "Interactive study circles focusing on tafseer, hadith, and fiqh under the guidance of learned scholars.",
     image: "/Youth-Girls.jpg",
    },
    {
      icon: PenTool,
      title: "Qur’anic Recitation Session",
      description:
        "Structured recitation sessions where students follow along with scholars to perfect pronunciation and meaning.",
     
        image: "/muslim-students.jpg",
    },
    {
      icon: Heart,
      title: "Girls' Halaqah",
      description:
        "Empowering girls through Quranic circles and guided reflection in a safe, supportive environment.",
      image: "/females.jpg",
    },
  ];

  return (
    <section
      id="recreation"
      className="py-20 bg-white relative"
      style={{
        backgroundImage:
          "url('https://www.transparenttextures.com/patterns/asfalt-light.png')",
      }}
    >
      {/* Subtle Islamic pattern watermark */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "url('https://i.ibb.co/vwXvBzN/islamic-pattern.png')",
          backgroundRepeat: "repeat",
          backgroundSize: "300px",
        }}
      ></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-green-800 mb-4">
            Islamic Student Life
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed font-light">
            Nurturing knowledge and character through Qur’an guidance, halaqah
            circles, and a faith-centered learning community.
          </p>
        </div>

        {/* Cards */}
       <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
  {facilities.map((facility, index) => (
    <div
      key={index}
      className="relative group overflow-hidden rounded-2xl shadow-lg border border-green-100 bg-white"
    >
      {/* Image */}
      <div className="relative h-72 overflow-hidden">
        <img
          src={facility.image}
          alt={facility.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>

        {/* Icon */}
        <div className="absolute top-4 left-4 bg-white/90 p-3 rounded-full shadow-lg transform transition duration-500 group-hover:rotate-12">
          <facility.icon className="h-6 w-6 text-green-700" />
        </div>
      </div>

      {/* Hidden Text Sliding Up */}
      <div
        className="absolute bottom-0 left-0 right-0 p-6 bg-white/95 backdrop-blur-sm
                   transform translate-y-full group-hover:translate-y-0 transition-all duration-500 ease-out"
      >
        <h3 className="text-xl font-serif font-semibold text-green-900 mb-3">
          {facility.title}
        </h3>
        <p className="text-gray-700 leading-relaxed text-sm">
          {facility.description}
        </p>
      </div>
    </div>
  ))}
</div>


        {/* Bottom CTA */}
        <div className="mt-16 bg-gradient-to-r from-green-800 to-emerald-500 rounded-xl p-10 text-white text-center shadow-lg transform hover:scale-[1.02] transition duration-300">
          <h3 className="text-2xl font-serif font-bold mb-4">
            Beyond the Classroom
          </h3>
          <p className="text-lg mb-6 max-w-2xl mx-auto font-light">
            Students participate in Qur’an recitations, dawah initiatives,
            leadership training, and nurturing activities that build faith and
            resilience.
          </p>
          <button className="bg-white text-green-800 px-8 py-3 rounded-lg font-semibold hover:bg-green-100 transition-all duration-300 shadow-md">
            View Upcoming Activities
          </button>
        </div>
      </div>
    </section>
  );
}
