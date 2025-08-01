import AboutFounder from "./components/AboutFounder";
import EventsSection from "./components/EventsSection";
import Hero from "./components/Hero";
import ServicesSection from "./components/ServicesSection";

export default function HomePage() {
  return (
    <div>
      <Hero />
      <AboutFounder />
      <ServicesSection />
      <EventsSection />
    </div>
  );
}
