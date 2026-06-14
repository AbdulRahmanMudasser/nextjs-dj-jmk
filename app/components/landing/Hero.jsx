// components/HeroSection.jsx
"use client";

import { motion } from "framer-motion";

export default function HeroSection() {
  const videoSrc = "/hero3.mp4"; 

  return (
    <section className="relative h-[700px] pt-[100px] flex items-center justify-center text-white text-center overflow-hidden">
      {/* Background Video */}
      <motion.video
        src={videoSrc}
        autoPlay
        muted
        loop
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1.2, ease: [0.33, 1, 0.68, 1] }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70  z-0" />

      {/* Foreground Content */}
      <div className="relative z-10 px-4 sm:px-8 max-w-2xl">
        
        {/* Arabic Intro */}
        <motion.h2
          className="text-[18px] sm:text-3xl text-[hsl(357,34%,48%)] font-[Monterch_Serif] mb-1 tracking-widest"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          بِسْمِ ٱللّٰهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ
        </motion.h2>

        {/* English Translation */}
        <motion.p
          className="text-xs sm:text-xl text-gray-200 italic font-[Open_Sans] mb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          "In the name of Allah, the Most Gracious, the Most Merciful"
        </motion.p>

        {/* Welcome Heading */}
        <motion.h3
          className="text-base sm:text-8xl text-white font-[Monterch_Serif] font-bold my-4"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          Welcome to
        </motion.h3>

        {/* Brand Name */}
        <motion.h1
          className="text-xl sm:text-3xl font-[Monterch_Serif] font-bold text-[#88181C] leading-tight mb-4"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          Jamia Muhammadiya <br /> Karimia
        </motion.h1>

        {/* Description */}
        <motion.p
          className="text-xs sm:text-base text-gray-100 font-[Open_Sans] mb-4 px-2 leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          A premier Islamic institution dedicated to enlightening minds and
          nurturing souls through the light of sacred and modern knowledge.
        </motion.p>

        {/* Quote */}
        <motion.blockquote
          className="italic text-sm sm:text-sm text-gray-200 font-[Open_Sans]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
        >
          “Seek knowledge from the cradle to the grave.” <br />— Prophet
          Muhammad ﷺ
        </motion.blockquote>
      </div>
    </section>
  );
}
