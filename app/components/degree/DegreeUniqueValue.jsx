"use client";

import { motion } from "framer-motion";
import { ScrollText, Layers, Sparkles, Microscope } from "lucide-react";

export default function DegreeUniqueValue({ isIslamic }) {
  const items = isIslamic
    ? [
        {
          icon: ScrollText,
          title: "Classical Authenticity",
          text: "Grounded in traditional scholarship with sanad & verified texts.",
        },
        {
          icon: Layers,
          title: "Integrated Learning",
          text: "Blend of Tafseer, Hadith, Fiqh, Usul, Arabic & contemporary issues.",
        },
        {
          icon: Sparkles,
          title: "Tarbiyah & Character",
          text: "Spiritual growth, adab, discipline, mentorship & service.",
        },
        {
          icon: Microscope,
          title: "Research Culture",
          text: "Seminars, papers, and practical application of knowledge.",
        },
      ]
    : [
        {
          icon: Layers,
          title: "Balanced Curriculum",
          text: "Modern subjects mapped to ethical Islamic frameworks.",
        },
        {
          icon: Microscope,
          title: "Project-Based Learning",
          text: "Labs, capstones, internships & industry exposure.",
        },
        {
          icon: Sparkles,
          title: "Future-Focused",
          text: "Digital literacy, AI awareness, and global readiness.",
        },
        {
          icon: ScrollText,
          title: "Ethics & Values",
          text: "Professionalism with Islamic ethics in real scenarios.",
        },
      ];

  return (
    <section className="mt-12">
      <h2 className="text-3xl font-bold text-center text-slate-900">
        Unique Value Proposition
      </h2>
      <p className="text-center text-slate-600 mt-2">
        {isIslamic
          ? "Deep roots in tradition, designed for today’s world."
          : "Modern excellence with a strong ethical foundation."}
      </p>

      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map(({ icon: Icon, title, text }) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm hover:shadow-md transition"
          >
            <Icon className="mb-3 w-8 h-8 text-indigo-600" />
            <h3 className="font-semibold text-slate-900">{title}</h3>
            <p className="text-slate-600 mt-2 text-sm leading-relaxed">
              {text}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
