import { ThunderCanvas } from "@/components/three/ThunderCanvas";
import { Navbar } from "@/components/landing/Navbar";
import { HeroSection } from "@/components/landing/HeroSection";
import { ExcelToThunderSection } from "@/components/landing/ExcelToThunderSection";
import { NewAgeFlowSection } from "@/components/landing/NewAgeFlowSection";
import { ImpactSection } from "@/components/landing/ImpactSection";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { CtaSection } from "@/components/landing/CtaSection";
import { Footer } from "@/components/landing/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#e8ded4] text-[#171717]">
      <ThunderCanvas />
      <Navbar />
      <main>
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
