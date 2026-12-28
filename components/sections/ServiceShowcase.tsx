"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import s from "./ServiceShowcase.module.css";

const scenes: Record<string, [string,string,string,string]> = {
  "website-development": [
    "Web", "#ad9aff", "We design fast, mobile-friendly websites around the next step you want a visitor to take, from booking a call to buying a product.",
    "M55 48H265Q285 48 285 68V252Q285 272 265 272H55Q35 272 35 252V68Q35 48 55 48Z M35 98H285 M60 74h2 M82 74h2 M104 74h2 M126 136L78 185L126 231 M194 136L242 185L194 231 M174 132L146 237"
  ],
  seo: [
    "SEO", "#73deff", "We find the searches that signal buying intent, fix technical barriers and build pages that answer those searches.",
    "M140 33A106 106 0 1 1 139.9 33Z M140 51A88 88 0 1 1 139.9 51Z M225 202L291 268Q302 281 284 292Q277 297 268 287L203 222 M85 167L119 132L144 155L193 106 M161 106H193V138"
  ],
  "mobile-applications": [
    "Apps", "#6ce7c6", "We build iOS and Android apps in short development cycles. Test a working version at each demo and shape the next release.",
    "M110 20H210Q238 20 238 48V272Q238 300 210 300H110Q82 300 82 272V48Q82 20 110 20Z M143 42H177 M135 277H185 M108 77H212V136H108Z M108 162H147V201H108Z M172 162H212V201H172Z M108 228H210 M108 247H165"
  ],
  "social-media": [
    "Social", "#ff92c6", "We plan, create and publish content for your audience. Comments, saves and shares tell us what to make next.",
    "M67 46H253Q286 46 286 79V203Q286 236 253 236H152L87 288V236H67Q34 236 34 203V79Q34 46 67 46Z M160 199C139 180 78 142 107 105Q131 80 160 111Q189 80 213 105C242 142 181 180 160 199Z"
  ],
  "marketing-strategy": [
    "Strategy", "#ffd298", "We define who you’re trying to reach, why they should choose you and which channels deserve your time and budget.",
    "M77 247Q75 198 147 153L160 120L100 154L58 142L51 116L116 55L107 20L151 42L180 25L176 48Q269 76 243 247Z M77 247H243L257 280H61Z M56 298H262 M183 77Q225 110 181 175Q155 203 156 223 M117 86L130 82 M72 127L79 123"
  ],
  "media-buying": [
    "Paid ads", "#ff957f", "We run campaigns on Google, Meta and TikTok, then shift spend toward the ads that bring in leads and sales.",
    "M187 40A127 127 0 1 0 278 132 M181 82A85 85 0 1 0 236 138 M163 119A44 44 0 1 0 199 155 M155 163L252 66L256 25L213 68L211 107L252 105L295 62L252 66"
  ],
};

const particles = 4500;

// Sample the same number of points on each drawing so every dot has a destination.
function sample(path: string) {
  const mask = document.createElement("canvas");
  mask.width = mask.height = 320;
  const ctx = mask.getContext("2d")!;
  ctx.lineCap = ctx.lineJoin = "round";
  ctx.lineWidth = 7;
  ctx.stroke(new Path2D(path));
  const pixels = ctx.getImageData(0,0,320,320).data;
  const hits: number[] = [];
  for (let i=0; i<pixels.length; i+=4) if (pixels[i+3]>100) hits.push(i/4);
  const coords = new Float32Array(particles*2);
  for (let i=0; i<particles; i++) {
    const pixel = hits[Math.floor((i * .618033989 % 1) * hits.length)];
    coords[2*i] = pixel % 320 - 160;
    coords[2*i+1] = Math.floor(pixel/320) - 160;
  }
  return coords;
}

type Service = {slug: string; title: string};

