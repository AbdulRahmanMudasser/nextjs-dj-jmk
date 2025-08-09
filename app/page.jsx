import Hero from "./components/Hero";
import LeadershipSection from "./components/LeadershipSection";
import AboutJamiaKarimia from "./components/AboutJamiaKarimia";
// import ContactSection from "./pages/page";
import EventsSection from "./components/EventSec";
import Books from "./components/Books";
export default function HomePage() {
  return (
    <div>
      <Hero />
      <AboutJamiaKarimia />
       <EventsSection />
      <LeadershipSection />
     
      <Books />
      {/* <ContactSection /> */}
    </div>
  );
}
