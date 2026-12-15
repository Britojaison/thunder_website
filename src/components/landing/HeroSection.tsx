"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useLenis } from "@/components/providers/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

const RAW_IMAGES = [
  "/images/B A R B A D A _ Bacalhau SRC on Behance.jpeg",
  "/images/CHANEL N°5.jpeg",
  "/images/Chinese-Inspired Smoking Cat Art Print _ Retro Cat Wall Decor.jpeg",
  "/images/Girl with pearl earring Mash-up by Melissa G.jpeg",
  "/images/Lucky 8 Ball Wall Art, Burgundy Glamour Print, Vintage Fashion Poster, Eclectic Home Decor, Digital Download - Etsy.jpeg",
  "/images/_ (1).jpeg",
  "/images/_ (2).jpeg",
  "/images/_ (3).jpeg",
  "/images/_.jpeg",
];

// 10 rows × 11 cards per row so both top and bottom bleed off-screen with zero gap
const ROWS = [
  [8, 2, 5, 0, 3, 6, 1, 4, 7, 2, 5],
  [0, 3, 6, 1, 4, 7, 2, 5, 8, 0, 3],
  [4, 1, 7, 2, 5, 8, 0, 3, 6, 4, 1],
  [2, 5, 8, 0, 3, 6, 4, 1, 7, 2, 5],
  [6, 4, 3, 5, 7, 1, 8, 2, 0, 6, 4],
  [1, 8, 2, 6, 0, 4, 3, 7, 5, 1, 8],
  [5, 0, 4, 8, 2, 3, 7, 6, 1, 5, 0],
  [7, 2, 5, 1, 6, 0, 3, 8, 4, 7, 2],
  [3, 6, 1, 4, 8, 2, 5, 0, 7, 3, 6],
  [5, 8, 0, 7, 2, 4, 6, 1, 3, 5, 8],
].map((row) => row.map((idx) => RAW_IMAGES[idx]));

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
        y: 20,
        duration: 0.75,
        stagger: 0.09,
        ease: "power2.out",
      });

      gsap.from(".hero-row-left", {
        x: -140,
        opacity: 0,
        duration: 1.15,
        stagger: 0.05,
        ease: "power3.out",
      });

      gsap.from(".hero-row-right", {
        x: 140,
        opacity: 0,
        duration: 1.15,
        stagger: 0.05,
        ease: "power3.out",
      });

      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: scopeRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      scrollTl
        .to(".hero-scroll-left", { x: -220, ease: "none" }, 0)
        .to(".hero-scroll-right", { x: 220, ease: "none" }, 0);
    },
    { scope: scopeRef }
  );

  return (
    <section
      ref={scopeRef}
      className="relative z-10 grid min-h-[100dvh] w-full grid-cols-1 overflow-hidden lg:grid-cols-2"
    >
      {/* Left 50%: Tilted isometric row-based card collage */}
      <div className="relative h-[48dvh] min-h-[360px] w-full overflow-hidden bg-white lg:h-auto lg:min-h-[100dvh]">
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{ perspective: "1000px" }}
        >
          <div
            className="flex w-[265%] shrink-0 flex-col gap-2.5 sm:gap-3"
            style={{
              transform:
                "rotateX(48deg) rotateY(10deg) rotateZ(-22deg)",
              transformStyle: "preserve-3d",
            }}
          >
            {ROWS.map((row, rowIdx) => (
              <div
                key={rowIdx}
                className={
                  rowIdx % 2 === 0 ? "hero-scroll-left" : "hero-scroll-right"
                }
              >
                <div
                  className={`grid grid-cols-11 gap-2.5 sm:gap-3 ${rowIdx % 2 === 0 ? "hero-row-left" : "hero-row-right"
                    }`}
                >
                  {row.map((src, colIdx) => (
                    <div
                      key={`${rowIdx}-${colIdx}`}
                      className="group relative aspect-[4/5] w-full overflow-hidden rounded-lg border border-white/40 bg-[#171717]/5 shadow-[0_10px_22px_rgba(23,23,23,0.16)]"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={encodeURI(src)}
                        alt={`Creator campaign showcase ${rowIdx + 1}-${colIdx + 1}`}
                        loading="eager"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right 50%: Editorial typography & CTA */}
      <div className="flex flex-col justify-center px-7 py-14 sm:px-14 lg:px-16 xl:px-20">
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
