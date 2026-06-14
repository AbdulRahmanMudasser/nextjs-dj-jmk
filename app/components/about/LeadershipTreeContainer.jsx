"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight } from "lucide-react";
import leadershipData from "../../data/leaderShipData";

const LeaderNode = ({ leader, onSelect, isFocused }) => (
  <motion.div
    whileHover={{
      scale: 1.05,
      boxShadow: "0 8px 24px #A5515544",
    }}
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4 }}
    className={`relative bg-gradient-to-br from-[#97020B] via-[#A55155] to-[#97020B] 
      text-white rounded-xl shadow-lg px-3 sm:px-8 py-2 sm:py-3 w-44 sm:w-56 min-h-[90px] border border-[#A55155]/30 font-[Rubik]
      flex flex-col justify-between overflow-hidden
      ${isFocused ? "ring-4 ring-[#A55155] ring-offset-2" : ""}`}
  >
    <div className="flex flex-col gap-0.5">
      <h3 className="text-xs sm:text-sm md:text-base font-bold font-[Monterch_Serif] leading-tight truncate">
        {leader.name}
      </h3>
      <p className="text-[10px] sm:text-[11px] md:text-xs opacity-90 font-[Montserrat] leading-snug line-clamp-2">
        {leader.attributes.role}
      </p>
    </div>
    <button
      onClick={(e) => {
        e.stopPropagation();
        onSelect(leader);
      }}
      className="absolute bottom-1 right-1 sm:bottom-2 sm:right-2 p-1.5 sm:p-1 rounded-full bg-white/25 hover:bg-white/35 transition"
    >
      <ChevronRight size={18} strokeWidth={2.5} />
    </button>
  </motion.div>
);

const TreeRenderer = ({ data, onSelect, focusedLeader, level = 0 }) => (
  <div className="relative flex flex-col items-start">
    <LeaderNode
      leader={data}
      onSelect={onSelect}
      isFocused={focusedLeader && focusedLeader.name === data.name}
    />

    {data.children && (
      <div className="flex flex-col mt-4 sm:mt-6 pb-16">
        {data.children.map((child, i) => (
          <div
            key={i}
            className="relative"
            style={{
              marginLeft: level === 0 ? "60px" : "40px", // smaller indent for mobile
              marginTop: "24px",
            }}
          >
            <div
              className="absolute -top-6 -left-6 w-10 h-10 sm:w-12 sm:h-12 border-l-2 border-b-2 border-[#A55155]"
              style={{ borderBottomLeftRadius: "12px" }}
            ></div>

            <TreeRenderer
              data={child}
              onSelect={onSelect}
              focusedLeader={focusedLeader}
              level={level + 1}
            />
          </div>
        ))}
      </div>
    )}
  </div>
);

export default function LeadershipTree() {
  const [visibleLeader, setVisibleLeader] = useState(null);

  const handleSelect = (leader) => {
    if (visibleLeader && visibleLeader.name === leader.name) {
      setVisibleLeader(null);
    } else {
      setVisibleLeader(leader);
    }
  };

  return (
    <div className="text-center my-10 sm:my-16 relative px-2 sm:px-4">
      <h2 className="text-2xl sm:text-4xl md:text-5xl font-[Monterch_Serif] text-[#88181C] mb-18">
        Our Lineage & Leadership
      </h2>

      <div className="relative flex flex-col md:flex-row items-center md:items-start justify-center">
        {/* Tree wrapper */}
        <motion.div
          animate={{
            x: visibleLeader && window.innerWidth >= 768 ? "-20vw" : "0vw",
          }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="flex items-center justify-center pr-0 md:pr-4"
        >
          <TreeRenderer
            data={leadershipData}
            onSelect={handleSelect}
            focusedLeader={visibleLeader}
          />
        </motion.div>

        {/* Detail Card */}
        <AnimatePresence>
          {visibleLeader && (
            <motion.div
              initial={{ x: 60, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 60, opacity: 0 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="mt-6 md:mt-0 md:absolute md:right-[5%] 
                w-full sm:w-[500px] max-w-full md:max-w-[500px] 
                max-h-[calc(100vh-4rem)] 
                bg-gradient-to-br from-[#A55155] via-[#97020B] to-[#88181C] 
                rounded-2xl sm:rounded-3xl shadow-2xl p-4 sm:p-8 text-white border-2 border-[#88181C]/40
                overflow-y-auto scrollbar-hide"
              style={{
                scrollbarWidth: "none",
                msOverflowStyle: "none",
              }}
            >
              <style jsx>{`
                .scrollbar-hide::-webkit-scrollbar {
                  display: none;
                }
              `}</style>

              {visibleLeader.attributes.image && (
                <img
                  src={visibleLeader.attributes.image}
                  alt={visibleLeader.name}
                  className="w-full h-48 sm:h-72 object-contain rounded-md mt-4 sm:mb-6"
                />
              )}
              <h2 className="text-xl sm:text-3xl font-extrabold mb-2 sm:mb-3">
                {visibleLeader.name}
              </h2>
              <p className="text-sm sm:text-lg opacity-90 mb-4 sm:mb-5 font-semibold">
                {visibleLeader.attributes.role}
              </p>
              <p className="text-xs sm:text-base leading-relaxed">
                {visibleLeader.attributes.fullBio}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
