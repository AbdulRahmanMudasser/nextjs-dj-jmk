"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function CallToAction() {
  return (
    <section className="relative overflow-hidden py-20 px-4 font-[Open_Sans]">
      {/* Full gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#A55155] via-[#97020B] to-[#88181C]" />

      {/* Floating shapes */}
      <motion.div
        className="absolute w-40 h-40 border-4 border-white/10 rounded-full top-10 left-10"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
      />
      <motion.div
        className="absolute w-28 h-28 border-2 border-white/20 rounded-full bottom-16 right-16"
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
      />

      <div className="relative z-10 max-w-4xl mx-auto text-center text-white">
        <motion.h2
          className="text-3xl sm:text-4xl font-[Monterch] mb-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Become Part of a Legacy
        </motion.h2>

        <motion.p
          className="mb-8 max-w-2xl mx-auto text-base sm:text-lg text-white/90"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Join Jamia Muhammdia Karimia today and contribute to shaping a better,
          enlightened future rooted in knowledge and spirituality.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
        >
          <Link href="/contact">
            <button className="bg-white text-[#88181C] font-semibold py-3 px-8 rounded-full shadow-lg hover:shadow-[#fff]/50 hover:scale-105 transition-all duration-300">
              Contact Us
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
