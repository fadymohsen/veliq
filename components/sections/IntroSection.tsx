"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView, useScroll, useTransform, useSpring } from "framer-motion";
import Image from "next/image";

const EQ_FONT = "clamp(2.2rem, 4.8vw, 68px)";
const EQ_WEIGHT = 600;
const EQ_TRACKING = "-0.05em";

const CLIENT_LOGOS = [
  { name: "Coach Roshdy",    src: "/clients/coach-mohamed-roshdy.svg" },
  { name: "Initio",          src: "/clients/initio.svg" },
  { name: "Enjaz Care",      src: "/logos/enjazcare.webp" },
  { name: "Yamin Estate",    src: "/clients/yamin-estate.webp" },
  { name: "RedBone Gym",     src: "/clients/redbone-gym.webp" },
  { name: "Saudi Hayat",     src: "/clients/saudi-hayat.webp" },
  { name: "Alfa Transport",  src: "/logos/alfa-transport.webp" },
  { name: "Coach Batool",    src: "/logos/coach-batool.webp" },
  { name: "Event Spark",     src: "/clients/event-spark.png" },
  { name: "Crewhub Studio",  src: "/logos/crewhub-studio.webp" },
  { name: "Brandlab",        src: "/clients/brandlab.webp", scale: 1.25 },
  { name: "Bedouin Trails",  src: "/clients/bedouintrails.webp" },
  { name: "Window Adv",      src: "/clients/windowadv.webp" },
  { name: "Captain Maged",   src: "/clients/captainmaged.webp" },
  { name: "Lamat El Arabia", src: "/clients/lamat-elarabia.webp", scale: 1.4 },
  { name: "Nothing Agency",    src: "/clients/nothing.png", scale: 0.7 },
  { name: "Kirovest Pharma",   src: "/clients/kirovest.png", scale: 1.5 },
  { name: "Diwan Roasters",   src: "/clients/diwan-roasters.png" },
  { name: "ISC Motors",       src: "/clients/isc-motors.png" },
  { name: "Inzerv",           src: "/clients/inzerv.png" },
];

const SERVICES = ["Web Design", "Mobile", "SEO", "Branding", "Marketing", "Data"];
const COUNTRIES = ["Egypt", "Saudi Arabia", "United States"];

function Operator({ text, delay, inView }: { text: string; delay: number; inView: boolean }) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.15, rotate: -45 }}
      animate={inView ? { opacity: 1, scale: 1, rotate: 0 } : {}}
      transition={{ type: "spring", stiffness: 320, damping: 14, delay }}
      className="inline-block text-white/60"
      style={{ fontSize: EQ_FONT, fontWeight: EQ_WEIGHT, letterSpacing: EQ_TRACKING, lineHeight: 1.1 }}
    >
      {text}
    </motion.span>
  );
}

function Word({ text, wordDelay, inView, color = "white", glowColor }: {
  text: string; wordDelay: number; inView: boolean; color?: string; glowColor?: string;
}) {
  return (
    <span className="relative inline-flex">
      {glowColor && (
        <motion.span
          aria-hidden
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1.2, delay: wordDelay + 0.3 }}
          className="absolute pointer-events-none rounded-full z-0"
          style={{ inset: "-40px -20px", background: glowColor, filter: "blur(50px)" }}
        />
      )}
      <span className="inline-flex overflow-hidden relative z-[1]" style={{ lineHeight: 1.15 }}>
        {text.split("").map((char, i) => (
          <motion.span
            key={i}
            initial={{ y: "110%" }}
            animate={inView ? { y: 0 } : {}}
            transition={{ duration: 0.6, delay: wordDelay + i * 0.022, ease: [0.22, 1, 0.36, 1] }}
            className="inline-block"
            style={{ fontSize: EQ_FONT, fontWeight: EQ_WEIGHT, letterSpacing: EQ_TRACKING, lineHeight: 1.15, color }}
          >
            {char}
          </motion.span>
        ))}
      </span>
    </span>
  );
}

function CountUp({ to, suffix = "", inView }: { to: number; suffix?: string; inView: boolean }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const duration = 1400;
    const startTime = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(eased * to));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, to]);
  return <>{val}{suffix}</>;
}

type Logo = { name: string; src: string; scale?: number };

