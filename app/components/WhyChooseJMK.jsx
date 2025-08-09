"use client";
import { motion } from "framer-motion";
import { FaGraduationCap, FaQuran, FaUsers, FaGlobe } from "react-icons/fa";

const reasons = [
  {
    icon: <FaGraduationCap size={40} />,
    title: "Quality Islamic Education",
    description: "Blending authentic tradition with modern learning excellence.",
    bg: "#97020B",
  },
  {
    icon: <FaQuran size={40} />,
    title: "Experienced Scholars",
    description: "Learn from experts in various Islamic disciplines.",
    bg: "#A55155",
  },
  {
    icon: <FaUsers size={40} />,
    title: "Holistic Development",
    description: "Focusing on spiritual, moral, and intellectual growth.",
    bg: "#97020B",
  },
  {
    icon: <FaGlobe size={40} />,
    title: "Global Outreach",
    description: "Graduates serving communities across the globe.",
    bg: "#A55155",
  },
];

export default function MissionPath() {
  return (
    <section className="relative bg-white text-[#4A0E10] font-[Open_Sans] py-20 overflow-hidden">
      {/* Faint background world map */}
      <div className="absolute inset-0 bg-[url('/world-map-light.png')] bg-cover bg-center opacity-10 z-0" />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl font-[Monterch] text-center mb-16"
        >
          Why Choose Jamia Muhammdia Karimia?
        </motion.h2>

        <div className="relative">
          {/* Connecting line */}
          <motion.div
            initial={{ height: 0 }}
            whileInView={{ height: "100%" }}
            transition={{ duration: 1.2 }}
            viewport={{ once: true }}
            className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-[#88181C]/30"
            style={{ top: 0, bottom: 0 }}
          />

          {reasons.map((reason, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className={`relative flex items-center gap-6 mb-16 ${i % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}
            >
              {/* Icon with pulse animation */}
              <motion.div
                className="relative"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
              >
                <span className="absolute inset-0 rounded-full bg-[#88181C]/30 animate-ping" />
                <div className="bg-white text-[#88181C] p-5 rounded-full shadow-lg relative z-10">
                  {reason.icon}
                </div>
              </motion.div>

              {/* Text block */}
              <div
                className="flex-1 p-6 rounded-xl shadow-lg text-white"
                style={{
                  backgroundColor: reason.bg,
                  clipPath:
                    i % 2 === 0
                      ? "polygon(0 0, 100% 15%, 100% 85%, 0% 100%)"
                      : "polygon(0 15%, 100% 0, 100% 100%, 0 85%)",
                }}
              >
                <h3 className="font-[Rubik] text-xl mb-2">{reason.title}</h3>
                <p className="text-white/90 text-sm">{reason.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
