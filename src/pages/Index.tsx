import FloatingPetals from "@/components/FloatingPetals";
import HeroSection from "@/components/HeroSection";
import MissingYouSection from "@/components/MissingYouSection";
import LoveLetterSection from "@/components/LoveLetterSection";
import RoseCounter from "@/components/RoseCounter";
import FooterSection from "@/components/FooterSection";
import MusicPlayer from "@/components/MusicPlayer";

const Index = () => (
  <div className="relative overflow-x-hidden">
    <FloatingPetals />
    <MusicPlayer />
    <HeroSection />
    <MissingYouSection />
    <LoveLetterSection />
    <RoseCounter />
    <FooterSection />
  </div>
);

export default Index;
