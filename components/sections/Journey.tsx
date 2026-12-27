"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import s from "./Journey.module.css";

const chapters = [
  ["Websites","Website development","Turn interest","into trials","For a SaaS company, a website is the first product demo. We show buyers how the software works and give them a clear path to try it.","website-development"],
  ["Apps","Mobile app development","Put the data","in their hands","We build mobile apps around the decisions people make every day. A founder can check recurring revenue and spot a dip between meetings.","mobile-applications"],
  ["SEO","Search engine optimization","Meet buyers","in search","We research the questions buyers ask when comparing tools, then build fast, searchable pages that help them choose.","seo"],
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
            <div>● ● ●　　　　　Signal　/　Revenue analytics</div>
            <b>◩　SIGNAL</b>
            <strong>Know what<br/>drives revenue.</strong>
            <span>Start free trial　↗</span>
            <svg viewBox="0 0 120 115">
              <text x="8" y="14" fill="#d2cbff" fontSize="7">Monthly revenue</text>
              <text x="8" y="34" fill="white" fontSize="14">$42,800</text>
              {[23,31,27,41,46,39,55,58,64].map((h,i)=>
                <rect key={i} x={8+i*12} y={106-h} width="8" height={h} rx="2" fill={i===8?"#a9ffe8":"#9986ff"}/>
              )}
            </svg>
          </motion.div>
          <motion.div className={s.phone} style={{opacity:reduced?+(active===1):app}}>
            <i/>SIGNAL　/　MRR
            <strong>$42,800</strong>
            <svg viewBox="0 0 110 100">
              <defs>
                <linearGradient id="signal-area" x2="0" y2="1">
                  <stop stopColor="#80ffdf" stopOpacity=".48"/>
                  <stop offset="1" stopColor="#80ffdf" stopOpacity="0"/>
                </linearGradient>
              </defs>
              <path d="M4 22H106 M4 45H106 M4 68H106 M4 91H106" stroke="#ffffff30" strokeDasharray="2 2"/>
              <path d="M4 79L21 61L33 69L56 36L72 46L102 12V94H4Z" fill="url(#signal-area)"/>
              <path d="M4 79L21 61L33 69L56 36L72 46L102 12" fill="none" stroke="#9fffe9" strokeWidth="2"/>
              <circle cx="102" cy="12" r="4" fill="#9fffe9"/>
            </svg>
            <b>+18% THIS MONTH</b><span>View breakdown　↗</span>
          </motion.div>
          <motion.div className={s.lens} style={{opacity:reduced?+(active===2):seo}}>
            <span>⌕　SaaS revenue tools</span>
            <b>SIGNAL</b>
            <strong>Track recurring revenue in real time</strong>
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
