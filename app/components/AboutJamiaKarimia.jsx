"use client";

import { useEffect, useState } from "react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";

const Counter = ({ end, label }) => {
  const [count, setCount] = useState(0);
  const controls = useAnimation();
  const { ref, inView } = useInView({ triggerOnce: true });

  useEffect(() => {
    if (inView) {
      controls.start({ count: end });
    }
  }, [inView, controls, end]);

  useEffect(() => {
    if (inView) {
      let start = 0;
      const step = () => {
        if (start < end) {
          start += Math.ceil(end / 50);
          setCount(start > end ? end : start);
          requestAnimationFrame(step);
        }
      };
      step();
    }
  }, [inView, end]);

  return (
    <div ref={ref} className="text-center">
      <motion.h3
        className="text-2xl font-bold text-[#88181C] font-[Rubik]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        {count}+
      </motion.h3>
      <p className="text-[#4A0E10] font-[Open_Sans]">{label}</p>
    </div>
  );
};

export default function AboutJamiaKarimia() {
  return (
    <section className="py-10 bg-white shadow-inner border-t border-b border-gray-100">
      <div className="max-w-5xl mx-auto px-10">
        {/* Heading */}
        <div className="text-center my-4">
          <h2 className="text-3xl sm:text-4xl font-[Monterch_Serif] font-bold text-[#88181C]">
            About Jamia Muhammadia Karimia
          </h2>
          <p className="text-[#4A0E10] font-[Open_Sans] mt-2 max-w-xl mx-auto">
            Jamia Muhammadi Karimia is an esteemed Islamic institution dedicated
            to spiritual growth, religious education
          </p>
        </div>

        {/* Grid layout */}
        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* Mission & Vision */}
          <div className="space-y-8">
            <div>
              <h4 className="text-lg font-semibold text-[#88181C] font-[Rubik] mb-2">
                Our Mission
              </h4>
              <p className="text-[#4A0E10] font-[Open_Sans]">
                To provide quality Islamic education rooted in tradition while
                preparing students for modern challenges with wisdom and faith.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-[#88181C] font-[Rubik] mb-2">
                Our Vision
              </h4>
              <p className="text-[#4A0E10] font-[Open_Sans]">
                To cultivate scholars and leaders who embody knowledge,
                character, and service, illuminating communities worldwide.
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="space-y-5">
            <h3 className="text-xl text-center font-semibold text-[#88181C] font-[Rubik]">
              Founded in 2009
            </h3>
            <div className="grid grid-cols-2 gap-6 sm:gap-8">
              <Counter end={300} label="Institutions" />
              <Counter end={5000} label="Alumni" />
              <Counter end={120} label="Faculty Members" />
              <Counter end={80} label="Programs Offered" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
