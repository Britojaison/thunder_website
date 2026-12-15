"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  FileSpreadsheet,
  Sparkles,
  UploadCloud,
  Zap,
} from "lucide-react";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";

const EXCEL_PAIN_POINTS = [
  "Campaign_Tracker_FINAL_v14_REAL.xlsx emailed back and forth",
  "Broken VLOOKUPs, overwritten payouts, and duplicate creator rows",
  "Rate history buried in old tabs and buried WhatsApp screenshots",
  "Manual Lakh/Crore conversion and GST/TDS math before every invoice",
];

const THUNDER_MIGRATION_STEPS = [
  {
    step: "01",
    label: "Drop any .xlsx or .csv",
    detail: "10,000+ rows parsed in seconds — no manual template reformatting.",
  },
  {
    step: "02",
    label: "Auto-clean & normalize",
    detail: "Parses ₹1.5L / Cr budgets, E.164 WhatsApp numbers, and handles.",
  },
  {
    step: "03",
    label: "2-level deduplication",
    detail: "Merges repeat creators while preserving every historical quote.",
  },
  {
    step: "04",
    label: "Field-level rollback",
    detail: "Review every mapped column before commit with instant undo.",
  },
];

export function ExcelToThunderSection() {
  const [mode, setMode] = useState<"compare" | "preview">("compare");

  return (
    <section
      id="migrate"
      className="relative z-10 mx-auto max-w-6xl px-6 py-20"
    >
      <RevealOnScroll className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-[#f4770b] uppercase">
            Stop Using Excel
          </p>
          <h2 className="font-display-anton mt-2 text-4xl text-[#171717] sm:text-5xl">
            MIGRATE TO THUNDER IN MINUTES
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#52504c] sm:text-base">
            Your agency outgrew spreadsheets ten campaigns ago. Bring every
            existing sheet, creator roster, and past rate card into Thunder
            without losing a single row of history.
          </p>
        </div>

        <div className="glass-card inline-flex rounded-full p-1 text-xs font-medium">
          <button
            type="button"
            onClick={() => setMode("compare")}
            className={`cursor-pointer rounded-full px-4 py-2 transition-colors ${
              mode === "compare"
                ? "bg-[#171717] text-[#e8ded4]"
                : "text-[#52504c] hover:text-[#171717]"
            }`}
          >
            Excel vs Thunder
          </button>
          <button
            type="button"
            onClick={() => setMode("preview")}
            className={`cursor-pointer rounded-full px-4 py-2 transition-colors ${
              mode === "preview"
                ? "bg-[#f4770b] text-[#171717] font-semibold"
                : "text-[#52504c] hover:text-[#171717]"
            }`}
          >
            6-Step Importer
          </button>
        </div>
      </RevealOnScroll>

      <AnimatePresence mode="wait">
        {mode === "compare" ? (
          <motion.div
            key="compare"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="mt-10 grid gap-6 lg:grid-cols-2"
          >
            {/* Old Excel Way */}
            <div className="glass-card relative overflow-hidden rounded-3xl p-7">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#171717]/15 bg-[#dfd3c7]/70 px-3 py-1 font-mono text-xs text-[#52504c]">
                  <FileSpreadsheet className="h-3.5 w-3.5" />
                  Campaign_Final_v14.xlsx
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#d96304]">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  Legacy Chaos
                </span>
              </div>

              <h3 className="mt-5 text-2xl font-semibold text-[#171717]">
                Where spreadsheets slow you down
              </h3>

              <ul className="mt-5 space-y-3.5">
                {EXCEL_PAIN_POINTS.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 rounded-xl border border-[#171717]/8 bg-white/35 px-4 py-3 text-sm text-[#52504c]"
                  >
                    <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-[#171717]/40" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* New Thunder Way */}
            <div className="glass-card relative overflow-hidden rounded-3xl border-[#f4770b]/40 p-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 h-52 w-52 rounded-full bg-[#f4770b] opacity-15 blur-3xl"
              />
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#f4770b] px-3 py-1 font-mono text-xs font-semibold text-[#171717]">
                  <Zap className="h-3.5 w-3.5 fill-current" />
                  Thunder OS
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#171717]">
                  <Sparkles className="h-3.5 w-3.5 text-[#f4770b]" />
                  New-Age Operations
                </span>
              </div>

              <h3 className="mt-5 text-2xl font-semibold text-[#171717]">
                One live source of truth for your whole agency
              </h3>

              <div className="mt-5 space-y-3">
                {THUNDER_MIGRATION_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="flex items-start gap-3 rounded-xl border border-[#f4770b]/20 bg-white/65 px-4 py-3"
                  >
                    <span className="font-mono text-xs font-bold text-[#f4770b]">
                      {item.step}
                    </span>
                    <div>
                      <div className="text-sm font-semibold text-[#171717]">
                        {item.label}
                      </div>
                      <div className="text-xs text-[#52504c]">
                        {item.detail}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="preview"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="glass-card mt-10 rounded-3xl p-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#171717]/10 pb-5">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#f4770b]/15 text-[#f4770b]">
                  <UploadCloud className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-sm font-semibold text-[#171717]">
                    Smart Sheet Migration Preview
                  </div>
                  <div className="font-mono text-xs text-[#52504c]">
                    south_india_creators_2025.xlsx • 2,480 rows detected
                  </div>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#171717] px-3.5 py-1.5 text-xs font-medium text-[#e8ded4]">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#f4770b]" />
                0 AI tokens spent • Ready to commit
              </span>
            </div>

            <div className="mt-6 grid gap-3 font-mono text-xs sm:grid-cols-3">
              <div className="rounded-2xl border border-[#171717]/10 bg-white/55 p-4">
                <div className="text-[#78746e]">RAW EXCEL CELL</div>
                <div className="mt-2 text-[#171717]">
                  &quot;98765 43210 / 1.5 L&quot;
                </div>
                <div className="mt-3 flex items-center gap-1.5 text-[#f4770b]">
                  <ArrowRight className="h-3.5 w-3.5" />
                  <span>+919876543210 • ₹1,50,000</span>
                </div>
              </div>
              <div className="rounded-2xl border border-[#171717]/10 bg-white/55 p-4">
                <div className="text-[#78746e]">DEDUPLICATION</div>
                <div className="mt-2 text-[#171717]">
                  @ananya.creates (3 old rows)
                </div>
                <div className="mt-3 flex items-center gap-1.5 text-[#f4770b]">
                  <ArrowRight className="h-3.5 w-3.5" />
                  <span>Merged + 3 past quotes linked</span>
                </div>
              </div>
              <div className="rounded-2xl border border-[#171717]/10 bg-white/55 p-4">
                <div className="text-[#78746e]">HISTORICAL ARCHIVE</div>
                <div className="mt-2 text-[#171717]">
                  2023–2025 campaign tabs
                </div>
                <div className="mt-3 flex items-center gap-1.5 text-[#f4770b]">
                  <ArrowRight className="h-3.5 w-3.5" />
                  <span>Indexed &amp; 1-click searchable</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
