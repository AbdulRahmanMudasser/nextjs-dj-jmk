import AboutHero from "../components/AboutHero";
import HistorySection from "../components/HistorySetion";
 import FounderMessage from "../components/FounderMessage";
 import  LeadershipTreeContainer  from "../components/LeadershipTreeContainer"
import VisionMissionSection from "../components/VisionMission";
 import WhyChooseJMK from "../components/WhyChooseJMK";
  import CallToAction from "../components/AboutCTA";
  import  leadershipData  from "../data/leaderShipData"

export default function AboutPage() {
  return (
    <div className="pt-[100px] bg-white text-[#4A0E10]">
      <AboutHero />
      <HistorySection />
      <FounderMessage />
  <LeadershipTreeContainer data={leadershipData} />;
      <VisionMissionSection />
      <WhyChooseJMK />
      <CallToAction />  
    </div>
  );
}
