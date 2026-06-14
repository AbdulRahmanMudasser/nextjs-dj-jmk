// /app/degrees/page.jsx
"use client";

import CurriculumHero from "../components/admissions/CurriculumHero";
import DegreeTabs from "../components/degree/DegreeTabs.jsx";

export default function DegreesPage() {
  return (
    <div className="bg-gradient-to-b mt-30 from-slate-50 to-white min-h-screen">
      <CurriculumHero
        title="Degrees at JMK – Where Tradition Meets Modern Education"
        subtitle="Explore integrated Islamic & modern degree pathways designed to nurture scholars and professionals."
        bgImage="/images/degrees-bg.jpg" // change to your asset
      />

      {/* Tabs + all sections inside */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <DegreeTabs />
      </section>

      {/* Sticky CTA */}
      <a
        href="/admission"
        className="fixed bottom-6 right-6 bg-gradient-to-r from-[#88181C] to-[#210809] text-white px-5 py-3 rounded-full shadow-lg hover:opacity-90 transition"
      >
        Apply Now
      </a>
    </div>
  );
}
