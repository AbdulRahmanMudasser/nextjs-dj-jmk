"use client";

export default function CourseSchedule() {
  const schedule = [
    { course: "Dars-e-Nizami", duration: "6 years", timing: "Morning & Afternoon" },
    { course: "Hifz & Tajweed", duration: "2-3 years", timing: "Morning" },
    { course: "Computer Science", duration: "4 years", timing: "Afternoon" },
    { course: "Mathematics", duration: "4 years", timing: "Afternoon" },
  ];

  return (
    <section>
      <h2 className="text-3xl font-bold text-center text-slate-900 mb-6">
        Course Schedule
      </h2>

      <div className="overflow-x-auto">
        <table className="min-w-full table-auto bg-white rounded-2xl shadow">
          <thead>
            <tr className="bg-indigo-50 text-slate-900 font-semibold">
              <th className="px-6 py-3 text-left">Course</th>
              <th className="px-6 py-3 text-left">Duration</th>
              <th className="px-6 py-3 text-left">Timing</th>
            </tr>
          </thead>
          <tbody>
            {schedule.map((item) => (
              <tr key={item.course} className="border-b border-slate-200 hover:bg-indigo-50 transition">
                <td className="px-6 py-3">{item.course}</td>
                <td className="px-6 py-3">{item.duration}</td>
                <td className="px-6 py-3">{item.timing}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
