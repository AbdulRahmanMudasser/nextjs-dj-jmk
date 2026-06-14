"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function FounderMessage() {
  return (
    <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-12 xl:px-16 bg-gradient-to-br from-[#FDF9F7] via-[#FDE4E4] to-[#F9E0E0] relative overflow-hidden">
      {/* Decorative Gradient Top Bar */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="absolute top-0 left-0 w-full h-1.5 sm:h-2 bg-gradient-to-r from-[#88181C] via-[#97020B] to-[#4A0E10] z-20"
      />

      {/* Decorative Circles */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.15 }}
        transition={{ duration: 1.2, delay: 0.2 }}
        className="absolute -top-20 sm:-top-24 -left-20 sm:-left-24 w-56 sm:w-72 h-56 sm:h-72 bg-gradient-to-br from-[#97020B] to-[#FDE4E4] rounded-full z-0"
      />
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.12 }}
        transition={{ duration: 1.2, delay: 0.4 }}
        className="absolute -bottom-28 sm:-bottom-32 -right-28 sm:-right-32 w-72 sm:w-96 h-72 sm:h-96 bg-gradient-to-tr from-[#88181C] to-[#F9E0E0] rounded-full z-0"
      />

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-12 lg:gap-16 items-center relative z-10">
        {/* Founder Image with effects */}
        <motion.div
          initial={{ opacity: 0, x: -60, scale: 0.95 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="relative flex items-center justify-center group"
        >
          <motion.div
            whileHover={{
              rotate: -2,
              scale: 1.04,
              boxShadow: "0 16px 48px #97020B55",
            }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="relative rounded-2xl overflow-hidden shadow-2xl border-2 sm:border-4 border-[#97020B] z-10"
            style={{
              width: "100%",
              maxWidth: 340,
              height: "auto",
              aspectRatio: "340/420",
            }}
          >
            <Image
              src="/2.png"
              alt="Founder of JMK"
              fill
              className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
            />
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#97020B]/20 via-transparent to-transparent pointer-events-none" />
          </motion.div>
          {/* Floating colored shadow */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 0.25, y: 0 }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="absolute left-6 sm:left-8 bottom-0 w-40 sm:w-56 h-16 sm:h-24 bg-gradient-to-r from-[#97020B] to-[#FDE4E4] blur-2xl rounded-xl z-0"
          />
        </motion.div>

        {/* Founder Message Text */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="relative"
        >
          {/* Animated Gradient Heading */}
          <motion.h2
            initial={{ backgroundPosition: "0% 50%" }}
            animate={{ backgroundPosition: "100% 50%" }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatType: "reverse",
            }}
            className="text-2xl sm:text-4xl md:text-5xl font-[Monterch_Serif] font-bold mb-4 sm:mb-6 leading-tight bg-gradient-to-r from-[#88181C] via-[#97020B] to-[#4A0E10] bg-clip-text text-transparent"
            style={{ backgroundSize: "200% 200%" }}
          >
            Message from the Founder
          </motion.h2>

          {/* Glowing Quote Box */}
          <motion.blockquote
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="border-l-4 border-[#97020B] pl-4 sm:pl-6 py-3 sm:py-4 text-gray-800 text-base sm:text-lg leading-relaxed font-[Open_Sans] italic mb-4 bg-white/60 rounded-xl shadow-lg relative"
            style={{
              boxShadow: "0 4px 32px #97020B22",
              borderLeftWidth: "6px",
            }}
          >
            <span className="absolute left-0 top-0 w-1.5 sm:w-2 h-full bg-gradient-to-b from-[#97020B] to-[#FDE4E4] rounded-l-xl animate-pulse" />
            “At Jamia Muhammdia Karimia, our foundation was laid upon the sacred
            pillars of love, service, and ilm. We are not merely building an
            institution—we are nurturing generations committed to faith,
            scholarship, and community leadership. May this light of knowledge
            continue to shine brighter with each passing era.”
          </motion.blockquote>

          {/* Founder Name */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-[#4A0E10] font-semibold font-[Rubik] text-sm sm:text-md md:text-lg"
          >
            —{" "}
            <span className="text-[#97020B] font-bold">
              Pir Syed Muhammad Ali Shah
            </span>
            , Founder & Head of JMK
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
