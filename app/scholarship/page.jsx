"use client";

import CurriculumHero from "../components/admissions/CurriculumHero";
import ScholarshipCategories from "../components/scholarship/ScholarshipCatagories";
import EligibilityCriteria from "../components/scholarship/EligbilityCriteria";
import ApplicationProcess from "../components/scholarship/ApplicationProcedure";
import SuccessStories from "../components/scholarship/SuccessStoreis";
import ScholarshipCTA from "../components/scholarship/ScholarshipCTA";

export default function ScholarshipPage() {
  return (
    <div>
      {/* Hero Section */}
      <CurriculumHero
        title="Scholarships at JMK"
        subtitle="Empowering students through academic excellence and financial support."
        bgImage="/images/scholarship-hero.jpg"
      />

      <div className="max-w-6xl mx-auto px-4 py-12 space-y-16">
        {/* Scholarship Categories */}
        <ScholarshipCategories />

        {/* Eligibility Criteria */}
        <EligibilityCriteria />

        {/* Application Process */}
        <ApplicationProcess />

        {/* Success Stories */}
        <SuccessStories />

        {/* Call to Action */}
        <ScholarshipCTA />
      </div>
    </div>
  );
}
