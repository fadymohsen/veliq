"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function HeroSection() {
  return (
    <section
      className="relative w-full min-h-screen overflow-hidden flex items-center justify-center bg-black"
    >
      {/* Subtle ambient glow */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            width: "min(800px, 120vw)",
            height: "min(800px, 120vw)",
            background: "radial-gradient(circle, rgba(99,102,241,0.12) 0%, rgba(99,102,241,0.04) 40%, transparent 70%)",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-8 sm:gap-10 px-6 py-24 text-center max-w-[860px]">

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
          className="text-white font-bold leading-[1.05] tracking-[-0.04em]"
          style={{ fontSize: "clamp(2.1rem, 8vw, 5rem)" }}
        >
          Built for those
          <br />
          <span
            className="bg-clip-text text-transparent"
            style={{
              backgroundImage: "linear-gradient(135deg, var(--accent-indigo), var(--accent-purple), var(--accent-teal))",
            }}
          >
            who don&apos;t settle.
          </span>
        </motion.h1>

        {/* Supporting line */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
          className="text-[rgb(190,190,190)] max-w-[480px] px-2"
          style={{ fontSize: "clamp(15px, 4vw, 17px)", lineHeight: 1.6 }}
        >
          Websites, apps, and marketing, engineered by a team obsessed with getting it right.
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto px-4 sm:px-0"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.45, ease: EASE }}
        >
          <button
            onClick={() => { if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent("veliq:open-popup", { detail: { service: "" } })); }}
            className="btn-primary text-[15px] w-full sm:w-auto justify-center cursor-pointer"
          >
            Start Your Project
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
          <Link href="/projects" className="btn-outline w-full sm:w-auto justify-center">
            View Our Work
          </Link>
        </motion.div>

      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.9 }}
      >
        <motion.div
          className="rounded-full w-6 h-[38px] border-[1.5px] border-white/15"
        >
          <motion.div
            className="mx-auto mt-2 rounded-full w-[3px] h-2 bg-white/30"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
