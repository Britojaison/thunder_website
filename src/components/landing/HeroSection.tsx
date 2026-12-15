"use client";

import { useCallback, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useLenis } from "@/components/providers/SmoothScrollProvider";
import { Hero3DGrid } from "@/components/landing/Hero3DGrid";

export function HeroSection() {
  const scopeRef = useRef<HTMLElement>(null);
  const { scrollTo } = useLenis();
  const [settled, setSettled] = useState(false);

  const handleSettled = useCallback(() => {
    setSettled(true);
  }, []);

  useGSAP(
    () => {
      if (!settled) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(".hero-right-panel", { opacity: 1, x: 0 });
        gsap.set(".hero-stagger", { opacity: 1, y: 0 });
        return;
      }

      gsap.fromTo(
        ".hero-right-panel",
        { opacity: 0, x: 24 },
        { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" }
      );

      gsap.fromTo(
        ".hero-stagger",
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.09,
          delay: 0.12,
          ease: "power3.out",
        }
      );
    },
    { scope: scopeRef, dependencies: [settled] }
  );

  return (
    <section
      ref={scopeRef}
      className="relative z-10 grid min-h-[100dvh] w-full grid-cols-1 overflow-hidden bg-white lg:grid-cols-2"
    >
      {/* Full-hero Three.js 3D Radial Ring -> Row-by-Row Tilted Grid */}
      <Hero3DGrid onIntroSettled={handleSettled} />

      {/* Left 50% spacer */}
      <div className="h-[48dvh] min-h-[360px] w-full lg:h-auto lg:min-h-[100dvh]" />

      {/* Right 50%: Editorial typography & CTA (clips 50/50 seam once settled) */}
      <div
        className={`hero-right-panel relative z-10 flex flex-col justify-center bg-white px-7 py-14 sm:px-14 lg:px-16 xl:px-20 ${
          settled ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="mx-auto w-full max-w-xl">
          <h1 className="hero-stagger text-5xl leading-[0.98] font-semibold tracking-[-0.035em] text-[#171717] sm:text-6xl xl:text-[4.5rem]">
            Stop using
            <br />
            Excel. Migrate
            <br />
            to <span className="text-[#f4770b]">Thunder</span>
          </h1>

          {/* Asymmetric two-step editorial copy matching reference */}
          <div className="hero-stagger mt-7 space-y-5 text-sm leading-relaxed text-[#52504c] sm:text-[15px]">
            <p className="max-w-xs">
              Built for modern influencer agencies. Add any creator, run your
              pipeline, and collaborate with teammates.
            </p>
            <p className="ml-auto max-w-xs text-[#171717]/80">
              Keep historical data one click away. Work in the new age. Skip
              the messy spreadsheets.
            </p>
          </div>

          <div className="hero-stagger mt-9 flex flex-wrap items-center gap-4">
            <motion.a
              href="#migrate"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#migrate", { offset: -96 });
              }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#171717] px-6 py-3.5 text-sm font-medium text-[#e8ded4] shadow-[0_10px_24px_rgba(23,23,23,0.18)] transition-colors hover:bg-[#f4770b] hover:text-[#171717]"
            >
              Migrate to Thunder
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
              className="glass-card rounded-full px-6 py-3.5 text-sm font-medium text-[#171717] transition-colors hover:border-[#f4770b]"
            >
              Explore the flow
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}
