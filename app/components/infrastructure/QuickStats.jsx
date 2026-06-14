"use client";
import { motion } from "framer-motion";
import {
  BookOpen,
  Cpu,
  Users,
  Trophy,
  Utensils,
  Moon,
} from "lucide-react";

const icons = { BookOpen, Cpu, Users, Trophy, Utensils, Moon };

export default function QuickStats({ items = [] }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
      {items.map((item, i) => {
        const Icon = icons[item.icon] || BookOpen;
        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05, duration: 0.4 }}
            className="rounded-xl border border-[#88181C]/15 bg-white p-4 text-center hover:shadow-md hover:-translate-y-0.5 transition"
          >
            <Icon className="mx-auto mb-2 h-6 w-6 text-[#88181C]" />
            <div className="font-[Rubik] text-2xl font-bold text-[#4A0E10]">
              {item.number}
            </div>
            <div className="text-sm font-[Open_Sans] text-[#A55155]">
              {item.label}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
