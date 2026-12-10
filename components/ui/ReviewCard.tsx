"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import type { Review } from "@/lib/reviews";
import Image from "next/image";

function GoogleG() {
  return (
    <svg width="16" height="16" viewBox="0 0 48 48" aria-hidden="true" className="shrink-0">
      <path fill="#4285F4" d="M45.12 24.5c0-1.56-.14-3.06-.4-4.5H24v8.51h11.84c-.51 2.75-2.06 5.08-4.39 6.64v5.52h7.11c4.16-3.83 6.56-9.47 6.56-16.17z" />
      <path fill="#34A853" d="M24 46c5.94 0 10.92-1.97 14.56-5.33l-7.11-5.52c-1.97 1.32-4.49 2.1-7.45 2.1-5.73 0-10.58-3.87-12.31-9.07H4.34v5.7C7.96 41.07 15.4 46 24 46z" />
      <path fill="#FBBC05" d="M11.69 28.18C11.25 26.86 11 25.45 11 24s.25-2.86.69-4.18v-5.7H4.34C2.85 17.09 2 20.45 2 24s.85 6.91 2.34 9.88l7.35-5.7z" />
      <path fill="#EA4335" d="M24 10.75c3.23 0 6.13 1.11 8.41 3.29l6.31-6.31C34.91 4.18 29.93 2 24 2 15.4 2 7.96 6.93 4.34 14.12l7.35 5.7c1.73-5.2 6.58-9.07 12.31-9.07z" />
    </svg>
  );
}

function Stars({ rating, inView }: { rating: number; inView: boolean }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <motion.svg
          key={i}
          width="14" height="14" viewBox="0 0 24 24"
          fill={i < rating ? "#FBBC05" : "#2a2a2a"}
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0, rotate: -30 }}
          animate={inView ? { opacity: 1, scale: 1, rotate: 0 } : {}}
          transition={{ duration: 0.4, delay: 0.2 + i * 0.07, type: "spring", stiffness: 300, damping: 14 }}
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </motion.svg>
      ))}
    </div>
  );
}

const GBP_URL = "https://maps.app.goo.gl/9auvG44ppeAoAwxW9";

export default function ReviewCard({ review, clampText = true }: { review: Review; clampText?: boolean }) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const inView = useInView(cardRef, { once: true, margin: "0px 0px -40px 0px" });
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 });
  const [hovered, setHovered] = useState(false);

  function handleMouseMove(e: React.MouseEvent<HTMLAnchorElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = (e.clientX - rect.left) / rect.width;
    const cy = (e.clientY - rect.top) / rect.height;
    setTilt({ x: (cy - 0.5) * -10, y: (cx - 0.5) * 10 });
    setGlowPos({ x: cx * 100, y: cy * 100 });
  }

  function handleMouseLeave() {
    setTilt({ x: 0, y: 0 });
    setHovered(false);
  }

  return (
    <motion.a
      ref={cardRef}
      href={GBP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="relative flex flex-col rounded-2xl overflow-hidden h-full cursor-pointer"
      style={{
        background: "linear-gradient(145deg, rgb(16,16,18) 0%, rgb(11,11,13) 100%)",
        border: "1px solid rgb(32,32,36)",
        textDecoration: "none",
        transformStyle: "preserve-3d",
        perspective: 800,
      }}
      animate={{
        rotateX: tilt.x,
        rotateY: tilt.y,
        borderColor: hovered ? "rgba(99,102,241,0.45)" : "rgb(32,32,36)",
        boxShadow: hovered
          ? "0 20px 60px rgba(99,102,241,0.18), 0 4px 20px rgba(0,0,0,0.5)"
          : "0 2px 12px rgba(0,0,0,0.3)",
      }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      {/* Mouse-follow glow */}
      {hovered && (
        <div
          className="pointer-events-none absolute inset-0 z-0 rounded-2xl"
          style={{
            background: `radial-gradient(circle at ${glowPos.x}% ${glowPos.y}%, rgba(99,102,241,0.12) 0%, transparent 65%)`,
            transition: "background 0.1s",
          }}
        />
      )}

      {/* Decorative quote mark */}
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute right-5 top-2 select-none font-serif leading-none z-0"
        style={{ fontSize: 100, lineHeight: 1 }}
        initial={{ opacity: 0, scale: 0.6 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        <span style={{ color: "rgba(99,102,241,0.08)" }}>&ldquo;</span>
      </motion.span>

      <div className="relative z-10 flex flex-col gap-4 p-6 flex-1">
        {/* Stars + date */}
        <div className="flex items-center gap-2.5">
          <Stars rating={review.rating} inView={inView} />
          <motion.span
            style={{ fontSize: 11.5, color: "rgba(255,255,255,0.35)", fontWeight: 500 }}
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            {review.date}
          </motion.span>
        </div>

        {/* Review text */}
        <motion.p
          className="flex-1"
          style={{
            fontSize: 14,
            lineHeight: 1.8,
            color: "rgba(255,255,255,0.75)",
            ...(clampText
              ? {
                  display: "-webkit-box",
                  WebkitLineClamp: 5,
                  WebkitBoxOrient: "vertical" as const,
                  overflow: "hidden",
                }
              : {}),
          }}
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          {review.text}
        </motion.p>
      </div>

      {/* Divider */}
      <div className="relative z-10" style={{ height: 1, backgroundColor: "rgb(28,28,32)", margin: "0 24px" }} />

      {/* Reviewer info */}
      <motion.div
        className="relative z-10 flex items-center justify-between gap-3 px-6 py-4"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <div className="flex items-center gap-3 min-w-0">
          {review.avatar ? (
            <Image
              src={review.avatar}
              alt={review.name}
              width={36}
              height={36}
              className="shrink-0 rounded-full object-cover"
              loading="lazy"
            />
          ) : (
            <span
              className="flex shrink-0 items-center justify-center rounded-full text-white font-bold"
              style={{ width: 36, height: 36, backgroundColor: review.avatarColor, fontSize: 14 }}
            >
              {review.initial}
            </span>
          )}
          <div className="flex flex-col min-w-0">
            <span className="truncate text-white" style={{ fontSize: 13.5, fontWeight: 600, letterSpacing: "-0.01em" }}>
              {review.name}
            </span>
            {review.subtitle && (
              <span className="truncate" style={{ fontSize: 11.5, color: "rgba(255,255,255,0.38)" }}>
                {review.subtitle}
              </span>
            )}
          </div>
        </div>
        <GoogleG />
      </motion.div>
    </motion.a>
  );
}