export default function ServiceShowcase({services}: {services: Service[]}) {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [active,setActive] = useState(0);
  const count = services.length;
  const current = services[active];
  const [,color,copy] = scenes[current.slug];

  useEffect(()=>{
    const section = root.current!;
    const frame = stage.current!;
    const surface = canvas.current!;
    const ctx = surface.getContext("2d");
    if (!ctx) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const shapes = new Map<number,Float32Array>();
    function points(i:number) {
      if (!shapes.has(i)) shapes.set(i,sample(scenes[services[i].slug][3]));
      return shapes.get(i)!;
    }
    let request = 0, last = -1, tilt = 0;
    const scatter = Float32Array.from({length: particles},(_,i)=>Math.sin(i*53)*Math.cos(i*7));
    const draw = () => {
      request = 0;
      const distance = section.offsetHeight - frame.offsetHeight;
      const progress = Math.max(0,Math.min(1,-section.getBoundingClientRect().top / distance));
      const index = Math.min(count-1,Math.floor(progress*count));
      setActive(index);
      const position = reduced.matches ? index : Math.max(0,Math.min(count-1,progress*count-.5));
      if (position===last) return;
      last = position;
      const base = Math.floor(position);
      const mix = Math.max(0,Math.min(1,(position-base-.26)/.48));
      const t = mix*mix*(3-2*mix);
      const burst = Math.sin(t*Math.PI);
      const from = points(base), to = t ? points(base+1) : from;
      const unit = surface.width/400;
      ctx.setTransform(unit,0,0,unit,surface.width/2,surface.height/2);
      ctx.clearRect(-200,-200,400,400);
      const angle = reduced.matches ? 0 : tilt + Math.sin(position*Math.PI*2)*.12;
      const cos = Math.cos(angle), sin = Math.sin(angle);
      for(let i=0;i<particles;i++){
        if(i%1500===0) {
          ctx.fillStyle = i===3000 ? "#ffffff" : scenes[services[index].slug][1];
          ctx.globalAlpha = i===0 ? .22 : i===1500 ? .78 : .9;
        }
        const k = i*2;
        const depth = scatter[i]*(i<1500 ? 32 : 8);
        const x = from[k]*(1-t) + to[k]*t + burst*scatter[i]*82;
        const y = from[k+1]*(1-t) + to[k+1]*t + burst*scatter[(i+17)%particles]*92;
        const size = i<1500 ? 2.2 : i<3000 ? 1.7 : 1.05;
        ctx.fillRect(x*cos-depth*sin,y + depth*.24 + x*angle*.21,size,size);
      }
    };
    const queue = () => { if (!request) request = requestAnimationFrame(draw); };
    const resize = () => {
      surface.width = surface.height = Math.min(1400,Math.round(surface.clientWidth * Math.min(devicePixelRatio,2)));
      last = -1;
      queue();
    };
    const move = (event?:PointerEvent) => {
      if (reduced.matches) return;
      tilt = event?.type === "pointermove" ? (event.clientX / innerWidth - .5)*.7 : 0;
      last = -1;
      queue();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(surface);
    observer.observe(section);
    frame.addEventListener("pointermove",move);
    frame.addEventListener("pointerleave",move);
    reduced.addEventListener("change",resize);
    window.addEventListener("scroll",queue,{passive:true});
    resize();
    return ()=>{
      observer.disconnect();
      cancelAnimationFrame(request);
      frame.removeEventListener("pointermove",move);
      frame.removeEventListener("pointerleave",move);
      reduced.removeEventListener("change",resize);
      window.removeEventListener("scroll",queue);
    };
  },[services,count]);

  function jump(i:number){
    const section = root.current!;
    const distance = section.offsetHeight - stage.current!.offsetHeight;
    window.scrollTo({top:scrollY + section.getBoundingClientRect().top + distance*(i+.5)/count,behavior:"instant"});
  }

  return (
    <section id="services" ref={root} aria-labelledby="service-title" className={s.track}
      style={{"--tone":color} as CSSProperties}>
      <div ref={stage} className={s.stage}>
        <header><h2 id="service-title">06 / Services</h2><Link href="/services">All services ↗</Link></header>
        <div className={s.body}>
          <div key={current.slug} className={s.copy} aria-live="polite">
            <small>0{active+1}　/　0{count}</small>
            <h3>{current.title}</h3>
            <p>{copy}</p>
            <Link href={`/services/${current.slug}`}>Explore service ↗</Link>
          </div>
          <div className={s.art} aria-hidden="true">
            <canvas ref={canvas}/>
          </div>
        </div>
        <nav aria-label="Choose a service">
          {services.map(({slug,title},i)=>(
            <button key={slug} aria-label={title} aria-current={i===active?"step":undefined} onClick={()=>jump(i)}>
              <span>0{i+1}</span>{scenes[slug][0]}
            </button>
          ))}
        </nav>
      </div>
      <div aria-hidden="true" style={{height:`${count*96}svh`}}/>
    </section>
  );
}
