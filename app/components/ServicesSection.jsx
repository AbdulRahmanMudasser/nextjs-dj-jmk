"use client";

import { motion } from "framer-motion";
import { FaSchool, FaBed, FaBookOpen } from "react-icons/fa";

const services = [
  {
    icon: <FaBookOpen className="text-3xl text-sky-600 dark:text-sky-400" />,
    title: "Free Education",
    description:
      "Providing high-quality Islamic and modern education absolutely free for deserving and needy students.",
  },
  {
    icon: <FaBed className="text-3xl text-sky-600 dark:text-sky-400" />,
    title: "Student Accommodation",
    description:
      "Separate clean hostels for Hifz and Alim students with food, bedding, and essential facilities.",
  },
  {
    icon: <FaSchool className="text-3xl text-sky-600 dark:text-sky-400" />,
    title: "Institutes",
    description:
      "Darul Uloom, Hifz-ul-Qur’an Department, Tajweed Institute, Girls Section, and Modern Education Centers.",
  },
];

export default function ServicesSection() {
  return (
    <section className="bg-slate-100 dark:bg-slate-800 py-16 px-6 md:px-20">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-10">
          Our Services
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-slate-900 rounded-xl p-6 shadow-md hover:shadow-lg transition-all"
            >
              <div className="mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold mb-2 text-gray-800 dark:text-white">
                {service.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
