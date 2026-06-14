// /components/degrees/DegreeTabs.jsx
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, GraduationCap } from "lucide-react";
import DegreeCard from "../degree/DegreeCard";
import ProgramStructure from "../degree/ProgramStructure";
import DegreeTimeline from "../degree/DegreeTimeLine";
import UniqueValue from "../degree/DegreeUniqueValue";
import CareerPathways from "../degree/CareerPathways";
import Accreditation from "../degree/Accredetattion";

const ISLAMIC_PROGRAMS = [
  {
    title: "Dars-e-Nizami",
    duration: "8 Years",
    desc: "Classical Islamic curriculum covering Tafseer, Hadith, Fiqh, Usul, Arabic.",
  },
  {
    title: "Hifz-ul-Qur’an",
    duration: "2–3 Years",
    desc: "Memorization with Tajweed, daily supervision & revision methodology.",
  },
  {
    title: "Tajweed & Qira’at",
    duration: "1–2 Years",
    desc: "Advanced rules, articulation points, multiple Qira’at exposure.",
  },
  {
    title: "Islamic Fiqh",
    duration: "3–4 Years",
    desc: "Hanafi jurisprudence with comparative Fiqh & case studies.",
  },
  {
    title: "Tafseer & Hadith Studies",
    duration: "2–3 Years",
    desc: "Exegesis, Hadith sciences, isnad analysis, applied interpretation.",
  },
  {
    title: "Arabic Language & Balagha",
    duration: "1–2 Years",
    desc: "Grammar, rhetoric, comprehension & speaking practice.",
  },
];

const MODERN_PROGRAMS = [
  {
    title: "BS Computer Science",
    duration: "4 Years (8 Semesters)",
    desc: "Programming, DB, Networks, AI, Web & Islamic tech ethics.",
  },
  {
    title: "BS English",
    duration: "4 Years (8 Semesters)",
    desc: "Literature, Linguistics, Academic writing & critical thinking.",
  },
  {
    title: "BS Mathematics",
    duration: "4 Years (8 Semesters)",
    desc: "Pure & Applied Math, Statistics, Research fundamentals.",
  },
  {
    title: "B.Ed (Education)",
    duration: "1.5–2 Years",
    desc: "Pedagogy, assessment, classroom management with Islamic values.",
  },
  {
    title: "Islamic Economics & Finance",
    duration: "2–4 Years",
    desc: "Sharia-compliant finance, micro/macro, policy & practice.",
  },
];

export default function DegreeTabs() {
  const [tab, setTab] = useState("islamic");
  const active = tab === "islamic";

  return (
    <div>
      {/* Tab Buttons */}
      <div className="mx-auto w-full max-w-xl grid grid-cols-2 rounded-2xl p-1 bg-slate-100 shadow-inner">
        <button
          onClick={() => setTab("islamic")}
          className={`flex items-center justify-center gap-2 py-3 rounded-xl transition ${
            active
              ? "bg-[#88181C] text-white shadow"
              : "text-slate-700 hover:bg-white"
          }`}
        >
          <BookOpen size={18} /> Islamic Degrees
        </button>
        <button
          onClick={() => setTab("modern")}
          className={`flex items-center justify-center gap-2 py-3 rounded-xl transition ${
            !active
              ? "bg-[#210809] text-white shadow"
              : "text-slate-700 hover:bg-white"
          }`}
        >
          <GraduationCap size={18} /> Modern Degrees
        </button>
      </div>

      {/* Program Cards */}
      <motion.div
        key={tab}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {(active ? ISLAMIC_PROGRAMS : MODERN_PROGRAMS).map((p) => (
          <DegreeCard key={p.title} {...p} />
        ))}
      </motion.div>

      {/* Unique Value Proposition */}
      <UniqueValue isIslamic={active} />

      {/* Timeline */}
      <DegreeTimeline isIslamic={active} />

      {/* Program Structure Table */}
      <ProgramStructure isIslamic={active} />

      {/* Career Pathways */}
      <CareerPathways isIslamic={active} />

      {/* Accreditation */}
      <Accreditation isIslamic={active} />
    </div>
  );
}
