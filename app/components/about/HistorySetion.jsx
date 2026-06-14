"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function HistorySection() {
  return (
    <section className="relative py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8 bg-gradient-to-br from-[#FFF8F8] via-[#FDE4E4] to-[#F9E0E0] text-[#4A0E10]">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-stretch gap-8 sm:gap-10">
        {/* Image with creative design */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative w-full md:w-1/2 flex items-center justify-center group overflow-hidden rounded-2xl shadow-2xl"
          style={{ minHeight: "250px", maxHeight: "500px" }}
        >
          <Image
            src="/build.jpg"
            alt="Jamia Foundation"
            fill
            className="object-cover rounded-2xl transition-transform duration-500 group-hover:scale-105"
            style={{ zIndex: 1 }}
          />
          {/* Overlay gradient and border */}
          <div className="absolute inset-0 rounded-2xl border-2 sm:border-4 border-[#97020B]/30 pointer-events-none z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#97020B]/10 via-transparent to-transparent rounded-2xl z-10" />
          {/* Decorative corner */}
<div className="absolute top-4 left-4 w-16 sm:w-20 md:w-24 h-16 sm:h-20 md:h-24 bg-gradient-to-br from-[#97020B]/40 to-transparent rounded-full z-20" />
          {/* Hover text overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none"
          >
            <span className="text-sm sm:text-lg md:text-2xl font-bold text-white bg-[#97020B]/70 px-4 sm:px-6 py-1.5 sm:py-2 rounded-xl shadow-lg opacity-0 group-hover:opacity-100 transition text-center">
              Jamia Muhamdia Karimia
            </span>
          </motion.div>
        </motion.div>

        {/* Text box with attractive design */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          viewport={{ once: true }}
          className="w-full md:w-1/2 bg-gradient-to-br from-[#FFF8F8] via-[#FDE4E4] to-[#F9E0E0] rounded-2xl shadow-xl p-6 sm:p-8 md:p-10 flex flex-col justify-center group hover:shadow-2xl hover:-translate-y-1 transition"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#88181C] font-[Monterch_Serif] mb-2 sm:mb-3 group-hover:text-[#97020B] transition">
            History & Foundation
          </h2>
          <h3 className="text-lg sm:text-2xl md:text-3xl font-[Monterch_Serif] text-[#97020B] mb-3 sm:mb-4 group-hover:text-[#88181C] transition leading-snug">
            جامعہ کی تاریخ اور بنیاد
          </h3>
          <p className="text-sm sm:text-base md:text-lg font-[Open_Sans] leading-relaxed group-hover:text-[#4A0E10]/80 transition">
            Jamia Muhamdia Karimia was founded with the vision to promote
            authentic Islamic education, spiritual awakening, and moral
            development. Established decades ago under the blessed guidance of
            its noble founder, the institution became a beacon of religious
            learning, attracting scholars and students from across the region.
          </p>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base md:text-lg font-[Open_Sans] leading-relaxed group-hover:text-[#97020B]/80 transition">
            Over the years, JMK has grown into a respected seat of knowledge,
            upholding traditional Dars-e-Nizami studies alongside modern
            academic approaches — preserving the sacred while embracing the
            relevant. Its legacy continues through devoted leadership and
            countless graduates spreading light across the world.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
