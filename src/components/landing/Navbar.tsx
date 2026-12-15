"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Zap } from "lucide-react";
import { useLenis } from "@/components/providers/SmoothScrollProvider";

const NAV_LINKS = [
  { label: "Migrate", href: "#migrate" },
  { label: "Flow", href: "#workflow" },
  { label: "Impact", href: "#impact" },
  { label: "Modules", href: "#features" },
];

export function Navbar() {
  const { scrollTo } = useLenis();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.65);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    scrollTo(href, { offset: -96 });
  };

  return (
    <header
      className={`fixed inset-x-0 top-4 z-50 px-4 transition-all duration-300 lg:left-1/2 lg:right-0 lg:px-8 ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-3 opacity-0"
      }`}
    >
      <nav className="glass-card mx-auto flex h-14 max-w-2xl items-center justify-between rounded-full px-5 shadow-[0_10px_32px_rgba(23,23,23,0.08)]">
        <a href="#" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f4770b] text-[#171717]">
            <Zap className="h-4 w-4 fill-current" />
          </span>
          <span className="font-display-anton text-xl tracking-wider text-[#171717]">
            THUNDER
          </span>
        </a>

        <div className="hidden items-center gap-7 text-sm text-[#52504c] md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="transition-colors hover:text-[#171717]"
            >
              {item.label}
            </a>
          ))}
        </div>

        <motion.a
          href="#get-started"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={(e) => handleNavClick(e, "#get-started")}
          className="btn-thunder-primary rounded-full px-4 py-2 text-xs sm:text-sm"
        >
          Request Access
        </motion.a>
      </nav>
    </header>
  );
}
