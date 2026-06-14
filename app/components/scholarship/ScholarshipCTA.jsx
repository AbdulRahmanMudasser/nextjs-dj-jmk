"use client";

export default function ScholarshipCTA() {
  return (
    <section className="text-center py-12 bg-gradient-to-r from-[#88181C] to-[#210809] rounded-2xl text-white mx-4 md:mx-0">
      <h2 className="text-3xl font-bold mb-4">Apply for Scholarships Today</h2>
      <p className="mb-6 max-w-xl mx-auto">
        Take the next step in your academic journey with JMK. Fill out the scholarship form and secure your opportunity.
      </p>
      <a
        href="/admission"
        className="bg-white text-[#88181C] font-bold px-6 py-3 rounded-full shadow hover:scale-105 transition"
      >
        Apply Now
      </a>
    </section>
  );
}
