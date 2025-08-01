'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

export default function HeroSection() {
  return (
    <section className="relative h-[600px] flex items-center justify-center text-white text-center overflow-hidden">
      {/* Blurred Background Image */}
      <Image
        src="/bg-hero.jpg"
        alt="Hero Background"
        fill
        priority
        className="object-cover object-center"
      />
      {/* Dark + Blur Overlay */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm z-0" />

      {/* Overlay Content */}
      <div className="relative z-10 px-4 sm:px-8 max-w-2xl">
        <motion.h2
          className="text-[18px] sm:text-[20px] text-yellow-200 font-serif mb-1 tracking-widest"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          بِسْمِ ٱللّٰهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ
        </motion.h2>

        <motion.p
          className="text-xs sm:text-sm text-gray-200 italic mb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          "In the name of Allah, the Most Gracious, the Most Merciful"
        </motion.p>

        <motion.h3
          className="text-base sm:text-lg text-white font-medium mb-1"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          Welcome to
        </motion.h3>

        <motion.h1
          className="text-xl sm:text-3xl font-bold text-green-300 leading-tight mb-4"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          Jamia Muhammadiya <br /> Karimia
        </motion.h1>

        <motion.p
          className="text-xs sm:text-sm text-gray-100 mb-4 px-2 leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          A premier Islamic institution dedicated to enlightening minds and nurturing souls through the light of sacred and modern knowledge.
        </motion.p>

        <motion.blockquote
          className="italic text-xs sm:text-sm text-gray-200"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
        >
          “Seek knowledge from the cradle to the grave.”<br />
          — Prophet Muhammad ﷺ
        </motion.blockquote>
      </div>
    </section>
  );
}
