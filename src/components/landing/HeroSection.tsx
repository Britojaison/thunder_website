"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

const HERO_KPIS = [
  { label: "INR & GST Native", value: "₹100Cr+" },
  { label: "Pipeline Stages", value: "8x" },
  { label: "Zero-AI Sheet Import", value: "10K ROWS" },
  { label: "Print-Ready Decks", value: "A4 PDF" },
];

export function HeroSection() {
  const scopeRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      gsap.from(".hero-stagger", {
        opacity: 0,
        y: 22,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out",
      });
    },
    { scope: scopeRef }
  );

  return (
    <section
      ref={scopeRef}
      className="relative z-10 mx-auto flex min-h-[82vh] max-w-5xl flex-col items-center justify-center px-6 pt-20 pb-16 text-center"
    >
      <div className="hero-stagger glass-card mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-[#171717]">
        <Sparkles className="h-3.5 w-3.5 text-[#f4770b]" />
        <span>Built by LTCO for Indian Influencer Agencies</span>
      </div>

      <h1 className="hero-stagger font-display-anton max-w-4xl text-5xl leading-[0.95] tracking-wide text-[#171717] sm:text-7xl md:text-8xl">
        RUN EVERY{" "}
        <span className="text-[#f4770b]">CREATOR DEAL</span>{" "}
        AT THUNDER SPEED
      </h1>

      <p className="hero-stagger mt-6 max-w-2xl text-base text-[#52504c] sm:text-lg">
        Multi-tenant campaigns, Kanban pipelines, Lakh/Crore normalization,
        Meta Graph reel refresh, AI brief search, and client-safe A4 reports—all
        in one workspace.
      </p>

      <div className="hero-stagger mt-9 flex flex-wrap items-center justify-center gap-4">
        <motion.a
          href="#features"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="btn-thunder-primary inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm"
        >
          Explore Platform
          <ArrowRight className="h-4 w-4" />
        </motion.a>

        <motion.a
          href="#workflow"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="glass-card rounded-full px-7 py-3.5 text-sm font-medium text-[#171717] transition-colors hover:border-[#f4770b]"
        >
          View Architecture
        </motion.a>
      </div>

      <div className="hero-stagger mt-16 grid w-full grid-cols-2 gap-4 sm:grid-cols-4">
        {HERO_KPIS.map((kpi) => (
          <div
            key={kpi.label}
            className="glass-card rounded-2xl px-4 py-5 text-left"
          >
            <div className="kpi-number text-3xl text-[#f4770b] sm:text-4xl">
              {kpi.value}
            </div>
            <div className="mt-1 text-xs text-[#52504c]">{kpi.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
