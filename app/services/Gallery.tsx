"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import s from "./Services.module.css";

export default function Gallery({images,children}:{images:string[],children:ReactNode}) {
  const list = useRef<HTMLDivElement>(null);
  const [active,setActive] = useState(0);

  useEffect(()=>{
    const articles = list.current!.querySelectorAll("article");
    const observer = new IntersectionObserver(entries=>{
      for(const entry of entries) {
        if(entry.isIntersecting) setActive(Array.from(articles).indexOf(entry.target as HTMLElement));
      }
    },{rootMargin:"-48% 0px -48% 0px"});
    articles.forEach(article=>observer.observe(article));
    return ()=>observer.disconnect();
  },[]);

  return (
    <div className={s.gallery}>
      <div className={s.stage} aria-hidden="true">
        {images.map((src,i)=>(
          <Image key={src} src={src} fill alt="" sizes="45vw" data-active={active===i}/>
        ))}
        <div>
          <span style={{width:100/images.length+"%",transform:`translateX(${active*100}%)`}}/>
        </div>
      </div>
      <div ref={list}>{children}</div>
    </div>
  );
}
