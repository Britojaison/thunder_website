import { RevealOnScroll } from "@/components/motion/RevealOnScroll";

export function Footer() {
  return (
    <footer
      id="get-started"
      className="relative z-10 border-t border-[#171717]/10 bg-[#e8ded4]/85 backdrop-blur-md"
    >
      <RevealOnScroll className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-10 text-xs text-[#52504c] sm:flex-row">
        <div className="flex items-center gap-2">
          <span className="font-display-anton text-base tracking-wider text-[#171717]">
            THUNDER
          </span>
          <span>by LTCO</span>
        </div>
        <p>
          Base landing scaffold — Next.js, GSAP, Lenis, Framer Motion &amp;
          Three.js
        </p>
      </RevealOnScroll>
    </footer>
  );
}
