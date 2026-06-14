"use client";

export default function CourseCategories() {
  const categories = [
    "Islamic Studies",
    "Arabic Language",
    "English & Literature",
    "Mathematics",
    "Computer Science",
    "Science & Social Studies",
  ];

  return (
    <section>
      <h2 className="text-3xl font-bold text-center text-slate-900 mb-6">
        Course Categories
      </h2>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {categories.map((cat) => (
          <div
            key={cat}
            className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition cursor-pointer text-center"
          >
            <h3 className="font-semibold text-lg">{cat}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
