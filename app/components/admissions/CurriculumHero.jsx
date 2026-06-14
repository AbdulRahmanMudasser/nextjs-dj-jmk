"use client";
import { motion } from "framer-motion";

export default function Hero({ title, subtitle, background }) {
  return (
    <section
      className=" mt-30  relative h-[60vh] flex items-center justify-center text-center text-white"
      style={{
        backgroundImage: `url(${background})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 px-6"
      >
        <h1 className="text-4xl md:text-6xl font-bold mb-4">{title}</h1>
        <p className="text-lg md:text-2xl max-w-2xl mx-auto">{subtitle}</p>
      </motion.div>
    </section>
  );
}
