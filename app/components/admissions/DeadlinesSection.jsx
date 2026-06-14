// components/DeadlinesSection.jsx
export default function DeadlinesSection() {
  return (
    <section className="mb-10">
      <h2 className="text-2xl font-semibold text-[#210809] mb-4">
        Important Deadlines
      </h2>
      <ul className="list-disc pl-6 text-gray-700 space-y-2">
        <li>Applications open: 1st March 2025</li>
        <li>Application deadline: 15th April 2025</li>
        <li>Admission test: 25th April 2025</li>
        <li>Classes commence: 10th May 2025</li>
      </ul>
    </section>
  );
}
