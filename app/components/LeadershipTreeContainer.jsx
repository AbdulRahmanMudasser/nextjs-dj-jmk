"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight } from "lucide-react";
import leadershipData from "../data/leaderShipData";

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
      text-white rounded-xl shadow-lg p-3 w-56 h-24 border border-[#A55155]/30 font-[Rubik]
      flex flex-col justify-between
      ${isFocused ? "ring-4 ring-[#A55155] ring-offset-2" : ""}`}
  >
    <div>
      <h3 className="text-sm font-bold font-[Monterch_Serif]">{leader.name}</h3>
      <p className="text-[11px] opacity-90 font-[Montserrat]">
        {leader.attributes.role}
      </p>
    </div>

    {/* Larger Arrow Button */}
    <button
      onClick={(e) => {
        e.stopPropagation();
        onSelect(leader);
      }}
      className="absolute bottom-2 right-2 p-2 rounded-full bg-white/25 hover:bg-white/35 transition"
    >
      <ChevronRight size={20} strokeWidth={2.5} />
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
      <div className="flex flex-col mt-6">
        {data.children.map((child, i) => (
          <div
            key={i}
            className="relative"
            style={{
              marginLeft: "80px",
              marginTop: "40px",
            }}
          >
            {/* Diagonal connecting line */}
            <div
              className="absolute -top-8 -left-8 w-12 h-12 border-l-2 border-b-2 border-[#A55155]"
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
    <div className="text-center my-16 relative">
      <h2 className="text-4xl sm:text-5xl font-[Monterch_Serif] text-[#88181C] mb-4">
        Our Lineage & Leadership
      </h2>

      <div className="relative min-h-screen flex items-center justify-center">
        {/* Tree wrapper */}
        <motion.div
          animate={{
            x: visibleLeader ? "-10vw" : "0vw", // shifted more left when card shows
          }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="flex items-center justify-center pr-4"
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
              className="absolute right-[8%] w-[500px] h-[700px] 
                bg-gradient-to-br from-[#A55155] via-[#97020B] to-[#88181C] 
                rounded-3xl shadow-2xl p-8 text-white border-2 border-[#88181C]/40
                overflow-y-auto scrollbar-hide"
              style={{
                scrollbarWidth: "none", // Firefox
                msOverflowStyle: "none", // IE/Edge
              }}
            >
              {/* Hide scrollbar for WebKit browsers */}
              <style jsx>{`
                .scrollbar-hide::-webkit-scrollbar {
                  display: none;
                }
              `}</style>

              {visibleLeader.attributes.image && (
                <img
                  src={visibleLeader.attributes.image}
                  alt={visibleLeader.name}
                  className="w-full h-72 object-cover rounded-xl mb-6"
                />
              )}
              <h2 className="text-3xl font-extrabold mb-3">
                {visibleLeader.name}
              </h2>
              <p className="text-lg opacity-90 mb-5 font-semibold">
                {visibleLeader.attributes.role}
              </p>
              <p className="text-base leading-relaxed">
                {visibleLeader.attributes.fullBio}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
