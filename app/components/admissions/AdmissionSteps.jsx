// components/AdmissionSteps.jsx
const steps = [
  "Online form submission",
  "Test / Interview",
  "Document verification",
  "Final selection & admission confirmation",
];

export default function AdmissionSteps() {
  return (
    <section className="mb-10">
      <h2 className="text-2xl font-semibold text-[#210809] mb-6">
        Admission Process
      </h2>
      <div className="flex flex-col md:flex-row gap-6">
        {steps.map((step, idx) => (
          <div key={idx} className="flex-1 flex items-start">
            <div className="flex flex-col items-center mr-4">
              <div className="w-10 h-10 flex items-center justify-center bg-[#88181C] text-white font-bold rounded-full">
                {idx + 1}
              </div>
              {idx < steps.length - 1 && (
                <div className="w-1 h-full bg-gray-300"></div>
              )}
            </div>
            <p className="text-gray-700">{step}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
