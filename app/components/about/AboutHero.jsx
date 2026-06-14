"use client";

import { motion } from "framer-motion";

export default function AboutHero() {
  return (
    <section className="relative bg-gradient-to-br from-white via-[#FFF5F5] to-white py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8 text-center">
      <div className="max-w-4xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-2xl sm:text-4xl md:text-5xl font-bold font-[Monterch_Serif] text-[#88181C] mb-2 sm:mb-3 md:mb-4"
        >
          About Jamia Muhamdia Karimia
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-xl sm:text-3xl md:text-4xl font-[Monterch_Serif] text-[#97020B] mb-3 sm:mb-4 md:mb-6 leading-snug"
        >
          جامعہ محمدیہ کریمیہ کے بارے میں
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-sm sm:text-base md:text-lg font-[Open_Sans] text-[#4A0E10] max-w-xl sm:max-w-2xl mx-auto leading-relaxed px-2 sm:px-0"
        >
          A sacred institution dedicated to Islamic education, moral
          development, and spiritual enlightenment for generations.
        </motion.p>
      </div>
    </section>
  );
}
