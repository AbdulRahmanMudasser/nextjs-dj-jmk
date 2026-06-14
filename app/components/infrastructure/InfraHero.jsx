"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function HeroBanner({
  title,
  subtitle,
  ctaPrimary,
  ctaSecondary,
  backgroundImage,
}) {
  return (
    <section className="relative h-[68vh] min-h-[520px] w-full overflow-hidden">
      {/* BG image */}
      <Image
        src={backgroundImage}
        alt="Campus"
        fill
        priority
        className="object-cover"
      />

      {/* Overlay using brand gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#4A0E10]/80 via-[#88181C]/70 to-[#A55155]/70" />

      {/* Content */}
      <div className="relative z-10 h-full max-w-7xl mx-auto px-4 flex items-center">
        <div className="max-w-3xl">
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-white font-[Monterch_Serif] text-4xl sm:text-5xl leading-tight"
          >
            {title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="mt-3 text-white/90 font-[Open_Sans] text-base sm:text-lg"
          >
            {subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.6 }}
            className="mt-6 flex flex-col sm:flex-row gap-3"
          >
            {ctaPrimary && (
              <a
                href={ctaPrimary.href}
                className="inline-flex items-center justify-center px-6 py-3 rounded-lg font-[Rubik] font-semibold text-white bg-[#88181C] hover:bg-[#4A0E10] transition-colors"
              >
                {ctaPrimary.label}
              </a>
            )}
            {ctaSecondary && (
              <a
                href={ctaSecondary.href}
                className="inline-flex items-center justify-center px-6 py-3 rounded-lg font-[Rubik] font-semibold text-[#88181C] bg-white hover:bg-[#F6F6F6] transition-colors"
              >
                {ctaSecondary.label}
              </a>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
