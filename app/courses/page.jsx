"use client";

import CurriculumHero from "../components/admissions/CurriculumHero";
import CourseCategories from "../components/courses/CourseCategories";
import CourseDetails from "../components/courses/CourseDetails";
import EnrollmentInfo from "../components/courses/EnrollmentInfo";
import CourseSchedule from "../components/courses/CourseSchedule";

export default function CoursesPage() {
  return (
    <div>
      {/* Hero Section */}
      <CurriculumHero
        title="Courses at JMK"
        subtitle="Explore a diverse range of Islamic and modern courses designed to empower knowledge and character."
        bgImage="/images/courses-hero.jpg"
      />

      <div className="max-w-6xl mx-auto px-4 py-12 space-y-16">
        {/* Course Categories */}
        <CourseCategories />

        {/* Course Details */}
        <CourseDetails />

        {/* Enrollment Information */}
        <EnrollmentInfo />

        {/* Course Schedule */}
        <CourseSchedule />
      </div>
    </div>
  );
}
