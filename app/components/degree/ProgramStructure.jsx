// /components/degrees/ProgramStructure.jsx
export default function ProgramStructure({ isIslamic }) {
  return (
    <section className="mt-14">
      <h2 className="text-3xl font-bold text-center text-slate-900">Program Structure</h2>
      <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200">
        <table className="w-full border-collapse bg-white">
          <thead>
            <tr className="bg-slate-50 text-slate-900">
              <th className="px-4 py-3 border-b">Program</th>
              <th className="px-4 py-3 border-b">Duration</th>
              <th className="px-4 py-3 border-b">Examination</th>
              <th className="px-4 py-3 border-b">Affiliation</th>
            </tr>
          </thead>
          <tbody className="text-slate-700">
            {isIslamic ? (
              <>
                <Row p="Dars-e-Nizami" d="8 Years" e="Annual" a="Wifaq-ul-Madaris / Equiv." />
                <Row p="Hifz-ul-Qur’an" d="2–3 Years" e="Juz/Portion-wise" a="Internal + Certified Huffaz Panel" />
                <Row p="Tajweed & Qira’at" d="1–2 Years" e="Practical + Oral" a="Internal / Qira’at Boards" />
              </>
            ) : (
              <>
                <Row p="BS Computer Science" d="4 Years (8 Sem.)" e="Semester System" a="HEC Recognized University" />
                <Row p="BS English" d="4 Years (8 Sem.)" e="Semester System" a="HEC Recognized University" />
                <Row p="BS Mathematics" d="4 Years (8 Sem.)" e="Semester System" a="HEC Recognized University" />
              </>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function Row({ p, d, e, a }) {
  return (
    <tr className="hover:bg-slate-50">
      <td className="px-4 py-3 border-b">{p}</td>
      <td className="px-4 py-3 border-b">{d}</td>
      <td className="px-4 py-3 border-b">{e}</td>
      <td className="px-4 py-3 border-b">{a}</td>
    </tr>
  );
}
