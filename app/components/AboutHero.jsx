"use client";

import { motion } from "framer-motion";

export default function AboutHero() {
  return (
    <section className="relative bg-gradient-to-br from-white via-[#FFF5F5] to-white py-20 px-4 text-center">
      <div className="max-w-4xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl sm:text-5xl font-bold font-[Monterch_Serif] text-[#88181C] mb-2"
        >
          About Jamia Muhamdia Karimia
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-3xl font-[Monterch_Serif] text-[#97020B] mb-4"
        >
          جامعہ محمدیہ کریمیہ کے بارے میں
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-base sm:text-lg font-[Open_Sans] text-[#4A0E10] max-w-2xl mx-auto"
        >
          A sacred institution dedicated to Islamic education, moral development,
          and spiritual enlightenment for generations.
        </motion.p>
      </div>
    </section>
  );
}
