"use client";

import { motion } from "framer-motion";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";

const EDITORIAL_FEATURES = [
  {
    tag: "CAMPAIGNS & DEALS",
    title: "Kanban Pipeline & Margin Control",
    description:
      "Track client price vs. creator payout, GST/TDS invoices, and 8 customizable pipeline stages with optimistic drag-and-drop.",
  },
  {
    tag: "DISCOVERY & AI BRIEF",
    title: "Natural-Language Creator Search",
    description:
      "Turn briefs like 'Tamil mom creators in Coimbatore, 20k–100k, under ₹10k' into filtered rosters with competitor exclusion.",
  },
  {
    tag: "SMART IMPORT ENGINE",
    title: "6-Step Zero-AI Sheet Importer",
    description:
      "Fuzzy column mapping, E.164 phone cleaning, Lakh/Crore parsing, 2-level deduplication, and field-level rollback.",
  },
  {
    tag: "LIVE PERFORMANCE",
    title: "Meta Graph Reel Refresh",
    description:
      "Batch-sync public likes, comments, and reel views at 24h, 7d, and 30d snapshots while preserving manual Insights metrics.",
  },
  {
    tag: "CLIENT REPORTING",
    title: "A4 Print-Ready Brand Decks",
    description:
      "Strict RLS-enforced client views that strip internal payouts & margins, auto-paginating into customizable A4 PDF decks.",
  },
];

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="relative z-10 mx-auto max-w-6xl px-6 py-24"
    >
      <RevealOnScroll className="mb-12 text-center">
        <p className="text-xs font-semibold tracking-[0.2em] text-[#f4770b] uppercase">
          Core Modules
        </p>
        <h2 className="font-display-anton mt-2 text-4xl text-[#171717] sm:text-5xl">
          BUILT FOR AGENCY OPERATIONS
        </h2>
      </RevealOnScroll>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {EDITORIAL_FEATURES.map((feature, idx) => (
          <RevealOnScroll key={feature.tag} delay={idx * 0.06}>
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 320, damping: 24 }}
              className="glass-card group relative h-full overflow-hidden rounded-2xl p-6 transition-colors hover:border-[#f4770b]/50"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-16 h-36 w-36 rounded-full bg-[#f4770b] opacity-10 blur-3xl transition-opacity duration-300 group-hover:opacity-20"
              />
              <span className="text-[11px] font-semibold tracking-[0.16em] text-[#f4770b] uppercase">
                {feature.tag}
              </span>
              <h3 className="mt-3 text-xl font-semibold text-[#171717]">
                {feature.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#52504c]">
                {feature.description}
              </p>
            </motion.div>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
}
