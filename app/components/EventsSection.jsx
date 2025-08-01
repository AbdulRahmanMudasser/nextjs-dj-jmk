'use client';

import { motion } from 'framer-motion';
import { FaUserGraduate, FaUsers, FaMosque, FaQuran } from 'react-icons/fa';
import { GiLaurelsTrophy } from 'react-icons/gi';

const events = [
  {
    icon: <FaMosque className="text-3xl text-rose-600 dark:text-rose-400" />,
    title: 'Urs Shareef',
    description:
      'Spiritual gatherings on the occasion of Urs of Hazrat and other Mashaykh, attended by thousands with zikr, bayanat and mehfil e naat.',
  },
  {
    icon: <GiLaurelsTrophy className="text-3xl text-rose-600 dark:text-rose-400" />,
    title: 'Annual Ceremony',
    description:
      'A grand event to honor alumni, Huffaz, Ulama graduates and award exceptional students with certificates and shields.',
  },
  {
    icon: <FaQuran className="text-3xl text-rose-600 dark:text-rose-400" />,
    title: 'Hifz & Ulama Graduation',
    description:
      'Dedicated ceremonies for students completing Hifz-ul-Quran or Dars-e-Nizami with formal sanad and speeches.',
  },
  {
    icon: <FaUsers className="text-3xl text-rose-600 dark:text-rose-400" />,
    title: 'Guest Scholars & Muftis',
    description:
      'Special programs with renowned Muftis and Islamic scholars from across the country delivering deep lectures and motivation.',
  },
  {
    icon: <FaUserGraduate className="text-3xl text-rose-600 dark:text-rose-400" />,
    title: 'Youth & Spiritual Camps',
    description:
      'Spiritual retreats and training camps for youth to build Islamic character, knowledge, and tarbiyah.',
  },
];

export default function EventsSection() {
  return (
    <section className="bg-white dark:bg-slate-900 py-16 px-6 md:px-20">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-10">
          Our Events & Gatherings
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {events.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-slate-100 dark:bg-slate-800 rounded-xl p-6 shadow-md hover:shadow-lg transition-all"
            >
              <div className="mb-4">{event.icon}</div>
              <h3 className="text-xl font-semibold mb-2 text-gray-800 dark:text-white">
                {event.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                {event.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
