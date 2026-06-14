"use client";
import { motion } from "framer-motion";

export default function CampusVideo({ title, subtitle, videoUrl }) {
  return (
    <div className="rounded-2xl border border-[#88181C]/15 overflow-hidden bg-gradient-to-br from-white to-[#88181C]/5">
      <div className="p-6 sm:p-8">
        <motion.h3
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-[Monterch_Serif] text-2xl sm:text-3xl text-[#4A0E10]"
        >
          {title}
        </motion.h3>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-1 text-[#4A0E10]/80 font-[Open_Sans]"
        >
          {subtitle}
        </motion.p>
      </div>

      <div className="aspect-video w-full bg-[#4A0E10]/10">
        <iframe
          className="h-full w-full"
          src={videoUrl}
          title="Campus Tour"
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture;"
          referrerPolicy="no-referrer"
        />
      </div>
    </div>
  );
}
