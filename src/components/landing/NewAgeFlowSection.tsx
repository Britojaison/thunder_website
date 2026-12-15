"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  History,
  Kanban,
  Plus,
  UserPlus,
  Users,
} from "lucide-react";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";

interface FlowStep {
  id: string;
  number: string;
  label: string;
  headline: string;
  description: string;
  icon: typeof UserPlus;
  highlights: string[];
  previewTitle: string;
  previewBadge: string;
  previewRows: { left: string; middle: string; right: string }[];
}

const FLOW_STEPS: FlowStep[] = [
  {
    id: "add",
    number: "01",
    label: "Add Any Influencer",
    headline: "Add any creator—from anywhere—in one click",
    description:
      "Drop an Instagram handle, paste a bulk Excel sheet, or run an AI brief search. Thunder auto-enriches follower tiers, city, language, and deduplicates against your existing roster.",
    icon: UserPlus,
    highlights: [
      "Add nano, micro, macro, or celebrity creators with zero friction",
      "Natural-language brief search with competitor exclusion",
      "Automatic E.164 WhatsApp & INR rate normalization",
    ],
    previewTitle: "Creator Roster • Quick Add",
    previewBadge: "Any Handle or Sheet",
    previewRows: [
      { left: "@kavya.eats", middle: "Chennai • 84K • Food", right: "₹18,000" },
      { left: "@rohan.tech", middle: "Bengaluru • 310K • Tech", right: "₹65,000" },
      { left: "@meera.momlife", middle: "Coimbatore • 42K • Tamil", right: "₹9,500" },
    ],
  },
  {
    id: "pipeline",
    number: "02",
    label: "Kanban Pipeline",
    headline: "8-stage pipeline built for deal velocity",
    description:
      "Move every creator from Outreach to Settled with optimistic drag-and-drop. Track client price vs. creator payout, GST/TDS status, and deliverables in real time.",
    icon: Kanban,
    highlights: [
      "8 customizable stages from Outreach to Settled",
      "Live client price, creator payout & net agency margin",
      "Automated deliverable due-date & invoice tracking",
    ],
    previewTitle: "Diwali Launch Campaign • Pipeline",
    previewBadge: "8 Stages Active",
    previewRows: [
      { left: "Negotiating", middle: "@kavya.eats • 1 Reel + 2 Stories", right: "Margin 28%" },
      { left: "Scripting", middle: "@rohan.tech • Integration Reel", right: "Margin 32%" },
      { left: "Live (24h)", middle: "@meera.momlife • Festive Unboxing", right: "142K Views" },
    ],
  },
  {
    id: "collaborate",
    number: "03",
    label: "Collaborate",
    headline: "Your whole team in one live workspace",
    description:
      "Account managers, talent coordinators, and finance work off the exact same record. Assign owners, leave internal negotiation notes, and lock sensitive margins by role.",
    icon: Users,
    highlights: [
      "Multi-tenant agency workspaces with role-based permissions",
      "Real-time deal ownership & @mention handoffs",
      "No more conflicting spreadsheet copies on WhatsApp or Slack",
    ],
    previewTitle: "Team Activity • Live Sync",
    previewBadge: "4 Teammates Online",
    previewRows: [
      { left: "Priya (AM)", middle: "Approved script v2 for @rohan.tech", right: "Just now" },
      { left: "Arjun (Talent)", middle: "Locked ₹18K payout with @kavya.eats", right: "4m ago" },
      { left: "Sneha (Finance)", middle: "GST invoice verified • TDS 10%", right: "12m ago" },
    ],
  },
  {
    id: "history",
    number: "04",
    label: "Historical Data",
    headline: "Every past deal & metric, one click away",
    description:
      "Never dig through 2023 folders again. Click any creator to pull their complete quote history, past campaign deliverables, and 24h / 7d / 30d Meta Graph performance snapshots.",
    icon: History,
    highlights: [
      "1-click access to every historical quote and final payout",
      "24h, 7d, and 30d reel snapshots preserved forever",
      "Instant comparison against previous brand campaigns",
    ],
    previewTitle: "Creator Archive • @kavya.eats",
    previewBadge: "1-Click History",
    previewRows: [
      { left: "Summer Glow '25", middle: "1 Reel • 210K Views • 6.4% ER", right: "Paid ₹15,000" },
      { left: "Pongal Special '25", middle: "2 Reels • 380K Views • 7.1% ER", right: "Paid ₹16,500" },
      { left: "Festive Drop '24", middle: "1 Reel • 165K Views • 5.8% ER", right: "Paid ₹12,000" },
    ],
  },
  {
    id: "reports",
    number: "05",
    label: "Impact & Reports",
    headline: "Live impact & client-safe A4 decks in one click",
    description:
      "Sync Meta Graph reel metrics automatically and export print-ready A4 PDF brand decks. Client views strictly strip internal payouts and agency margins.",
    icon: FileText,
    highlights: [
      "Batch-sync public likes, comments, and reel views",
      "Strict RLS-enforced client reports with zero margin leaks",
      "Auto-paginated A4 PDF decks with your brand accent",
    ],
    previewTitle: "Client Deck • A4 Export Ready",
    previewBadge: "Margins Stripped",
    previewRows: [
      { left: "Total Reach", middle: "4.8M Organic Views across 18 Reels", right: "+34% vs Goal" },
      { left: "Avg Engagement", middle: "6.2% ER • 284K Likes & Saves", right: "Verified" },
      { left: "Client Access", middle: "Shareable A4 PDF & Live Link", right: "1-Click Export" },
    ],
  },
];

