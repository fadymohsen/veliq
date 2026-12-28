"use client";

import { useState } from "react";
import Link from "next/link";
import s from "./FaqSection.module.css";

type Group = {
  title: string;
  action: string;
  href: string;
  questions: { q: string; a: string }[];
};

const icons = [
  "M4 4h16v16H4z M4 9h16 M7 6.5h.1 M10 6.5h.1 M12 13l6 2-2 1-1 2z",
  "M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2z M7 3v4 M17 3v4 M3 10h18 M8 15l3 3 5-5",
  "M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0 M16 16l5 5 M7 13l3-3 2 2 2-4",
];

export default function FaqSection({ groups }: { groups: Group[] }) {
  const [topic, setTopic] = useState(0);
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className={s.faq} aria-labelledby="faq-heading">
      <div className={s.intro}>
        <small>08 / Frequently asked questions</small>
        <h2 id="faq-heading">Ask <span>VELIQ.</span></h2>
        <div className={s.topics} role="group" aria-label="FAQ topics">
          {groups.map(({title}, i) => (
            <button key={title} aria-pressed={topic === i} aria-controls={`topic-${i}`}
              onClick={() => { setTopic(i); setOpen(0); }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
                <path d={icons[i]}/>
              </svg>
              {title}<span aria-hidden="true">→</span>
            </button>
          ))}
        </div>
      </div>
      {groups.map((group, i) => (
        <div className={s.panel} key={group.title} hidden={i !== topic} id={`topic-${i}`}>
          {group.questions.map(({q,a}, j) => {
            const expanded = j === open;
            const id = `answer-${i}-${j}`;
            return (
              <div key={q} className={s.item}>
                <h3>
                  <button aria-expanded={expanded} aria-controls={id} onClick={()=>setOpen(expanded ? -1 : j)}>
                    <span aria-hidden="true">0{j+1}</span>{q}<i aria-hidden="true"/>
                  </button>
                </h3>
                <div className={s.answer} id={id} aria-hidden={!expanded}>
                  <div><p>{a}</p></div>
                </div>
              </div>
            );
          })}
          <Link className={s.action} href={group.href}>{group.action} <span>↗</span></Link>
        </div>
      ))}
      <div className={s.help}>Still have a question? <a href="https://www.instagram.com/veliq.co/" target="_blank" rel="noopener noreferrer">DM @veliq.co ↗</a></div>
    </section>
  );
}
