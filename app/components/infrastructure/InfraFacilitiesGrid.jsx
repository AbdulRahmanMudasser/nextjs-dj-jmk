"use client";
import { motion } from "framer-motion";
import Image from "next/image";

function FacilityCard({ name, image, points = [], tone = "light" }) {
  const toneClasses = {
    light:
      "bg-white text-[#4A0E10] border border-[#88181C]/15 hover:border-[#88181C]/30",
    deep:
      "bg-[#4A0E10] text-white border border-white/10 hover:border-white/20",
    accent:
      "bg-[#A55155] text-white border border-white/10 hover:border-white/20",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45 }}
      className={`rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition`}
    >
      <div className="relative h-48 w-full">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover"
          loading="lazy"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/15 to-transparent" />
        <div className="absolute bottom-3 left-3 font-[Monterch_Serif] text-white text-xl">
          {name}
        </div>
      </div>

      <div className={`p-5 ${toneClasses[tone]}`}>
        <ul className="space-y-2">
          {points.map((p, i) => (
            <li key={i} className="flex gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-current/70" />
              <span className="font-[Open_Sans] text-sm leading-relaxed">{p}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

export default function FacilitiesGrid({ cards = [] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((card, i) => (
        <FacilityCard key={i} {...card} />
      ))}
    </div>
  );
}
