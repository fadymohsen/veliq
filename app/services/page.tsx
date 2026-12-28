import Footer from "@/components/sections/Footer";
import Link from "next/link";
import { SERVICES } from "@/lib/services";
import { JsonLd, breadcrumbSchema } from "@/components/seo/JsonLd";
import OpenPopupButton from "@/components/ui/OpenPopupButton";

import s from "./Services.module.css";
import Gallery from "./Gallery";
import Image from "next/image";

const ICONS: Record<string, React.ReactNode> = {
  "website-development": (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20" />
      <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
    </svg>
  ),
  "seo": (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
      <path d="M11 8v6M8 11h6" />
    </svg>
  ),
  "mobile-applications": (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="2" width="14" height="20" rx="2" />
      <path d="M12 18h.01" />
    </svg>
  ),
  "social-media": (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" />
      <path d="M8.6 10.6l6.8-3.2M8.6 13.4l6.8 3.2" />
    </svg>
  ),
  "marketing-strategy": (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" />
      <path d="M19 5l-4.5 4.5" />
    </svg>
  ),
  "media-buying": (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 11v2a1 1 0 001 1h2l4 4V6l-4 4H4a1 1 0 00-1 1z" />
      <path d="M14 9a3 3 0 010 6M17 6a7 7 0 010 12" />
    </svg>
  ),
};

export const metadata = {
  title: "Website Development, Apps, SEO, Social & Marketing Services",
  description: "VELIQ offers website development, mobile app development, SEO, social media, marketing strategy, and media buying across Egypt, Saudi Arabia, UAE, and the US.",
  alternates: { canonical: "https://www.veliq.co/services" },
  openGraph: {
    title: "Services — Website Development, SEO & More | VELIQ",
    description: "Six focused disciplines. Website development, mobile apps, SEO, social media, marketing strategy, and media buying — one dedicated team across Egypt, Saudi Arabia, UAE, and the US.",
    url: "https://www.veliq.co/services",
    images: [{ url: "https://www.veliq.co/services/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: "Services — Website Development, SEO & More | VELIQ",
    description: "Six focused disciplines. One dedicated team across Egypt, Saudi Arabia, UAE, and the US.",
    images: ["https://www.veliq.co/services/opengraph-image"],
  },
};

export default function ServicesPage() {
  return (
    <main className={s.page}>
      <JsonLd data={breadcrumbSchema([
        { name: "Home", url: "https://www.veliq.co" },
        { name: "Services", url: "https://www.veliq.co/services" },
      ])} />
      <section className={s.hero}>
        <div>
          <small>VELIQ / Services</small>
          <h1>Build it.<br/><em>Get it found.</em></h1>
          <p>From the first Google search to a repeat order, our team designs the product and the campaigns that bring customers back.</p>
          <a className={s.pill} href="#disciplines">Explore our services ↓</a>
        </div>
        <div className={s.art} aria-hidden="true">
          {SERVICES.map(({slug},i)=>(
            <div className={s.sheet} key={slug} style={{top:(i*11+22)+"%",zIndex:6-i,color:`hsl(${265-i*17} 100% 73%)`}}>
              {ICONS[slug]}
            </div>
          ))}
        </div>
      </section>
      <section id="disciplines" className={s.guide}>
        <small>01 / What we do</small>
        <h2>Six services. <em>One team.</em></h2>
        <Gallery images={SERVICES.map(service=>service.image)}>
          {SERVICES.map(({slug,title,image},i)=>(
            <article key={slug} id={slug}>
              <Image src={image} width={800} height={450} alt="" sizes="90vw"/>
              <small>0{i+1} / 06</small>
              <h3>{title}</h3>
              <p>{descriptions[slug]}</p>
              <Link href={`/services/${slug}`} aria-label={`Explore ${title}`}>Explore service ↗</Link>
            </article>
          ))}
        </Gallery>
      </section>
      <section className={s.combo}>
        <small>02 / Website development + SEO</small>
        <h2>Ready for search<br/><em>on launch day.</em></h2>
        <p>We map the searches your customers make to the pages they need. Then we build those pages, test mobile speed and set up tracking before you go live.</p>
        <Link className={s.pill} href="/website-development-with-seo">See what’s included ↗</Link>
      </section>
      <section className={s.close}>
        <small>03 / Get started</small>
        <h2>Where should <em>you start?</em></h2>
        <p>Tell us what you want customers to do. We’ll help you choose a first step in a free discovery call.</p>
        <OpenPopupButton className={s.pill}>Book a free meeting ↗</OpenPopupButton>
        <Link href="/blog">Read the blog →</Link>
      </section>
      <Footer />
    </main>
  );
}

const descriptions: Record<string,string> = {
  "website-development": "Give visitors a clear path from the first page to a booking, enquiry or purchase. We design and build fast websites around that action.",
  seo: "What do buyers type into Google before they call you? We use those searches to guide your content, fix technical issues and track qualified enquiries.",
  "mobile-applications": "Let customers book a session, manage an order or renew a plan from their phone. We design, build and maintain apps for iOS and Android.",
  "social-media": "Turn the questions in your inbox into posts and videos. We plan the calendar, create the content and track which stories start conversations.",
  "marketing-strategy": "Decide who you want to reach, what to offer and where to spend. We turn customer research into a channel plan with clear measures of success.",
  "media-buying": "Put your budget behind the ads that bring in customers. We test creative, audiences and landing pages, then adjust spend based on the cost per lead or sale.",
};
