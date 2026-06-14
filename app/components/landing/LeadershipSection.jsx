"use client";

import { GraduationCap, Medal, BookOpen, Star } from "lucide-react";
import Image from "next/image";

const LeadershipSection = () => {
  return (
    <section className="bg-white py-12 px-4 sm:px-6 lg:px-8 shadow-[0_20px_40px_-10px_rgba(136,24,28,0.15)]">
      <div className="max-w-5xl mx-auto px-4 py-8   bg-white transition-all duration-300  ">
        {/* Heading */}
        <div className="max-w-5xl mx-auto text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-[Monterch_Serif] font-bold text-[#88181C] animate-fade-in">
            Our Esteemed Leadership
          </h2>
          <p className="text-[#4A0E10] font-[Open_Sans] font-medium mt-3 max-w-2xl mx-auto animate-fade-in-slow">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nesciunt
            sit asperiores ab necessitatibus distincti.
          </p>
        </div>

        {/* Card */}
        <div className="bg-[#fdfdfd] rounded-2xl shadow-md flex flex-col lg:flex-row overflow-hidden transition-transform duration-300 hover:scale-[1.01]">
          {/* Left: Image */}
          <div className="lg:w-1/2 flex items-center justify-center p-4">
            <div className="flex flex-col items-center relative group">
              {/* Image Circle */}
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-full overflow-hidden shadow-lg ring-4 ring-[#A55155]/30 transition-all duration-300 group-hover:scale-105">
                <Image
                  src="/pir shb.jpg"
                  alt="Sahabzada Saad-ur-Rahman"
                  width={288}
                  height={288}
                  className="object-cover w-full h-full"
                />
              </div>

              {/* Tag Below Image */}
              <span className="mt-0 bg-[#88181C] text-white text-sm sm:text-base font-[Rubik] font-semibold px-4 py-1 rounded-full shadow-md ring-1 ring-white backdrop-blur-sm transition-transform duration-300 group-hover:scale-105">
                Principal & Founder
              </span>
            </div>
          </div>

          {/* Right: Content */}
          <div className="lg:w-1/2 p-6 sm:p-10 flex flex-col gap-4 animate-slide-in-right">
            <h3 className="text-2xl font-[Monterch_Serif] font-semibold text-[#4A0E10]">
              Sahabzada Saad-ur-Rahman
            </h3>
            <h4 className="text-[#A55155] font-[Rubik] font-medium text-lg">
              Principal and Chief Scholar
            </h4>
            <p className="text-[#4A0E10] font-[Open_Sans] text-sm leading-relaxed">
              Sahabzada Saad-ur-Rahman leads Jamia Muhammadi Karimia with
              unwavering dedication to Islamic scholarship and modern education.
              His vision continues the legacy of service, learning, and
              excellence.
            </p>

            {/* Qualifications */}
            <h5 className="text-[#88181C] mt-4 font-[Rubik] font-semibold text-base">
              Qualifications & Achievements
            </h5>
            <ul className="space-y-3">
              {[
                {
                  icon: (
                    <GraduationCap className="text-[#A55155] w-5 h-5 mt-1" />
                  ),
                  text: "Master of Islamic Studies – Jamia Ashrafia",
                },
                {
                  icon: <BookOpen className="text-[#A55155] w-5 h-5 mt-1" />,
                  text: "Certified Hadith Scholar – Darul Uloom Karachi",
                },
                {
                  icon: <Star className="text-[#A55155] w-5 h-5 mt-1" />,
                  text: "Excellence Award in Religious Leadership – 2023",
                },
                {
                  icon: <Medal className="text-[#A55155] w-5 h-5 mt-1" />,
                  text: "Founder of Interfaith Harmony Conference, Lahore",
                },
              ].map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 hover:translate-x-1 transition-all duration-300"
                >
                  {item.icon}
                  <span className="text-[#4A0E10] text-sm font-[Open_Sans]">
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>

            {/* Quote */}
            <div className="mt-6 p-4 bg-[#A55155]/10 text-[#4A0E10] rounded-lg border-l-4 border-[#88181C] shadow-sm hover:shadow-md transition-all duration-300">
              <p className="italic text-sm font-[Open_Sans]">
                “Education rooted in faith is the foundation of a strong,
                peaceful, and progressive society.”
              </p>
              <p className="text-right mt-2 text-sm font-[Rubik] font-medium">
                — Sahabzada Saad-ur-Rahman
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeadershipSection;
