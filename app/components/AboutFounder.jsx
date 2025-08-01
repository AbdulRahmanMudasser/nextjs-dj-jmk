"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

export default function AboutFounder() {
  return (
    <section className="bg-gradient-to-b from-white to-gray-100 dark:from-slate-900 dark:to-slate-800 py-20 px-6 md:px-20 transition-colors duration-300">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16 md:gap-24">
        {/* Image Section */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="w-full md:w-1/2 group"
        >
          <div className="overflow-hidden rounded-3xl shadow-2xl transform transition duration-500 group-hover:scale-105">
            <Image
              src="/pir shb.jpg"
              alt="Shaabzada Saad-ur-Rehman"
              width={500}
              height={500}
              className="object-cover w-full h-auto transition duration-500 ease-in-out rounded-3xl"
            />
          </div>
        </motion.div>

        {/* Text Section */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="w-full md:w-1/2"
        >
          <h2 className="text-4xl font-extrabold tracking-tight mb-6 text-gray-900 dark:text-white transition-colors duration-300">
            About the Founder
          </h2>
          <p className="text-lg text-gray-700 dark:text-gray-300 mb-5 leading-relaxed transition-colors duration-300">
            <strong className="text-gray-900 dark:text-white font-semibold">
              Shaabzada Saad-ur-Rehman
            </strong>, the Custodian at{" "}
            <em className="italic text-sky-700 dark:text-sky-400">Eidgah Sharif</em>,
            is a dedicated Islamic scholar, visionary educator, and spiritual guide. His family has carried the torch of Islamic education and spirituality for generations.
          </p>
          <p className="text-lg text-gray-700 dark:text-gray-300 mb-5 leading-relaxed transition-colors duration-300">
            His forefathers laid the foundation of religious learning in the region,
            establishing <strong className="font-medium">Jamia Muhamdia Karimia</strong> to propagate Islamic values, Sufism, and moral discipline. Their tireless efforts laid a cornerstone in spreading peace and knowledge.
          </p>
          <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed transition-colors duration-300">
            Shaabzada Saad-ur-Rehman holds distinguished qualifications in Islamic Sciences,
            Hadith, and Tafsir. A well-known orator and writer, he has authored several books
            aimed at reviving Islamic teachings in a modern context.
          </p>

          <Link
            href="/about"
            className="inline-block mt-2 text-sky-600 dark:text-sky-400 font-semibold hover:underline hover:text-sky-700 dark:hover:text-sky-300 transition-colors duration-300"
          >
            Learn more about our founder →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
