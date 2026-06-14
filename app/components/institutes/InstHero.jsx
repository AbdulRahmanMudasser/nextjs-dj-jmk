"use client";
import { motion } from "framer-motion";

export default function PageHero({ title, subtitle }) {
  return (
    <section className="relative h-[40vh] min-h-[300px] w-full overflow-hidden">
      <div className="absolute inset-0 bg-[url('/images/inst/hero.jpg')] bg-cover bg-center" />
      <div className="absolute inset-0 bg-gradient-to-br from-[#4A0E10]/85 via-[#88181C]/75 to-[#A55155]/70" />
      <div className="relative z-10 h-full max-w-7xl mx-auto px-4 flex items-center">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-white font-[Monterch_Serif] text-3xl sm:text-5xl"
          >
            {title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="mt-2 text-white/90 font-[Open_Sans] max-w-2xl"
          >
            {subtitle}
          </motion.p>
        </div>
      </div>
    </section>
  );
}
