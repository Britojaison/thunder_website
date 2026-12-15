"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";
import { ArrowDown, Zap } from "lucide-react";
import { useLenis } from "@/components/providers/SmoothScrollProvider";

const STICKERS = {
  topLeft: [
    {
      src: "/images/Chinese-Inspired Smoking Cat Art Print _ Retro Cat Wall Decor.jpeg",
      cls: "-top-6 -left-6 w-32 sm:w-44 -rotate-12 z-20",
    },
    {
      src: "/images/Girl with pearl earring Mash-up by Melissa G.jpeg",
      cls: "top-14 left-24 sm:top-20 sm:left-32 w-24 sm:w-32 rotate-6 z-10",
    },
    {
      src: "/images/_.jpeg",
      cls: "top-32 -left-4 sm:top-44 w-28 sm:w-36 rotate-12 z-30",
    },
  ],
  topRight: [
    {
      src: "/images/CHANEL N°5.jpeg",
      cls: "-top-4 -right-4 w-28 sm:w-36 rotate-12 z-20",
    },
    {
      src: "/images/_ (1).jpeg",
      cls: "top-16 right-20 sm:top-20 sm:right-28 w-24 sm:w-28 -rotate-6 z-10",
    },
  ],
  bottomRight: [
    {
      src: "/images/Lucky 8 Ball Wall Art, Burgundy Glamour Print, Vintage Fashion Poster, Eclectic Home Decor, Digital Download - Etsy.jpeg",
      cls: "-bottom-6 -right-4 w-32 sm:w-44 -rotate-6 z-20",
    },
    {
      src: "/images/_ (2).jpeg",
      cls: "bottom-20 right-24 sm:bottom-24 sm:right-32 w-24 sm:w-32 rotate-12 z-10",
    },
    {
      src: "/images/_ (3).jpeg",
      cls: "-bottom-4 right-28 sm:right-40 w-24 sm:w-28 -rotate-12 z-30",
    },
  ],
};

export function DummyHeroSection() {
  const scopeRef = useRef<HTMLElement>(null);
  const { scrollTo } = useLenis();

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      gsap.from(".bateau-stagger", {
        opacity: 0,
        y: 18,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
      });

      gsap.from(".bateau-sticker", {
        scale: 0.82,
        opacity: 0,
        duration: 0.9,
        stagger: 0.06,
        ease: "back.out(1.3)",
      });
    },
    { scope: scopeRef }
  );

  const renderSticker = (
    item: { src: string; cls: string },
    idx: number,
    group: string
  ) => (
    <div
      key={`${group}-${idx}`}
      className={`bateau-sticker pointer-events-none absolute aspect-[4/5] overflow-hidden rounded-xl border-[5px] border-white bg-white shadow-[0_12px_28px_rgba(23,23,23,0.14)] ${item.cls}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={encodeURI(item.src)}
        alt=""
        loading="eager"
        className="h-full w-full object-cover"
      />
    </div>
  );

  return (
    <section
      ref={scopeRef}
      className="relative z-10 flex min-h-[100dvh] w-full flex-col items-center justify-between overflow-hidden bg-white px-6 py-10 text-center"
    >
      {/* Corner die-cut sticker clusters */}
      {STICKERS.topLeft.map((item, idx) => renderSticker(item, idx, "tl"))}
      {STICKERS.topRight.map((item, idx) => renderSticker(item, idx, "tr"))}
      {STICKERS.bottomRight.map((item, idx) => renderSticker(item, idx, "br"))}

      {/* Top center emblem */}
      <div className="bateau-stagger relative z-20 flex flex-col items-center pt-2">
        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#171717]/15 bg-white text-[#171717] shadow-sm">
          <Zap className="h-5 w-5 fill-[#f4770b] text-[#f4770b]" />
        </span>
      </div>

      {/* Dead center editorial wordmark & minimal cue */}
      <div className="relative z-20 my-auto flex flex-col items-center">
        <h1 className="bateau-stagger text-[clamp(3.2rem,9vw,7rem)] leading-none font-medium tracking-[0.14em] text-[#171717] select-none">
          THUNDER<span className="text-[#f4770b]">.</span>
        </h1>
        <p className="bateau-stagger mt-5 max-w-md text-sm tracking-[-0.01em] text-[#52504c] sm:text-base">
          Stop using Excel. Migrate to the new-age creator OS.
        </p>

        <motion.button
          type="button"
          onClick={() => scrollTo("#showcase", { offset: 0 })}
          whileHover={{ y: 2 }}
          whileTap={{ scale: 0.96 }}
          className="bateau-stagger mt-8 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#171717]/15 bg-white px-5 py-2.5 text-xs font-medium text-[#171717] shadow-sm transition-colors hover:border-[#f4770b]"
        >
          <span>Scroll to explore</span>
          <ArrowDown className="h-3.5 w-3.5 text-[#f4770b]" />
        </motion.button>
      </div>

      {/* Bottom center minimal copyright/brand note */}
      <div className="bateau-stagger relative z-20 text-[11px] tracking-[0.04em] text-[#78746e]">
        Built by LTCO for Indian Influencer Agencies.
      </div>
    </section>
  );
}
