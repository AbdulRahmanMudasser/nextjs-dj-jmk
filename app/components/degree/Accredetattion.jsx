// /components/degrees/Accreditation.jsx
export default function Accreditation({ isIslamic }) {
  return (
    <section className="mt-16 rounded-3xl bg-gradient-to-br from-emerald-50 to-emerald-100 border border-emerald-200 p-8 text-center">
      <h2 className="text-3xl font-bold text-emerald-900">Accreditation & Affiliations</h2>
      <p className="mt-3 text-emerald-800 max-w-3xl mx-auto">
        {isIslamic
          ? "Islamic programs align with recognized national boards (e.g., Wifaq-ul-Madaris) and internal scholarly review."
          : "Modern programs operate under HEC-recognized university affiliations and quality assurance standards."}
      </p>
      <div className="mt-6 flex items-center justify-center gap-3">
        <a
          href="/about#accreditation"
          className="rounded-xl bg-white px-5 py-2 border border-emerald-300 text-emerald-900 hover:bg-emerald-200/40 transition"
        >
          View Details
        </a>
        <a
          href="/admission"
          className="rounded-xl bg-gradient-to-r from-[#88181C] to-[#210809] px-5 py-2 text-white hover:opacity-90 transition"
        >
          Start Application
        </a>
      </div>
    </section>
  );
}
