"use client";

import { motion } from "framer-motion";
import { Lightbulb, Target } from "lucide-react";

const vision = {
  title: "Our Vision",
  text: "We aim to nurture enlightened individuals through Islamic values and modern education, shaping a future guided by knowledge, character, and wisdom.",
  icon: <Lightbulb className="w-12 h-12 text-white" />,
};

const mission = {
  title: "Our Mission",
  text: "We provide quality Islamic education rooted in tradition while preparing students for the challenges of modern life, fostering faith, intellect, and integrity.",
  icon: <Target className="w-12 h-12 text-white" />,
};

function CircleCard({ item, position }) {
  return (
    <motion.div
      initial="rest"
      whileInView="rest"
      whileHover="hover"
      viewport={{ once: true }}
      variants={{
        rest: { scale: 1, opacity: 1, transition: { duration: 0.3 } },
        hover: { scale: 1.25, transition: { duration: 0.3, ease: "easeOut" } },
      }}
      className={`bg-gradient-to-br from-[#A55155] via-[#97020B] to-[#88181C]
        rounded-full shadow-2xl border-4 border-[#A55155]/40
        w-72 h-72 sm:w-80 sm:h-80 flex flex-col items-center justify-center
        cursor-pointer overflow-hidden text-center p-6
        transform transition-all duration-500 absolute
        ${position}`}
    >
      {/* Icon */}
      <motion.div
        variants={{
          rest: { scale: 1 },
          hover: { scale: 1.15 },
        }}
        transition={{ duration: 0.3 }}
        className="bg-[#97020B] p-5 rounded-full shadow-lg mb-4"
      >
        {item.icon}
      </motion.div>

      {/* Title */}
      <h3 className="text-2xl sm:text-3xl font-[Rubik] font-semibold text-white mb-2">
        {item.title}
      </h3>

      {/* Detailed Text (hidden until hover) */}
      <motion.p
        variants={{
          rest: { opacity: 0, y: 15 },
          hover: { opacity: 1, y: 0 },
        }}
        transition={{ duration: 0.3 }}
        className="text-sm sm:text-base font-[Open_Sans] text-white px-2"
      >
        {item.text}
      </motion.p>
    </motion.div>
  );
}

export default function VisionMission() {
  return (
    <section className="bg-white py-20 px-4 relative flex flex-col items-center justify-center min-h-[600px]">
      {/* Heading */}
      <div className="text-center mb-20 max-w-2xl">
        <h2 className="text-4xl sm:text-5xl font-[Monterch_Serif] text-[#88181C] mb-4">
          Our Mission & Vision
        </h2>
        <p className="text-base sm:text-lg text-[#4A0E10] font-[Open_Sans] ">
          Rooted in tradition and inspired by faith, our mission and vision work
          together to shape leaders for a brighter tomorrow....
        </p>
      </div>

      {/* Cards in diagonal layout */}
      <div className="relative w-full max-w-5xl min-h-[450px]">
        <CircleCard item={vision} position="top-0 left-[10%]" />
        <CircleCard item={mission} position="bottom-0 right-[10%]" />
      </div>
    </section>
  );
}
