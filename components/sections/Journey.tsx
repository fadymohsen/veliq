"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import s from "./Journey.module.css";

const chapters = [
  ["Websites","Website development","From curiosity","to a click","A traveller lands on your site. We bring the destination to life and make booking the trip feel like the obvious next step.","website-development"],
  ["Apps","Mobile app development","From a click","to a habit","The trip moves into their pocket. We build apps that keep routes, bookings and updates a tap away, even off the beaten path.","mobile-applications"],
  ["SEO","Search engine optimization","From a search","to your door","Before the trip comes a question. We build pages around the words people search for and help search engines find the answers.","seo"],
];

const stops = [0,.12,.38,.62,.88,1];

export default function Journey() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [active,setActive] = useState(0);
  const reduced = useReducedMotion();
  const {scrollYProgress:p} = useScroll({target:root,offset:["start start","end end"]});
  useMotionValueEvent(p,"change",v=>setActive(v<.25?0:v<.75?1:2));
  const width = useTransform(p,stops,["95%","95%","42%","42%","68%","68%"]);
  const height = useTransform(p,stops,["60%","60%","85%","85%","68%","68%"]);
  const radius = useTransform(p,stops,["4%","4%","12%","12%","50%","50%"]);
  const tilt = useTransform(p,[0,.25,.5,.75,1],[-15,16,-9,18,0]);
  const zoom = useTransform(p,[0,1],[1,1.32]);
  const hue = useTransform(p,[0,.5,1],["hue-rotate(0deg)","hue-rotate(-48deg)","hue-rotate(32deg)"]);
  const web = useTransform(p,[0,.15,.24,1],[1,1,0,0]);
  const app = useTransform(p,[0,.25,.37,.63,.74,1],[0,0,1,1,0,0]);
  const seo = useTransform(p,[0,.75,.87,1],[0,0,1,1]);
  const pathLength = useTransform(p,[0,1],[.23,1]);
  function jump(i:number){
    const el=root.current, frame=stage.current;
    if(!el || !frame) return;
    window.scrollTo({top:scrollY+el.getBoundingClientRect().top+(el.offsetHeight-frame.offsetHeight)*[.06,.5,.94][i],behavior:"instant"});
  }
  const step = chapters[active];
  return <section ref={root} className={s.track} aria-label="Website, app and SEO journey">
    <div ref={stage} className={s.stage}>
      <motion.div className={s.sky} style={reduced?{}:{scale:zoom,filter:hue}}/>
      <svg className={s.thread} viewBox="0 0 1200 600" preserveAspectRatio="none" aria-hidden="true">
        <motion.path d="M-5 495Q240 410 580 492T1050 370T1210 240" fill="none" stroke="#ad9aff" strokeWidth="1.6" style={{pathLength:reduced?1:pathLength}}/>
      </svg>
      <div className={s.text} key={active}>
        <small>0{active+1} / {step[1]}</small>
        <h2>{step[2]}<br/>{step[3]}</h2>
        <p>{step[4]}</p>
        <Link href={`/services/${step[5]}`}>Explore {step[0]} ↗</Link>
      </div>
      <div className={s.art} aria-hidden="true">
        <motion.div className={s.handle} style={{opacity:reduced?+(active===2):seo}}/>
        <motion.div className={s.device} data-scene={active} style={reduced?{width:["95%","42%","68%"][active],height:["60%","85%","68%"][active],borderRadius:["4%","12%","50%"][active]}:{width,height,borderRadius:radius,rotateY:tilt}}>
          <motion.div className={s.browser} style={{opacity:reduced?+(active===0):web}}>
            <div>● ● ●　　　　　dune.travel</div>
            <b>DUNE</b><strong>Into the wild.</strong><span>Find a trail　↗</span>
          </motion.div>
          <motion.div className={s.phone} style={{opacity:reduced?+(active===1):app}}>
            <i/>DUNE　/　TRAILS
            <strong>Night hike</strong>
            <svg viewBox="0 0 110 120"><path d="M16 110 C92 66 3 73 60 47 S30 31 92 9" fill="none" stroke="#9fffe9" strokeDasharray="3 2" strokeWidth="2"/><circle cx="16" cy="110" r="5" fill="white"/><circle cx="92" cy="9" r="6" fill="#9fffe9"/></svg>
            <b>6.2 km　·　2 hrs</b><span>Start route　↑</span>
          </motion.div>
          <motion.div className={s.lens} style={{opacity:reduced?+(active===2):seo}}>
            <span>⌕　Guided night hikes</span>
            <b>DUNE　/　TRAILS</b>
            <strong>Explore the dunes by moonlight</strong>
          </motion.div>
        </motion.div>
      </div>
      <nav className={s.nav} aria-label="Jump to a service">
        {chapters.map(([name],i)=><button key={name} aria-current={active===i?"step":undefined} onClick={()=>jump(i)}>0{i+1}　{name}</button>)}
        <a href="#work">Work ↓</a>
      </nav>
    </div>
  </section>
}
