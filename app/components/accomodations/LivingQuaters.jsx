import React from 'react';
import { Home, Shield, Bed, Wifi } from 'lucide-react';

export default function LivingQuarters() {
  const roomTypes = [
    {
      title: "Men's Residence",
      description: "Dedicated floors with enhanced security and privacy features",
      features: ["Private bathrooms", "Study desks", "Storage units", "24/7 security"],
      image: "https://images.pexels.com/photos/1454806/pexels-photo-1454806.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
    },
    {
      title: "Women's Residence", 
      description: "Separate wing with additional safety measures and comfort amenities",
      features: ["En-suite facilities", "Common areas", "Safety locks", "Female staff support"],
      image: "https://images.pexels.com/photos/1743229/pexels-photo-1743229.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
    }
  ];

  const amenityIcons = [
    { icon: Bed, label: "Comfortable Bedding" },
    { icon: Wifi, label: "High-Speed Internet" },
    { icon: Shield, label: "Security Systems" },
    { icon: Home, label: "Homely Atmosphere" }
  ];

  return (
    <section id="living" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Living Quarters</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Our thoughtfully designed living spaces prioritize your comfort, privacy, and safety. 
            Gender-specific accommodations ensure a secure and respectful environment for all residents.
          </p>
        </div>

        {/* Room Types */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
  {roomTypes.map((room, index) => (
    <div 
      key={index} 
      className="group rounded-2xl overflow-hidden shadow-xl bg-white border border-green-100 
                 transform transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
    >
      {/* Image */}
      <div className="relative">
        <img 
          src={room.image} 
          alt={room.title}
          className="w-full h-72 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        <div className="absolute bottom-5 left-6">
          <h3 className="text-3xl font-bold text-white drop-shadow-md">{room.title}</h3>
          <div className="w-16 h-1 bg-emerald-400 mt-2 rounded-full"></div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8">
        <p className="text-gray-700 mb-8 leading-relaxed">{room.description}</p>

        {/* Features */}
        <div className="flex flex-wrap gap-3">
          {room.features.map((feature, idx) => (
            <span 
              key={idx} 
              className="px-4 py-2 bg-green-50 text-green-800 text-sm rounded-full 
                         border border-green-100 shadow-sm hover:bg-green-100 transition"
            >
              {feature}
            </span>
          ))}
        </div>
      </div>
    </div>
  ))}
</div>


       {/* Amenity Icons */}
<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-16">
  {amenityIcons.map((amenity, index) => (
    <div 
      key={index} 
      className="group bg-white/60 backdrop-blur-md rounded-2xl p-8 shadow-lg border border-green-100 
                 flex flex-col items-center text-center 
                 transform transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:border-green-300"
    >
      <div 
        className="bg-gradient-to-br from-green-400 to-emerald-600 p-6 rounded-full shadow-inner 
                   mb-6 transform transition-transform duration-500 group-hover:rotate-6"
      >
        <amenity.icon className="h-10 w-10 text-white" />
      </div>
      <p className="text-lg font-semibold text-green-900 mb-2">{amenity.label}</p>
      <span className="text-sm text-green-700 opacity-80">
        Premium facility included for all residents
      </span>
    </div>
  ))}
</div>


        {/* Safety Notice */}
        <div className="mt-16 bg-gradient-to-r from-green-800 to-emerald-500 rounded-xl p-10 text-white text-center shadow-lg transform hover:scale-[1.02] transition duration-300">
          <Shield className="h-12 w-12 mx-auto mb-4 text-white" />
          <h3 className="text-2xl font-bold mb-4">Your Safety is Our Priority</h3>
          <p className="text-lg max-w-2xl mx-auto leading-relaxed">
            Complete gender segregation with dedicated entrances, 24/7 security personnel, 
            CCTV monitoring, and strict access controls ensure a safe living environment for all.
          </p>
        </div>

      </div>
    </section>
  );
}
