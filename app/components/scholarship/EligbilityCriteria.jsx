"use client";

import { motion } from "framer-motion";

export default function EligibilityCriteria() {
  const criteria = [
    "Minimum GPA or grade requirement",
    "Financial need documentation for need-based scholarships",
    "Proficiency in Islamic studies for special scholarships",
    "Age limits and nationality (if applicable)",
  ];

  return (
    <section>
      <h2 className="text-3xl font-bold text-center text-slate-900 mb-6">Eligibility Criteria</h2>
      <ul className="max-w-3xl mx-auto space-y-3 list-disc list-inside text-slate-700">
        {criteria.map((item, idx) => (
          <motion.li
            key={idx}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
          >
            {item}
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
