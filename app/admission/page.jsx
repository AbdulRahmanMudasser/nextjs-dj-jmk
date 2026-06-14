import HeroSection from "../components/admissions/CurriculumHero";
import EligibilitySection from "../components/admissions/ElegibilitySection";
import AdmissionSteps from "../components/admissions/AdmissionSteps";
import DeadlinesSection from "../components/admissions/DeadlinesSection";
import RequiredDocs from "../components/admissions/RequiredDocs";
import AdmissionForm from "../components/admissions/AdmisssionForm";

export default function AdmissionPage() {
  return (
    <div className="relative">
      {/* Hero Section */}
      <HeroSection
        title="Admissions at JMK"
        subtitle="Begin your journey of knowledge and spirituality at Jamia Muhamdia Karimia"
        bgImage="/images/admission-bg.jpg"
      />

      <div className="max-w-6xl mx-auto px-4 py-12">
        <EligibilitySection />
        <AdmissionSteps />
        <DeadlinesSection />
        <RequiredDocs />
        <AdmissionForm />
      </div>

      {/* Sticky Apply Now Button → Redirects to Contact Page */}
      <a
        href="/contact"
        className="fixed bottom-6 right-6 bg-gradient-to-r from-[#88181C] to-[#210809] text-white px-5 py-3 rounded-full shadow-lg hover:from-[#97020B] transition"
      >
        Contact / Apply Now
      </a>
    </div>
  );
}