export function NewAgeFlowSection() {
  const [activeId, setActiveId] = useState<string>("add");
  const activeStep =
    FLOW_STEPS.find((step) => step.id === activeId) ?? FLOW_STEPS[0];

  return (
    <section
      id="workflow"
      className="relative z-10 mx-auto max-w-6xl px-6 py-20"
    >
      <div id="reports" className="sr-only" aria-hidden="true" />
      <RevealOnScroll className="text-center">
        <p className="text-xs font-semibold tracking-[0.2em] text-[#f4770b] uppercase">
          Work In The New Age
        </p>
        <h2 className="font-display-anton mt-2 text-4xl text-[#171717] sm:text-5xl">
          ONE CONNECTED AGENCY FLOW
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#52504c] sm:text-base">
          From adding any influencer to closing the pipeline, collaborating with
          teammates, and pulling historical data in one click.
        </p>
      </RevealOnScroll>

      {/* Step selector pills */}
      <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
        {FLOW_STEPS.map((step) => {
          const Icon = step.icon;
          const isActive = step.id === activeStep.id;
          return (
            <button
              key={step.id}
              type="button"
              onClick={() => setActiveId(step.id)}
              className={`glass-card inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2.5 text-xs font-medium transition-all sm:text-sm ${
                isActive
                  ? "border-[#f4770b] bg-[#171717] text-[#e8ded4] shadow-[0_8px_24px_rgba(23,23,23,0.14)]"
                  : "text-[#52504c] hover:border-[#f4770b]/50 hover:text-[#171717]"
              }`}
            >
              <span
                className={`font-mono text-[11px] font-bold ${
                  isActive ? "text-[#f4770b]" : "text-[#78746e]"
                }`}
              >
                {step.number}
              </span>
              <Icon className="h-3.5 w-3.5" />
              <span>{step.label}</span>
            </button>
          );
        })}
      </div>

      {/* Interactive flow stage */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeStep.id}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.24 }}
          className="glass-card mt-8 grid gap-8 rounded-3xl p-7 lg:grid-cols-12 lg:p-9"
        >
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#f4770b]/15 px-3 py-1 font-mono text-xs font-semibold text-[#d96304]">
                STEP {activeStep.number} • {activeStep.label.toUpperCase()}
              </span>
              <h3 className="mt-4 text-2xl font-semibold text-[#171717] sm:text-3xl">
                {activeStep.headline}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#52504c] sm:text-base">
                {activeStep.description}
              </p>
            </div>

            <ul className="mt-6 space-y-2.5">
              {activeStep.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-xs font-medium text-[#171717] sm:text-sm"
                >
                  <Plus className="h-3.5 w-3.5 shrink-0 text-[#f4770b]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full rounded-2xl border border-[#171717]/10 bg-white/70 p-5 shadow-inner">
              <div className="flex items-center justify-between border-b border-[#171717]/10 pb-3.5">
                <span className="font-mono text-xs font-semibold text-[#171717]">
                  {activeStep.previewTitle}
                </span>
                <span className="rounded-full bg-[#f4770b] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#171717]">
                  {activeStep.previewBadge}
                </span>
              </div>

              <div className="mt-4 space-y-3">
                {activeStep.previewRows.map((row) => (
                  <div
                    key={row.left + row.middle}
                    className="flex flex-col justify-between gap-2 rounded-xl border border-[#171717]/8 bg-[#e8ded4]/55 px-4 py-3 sm:flex-row sm:items-center"
                  >
                    <div>
                      <div className="text-xs font-semibold text-[#171717]">
                        {row.left}
                      </div>
                      <div className="mt-0.5 text-xs text-[#52504c]">
                        {row.middle}
                      </div>
                    </div>
                    <span className="w-fit rounded-full bg-white/80 px-3 py-1 font-mono text-[11px] font-semibold text-[#d96304]">
                      {row.right}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
