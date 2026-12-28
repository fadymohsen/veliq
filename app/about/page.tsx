"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Footer from "@/components/sections/Footer";
import { openContactPopup } from "@/lib/popup";
import { FEATURED_PROJECTS } from "@/lib/featured";
import s from "./About.module.css";

const name = [
  ["Velocity", "We get working software in your hands early. Every two weeks, you can try the latest build and tell us what needs to change.", "#b8a3ff"],
  ["Elite", "The details a customer never mentions can decide the sale. We test the booking flow on a phone, check the checkout and make sure each confirmation arrives.", "#75e2ff"],
  ["IQ", "We follow the numbers back to a decision. If more people visit but bookings stay flat, we check where they leave before recommending more ad spend.", "#89f4cd"],
];

const principles = [
  ["Speed", "We agree on the next milestone and show you working progress along the way."],
  ["Accuracy", "We test the actions that matter to your business, from submitting an enquiry to recording a payment."],
  ["Transparency", "You get a weekly update, a monthly strategy conversation and a quarterly review of what changed and why."],
  ["Dedication", "Your dedicated team connects the people building your product with the people bringing customers to it."],
  ["Intelligence", "We look at qualified leads, bookings and revenue to decide where to spend the next hour or the next dollar."],
  ["Professionalism", "When a plan needs to change, we explain the tradeoffs and give you a clear recommendation."],
];

function NameStudy() {
  const [active, setActive] = useState(0);
  return (
    <section className={s.study} aria-label="What VELIQ means">
      <div className={s.sculpture} style={{color:name[active][2]}} aria-hidden="true">
        <svg viewBox="-260 -260 520 520" fill="none" stroke="currentColor">
          {Array.from({length:48},(_,i)=>(
            <rect key={i} x="-124" y="-124" width="248" height="248" rx={active===0?95:active===1?32:124}
              opacity={.28+i*.012} strokeWidth="1.25"
              style={{transform:[
                `rotate(${i*2.8}deg) translateX(${i*1.6}px) scaleY(.55)`,
                `rotate(${45+i*1.8}deg) scale(${.44+i*.019})`,
                `rotate(${i*7.5}deg) translateX(85px) scaleX(.84)`
              ][active]}}/>
          ))}
        </svg>
      </div>
      <div className={s.words}>
        <small>02 / Inside the name</small>
        <h2>What makes<br/>us VELIQ?</h2>
        <div role="group" aria-label="Explore our name" className={s.switcher}>
          {name.map(([title],i)=>(
            <button key={title} aria-pressed={i===active} onClick={()=>setActive(i)}>{title}</button>
          ))}
        </div>
        <div aria-live="polite"><p key={active}>{name[active][1]}</p></div>
      </div>
    </section>
  );
}

function ClientReel() {
  const strip = useRef<HTMLDivElement>(null);
  const [index,setIndex] = useState(0);
  const count = FEATURED_PROJECTS.length;

  function move(step:number) {
    const el = strip.current;
    if (!el) return;
    const next = (index+step+count)%count;
    el.scrollTo({left:next*(el.scrollWidth-el.clientWidth)/(count-1)});
  }

  return (
    <section className={s.showcase} aria-label="Selected client websites">
      <div className={s.controls}>
        <small>Selected projects</small>
        <span aria-live="polite">{String(index+1).padStart(2,"0")} / {String(count).padStart(2,"0")}</span>
        <button aria-label="Previous project" onClick={()=>move(-1)}>←</button>
        <button aria-label="Next project" onClick={()=>move(1)}>→</button>
      </div>
      <div className={s.reel} ref={strip} onScroll={({currentTarget:el})=>{
        const step = (el.scrollWidth-el.clientWidth)/(count-1);
        if(step>0) setIndex(Math.max(0,Math.min(count-1,Math.round(el.scrollLeft/step))));
      }}>
        {FEATURED_PROJECTS.map((project,i)=>(
          <a key={project.url} href={project.url} target="_blank" rel="noopener noreferrer"
            aria-current={index===i} onClick={event=>{
              if(index!==i && event.detail>0) {
                event.preventDefault();
                move(i-index);
              }
            }}>
            <Image src={project.preview} alt="" width={1280} height={720} sizes="(max-width:800px) 86vw, 60vw"/>
            <div className={s.caption}>
              <h3>{project.title} ↗</h3>
              <p>{project.description}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

export default function AboutPage() {
  const [value,setValue] = useState(0);
  return (
    <main className={s.page}>
      <section className={s.hero}>
        <Image className={s.glass} src="/veliq-about.webp" priority fill alt="" sizes="100vw"/>
        <div className={s.lead}>
          <small>About VELIQ　 /　 Cairo, Egypt</small>
          <h1>We were<br/><em>clients first.</em></h1>
          <p>We built the agency we wanted to hire. One team builds your website, develops your software and shows you which marketing brings in customers.</p>
          <a className={s.arrow} href="#origin">Our story <span>↓</span></a>
        </div>
      </section>
      <section className={s.origin} id="origin">
        <small>01 / How it started</small>
        <div className={s.story}>
          <h2>We knew who clicked.<br/><em>Who became a customer?</em></h2>
          <div>
            <p>Our agency reports were full of clicks and impressions. When bookings slowed, we still couldn’t tell which campaigns earned their keep.</p>
            <p>We started VELIQ in Cairo to answer that question. Today our designers, developers and marketers follow the same customer from a first search to a booking or a sale.</p>
          </div>
        </div>
        <svg className={s.signal} viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="thread">
              <stop stopColor="#9370ff" stopOpacity="0"/><stop offset=".45" stopColor="#ae89ff"/>
              <stop offset=".68" stopColor="#96ffff"/><stop offset="1" stopColor="#73cdff" stopOpacity="0"/>
            </linearGradient>
          </defs>
          {Array.from({length:25},(_,i)=>(
            <path key={i} d={`M0 ${8+i*4} C360 ${180-i*9} 450 ${-96+i*9} 816 60 S1100 ${120-i*5} 1200 52`}
              fill="none" stroke="url(#thread)" opacity=".42"/>
          ))}
          <circle cx="816" cy="60" r="5" fill="white"/>
        </svg>
      </section>
      <ClientReel/>
      <section className={s.reach}>
        <h2>20+ clients</h2>
        <p>Egypt　 /　 Saudi Arabia　 /　 UAE　 /　 United States</p>
        <Link href="/#work">See our work ↗</Link>
      </section>
      <NameStudy/>
      <section className={s.values}>
        <div>
          <small>03 / How we work</small>
          <h2>What you can<br/><em>count on.</em></h2>
          <p>Our aim is to earn your trust with every release, every report and every conversation.</p>
        </div>
        <div>
          {principles.map(([title,description],i)=>(
            <div className={s.rule} key={title}>
              <h3><button aria-controls={`value-${i}`} aria-expanded={value===i} onClick={()=>setValue(value===i?-1:i)}>
                <span>0{i+1}</span>{title}<b aria-hidden="true">+</b>
              </button></h3>
              <div id={`value-${i}`} aria-hidden={value!==i}><div><p>{description}</p></div></div>
            </div>
          ))}
        </div>
      </section>
      <section className={s.end}>
        <small>04 / Your turn</small>
        <h2>What do you want<br/>to <em>build next?</em></h2>
        <button className={s.arrow} onClick={()=>openContactPopup()}>Talk to our team <span>↗</span></button>
      </section>
      <Footer/>
    </main>
  );
}
