// app/infrastructure/page.jsx
import HeroBanner from "../components/infrastructure/InfraHero"
import QuickStats from "../components/infrastructure/QuickStats"
import FacilitiesGrid from "../components/infrastructure/InfraFacilitiesGrid"
import GallerySection from "../components/infrastructure/InfraGallerySec"
import CampusVideo from "../components/infrastructure/InfraCampusVedio";
import InfraCTA from "../components/infrastructure/InfraCTA"
// (App Router) Optional SEO
export const metadata = {
  title: "Campus Infrastructure | Jamia Muhammadiya Karimia",
  description:
    "Explore our mosque, libraries, computer labs, hostels, sports complex, and dining hall — a campus built to help students thrive.",
};

export default function InfrastructurePage() {
  return (
    <main className="bg-white text-[#4A0E10]">
      <HeroBanner
        title="Experience a Campus Built for Your Success"
        subtitle="State-of-the-art facilities, a nurturing environment, and spaces that help you grow—in learning and in life."
        ctaPrimary={{ label: "Explore Facilities", href: "#facilities" }}
        ctaSecondary={{ label: "Apply Now", href: "/admissions" }}
        backgroundImage="/images/infrastructure/hero-campus.jpg" // dummy path
      />

      <section className="max-w-7xl mx-auto px-4 py-12 sm:py-16">
        <QuickStats
          items={[
            { icon: "BookOpen", number: "3", label: "Libraries" },
            { icon: "Cpu", number: "12", label: "Computer Labs" },
            { icon: "Users", number: "1000+", label: "Hostel Beds" },
            { icon: "Trophy", number: "5", label: "Sports Courts" },
            { icon: "Utensils", number: "2", label: "Dining Halls" },
            { icon: "Moon", number: "1", label: "Central Mosque" },
          ]}
        />
      </section>

      <section id="facilities" className="max-w-7xl mx-auto px-4 py-12 sm:py-16">
        <FacilitiesGrid
          cards={[
            {
              name: "Central Mosque",
              image: "/images/infrastructure/mosque.jpg",
              tone: "deep", // uses #4A0E10 surface
              points: [
                "Spacious prayer hall with serene ambiance",
                "Dedicated areas for students and staff",
                "Regular spiritual programs & guidance",
              ],
            },
            {
              name: "Main Library",
              image: "/images/infrastructure/library.jpg",
              tone: "light", // white card with brand text
              points: [
                "Extensive print & digital collections",
                "Quiet zones and group study rooms",
                "Research support & extended hours",
              ],
            },
            {
              name: "Computer Lab",
              image: "/images/infrastructure/lab.jpg",
              tone: "accent", // #A55155 surface
              points: [
                "Modern systems & high-speed internet",
                "Hands-on learning & practical sessions",
                "Industry-aligned software access",
              ],
            },
            {
              name: "Student Hostels",
              image: "/images/infrastructure/hostel.jpg",
              tone: "light",
              points: [
                "Comfortable rooms & study-friendly spaces",
                "24/7 security & resident support",
                "Nutritious meals and common lounges",
              ],
            },
            {
              name: "Sports Complex",
              image: "/images/infrastructure/sports.jpg",
              tone: "deep",
              points: [
                "Indoor & outdoor sports facilities",
                "Fitness & wellness programs",
                "Inter-campus tournaments",
              ],
            },
            {
              name: "Dining Hall",
              image: "/images/infrastructure/dining.jpg",
              tone: "accent",
              points: [
                "Balanced, hygienic meals",
                "Spacious seating & warm service",
                "Meal plans for residents & day scholars",
              ],
            },
          ]}
        />
      </section>

      <section className="max-w-7xl mx-auto px-4 py-12 sm:py-16">
        <GallerySection
          categories={["All", "Mosque", "Library", "Labs", "Hostel", "Sports", "Dining"]}
          images={[
            { src: "/book2.jpg", category: "Mosque" },
            { src: "/book2.jpg", category: "Library" },
            { src: "/book2.jpg", category: "Labs" },
            { src: "/book2.jpg", category: "Hostel" },
            { src: "/book2.jpg", category: "Sports" },
            { src: "/book2.jpg", category: "Dining" },
            { src: "/book2.jpg", category: "Library" },
            { src: "/book2.jpg", category: "Sports" },
          ]}
        />
      </section>

      {/* Optional video/story section */}
      <section className="max-w-7xl mx-auto px-4 py-12 sm:py-16">
        <CampusVideo
          title="Walk Through Our Campus"
          subtitle="A short tour that brings you closer to the spaces where you’ll learn, live, and lead."
          videoUrl="https://www.youtube.com/embed/zpOULjyy-n8?rel=0" // dummy
        />
      </section>

      <InfraCTA
        heading="Your Future Starts Here"
        subheading="Join a community designed to help you excel—academically, spiritually, and socially."
        primary={{ label: "Apply Now", href: "/admissions" }}
        secondary={{ label: "Book a Campus Visit", href: "/visit" }}
      />
    </main>
  );
}
