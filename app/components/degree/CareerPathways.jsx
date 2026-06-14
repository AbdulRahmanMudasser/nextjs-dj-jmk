// /components/degrees/CareerPathways.jsx
"use client";
import { motion } from "framer-motion";
import { Landmark, BookOpen, Globe2, Briefcase } from "lucide-react";

export default function CareerPathways({ isIslamic }) {
  const items = isIslamic
    ? [
        { icon: Landmark, title: "Imam & Khateeb", text: "Serve communities globally with deep scholarship and leadership." },
        { icon: BookOpen, title: "Teacher & Mu’allim", text: "Teach at madaris, schools, institutes & online platforms." },
        { icon: Globe2, title: "Research & Daw’ah", text: "Publishing, translation, outreach & interfaith dialogue." },
        { icon: Briefcase, title: "Further Studies", text: "Takhassus (Ifta), MA/PhD in Islamic Studies at renowned institutes." },
      ]
    : [
        { icon: Briefcase, title: "Software & IT", text: "Developer, analyst, QA, web/AI roles with ethical frameworks." },
        { icon: BookOpen, title: "Education Sector", text: "Teaching, academic coordination, curriculum design." },
        { icon: Globe2, title: "Higher Studies Abroad", text: "Scholarships, research, and global exposure opportunities." },
        { icon: Landmark, title: "Finance & Policy", text: "Islamic finance, data roles, and public sector tech projects." },
      ];

  return (
    <section className="mt-14">
      <h2 className="text-3xl font-bold text-center text-slate-900">Career Pathways</h2>
      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map(({ icon: Icon, title, text }) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl bg-gradient-to-br from-white to-slate-50 border border-slate-200 p-6 shadow-sm hover:shadow-md transition"
          >
            <Icon className="mb-3" />
            <h3 className="font-semibold text-slate-900">{title}</h3>
            <p className="text-slate-600 mt-2 text-sm leading-relaxed">{text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
