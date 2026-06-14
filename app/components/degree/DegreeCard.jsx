// /components/degrees/DegreeCard.jsx
"use client";
import { motion } from "framer-motion";

export default function DegreeCard({ title, duration, desc }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="group relative rounded-2xl border border-slate-200 bg-white/90 backdrop-blur shadow hover:shadow-lg transition overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#88181C]/5 to-[#210809]/5 opacity-0 group-hover:opacity-100 transition" />
      <div className="p-6">
        <h3 className="text-xl font-semibold text-slate-900">{title}</h3>
        <p className="text-sm text-slate-500 mt-1">Duration: {duration}</p>
        <p className="text-slate-700 mt-3 leading-relaxed">{desc}</p>
        <div className="mt-5">
          <a
            href="/admission"
            className="inline-block rounded-lg bg-gradient-to-r from-[#88181C] to-[#210809] px-4 py-2 text-white text-sm hover:opacity-90"
          >
            Apply for this Program
          </a>
        </div>
      </div>
    </motion.div>
  );
}
