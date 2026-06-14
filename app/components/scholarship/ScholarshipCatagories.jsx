"use client";

import { motion } from "framer-motion";

export default function ScholarshipCategories() {
  const categories = [
    { title: "Merit-Based", description: "For students with outstanding academic achievements." },
    { title: "Need-Based", description: "Financial assistance for deserving students." },
    { title: "Special Scholarships", description: "Support for students in Quran memorization and Islamic studies." },
    { title: "International Scholarships", description: "Aid for students from other countries." },
  ];

  return (
    <section>
      <h2 className="text-3xl font-bold text-center text-slate-900 mb-8">Scholarship Categories</h2>
      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((cat) => (
          <motion.div
            key={cat.title}
            whileHover={{ scale: 1.05 }}
            className="p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition cursor-pointer"
          >
            <h3 className="text-xl font-semibold mb-2">{cat.title}</h3>
            <p className="text-slate-600 text-sm">{cat.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
