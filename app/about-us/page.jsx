import AboutHero from "../components/about/AboutHero";
import HistorySection from "../components/about/HistorySetion";
import FounderMessage from "../components/about/FounderMessage";
import LeadershipTreeContainer from "../components/about/LeadershipTreeContainer";
import VisionMissionSection from "../components/about/VisionMission";
import WhyChooseJMK from "../components/about/WhyChooseJMK";
import CallToAction from "../components/about/AboutCTA";
import leadershipData from "../data/leaderShipData";

export default function AboutPage() {
  return (
    <div className="pt-[100px] bg-white text-[#4A0E10]">
      <AboutHero />
      <HistorySection />
      <FounderMessage />
      <LeadershipTreeContainer data={leadershipData} />
      <VisionMissionSection />
      <WhyChooseJMK />
      <CallToAction />
    </div>
  );
}
