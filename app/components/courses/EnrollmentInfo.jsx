"use client";

export default function EnrollmentInfo() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-center text-slate-900 mb-6">
        Enrollment Information
      </h2>
      <p className="text-center text-slate-600 max-w-3xl mx-auto">
        Students can enroll online or visit the campus. Fill out the admission form and submit required documents for verification. Ensure eligibility criteria are met before applying.
      </p>

      <div className="mt-6 flex justify-center">
        <a
          href="/admission"
          className="bg-gradient-to-r from-[#88181C] to-[#210809] text-white px-6 py-3 rounded-full shadow-lg hover:from-[#97020B] transition"
        >
          Apply Now
        </a>
      </div>
    </section>
  );
}
