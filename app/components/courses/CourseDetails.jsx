"use client";

export default function CourseDetails() {
  const courses = [
    {
      title: "Dars-e-Nizami",
      type: "Islamic",
      description: "Comprehensive traditional Islamic curriculum including Fiqh, Hadith, Tafseer, Usul, and Arabic.",
    },
    {
      title: "Hifz & Tajweed",
      type: "Islamic",
      description: "Memorization of the Quran with correct pronunciation and recitation rules.",
    },
    {
      title: "Computer Science",
      type: "Modern",
      description: "Programming, algorithms, web development, and practical projects.",
    },
    {
      title: "Mathematics",
      type: "Modern",
      description: "Conceptual and applied mathematics for academic and professional growth.",
    },
  ];

  return (
    <section>
      <h2 className="text-3xl font-bold text-center text-slate-900 mb-6">
        Course Details
      </h2>

      <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-8">
        {courses.map((course) => (
          <div key={course.title} className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">{course.title}</h3>
            <span className="text-sm font-medium text-indigo-600">{course.type}</span>
            <p className="mt-2 text-slate-600">{course.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
