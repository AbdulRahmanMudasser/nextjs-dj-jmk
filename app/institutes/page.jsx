"use client";

import { useState, useMemo } from "react";

// Components
import PageHero from "../components/institutes/InstHero";
import InstituteFilters from "../components/institutes/InsttitutesFilter";
import InstitutesTable from "../components/institutes/InstituteTable";
import InstitutesMap from "../components/institutes/InstituteMap";
import InstituteDetailsModal from "../components/institutes/InstittuteDetailsModal";


import {
  institutesData as DATA,
  cityOptions as CITIES,
  typeOptions as TYPES,
  programOptions as PROGRAMS,
} from "../data/institutes";

export default function InstitutesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [cityFilter, setCityFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [programFilter, setProgramFilter] = useState("All");
  const [viewMode, setViewMode] = useState("table"); // table | map
  const [selectedInstitute, setSelectedInstitute] = useState(null);

  // Apply Filters
  const filteredInstitutes = useMemo(() => {
    return DATA.filter((inst) => {
      const matchesName = inst.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const matchesCity =
        cityFilter === "All" || inst.city === cityFilter;

      const matchesType =
        typeFilter === "All" || inst.type === typeFilter;

      const matchesProgram =
        programFilter === "All" || inst.programs.includes(programFilter);

      return matchesName && matchesCity && matchesType && matchesProgram;
    });
  }, [searchTerm, cityFilter, typeFilter, programFilter]);

  return (
    <main className="min-h-screen bg-gray-50 pt-32">
      {/* Hero Section */}
      <PageHero
        title="Our Institutes"
        subtitle="Explore our network of educational campuses and find the one that suits your aspirations."
      />

      {/* Filters */}
    <section className="max-w-7xl mx-auto px-4 py-8">
  <InstituteFilters
    query={searchTerm}
    onQuery={setSearchTerm}
    city={cityFilter}
    onCity={setCityFilter}
    type={typeFilter}
    onType={setTypeFilter}
    program={programFilter}
    onProgram={setProgramFilter}
    cityOptions={CITIES}
    typeOptions={TYPES}
    programOptions={PROGRAMS}
    onReset={() => {
      setSearchTerm("");
      setCityFilter("All");
      setTypeFilter("All");
      setProgramFilter("All");
    }}
    viewMode={viewMode}
    onViewModeChange={setViewMode}
  />
</section>


      {/* Table / Map View */}
      <section className="max-w-7xl mx-auto px-4 pb-12">
        {viewMode === "table" ? (
          <InstitutesTable
            data={filteredInstitutes}
            onRowClick={(inst) => setSelectedInstitute(inst)}
          />
        ) : (
          <InstitutesMap
            data={filteredInstitutes}
            onMarkerClick={(inst) => setSelectedInstitute(inst)}
          />
        )}
      </section>

      {/* Institute Details Modal */}
      <InstituteDetailsModal
        institute={selectedInstitute}
        isOpen={!!selectedInstitute}
        onClose={() => setSelectedInstitute(null)}
      />
    </main>
  );
}
