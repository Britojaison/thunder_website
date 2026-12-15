"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useLenis } from "@/components/providers/SmoothScrollProvider";
import { Hero3DGrid } from "@/components/landing/Hero3DGrid";

export function HeroSection() {
  const scopeRef = useRef<HTMLElement>(null);
  const { scrollTo } = useLenis();
  const [inView, setInView] = useState(false);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    const el = scopeRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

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
          stagger: 0.08,
          delay: 0.12,
          ease: "power3.out",
        }
      );
    },
    { scope: scopeRef, dependencies: [settled] }
  );

  return (
    <section
      id="showcase"
      ref={scopeRef}
      className="relative z-10 grid min-h-[100dvh] w-full grid-cols-1 overflow-hidden bg-white lg:grid-cols-2"
    >
      {/* Full-hero Three.js 3D Radial Ring -> Row-by-Row Tilted Grid */}
      <Hero3DGrid active={inView} onIntroSettled={handleSettled} />

      {/* Left 50% spacer */}
      <div className="h-[46dvh] min-h-[340px] w-full lg:h-auto lg:min-h-[100dvh]" />

      {/* Right 50%: Swiss-editorial layout in Helvetica Now Display */}
      <div
        className={`hero-right-panel relative z-10 flex flex-col justify-between bg-white px-7 pt-24 pb-6 sm:px-12 lg:px-14 lg:pt-28 lg:pb-8 ${
          settled ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        {/* Top Swiss metadata row */}
        <div className="hero-stagger grid grid-cols-2 gap-6 text-xs leading-snug font-medium tracking-[-0.01em] text-[#171717] sm:text-sm">
          <div>
            <div>Stop using Excel</div>
            <div className="text-[#52504c]">Migrate to Thunder</div>
          </div>
          <div>
            <div>+ New-Age Creator OS</div>
            <div className="text-[#52504c]">Built for Indian Agencies</div>
          </div>
        </div>

        {/* Center editorial statement + CTAs */}
        <div className="my-auto py-8">
          <div className="hero-stagger mb-3 font-mono text-xs text-[#52504c]">
            (01)
          </div>
          <h1 className="hero-stagger max-w-lg text-3xl leading-[1.04] font-medium tracking-[-0.03em] text-[#171717] sm:text-4xl xl:text-[2.85rem]">
            Run Every Creator Deal, Pipeline &amp; Team Handoff with{" "}
            <span className="text-[#f4770b]">Unmatched Precision.</span>
          </h1>

          <div className="hero-stagger mt-7 flex flex-wrap items-center gap-3">
            <motion.a
              href="#migrate"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#migrate", { offset: -96 });
              }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-5 py-3 text-xs font-medium text-white transition-colors hover:bg-[#f4770b] hover:text-[#171717] sm:text-sm"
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
              className="rounded-full border border-[#171717]/15 bg-white px-5 py-3 text-xs font-medium text-[#171717] transition-colors hover:border-[#f4770b] sm:text-sm"
            >
              Explore the flow
            </motion.a>
          </div>
        </div>

        {/* Bottom giant Helvetica Now Display wordmark */}
        <div className="hero-stagger pt-10">
          <div className="origin-bottom scale-y-[1.42] text-[clamp(3.4rem,9.3vw,8.6rem)] leading-[0.8] font-bold tracking-[-0.06em] text-[#171717] select-none">
            THUNDER
          </div>
        </div>
      </div>
    </section>
  );
}
