"use client";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const events = [
  {
    title: "Annual Islamic Conference",
    date: "March 10, 2025",
    image: "/book1.jpg",
    description:
      "Daily Iftar gatherings during the holy month of Ramadan.",
  },
  {
    title: "Quran Recitation Competition",
    date: "April 5, 2025",
    image: "/book2.jpg",
    description:
      "Daily Iftar gatherings during the holy month of Ramadan.",
  },
  {
    title: "Ramadan Iftar Program",
    date: "March 25 - April 20, 2025",
    image: "/pir shb.jpg",
    description: "Daily Iftar gatherings during the holy month of Ramadan.",
  },
  {
    title: "Graduation Ceremony",
    date: "June 15, 2025",
    image: "/bg-hero.jpg",
    description: "Celebrating the achievements of our graduating students.",
  },
];

export default function EventsSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-[#A55155] via-[#4A0E10] to-[#0F172A] text-white">
      <div className="max-w-7xl mx-auto px-4 text-center">
        {/* Section Heading */}
        <motion.h2
          className="text-3xl sm:text-4xl font-[Monterch_Serif] font-bold mb-4 text-[#F3F4F6]"
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Upcoming <span className="text-[#FFDADA]">Events</span>
        </motion.h2>

        <motion.p
          className="text-gray-200 font-[Open_Sans] mb-12 max-w-2xl mx-auto leading-relaxed"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          Stay updated with our latest gatherings, competitions, and programs
          designed to inspire and unite the community.
        </motion.p>

        {/* Swiper Slider */}
        <Swiper
          modules={[Pagination, Navigation, Autoplay]}
          spaceBetween={24}
          slidesPerView={1}
          pagination={{ clickable: true }}
          navigation
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {events.map((event, index) => (
            <SwiperSlide key={index}>
              <motion.div
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-[#A55155]/40 border border-transparent hover:border-[#A55155]/60 transition-all duration-300"
                whileHover={{ scale: 1.03 }}
              >
                {/* Event Image */}
                <div className="relative h-120 w-full">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-all duration-300">
                    <button className="bg-[#88181C] text-white px-5 py-2 rounded-md shadow-md hover:bg-[#A55155] transition font-[Rubik] font-semibold">
                      Learn More
                    </button>
                  </div>
                </div>

                {/* Event Details */}
                {/* <div className="p-5 text-left">
                  <h3 className="text-lg font-bold text-[#4A0E10] mb-1 font-[Rubik]">
                    {event.title}
                  </h3>
                  <p className="text-sm text-[#A55155] mb-3 font-[Open_Sans]">
                    {event.date}
                  </p>
                  <p className="text-gray-700 text-sm font-[Open_Sans] leading-relaxed">
                    {event.description}
                  </p>
                </div> */}
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
