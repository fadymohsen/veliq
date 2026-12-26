"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];
const EASE_ALT = [0.16, 1, 0.3, 1] as [number, number, number, number];


function PlusIcon({ open }: { open: boolean }) {
  return (
    <motion.div
      className="shrink-0 flex items-center justify-center rounded-full w-8 h-8 bg-[var(--accent-indigo)]"
      animate={{ rotate: open ? 45 : 0 }}
      transition={{ duration: 0.22 }}
    >
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
        <path d="M6 1V11M1 6H11" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    </motion.div>
  );
}

function FaqItem({ q, a, open, onToggle, id }: { q: string; a: string; open: boolean; onToggle: () => void; id: string }) {
  const panelId = `faq-panel-${id}`;
  return (
    <div className="rounded-[14px] overflow-hidden bg-[var(--surface-card)] border border-[rgb(24,24,24)]">
      <button
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={panelId}
        className="w-full flex items-center justify-between px-5 py-4 gap-4 text-left cursor-pointer"
      >
        <span className="text-white text-[15px] font-semibold tracking-[-0.03em]">
          {q}
        </span>
        <PlusIcon open={open} />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            id={panelId}
            role="region"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: EASE }}
            className="overflow-hidden"
          >
            <p className="px-5 pb-5 text-[15px] md:text-sm text-[var(--text-secondary)] leading-[1.6]">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FaqSection({ faqs }: { faqs: { q: string; a: string }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -120px 0px" });
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section ref={ref} className="w-full bg-black section-padding">
      <div className="w-full max-w-[1200px] mx-auto flex flex-col gap-20">
        <motion.h2
          className="heading-1 text-white"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: EASE_ALT }}
        >
          FAQ.
        </motion.h2>

        <div className="flex flex-col gap-2">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: i * 0.07, ease: EASE }}
            >
              <FaqItem
                q={faq.q}
                a={faq.a}
                open={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
                id={String(i)}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
