import { useEffect, useState } from "react";
import { NotebookCover, notebookName } from "@/components/NotebookCover";
import { useLocation } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";
import { YearGuideSection } from "@/components/sections/YearGuideSection";
import { RoadmapSection } from "@/components/sections/RoadmapSection";
import { ClosingSection } from "@/components/sections/ClosingSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { BranchesSection } from "@/components/sections/BranchesSection";
import { MentorsSection } from "@/components/sections/MentorsSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { AIAssistantSection } from "@/components/sections/AIAssistantSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { Footer } from "@/components/layout/Footer";

const Index = () => {
  const location = useLocation();
  const [name, setName] = useState(notebookName);
  // Starts the hero's animations again once the cover has turned, so they are seen.
  const [turns, setTurns] = useState(0);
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
    <div className="home min-h-screen overflow-x-clip bg-background text-foreground">
      <NotebookCover onName={(written) => { setName(written); setTurns((n) => n + 1); }} />
      <Navbar />
      <main>
        <HeroSection key={turns} name={name} />
        <RoadmapSection />
        <YearGuideSection />
        <BranchesSection />
        <MentorsSection />
        <PricingSection />
        <AIAssistantSection />
        <AboutSection />
        <ClosingSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
