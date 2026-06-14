"use client";
import { Search, Table as TableIcon, Map as MapIcon } from "lucide-react";

export default function InstituteFilters({
  query, onQuery,
  city, onCity,
  type, onType,
  program, onProgram,
  cityOptions = [], typeOptions = [], programOptions = [],
  onReset,
  viewMode, onViewModeChange
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-6 gap-3">
      {/* Search */}
      <div className="md:col-span-2">
        <label className="block text-xs text-[#4A0E10]/70 font-[Rubik] mb-1">Search Institute</label>
        <div className="relative">
          <input
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            placeholder="Type a name…"
            className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-[#88181C]/25 focus:outline-none focus:ring-2 focus:ring-[#88181C]/30 font-[Open_Sans]"
          />
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#A55155] " />
        </div>
      </div>

      {/* City */}
      <div>
        <label className="block text-xs text-[#4A0E10]/70 font-[Rubik] mb-1">City</label>
        <select
          value={city}
          onChange={(e) => onCity(e.target.value)}
          className="w-full py-2.5 rounded-lg border border-[#88181C]/25 focus:outline-none focus:ring-2 focus:ring-[#88181C]/30 font-[Open_Sans]"
        >
          {cityOptions.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      {/* Type */}
      <div>
        <label className="block text-xs text-[#4A0E10]/70 font-[Rubik] mb-1">Institute Type</label>
        <select
          value={type}
          onChange={(e) => onType(e.target.value)}
          className="w-full py-2.5 rounded-lg border border-[#88181C]/25 focus:outline-none focus:ring-2 focus:ring-[#88181C]/30 font-[Open_Sans]"
        >
          {typeOptions.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>

      {/* Program */}
      <div>
        <label className="block text-xs text-[#4A0E10]/70 font-[Rubik] mb-1">Programs Offered</label>
        <select
          value={program}
          onChange={(e) => onProgram(e.target.value)}
          className="w-full py-2.5 rounded-lg border border-[#88181C]/25 focus:outline-none focus:ring-2 focus:ring-[#88181C]/30 font-[Open_Sans]"
        >
          {programOptions.map(p => <option key={p} value={p}>{p}</option>)}
        </select>
      </div>

      {/* Reset & View Mode */}
      <div className="flex flex-col justify-between gap-2">
        {/* Reset Button */}
        <button
          onClick={onReset}
          className="w-full py-2.5 rounded-lg font-[Rubik] border border-[#88181C]/30 text-[#88181C] hover:bg-[#88181C]/5"
        >
          Reset
        </button>

        {/* View Mode Switcher */}
        <div className="flex gap-1">
          <button
            onClick={() => onViewModeChange("table")}
            className={`flex-1 flex items-center justify-center gap-1 py-2 rounded-lg font-[Rubik] text-sm 
              ${viewMode === "table" 
                ? "bg-[#88181C] text-white" 
                : "bg-gray-100 text-[#4A0E10] hover:bg-gray-200"}`}
          >
            <TableIcon className="w-4 h-4" />
            Table
          </button>
          <button
            onClick={() => onViewModeChange("map")}
            className={`flex-1 flex items-center justify-center gap-1 py-2 rounded-lg font-[Rubik] text-sm 
              ${viewMode === "map" 
                ? "bg-[#88181C] text-white" 
                : "bg-gray-100 text-[#4A0E10] hover:bg-gray-200"}`}
          >
            <MapIcon className="w-4 h-4" />
            Map
          </button>
        </div>
      </div>
    </div>
  );
}
