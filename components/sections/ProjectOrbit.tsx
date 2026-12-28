"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/lib/projects";
import s from "./ProjectOrbit.module.css";

type Slide = Pick<Project, "url" | "title" | "preview" | "description">;
const number = (i: number) => String(i + 1).padStart(2, "0");

export default function ProjectOrbit({ projects }: { projects: Slide[] }) {
  const [index, setIndex] = useState(0);
  const [offset, setOffset] = useState(0);
  const drag = useRef<{ id: number; start: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);
  const count = projects.length;
  const selected = projects[index];
  const projectLink = useRef<HTMLAnchorElement>(null);
  const track = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  // Each project owns an equal stretch of native page scroll.
  useEffect(() => {
    const section = track.current!;
    const frame = panel.current!;
    function sync() {
      const distance = section.offsetHeight - frame.offsetHeight;
      if (!distance) return;
      const progress = -section.getBoundingClientRect().top / distance;
      setIndex(Math.max(0, Math.min(count - 1, Math.floor(progress * count))));
    }
    const observer = new ResizeObserver(sync);
    observer.observe(section);
    observer.observe(frame);
    window.addEventListener("scroll", sync, { passive: true });
    sync();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", sync);
    };
  }, [count]);

  function select(i: number) {
    const section = track.current!;
    const distance = section.offsetHeight - panel.current!.offsetHeight;
    setIndex(i);
    if (distance) {
      window.scrollTo({
        top: window.scrollY + section.getBoundingClientRect().top + distance * (i + .5) / count,
        behavior: "instant",
      });
    }
  }

  function step(delta: number) {
    select((index + delta + count) % count);
  }

  return (
    <section id="work" aria-label="Selected projects" aria-roledescription="carousel"
      ref={track} className={s.track}
      onKeyDown={e => {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        e.preventDefault();
        step(e.key === "ArrowRight" ? 1 : -1);
      }}>
      <div ref={panel} className={s.orbit}>
      <header>
        <small>04 / Selected projects</small>
        <span className={s.hint}>Scroll to explore ↓</span>
        <Link href="/projects">View all projects ↗</Link>
      </header>
      <div className={s.stage}
        onPointerDown={e => {
          if (!e.isPrimary || e.button !== 0) return;
          suppressClick.current = false;
          drag.current = { id: e.pointerId, start: e.clientX, moved: false };
        }}
        onPointerMove={e => {
          const d = drag.current;
          if (!d || d.id !== e.pointerId) return;
          const dx = e.clientX - d.start;
          if (!d.moved && Math.abs(dx) < 7) return;
          d.moved = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          setOffset(Math.max(-1, Math.min(1, dx / (e.currentTarget.clientWidth * .38))));
        }}
        onPointerUp={e => {
          const d = drag.current;
          if (!d || d.id !== e.pointerId) return;
          suppressClick.current = d.moved;
          const dx = e.clientX - d.start;
          if (Math.abs(dx) > 35) step(-Math.sign(dx));
          drag.current = null;
          setOffset(0);
        }}
        onPointerCancel={() => { drag.current = null; setOffset(0); }}
        onClickCapture={e => {
          if (suppressClick.current && e.detail) { e.preventDefault(); e.stopPropagation(); }
        }}>
        <div className={s.ring} aria-hidden="true"><i/><i/><i/></div>
        <div className={s.deck}>
          {projects.map((item, i) => {
            const angle = (i - index + offset) * 2 * Math.PI / count;
            const depth = Number(Math.cos(angle).toFixed(5));
            const side = Number(Math.sin(angle).toFixed(5));
            const front = i === index;
            return (
              <button type="button" key={item.url} aria-label={front ? "Open " + item.title : "Show " + item.title}
                tabIndex={-1} aria-hidden={depth < 0}
                className={s.slide}
                style={{
                  transform: `translateX(${(side * 106).toFixed(3)}%) translateY(${((depth - 1) * 18).toFixed(3)}%) rotateY(${(-side * 42).toFixed(3)}deg) scale(${(.58 + .42 * depth).toFixed(3)})`,
                  zIndex: Math.round(10 + depth * 10),
                  opacity: depth < 0 ? 0 : .38 + .62 * depth,
                  pointerEvents: depth < 0 ? "none" : "auto",
                  transition: offset ? "none" : undefined,
                }}
                onClick={() => { if (!front) select(i); else projectLink.current?.click(); }}>
                <Image src={item.preview} alt="" fill draggable={false} sizes="(max-width:760px) 72vw, 46vw"/>
              </button>
            );
          })}
        </div>
      </div>
      <div className={s.selector}>
        <button aria-label="Previous project" onClick={()=>step(-1)}>←</button>
        <div>
          {projects.map((item,i) => (
            <button key={item.url} aria-label={"Select " + item.title} aria-current={index===i ? "true" : undefined}
              onClick={()=>select(i)}>{number(i)}</button>
          ))}
        </div>
        <button aria-label="Next project" onClick={()=>step(1)}>→</button>
      </div>
      <div aria-live="polite" aria-atomic="true">
        <div className={s.caption} key={selected.url}>
          <h2><a ref={projectLink} href={selected.url} target="_blank" rel="noopener noreferrer">{selected.title}&nbsp;<span>↗</span></a></h2>
          <p>{selected.description}</p>
        </div>
      </div>
      </div>
      <div aria-hidden="true" style={{ height: `${count * 96}svh` }} />
    </section>
  );
}
