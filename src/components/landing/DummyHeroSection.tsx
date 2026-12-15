"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Sparkles } from "lucide-react";
import { useLenis } from "@/components/providers/SmoothScrollProvider";

export function DummyHeroSection() {
  const scopeRef = useRef<HTMLElement>(null);
  const { scrollTo } = useLenis();

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      gsap.from(".dummy-hero-stagger", {
        opacity: 0,
        y: 22,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
      });
    },
    { scope: scopeRef }
  );

  return (
    <section
      ref={scopeRef}
      className="relative z-10 flex min-h-[100dvh] w-full flex-col items-center justify-center bg-white px-6 pt-24 pb-16 text-center"
    >
      <div className="dummy-hero-stagger mb-6 inline-flex items-center gap-2 rounded-full border border-[#171717]/10 bg-[#f5f5f5] px-4 py-1.5 text-xs font-medium text-[#171717]">
        <Sparkles className="h-3.5 w-3.5 text-[#f4770b]" />
        <span>New-Age Creator Operations • Built by LTCO</span>
      </div>

      <h1 className="dummy-hero-stagger max-w-4xl text-5xl leading-[0.95] font-bold tracking-[-0.04em] text-[#171717] sm:text-7xl md:text-8xl">
        THE NEW AGE OF{" "}
        <span className="text-[#f4770b]">CREATOR OPS</span>
      </h1>

      <p className="dummy-hero-stagger mt-6 max-w-xl text-sm leading-relaxed text-[#52504c] sm:text-base">
        Stop using Excel. Add any influencer, manage your 8-stage pipeline,
        collaborate with teammates, and keep historical data one click away.
      </p>

      <div className="dummy-hero-stagger mt-9 flex flex-wrap items-center justify-center gap-4">
        <motion.a
          href="#showcase"
          onClick={(e) => {
            e.preventDefault();
            scrollTo("#showcase", { offset: 0 });
          }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#f4770b] hover:text-[#171717]"
        >
          See Thunder in Motion
          <ArrowDown className="h-4 w-4" />
        </motion.a>

        <motion.a
          href="#migrate"
          onClick={(e) => {
            e.preventDefault();
            scrollTo("#migrate", { offset: -96 });
          }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="inline-flex items-center gap-2 rounded-full border border-[#171717]/15 bg-white px-6 py-3.5 text-sm font-medium text-[#171717] transition-colors hover:border-[#f4770b]"
        >
          Migrate from Excel
          <ArrowRight className="h-4 w-4" />
        </motion.a>
      </div>
    </section>
  );
}
