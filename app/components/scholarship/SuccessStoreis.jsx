"use client";

import { motion } from "framer-motion";

export default function SuccessStories() {
  const stories = [
    {
      name: "Ali Raza",
      course: "Dars-e-Nizami",
      image: "/images/students/ali.jpg",
      text: "With JMK’s merit scholarship, I excelled in both Islamic and modern studies.",
    },
    {
      name: "Sara Ahmed",
      course: "Computer Science",
      image: "/images/students/sara.jpg",
      text: "Financial support helped me focus on my studies and achieve top grades.",
    },
  ];

  return (
    <section>
      <h2 className="text-3xl font-bold text-center text-slate-900 mb-8">Student Success Stories</h2>
      <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-6">
        {stories.map((s) => (
          <motion.div
            key={s.name}
            className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition flex flex-col items-center text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <img src={s.image} alt={s.name} className="w-24 h-24 rounded-full mb-4 object-cover" />
            <h3 className="font-semibold text-lg">{s.name}</h3>
            <span className="text-sm text-indigo-600">{s.course}</span>
            <p className="text-slate-600 mt-2">{s.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
