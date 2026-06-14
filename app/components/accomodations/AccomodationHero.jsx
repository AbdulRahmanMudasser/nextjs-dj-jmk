import React from "react";
import { Shield, Users, Heart } from "lucide-react";
import img from "next/image";

export default function AccomodationHero() {
  return (
    <section
      id="home"
      className="mt-30 relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 min-h-screen flex items-center"
    >
      {/* Background Image Overlay */}
      <div
        className="absolute inset-0 bg-black/40"
        style={{
          backgroundImage: 'url("/book1.jpg")',
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      ></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
          Your Home Away From Home
        </h1>
        <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed">
          Experience premium student living at JMK Accommodations. Safe,
          comfortable, and designed for your success with dedicated
          gender-specific facilities.
        </p>

        {/* Key Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 max-w-4xl mx-auto">
          <div className="flex flex-col items-center p-6 bg-white/10 rounded-lg backdrop-blur-sm">
            <Shield className="h-12 w-12 mb-4 text-blue-300" />
            <h3 className="text-lg font-semibold mb-2">Safety First</h3>
            <p className="text-sm opacity-90">
              24/7 security with gender-segregated facilities ensuring your
              peace of mind
            </p>
          </div>

          <div className="flex flex-col items-center p-6 bg-white/10 rounded-lg backdrop-blur-sm">
            <Users className="h-12 w-12 mb-4 text-blue-300" />
            <h3 className="text-lg font-semibold mb-2">Vibrant Community</h3>
            <p className="text-sm opacity-90">
              Connect with fellow students in our diverse, inclusive living
              environment
            </p>
          </div>

          <div className="flex flex-col items-center p-6 bg-white/10 rounded-lg backdrop-blur-sm">
            <Heart className="h-12 w-12 mb-4 text-blue-300" />
            <h3 className="text-lg font-semibold mb-2">Comfort & Care</h3>
            <p className="text-sm opacity-90">
              Modern amenities and attentive support for your academic journey
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 rounded-lg text-lg font-semibold transition-all duration-200 transform hover:scale-105">
            Schedule a Tour
          </button>
          <button className="border-2 border-white text-white hover:bg-white hover:text-blue-900 px-8 py-3 rounded-lg text-lg font-semibold transition-all duration-200">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
}
