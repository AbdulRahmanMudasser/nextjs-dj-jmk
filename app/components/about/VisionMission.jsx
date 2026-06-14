"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Lightbulb, Target } from "lucide-react";

const vision = {
  title: "Our Vision",
  text: "We aim to nurture enlightened individuals through Islamic values and modern education, shaping a future guided by knowledge, character, and wisdom.",
  icon: <Lightbulb className="w-10 h-10 sm:w-12 sm:h-12 text-white" />,
};

const mission = {
  title: "Our Mission",
  text: "We provide quality Islamic education rooted in tradition while preparing students for the challenges of modern life, fostering faith, intellect, and integrity.",
  icon: <Target className="w-10 h-10 sm:w-12 sm:h-12 text-white" />,
};

function CircleCard({ item, position, isMobile }) {
  return (
    <motion.div
      initial="rest"
      whileHover={!isMobile ? "hover" : "rest"}
      variants={{
        rest: { scale: 1, opacity: 1 },
        hover: { scale: 1.05 },
      }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={`bg-gradient-to-br from-[#A55155] via-[#97020B] to-[#88181C]
        rounded-full shadow-2xl border-4 border-[#A55155]/40
        w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80
        flex flex-col items-center justify-start
        cursor-pointer overflow-hidden text-center
        transition-all duration-500 
        p-4 sm:p-6 md:p-8
        ${isMobile ? "relative my-6" : `absolute ${position}`}`}
    >
      {/* Icon */}
      <motion.div
        variants={{ rest: { scale: 1 }, hover: { scale: 1.15 } }}
        transition={{ duration: 0.3 }}
        className="bg-[#97020B] p-3 sm:p-4 md:p-5 rounded-full shadow-lg mb-3 mt-2"
      >
        {item.icon}
      </motion.div>

      {/* Title */}
      <h3 className="text-sm sm:text-lg md:text-xl font-[Rubik] font-semibold text-white mb-1">
        {item.title}
      </h3>

      {/* Text */}
      <motion.p
        initial={{ opacity: isMobile ? 1 : 0, y: isMobile ? 0 : 10 }}
        animate={{
          opacity: isMobile ? 1 : undefined,
          y: isMobile ? 0 : undefined,
        }}
        variants={{ hover: { opacity: 1, y: 0 } }}
        transition={{ duration: 0.3 }}
        className="text-[10px] sm:text-xs md:text-sm font-[Open_Sans] text-white leading-snug px-2 sm:px-4"
      >
        {item.text}
      </motion.p>
    </motion.div>
  );
}

export default function VisionMission() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <section
      className={`bg-white px-4 relative flex flex-col items-center justify-center 
      ${isMobile ? "py-12" : "py-20"}`}
    >
      {/* Heading */}
      <div className="text-center mb-12 sm:mb-20 max-w-2xl px-2">
        <h2 className="text-2xl sm:text-4xl md:text-5xl font-[Monterch_Serif] text-[#88181C] mb-3">
          Our Mission & Vision
        </h2>
        <p className="text-xs sm:text-base md:text-lg text-[#4A0E10] font-[Open_Sans]">
          Rooted in tradition and inspired by faith, our mission and vision work
          together to shape leaders for a brighter tomorrow....
        </p>
      </div>

      {/* Cards */}
      <div
        className={`relative w-full max-w-5xl ${
          isMobile ? "flex flex-col items-center" : "min-h-[450px]"
        }`}
      >
        <CircleCard
          item={vision}
          position="top-0 left-[10%]"
          isMobile={isMobile}
        />
        <CircleCard
          item={mission}
          position="bottom-0 right-[10%]"
          isMobile={isMobile}
        />
      </div>
    </section>
  );
}
