import { ThunderCanvas } from "@/components/three/ThunderCanvas";
import { Navbar } from "@/components/landing/Navbar";
import { DummyHeroSection } from "@/components/landing/DummyHeroSection";
import { HeroSection } from "@/components/landing/HeroSection";
import { ExcelToThunderSection } from "@/components/landing/ExcelToThunderSection";
import { NewAgeFlowSection } from "@/components/landing/NewAgeFlowSection";
import { ImpactSection } from "@/components/landing/ImpactSection";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { CtaSection } from "@/components/landing/CtaSection";
import { Footer } from "@/components/landing/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-white text-[#171717]">
      <ThunderCanvas />
      <Navbar />
      <main>
        <DummyHeroSection />
        <HeroSection />
        <ExcelToThunderSection />
        <NewAgeFlowSection />
        <ImpactSection />
        <FeaturesSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
