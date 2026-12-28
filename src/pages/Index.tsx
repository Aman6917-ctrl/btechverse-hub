import { useCallback, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { ManifestoSection } from "@/components/sections/ManifestoSection";
import { JourneySection } from "@/components/sections/JourneySection";
import { ImpactSection } from "@/components/sections/ImpactSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ResourcesSection } from "@/components/sections/ResourcesSection";
import { BranchesSection } from "@/components/sections/BranchesSection";
import { MentorsSection } from "@/components/sections/MentorsSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { AIAssistantSection } from "@/components/sections/AIAssistantSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { Footer } from "@/components/layout/Footer";
import { Preloader } from "@/components/motion/Preloader";
import { CursorFollower } from "@/components/motion/CursorFollower";
import { KineticBands } from "@/components/motion/KineticBands";
import { SectionRail } from "@/components/motion/SectionRail";

const INTRO_KEY = "bv-intro-seen";

function shouldPlayIntro() {
  if (typeof window === "undefined") return false;
  if (window.location.hash) return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    return !sessionStorage.getItem(INTRO_KEY);
  } catch {
    return false;
  }
}

const Index = () => {
  const location = useLocation();
  const [intro, setIntro] = useState(shouldPlayIntro);
  const [heroReady, setHeroReady] = useState(!intro);
  const revealHero = useCallback(() => setHeroReady(true), []);
  const finishIntro = useCallback(() => {
    try {
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch {
      /* ignore */
    }
    setIntro(false);
  }, []);

  useEffect(() => {
    const hash = location.hash.slice(1); // e.g. "ai-assistant" or "resources"
    if (hash) {
      const el = document.getElementById(hash);
      if (el) {
        const t = setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
        return () => clearTimeout(t);
      }
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }
  }, [location.pathname, location.hash]);

  return (
    <div className="min-h-screen bg-background overflow-x-clip">
      {intro && <Preloader onReveal={revealHero} onDone={finishIntro} />}
      <CursorFollower />
      <SectionRail />
      <Navbar />
      <main>
        {heroReady ? <HeroSection /> : <section className="min-h-screen" />}
        <KineticBands />
        <ManifestoSection />
        <JourneySection />
        <StatsSection />
        <ImpactSection />
        <ServicesSection />
        <ResourcesSection />
        <BranchesSection />
        <MentorsSection />
        <PricingSection />
        <AIAssistantSection />
        <AboutSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
