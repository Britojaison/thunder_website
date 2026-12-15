"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { useLenis } from "@/components/providers/SmoothScrollProvider";

const HERO_KPIS = [
  { label: "INR & GST Native", value: "₹100Cr+" },
  { label: "Pipeline Stages", value: "8x" },
  { label: "Zero-AI Sheet Import", value: "10K ROWS" },
  { label: "Historical Recall", value: "1-CLICK" },
];

export function HeroSection() {
  const scopeRef = useRef<HTMLElement>(null);
  const { scrollTo } = useLenis();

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
        STOP USING EXCEL.{" "}
        <span className="text-[#f4770b]">MIGRATE TO THUNDER</span>
      </h1>

      <p className="hero-stagger mt-6 max-w-2xl text-base text-[#52504c] sm:text-lg">
        Work in the new age of creator ops. Add any influencer, run an 8-stage
        pipeline, collaborate with teammates in real time, and keep every
        historical quote and metric one click away.
      </p>

      <div className="hero-stagger mt-9 flex flex-wrap items-center justify-center gap-4">
        <motion.a
          href="#migrate"
          onClick={(e) => {
            e.preventDefault();
            scrollTo("#migrate", { offset: -96 });
          }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="btn-thunder-primary inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm"
        >
          Migrate From Excel
          <ArrowRight className="h-4 w-4" />
        </motion.a>

        <motion.a
          href="#workflow"
          onClick={(e) => {
            e.preventDefault();
            scrollTo("#workflow", { offset: -96 });
          }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="glass-card rounded-full px-7 py-3.5 text-sm font-medium text-[#171717] transition-colors hover:border-[#f4770b]"
        >
          See The New-Age Flow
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
