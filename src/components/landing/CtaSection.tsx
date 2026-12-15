"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Zap } from "lucide-react";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";

export function CtaSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="get-started"
      className="relative z-10 mx-auto max-w-5xl px-6 pt-12 pb-24"
    >
      <RevealOnScroll>
        <div className="glass-card relative overflow-hidden rounded-3xl border-[#f4770b]/35 px-7 py-12 text-center sm:px-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-[#f4770b] opacity-15 blur-3xl"
          />

          <span className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-3.5 py-1 text-xs font-medium text-[#e8ded4]">
            <Zap className="h-3.5 w-3.5 fill-[#f4770b] text-[#f4770b]" />
            Migrate from Excel today
          </span>

          <h2 className="font-display-anton mx-auto mt-5 max-w-2xl text-4xl text-[#171717] sm:text-5xl">
            READY TO WORK IN THE NEW AGE?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#52504c] sm:text-base">
            Bring your agency roster, active deals, and historical sheets into
            Thunder. Request workspace access for your team.
          </p>

          {submitted ? (
            <div className="mx-auto mt-8 inline-flex items-center gap-2.5 rounded-full border border-[#f4770b]/40 bg-white/80 px-6 py-3 text-sm font-medium text-[#171717]">
              <CheckCircle2 className="h-4 w-4 text-[#f4770b]" />
              <span>
                Request received for{" "}
                <span className="font-mono font-semibold">{email}</span>. We
                will reach out shortly.
              </span>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@agency.in"
                aria-label="Work email"
                className="flex-1 rounded-full border border-[#171717]/15 bg-white/80 px-5 py-3 text-sm text-[#171717] placeholder:text-[#78746e] focus:border-[#f4770b] focus:outline-none"
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="btn-thunder-primary inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3 text-sm"
              >
                Request Access
                <ArrowRight className="h-4 w-4" />
              </motion.button>
            </form>
          )}
        </div>
      </RevealOnScroll>
    </section>
  );
}
