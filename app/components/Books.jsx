"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";

const categories = ["All", "Recommended", "Must Read"];

const booksData = [
  {
    title: "The Sealed Nectar",
    category: "Must Read",
    date: "2002",
    image: "/book1.jpg",
    description: "An award-winning biography of Prophet Muhammad ﷺ.",
  },
  {
    title: "Fortress of the Muslim",
    category: "Recommended",
    date: "1999",
    image: "/book2.jpg",
    description: "A collection of supplications from the Qur'an and Sunnah.",
  },
  {
    title: "In the Footsteps of the Prophet",
    category: "All",
    date: "2007",
    image: "book3.jpg",
    description: "Tariq Ramadan's spiritual portrait of the Prophet Muhammad ﷺ.",
  },

];

export default function Books() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredBooks = booksData.filter(
    (book) =>
      (activeCategory === "All" || book.category === activeCategory) &&
      book.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section className="py-16 bg-gradient-to-b from-[#FDFDFD] to-[#f7f5f5] text-[#4A0E10]">
      <div className="max-w-7xl mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-10">
          <motion.h2
            className="text-3xl sm:text-4xl font-[Monterch_Serif] font-bold mb-3 text-[#88181C]"
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            📚 Our Books Collection
          </motion.h2>
          <motion.p
            className="text-[#4A0E10]/80 font-[Open_Sans] max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Explore our curated list of Islamic books. Whether you're seeking
            deep knowledge, inspiration, or guidance, our collection has
            something for everyone.
          </motion.p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-[Rubik] font-semibold transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-[#88181C] text-white shadow-lg"
                  : "bg-[#A55155]/10 text-[#88181C] hover:bg-[#A55155]/20"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search */}
        {/* <div className="relative max-w-md mx-auto mb-10">
          <input
            type="text"
            placeholder="Search book by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-lg bg-[#A55155]/10 text-[#4A0E10] placeholder-[#4A0E10]/50 focus:outline-none focus:ring-2 focus:ring-[#88181C]"
          />
          <Search className="absolute left-3 top-3.5 text-[#4A0E10]/60" size={20} />
        </div> */}

        {/* Book Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredBooks.length > 0 ? (
            filteredBooks.map((book, idx) => (
              <motion.div
                key={idx}
                className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl border border-[#A55155]/20 transition-all duration-300"
                whileHover={{ scale: 1.03 }}
              >
                {/* Book Cover */}
                <div className="relative h-64 w-full">
                  <img
                    src={book.image}
                    alt={book.title}
                    className="w-full h-full object-cover"
                  />
                  {/* Published Date Badge */}
                  <span className="absolute top-3 left-3 bg-[#88181C] text-white text-xs font-semibold px-3 py-1 rounded-full shadow">
                    {book.date}
                  </span>
                </div>

                {/* Details */}
                <div className="p-4">
                  <h3 className="text-lg font-[Rubik] font-bold text-[#88181C] mb-2">
                    {book.title}
                  </h3>
                  <p className="text-[#4A0E10]/80 text-sm font-[Open_Sans]">
                    {book.description}
                  </p>
                </div>
              </motion.div>
            ))
          ) : (
            <p className="text-center text-[#A55155] col-span-full font-[Open_Sans]">
              No books found.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
