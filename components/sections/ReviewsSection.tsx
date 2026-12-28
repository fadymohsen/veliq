"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type CSSProperties } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { HOMEPAGE_REVIEWS, type Review } from "@/lib/reviews";
import s from "./ReviewsSection.module.css";

const stories = HOMEPAGE_REVIEWS.map((review, i) => ({
  ...review,
  // Feature one complete sentence, keeping the original review as the source.
  quote: review.text.split(/(?<=[.!?])\s+/)[[2, 1, 2][i]] ?? review.text,
  color: ["#b49aff", "#79e9ec", "#ffb790"][i],
}));

function Ribbon({ progress }: { progress: MotionValue<number> }) {
  const pan = useTransform(progress, [0, 1], ["-15%", "0%"]);
  const twist = useTransform(progress, [0, .5, 1], [-6, 7, -4]);
  const amplitude = useTransform(progress, [0, .33, .5, .67, 1], [1, .22, 1.2, .22, 1]);
  const reduced = useReducedMotion();
  return (
    <motion.svg aria-hidden="true" className={s.ribbon} viewBox="0 0 1600 300" preserveAspectRatio="none"
      style={reduced ? {} : { x: pan, rotate: twist, scaleY: amplitude }}>
      {Array.from({ length: 42 }, (_, i) => {
        const n = i / 41;
        return <path key={i} fill="none" stroke="currentColor" opacity={i % 10 === 0 ? .72 : .26}
          d={`M0 150 C250 ${-220 + 550*n} 475 ${600 - 530*n} 810 150 S1260 ${-180 + 580*n} 1600 155`} />;
      })}
    </motion.svg>
  );
}

function Story({ review, position, progress, active }: {
  review: Review & { quote: string }; position: number; progress: MotionValue<number>; active: boolean;
}) {
  const reduced = useReducedMotion();
  const center = (position + .5) / stories.length;
  const delta = useTransform(progress, value => (Math.max(.5 / stories.length, Math.min(1 - .5 / stories.length, value)) - center) * stories.length);
  const opacity = useTransform(delta, [-.58, -.42, .42, .58], [0, 1, 1, 0]);
  const y = useTransform(delta, [-.65, -.32, .32, .65], ["65%", "0%", "0%", "-65%"]);
  const rotateX = useTransform(delta, [-.65, -.32, .32, .65], [-52, 0, 0, 52]);
  return (
    <motion.figure className={s.story} aria-hidden={!active}
      style={reduced ? {opacity: Number(active)} : {opacity: active ? opacity : 0, y, rotateX}}>
      <blockquote>“{review.quote}”</blockquote>
      <figcaption>{review.name}</figcaption>
    </motion.figure>
  );
}

export default function ReviewsSection() {
  const track = useRef<HTMLElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const modal = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({target: track, offset: ["start start", "end end"]});
  useMotionValueEvent(scrollYProgress, "change", p => {
    setActive(Math.max(0, Math.min(stories.length - 1, Math.floor(p * stories.length))));
  });
  const story = stories[active];
  function jump(index: number) {
    const el = track.current!;
    const distance = el.offsetHeight - frame.current!.offsetHeight;
    window.scrollTo({top: scrollY + el.getBoundingClientRect().top + distance * (index + .5) / stories.length, behavior: "instant"});
  }
  return (
    <section id="stories" ref={track} aria-labelledby="stories-title" className={s.track}
      style={{"--tone":story.color, height:`${100 + stories.length * 96}svh`} as CSSProperties}>
      <div className={s.frame} ref={frame}>
        <header>
          <h2 id="stories-title">05 / Client stories</h2>
          <Link href="/reviews">See all reviews ↗</Link>
        </header>
        <Ribbon progress={scrollYProgress}/>
        <div className={s.rating}>
          <span aria-label={`${story.rating} out of 5 stars`}>{"★".repeat(story.rating)}</span> Google review
        </div>
        <div className={s.quotes}>
          {stories.map((r, i) => <Story key={r.name} review={r} position={i} progress={scrollYProgress} active={i===active}/>)}
        </div>
        <button className={s.read} onClick={()=>modal.current?.showModal()}>Read full review ＋</button>
        <nav aria-label="Choose a client story">
          <motion.div className={s.progress} style={{scaleX:scrollYProgress}}/>
          {stories.map((r,i)=>(
            <button key={r.name} onClick={()=>jump(i)} aria-current={i===active?"step":undefined}>
              {r.avatar && <Image src={r.avatar} alt="" width={40} height={40}/>}
              <span>{r.name}</span>
            </button>
          ))}
        </nav>
        <dialog ref={modal} aria-labelledby="review-name" className={s.modal}>
          <form method="dialog"><button aria-label="Close review">×</button></form>
          <h3 id="review-name">{story.name}</h3>
          <span>{"★".repeat(story.rating)}</span>
          <p>{story.text}</p>
          <Link href="/reviews">See all reviews ↗</Link>
        </dialog>
      </div>
    </section>
  );
}