function LogoCard({ logo }: { logo: Logo }) {
  return (
    <div
      className="flex-shrink-0 flex items-center justify-center rounded-[18px] h-[96px] w-[160px] bg-[var(--surface-card)] border border-[var(--border-subtle)] p-3 transition-all duration-300 hover:border-[var(--border-hover)] hover:bg-[var(--surface-hover)] group cursor-default"
      style={{ boxShadow: "0 0 0 0 transparent", transition: "box-shadow 0.3s, border-color 0.3s, background 0.3s" }}
      onMouseEnter={e => (e.currentTarget.style.boxShadow = "0 0 20px rgba(99,102,241,0.15)")}
      onMouseLeave={e => (e.currentTarget.style.boxShadow = "0 0 0 0 transparent")}
    >
      <Image
        src={logo.src}
        alt={logo.name}
        width={160}
        height={64}
        className="object-contain w-auto h-full max-h-[72px] opacity-70 group-hover:opacity-100 transition-opacity duration-300"
        style={logo.scale ? { transform: `scale(${logo.scale})` } : undefined}
      />
    </div>
  );
}

export default function IntroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const bentoRef = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -120px 0px" });
  const bentoInView = useInView(bentoRef, { once: true, margin: "0px 0px -60px 0px" });

  // Scroll progress for the whole section → equation parallax
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 60, damping: 20 });
  const equationY   = useTransform(smooth, [0, 1], [30, -100]);
  const equationScale = useTransform(smooth, [0, 0.15, 0.7, 1], [0.94, 1, 1, 0.92]);

  // Scroll progress for bento section → card entrances
  const { scrollYProgress: bentoScroll } = useScroll({ target: bentoRef, offset: ["start end", "center center"] });
  const bentoSmooth  = useSpring(bentoScroll, { stiffness: 90, damping: 28 });
  const leftX        = useTransform(bentoSmooth, [0, 1], [-80, 0]);
  const leftRotate   = useTransform(bentoSmooth, [0, 1], [-3, 0]);
  const leftOpacity  = useTransform(bentoSmooth, [0, 0.4], [0, 1]);
  const rightX       = useTransform(bentoSmooth, [0, 1], [80, 0]);
  const right1Opacity = useTransform(bentoSmooth, [0.1, 0.5], [0, 1]);
  const right2Opacity = useTransform(bentoSmooth, [0.25, 0.65], [0, 1]);

  return (
    <section ref={ref} className="w-full bg-black section-padding">
      <div className="w-full max-w-[1440px] mx-auto flex flex-col gap-10">

        {/* Equation — parallax on scroll */}
        <motion.div style={{ y: equationY, scale: equationScale }}>
        <div className="flex flex-col items-center text-center" style={{ gap: "clamp(2px,0.4vw,6px)" }}>
          <div className="flex flex-col items-center md:flex-row md:items-baseline justify-center md:flex-wrap" style={{ gap: "clamp(6px,0.9vw,14px)" }}>
            <Word text="Speed" color="var(--accent-indigo)" glowColor="rgba(99,102,241,0.4)" wordDelay={0} inView={inView} />
            <Operator text="×" delay={0.15} inView={inView} />
            <Word text="Accuracy" color="var(--accent-purple)" glowColor="rgba(168,85,247,0.4)" wordDelay={0.27} inView={inView} />
            <Operator text="×" delay={0.45} inView={inView} />
            <Word text="Professionalism" color="var(--accent-pink)" glowColor="rgba(236,72,153,0.4)" wordDelay={0.57} inView={inView} />
          </div>
          <div>
            <Operator text="=" delay={0.88} inView={inView} />
          </div>
          <div className="flex items-baseline justify-center" style={{ gap: "clamp(6px,0.9vw,14px)" }}>
            <Word text="Aligned" color="var(--accent-teal)" glowColor="rgba(45,212,191,0.4)" wordDelay={1.0} inView={inView} />
            <Word text="Growth." color="var(--accent-teal)" glowColor="rgba(45,212,191,0.4)" wordDelay={1.15} inView={inView} />
          </div>
        </div>

        </motion.div>

        {/* Bento grid */}
        <div ref={bentoRef} className="grid grid-cols-1 lg:grid-cols-12 gap-3">
          {/* Manifesto */}
          <motion.div
            className="lg:col-span-7 flex flex-col justify-between gap-8 relative overflow-hidden"
            style={{
              padding: "clamp(32px,4vw,56px)",
              minHeight: "320px",
              border: "1px solid rgba(99,102,241,0.3)",
              borderRadius: "28px",
              background: "linear-gradient(135deg, rgba(99,102,241,0.18) 0%, rgba(45,212,191,0.12) 60%, rgba(168,85,247,0.1) 100%)",
              x: leftX,
              rotate: leftRotate,
              opacity: leftOpacity,
            }}
          >
            {/* Decorative glow blob */}
            <div className="absolute -top-16 -left-16 w-64 h-64 rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(99,102,241,0.25) 0%, transparent 70%)" }} />
            <div className="absolute -bottom-10 right-0 w-48 h-48 rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(45,212,191,0.2) 0%, transparent 70%)" }} />

            <div className="relative z-10 flex flex-col gap-6">
              <span className="section-label">Who We Are</span>

              {/* Bold headline */}
              <p className="font-bold text-white leading-[1.15]" style={{ fontSize: "clamp(1.6rem, 2.8vw, 38px)", letterSpacing: "-0.03em" }}>
                Not just an agency.{" "}
                <span style={{ background: "linear-gradient(90deg, var(--accent-indigo), var(--accent-teal))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  Your growth architecture firm.
                </span>
              </p>

              {/* Supporting copy */}
              <p className="text-[var(--text-body-alt)] leading-[1.8]" style={{ fontSize: "clamp(0.95rem, 1.2vw, 16px)", maxWidth: "52ch" }}>
                Every client gets a dedicated team that owns their digital presence, thinks with them, and moves with the precision their business deserves.
              </p>
            </div>

            {/* Footer */}
            <div className="relative z-10 flex flex-col gap-3">
              <div className="divider" style={{ backgroundColor: "rgba(99,102,241,0.2)" }} />
              <div className="flex items-center gap-4 flex-wrap">
                <span className="text-[11px] font-bold text-[var(--text-label)] tracking-[0.06em]">Est. 2023</span>
                <span className="inline-block w-6 h-px bg-[var(--border-hover)]" />
                {SERVICES.map((s) => (
                  <span key={s} className="text-[11px] font-semibold tracking-[-0.01em]" style={{ color: "var(--text-label)" }}>{s}</span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right — 2 rows */}
          <div className="lg:col-span-5 grid grid-rows-2 gap-3">
            <motion.div
              className="flex flex-col justify-between"
              style={{
                padding: "clamp(20px,2.5vw,36px)",
                border: "1px solid var(--border-default)",
                borderRadius: "24px",
                background: "linear-gradient(90deg, rgba(168,85,247,0.2) 0%, rgba(99,102,241,0.2) 100%)",
                x: rightX,
                opacity: right1Opacity,
              }}
            >
              <span className="section-label">Happy Clients</span>
              <div className="flex items-end gap-4">
                <span className="stat-value" style={{ fontSize: "clamp(3rem,5vw,64px)" }}>
                  <CountUp to={20} suffix="+" inView={bentoInView} />
                </span>
                <div className="flex gap-[3px] mb-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} width="13" height="13" viewBox="0 0 24 24" fill="var(--accent-indigo)">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              className="flex flex-col justify-between"
              style={{
                padding: "clamp(20px,2.5vw,36px)",
                border: "1px solid var(--border-default)",
                borderRadius: "24px",
                background: "linear-gradient(90deg, rgba(45,212,191,0.2) 0%, rgba(56,189,248,0.2) 100%)",
                x: rightX,
                opacity: right2Opacity,
              }}
            >
              <span className="section-label">Countries Served</span>
              <div className="flex items-end justify-between">
                <span className="stat-value" style={{ fontSize: "clamp(3rem,5vw,64px)" }}>
                  <CountUp to={3} inView={bentoInView} />
                </span>
                <div className="flex flex-col items-end gap-[5px]">
                  {COUNTRIES.map((c) => (
                    <span key={c} className="text-xs font-medium text-[var(--text-label)]">{c}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Logos — infinite marquee */}
        <style>{`
          @keyframes marquee-left  { from { transform: translateX(0) }    to { transform: translateX(-50%) } }
          @keyframes marquee-right { from { transform: translateX(-50%) }  to { transform: translateX(0) }   }
          .marquee-left  { animation: marquee-left  28s linear infinite; }
          .marquee-right { animation: marquee-right 32s linear infinite; }
          .marquee-track:hover .marquee-left,
          .marquee-track:hover .marquee-right { animation-play-state: paused; }
        `}</style>

        <motion.div
          className="flex flex-col gap-3 w-full"
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex items-center justify-between mb-1">
            <span className="section-label">Trusted By</span>
            <span className="text-[11px] font-medium text-[var(--text-label)]">{CLIENT_LOGOS.length}+ clients worldwide</span>
          </div>

          {/* Row 1 — scrolls left */}
          <div className="relative overflow-hidden marquee-track" style={{ maskImage: "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)", WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)" }}>
            <div className="flex gap-3 marquee-left w-max">
              {[...CLIENT_LOGOS.slice(0, 10), ...CLIENT_LOGOS.slice(0, 10)].map((logo, i) => (
                <LogoCard key={i} logo={logo} />
              ))}
            </div>
          </div>

          {/* Row 2 — scrolls right */}
          <div className="relative overflow-hidden marquee-track" style={{ maskImage: "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)", WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)" }}>
            <div className="flex gap-3 marquee-right w-max">
              {[...CLIENT_LOGOS.slice(10), ...CLIENT_LOGOS.slice(10)].map((logo, i) => (
                <LogoCard key={i} logo={logo} />
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
