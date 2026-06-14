"use client";
import { motion } from "framer-motion";

export default function CTASection({ heading, subheading, primary, secondary }) {
  return (
    <section className="relative mt-16 bg-red-900">
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#4A0E10] via-[#88181C] to-[#A55155]" />
      <div className="max-w-7xl mx-auto px-4 py-14 text-center text-white">
        <motion.h3
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-[Monterch_Serif] text-3xl sm:text-4xl"
        >
          {heading}
        </motion.h3>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-2 font-[Open_Sans] text-white/90"
        >
          {subheading}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-6 flex flex-col sm:flex-row gap-3 justify-center"
        >
          <a
            href={primary.href}
            className="px-6 py-3 rounded-lg bg-white text-[#88181C] font-[Rubik] font-semibold hover:bg-[#F6F6F6] transition"
          >
            {primary.label}
          </a>
          <a
            href={secondary.href}
            className="px-6 py-3 rounded-lg border border-white/70 text-white font-[Rubik] font-semibold hover:bg-white/10 transition"
          >
            {secondary.label}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
