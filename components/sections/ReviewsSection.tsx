"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, AnimatePresence, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { HOMEPAGE_REVIEWS } from "@/lib/reviews";
import ReviewCard from "@/components/ui/ReviewCard";

const AUTO_MS = 5000;

// Each card gets its own scroll ref so they fire independently
function ScrollCard({ review, index }: { review: import("@/lib/reviews").Review; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  // Offset margin progressively so card 0 triggers first, then 1, then 2
  const margin = `0px 0px -${80 + index * 60}px 0px` as `${number}px ${number}px ${number}px ${number}px`;
  const inView = useInView(ref, { once: true, margin });

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end center"] });
  const y = useTransform(scrollYProgress, [0, 1], [80, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.6], [0.88, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.35], [0, 1]);

  return (
    <motion.div
      ref={ref}
      style={{ y, scale, opacity, height: "100%" }}
      whileHover={{ y: -10, transition: { duration: 0.22, ease: "easeOut" } }}
    >
      <ReviewCard review={review} />
    </motion.div>
  );
}

export default function ReviewsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -80px 0px" });
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const dragStartX = useRef(0);

  const total = HOMEPAGE_REVIEWS.length;

  function goTo(next: number, dir?: number) {
    setDirection(dir ?? (next > index ? 1 : -1));
    setIndex((next + total) % total);
  }

  // Auto-advance on mobile
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => goTo(index + 1, 1), AUTO_MS);
    return () => clearInterval(t);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, paused]);

  const variants = {
    enter: (dir: number) => ({ x: dir * 48, opacity: 0, scale: 0.97 }),
    center:              { x: 0,          opacity: 1, scale: 1    },
    exit:  (dir: number) => ({ x: -dir * 48, opacity: 0, scale: 0.97 }),
  };

  return (
    <section ref={ref} className="w-full bg-black section-padding overflow-hidden">
      <div className="w-full max-w-[1200px] mx-auto flex flex-col gap-10">

        {/* Header */}
        <motion.div
          className="flex items-end justify-between gap-4 flex-wrap"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex flex-col gap-3">
            {/* Star rating badge */}
            <div className="flex items-center gap-2 w-fit px-3 py-1.5 rounded-full" style={{ background: "rgba(251,188,5,0.1)", border: "1px solid rgba(251,188,5,0.25)" }}>
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#FBBC05">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
              <span className="text-[13px] font-semibold text-[#FBBC05]">5.0 on Google</span>
            </div>
            <h2 className="heading-1 text-white">Clients Reviews</h2>
          </div>
          <Link href="/reviews" className="btn-outline text-sm inline-flex">
            See all reviews
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </motion.div>

        {/* Desktop — each card scroll-triggered independently */}
        <div className="hidden md:grid md:grid-cols-3 gap-5 items-stretch" style={{ gridAutoRows: "1fr" }}>
          {HOMEPAGE_REVIEWS.map((review, i) => (
            <ScrollCard key={review.name} review={review} index={i} />
          ))}
        </div>

        {/* Mobile — animated card switcher with swipe */}
        <div className="flex flex-col gap-5 md:hidden">
          <div
            className="relative"
            style={{ height: 480 }}
            onTouchStart={e => { dragStartX.current = e.touches[0].clientX; setPaused(true); }}
            onTouchEnd={e => {
              const delta = e.changedTouches[0].clientX - dragStartX.current;
              if (delta < -40) goTo(index + 1, 1);
              else if (delta > 40) goTo(index - 1, -1);
              setTimeout(() => setPaused(false), 3000);
            }}
          >
            <AnimatePresence custom={direction} mode="wait">
              <motion.div
                key={index}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-full"
              >
                <ReviewCard review={HOMEPAGE_REVIEWS[index]} clampText={false} />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dot indicators */}
          <div className="flex items-center justify-center gap-2">
            {HOMEPAGE_REVIEWS.map((_, i) => (
              <motion.button
                key={i}
                onClick={() => { goTo(i); setPaused(true); setTimeout(() => setPaused(false), 3000); }}
                animate={{ width: i === index ? 28 : 8, opacity: i === index ? 1 : 0.35 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="rounded-full h-2 cursor-pointer"
                style={{ background: i === index ? "var(--accent-indigo)" : "rgba(255,255,255,0.4)" }}
                aria-label={`Review ${i + 1}`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
