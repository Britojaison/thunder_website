"use client";

import { motion } from "framer-motion";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";

const IMPACT_METRICS = [
  {
    value: "10X",
    title: "Faster Creator Shortlisting",
    description:
      "Replace hours of digging through old tabs with natural-language AI brief search and instant roster filtering.",
  },
  {
    value: "1 CLICK",
    title: "Historical Data Recall",
    description:
      "Pull past payouts, 24h/7d/30d reel snapshots, and previous deliverables for any influencer in one click.",
  },
  {
    value: "100%",
    title: "Margin & GST Visibility",
    description:
      "Track client price vs. creator payout, TDS, and GST across every campaign stage—while keeping client decks clean.",
  },
  {
    value: "0",
    title: "Spreadsheet Version Chaos",
    description:
      "Account managers, talent teams, and finance collaborate on one live source of truth instead of conflicting Excel files.",
  },
];

export function ImpactSection() {
  return (
    <section
      id="impact"
      className="relative z-10 mx-auto max-w-6xl px-6 py-20"
    >
      <RevealOnScroll className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-[#f4770b] uppercase">
            Agency Impact
          </p>
          <h2 className="font-display-anton mt-2 text-4xl text-[#171717] sm:text-5xl">
            BUILT FOR MEASURABLE IMPACT
          </h2>
        </div>
        <p className="max-w-md text-sm text-[#52504c]">
          When your entire creator pipeline, team notes, and historical rates
          live in one place, every campaign ships faster and protects your
          agency margin.
        </p>
      </RevealOnScroll>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {IMPACT_METRICS.map((item, idx) => (
          <RevealOnScroll key={item.title} delay={idx * 0.06}>
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 320, damping: 24 }}
              className="glass-card flex h-full flex-col justify-between rounded-2xl p-6 transition-colors hover:border-[#f4770b]/50"
            >
              <div>
                <div className="kpi-number text-4xl text-[#f4770b] sm:text-5xl">
                  {item.value}
                </div>
                <h3 className="mt-3 text-lg font-semibold text-[#171717]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#52504c] sm:text-sm">
                  {item.description}
                </p>
              </div>
            </motion.div>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
}
