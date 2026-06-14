// /components/degrees/DegreeTimeline.jsx
"use client";
import { motion } from "framer-motion";

export default function DegreeTimeline({ isIslamic }) {
  const steps = isIslamic
    ? ["Foundation", "Intermediate", "Specialization", "Takhassus / Research", "Graduation"]
    : ["Core Semesters", "Major Electives", "Projects / Labs", "Internship", "Graduation"];

  return (
    <section className="mt-14">
      <h2 className="text-3xl font-bold text-center text-slate-900">Program Journey</h2>
      <div className="relative mt-8">
        <div className="absolute left-0 right-0 top-6 h-1 bg-gradient-to-r from-[#88181C] to-[#210809] opacity-20 rounded-full" />
        <div className="grid grid-cols-5 gap-4">
          {steps.map((label, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="text-center"
            >
              <div className="mx-auto w-12 h-12 rounded-full bg-gradient-to-br from-[#88181C] to-[#210809] text-white grid place-content-center shadow">
                {i + 1}
              </div>
              <p className="mt-2 text-sm font-medium text-slate-700">{label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
