"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent, useReducedMotion, type MotionValue } from "framer-motion";
import type { BlogPost } from "@/lib/blog";
import s from "./StudioJournal.module.css";

type Feature = Pick<BlogPost, "slug" | "title" | "category" | "readTime" | "image" | "excerpt">;
const number = (i: number) => String(i + 1).padStart(2, "0");

// A single stepped mask keeps the photograph aligned across all seven shutters.
function Cover({ post, index, position }: { post: Feature; index: number; position: MotionValue<number> }) {
  const clipPath = useTransform(position, value => {
    const progress = (value - index + .85) / .7;
    if (progress >= 1 || index === 0) return "inset(0)";
    if (progress <= 0) return "inset(100% 0 0)";
    const steps = Array.from({ length: 7 }, (_, i) => {
      const t = Math.min(1, Math.max(0, progress * 1.6 - (6-i) * .1));
      const y = 100 * (1 - t*t*(3-2*t));
      return `${i*100/7}% ${y}%, ${(i+1)*100/7}% ${y}%`;
    });
    return `polygon(0 100%, ${steps.join(", ")}, 100% 100%)`;
  });
  const scale = useTransform(position, value => 1.04 + Math.min(1, Math.abs(value-index))*.12);
  return (
    <motion.div className={s.cover} style={{clipPath}}>
      <motion.div className={s.photo} style={{scale}}>
        <Image src={post.image} alt="" fill sizes="100vw"/>
      </motion.div>
    </motion.div>
  );
}

export default function StudioJournal({posts}: {posts: Feature[]}) {
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();
  const {scrollYProgress} = useScroll({target:track, offset:["start start","end end"]});
  const position = useTransform(scrollYProgress, p => p*posts.length - .5);
  useMotionValueEvent(scrollYProgress, "change", p => {
    setIndex(Math.max(0, Math.min(posts.length-1, Math.floor(p*posts.length))));
  });
  function choose(i: number) {
    const el = track.current!;
    const distance = el.offsetHeight - stage.current!.offsetHeight;
    window.scrollTo({top: window.scrollY + el.getBoundingClientRect().top + distance*(i+.5)/posts.length, behavior:"instant"});
  }
  const current = posts[index];
  return (
    <section id="studio" ref={track} aria-labelledby="studio-heading" className={s.track}>
      <div className={s.stage} ref={stage}>
        <div className={s.gallery} aria-hidden="true">
          {reduced ? <Image src={current.image} fill alt="" sizes="100vw"/> :
            posts.map((post,i)=><Cover key={post.slug} post={post} index={i} position={position}/>)}
        </div>
        <header>
          <h2 id="studio-heading">07 / From the studio</h2>
          <Link href="/blog">All articles ↗</Link>
        </header>
        <div className={s.layout} aria-live="polite">
          <article key={current.slug}>
            <small>{current.category} <span>·</span> {current.readTime}</small>
            <h3><Link href={`/blog/${current.slug}`}>{current.title}</Link></h3>
            <p>{current.excerpt}</p>
            <Link className={s.read} href={`/blog/${current.slug}`}>Read article <span>↗</span></Link>
          </article>
          <div className={s.folio} key={index} aria-hidden="true">{number(index)}</div>
        </div>
        <nav aria-label="Featured articles">
          {posts.map((post,i)=>(
            <button type="button" key={post.slug} onClick={()=>choose(i)} aria-label={post.title}
              aria-current={index===i?"step":undefined}>
              <Image src={post.image} alt="" width={96} height={54}/>
              <span><b>{number(i)}</b> {post.category}</span>
            </button>
          ))}
          <motion.div className={s.line} style={{scaleX:scrollYProgress}}/>
        </nav>
      </div>
      <div aria-hidden="true" style={{height:`${posts.length*96}svh`}}/>
    </section>
  );
}
