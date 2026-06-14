// components/AdmissionForm.jsx
export default function AdmissionForm() {
  return (
    <section className="bg-gray-100 p-6 rounded-lg shadow-md mb-10">
      <h2 className="text-2xl font-semibold text-[#210809] mb-4">Apply Now</h2>
      <form className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input type="text" placeholder="Full Name" className="p-2 border rounded" />
        <input type="text" placeholder="Father's Name" className="p-2 border rounded" />
        <input type="date" className="p-2 border rounded" />
        <input type="text" placeholder="Previous Qualification" className="p-2 border rounded" />
        <select className="p-2 border rounded">
          <option>Select Program</option>
          <option>Hifz</option>
          <option>Tajweed</option>
          <option>Dars-e-Nizami</option>
        </select>
        <button
          type="submit"
          className="col-span-2 bg-[#88181C] text-white py-2 rounded hover:bg-[#97020B] transition"
        >
          Submit Application
        </button>
      </form>
    </section>
  );
}
