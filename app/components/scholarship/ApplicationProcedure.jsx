"use client";

import { motion } from "framer-motion";

export default function ApplicationProcess() {
  const steps = [
    "Fill out the online scholarship form",
    "Submit required documents",
    "Attend interview/test if applicable",
    "Receive confirmation of award",
  ];

  return (
    <section>
      <h2 className="text-3xl font-bold text-center text-slate-900 mb-8">Application Process</h2>
      <div className="space-y-6 max-w-2xl mx-auto">
        {steps.map((step, idx) => (
          <motion.div
            key={idx}
            className="flex items-center gap-4 bg-white p-4 rounded-xl shadow hover:shadow-lg transition"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
          >
            <span className="bg-indigo-500 text-white w-8 h-8 flex items-center justify-center rounded-full font-bold">
              {idx + 1}
            </span>
            <p className="text-slate-700">{step}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
