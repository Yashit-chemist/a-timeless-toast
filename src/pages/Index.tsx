import { useCallback, useState } from "react";
import { AnimatePresence, MotionConfig, useReducedMotion } from "framer-motion";
import CelebrationSection from "@/components/wedding/CelebrationSection";
import CountdownTimer from "@/components/wedding/CountdownTimer";
import CoupleIntro from "@/components/wedding/CoupleIntro";
import FamilyBlessings from "@/components/wedding/FamilyBlessings";
import FlowerShower from "@/components/wedding/FlowerShower";
import Footer from "@/components/wedding/Footer";
import Gallery from "@/components/wedding/Gallery";
import HeroSection from "@/components/wedding/HeroSection";
import MusicControl from "@/components/wedding/MusicControl";
import Navbar from "@/components/wedding/Navbar";
import OpeningGateAnimation from "@/components/wedding/OpeningGateAnimation";
import { ArchClipDefs } from "@/components/wedding/Ornaments";
import OurStoryTimeline from "@/components/wedding/OurStoryTimeline";
import PetalAnimation from "@/components/wedding/PetalAnimation";
import VenueSection from "@/components/wedding/VenueSection";
import WeddingEvents from "@/components/wedding/WeddingEvents";
import { useAmbientMusic } from "@/hooks/use-ambient-music";

const Index = () => {
  const reducedMotion = useReducedMotion() === true;
  const [entered, setEntered] = useState(false);
  const enter = useCallback(() => setEntered(true), []);
  const music = useAmbientMusic({ autoStart: true });
  // Visitors who prefer reduced motion go straight to the invitation.
  const ready = entered || reducedMotion;

  return (
    <MotionConfig reducedMotion="user">
      <ArchClipDefs />
      <AnimatePresence>{!ready && <OpeningGateAnimation key="gate" onDone={enter} musicPlaying={music.playing} />}</AnimatePresence>

      <Navbar />
      <PetalAnimation />
      <FlowerShower active={ready} />
      <main className="overflow-x-clip">
        <HeroSection ready={ready} />
        <CoupleIntro />
        <OurStoryTimeline />
        <WeddingEvents />
        <CountdownTimer />
        <Gallery />
        <FamilyBlessings />
        <VenueSection />
        <CelebrationSection music={music} />
      </main>
      <Footer />
      <MusicControl music={music} variant="floating" />
    </MotionConfig>
  );
};

export default Index;
