import Hero from "./components/landing/Hero";
import LeadershipSection from "./components/landing/LeadershipSection";
import AboutJamiaKarimia from "./components/landing/AboutJamiaKarimia";
// import ContactSection from "./pages/page";
import EventsSection from "./components/landing/EventSec";
import Books from "./components/landing/Books";
export default function HomePage() {
  return (
    <div>
      <Hero />
      <AboutJamiaKarimia />
       <EventsSection />
      <LeadershipSection />
      <Books />

    </div>
  );
}
