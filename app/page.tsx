import ProjectOrbit from "@/components/sections/ProjectOrbit";
import Link from "next/link";
import HeroSection from "@/components/sections/HeroSection";
import Journey from "@/components/sections/Journey";
import s from "@/components/sections/Journey.module.css";
import ReviewsSection from "@/components/sections/ReviewsSection";
import Footer from "@/components/sections/Footer";
import FaqSection from "@/components/sections/FaqSection";
import LeadMagnetSection from "@/components/sections/LeadMagnetSection";
import CtaSection from "@/components/sections/CtaSection";
import { SERVICES } from "@/lib/services";
import { PROJECTS } from "@/lib/projects";
import { BLOG_POSTS } from "@/lib/blog";
import { JsonLd, faqSchema } from "@/components/seo/JsonLd";

const HOME_FAQS = [
  { q: "What specific services do you provide?", a: "We offer six focused services: Website Development, Mobile App Development, SEO, Social Media, Marketing Strategy, and Media Buying, all under one dedicated team." },
  { q: "How long does a typical project take?", a: "A standard 5-page marketing site typically takes 3-7 days from kickoff to launch. Comprehensive branding and complex platform migrations usually range from 2-4 weeks." },
  { q: "Can I update the website myself after launch?", a: "Absolutely. We build websites with user-friendly content management in mind. Once we launch, we provide training and documentation showing you exactly how to edit text, swap images, and publish blog posts without writing code." },
  { q: "How do payments and deposits work?", a: "We require a 50% deposit to secure your slot in our production calendar. The remaining 50% is due upon project completion, just before we hand over the final credentials." },
  { q: "Do you offer ongoing support or maintenance?", a: "Yes. We offer monthly support and maintenance plans covering bug fixes, content edits, new page builds, SEO monitoring, and performance optimization." },
];

export default function Home() {
  return (
    <main className="bg-black">
      <JsonLd data={faqSchema(HOME_FAQS)} />
      <HeroSection />
      <Journey />
      <div className={s.world}>
        <ProjectOrbit projects={PROJECTS.slice(0, 6).map(
          ({ slug, title, preview, description }) => ({ slug, title, preview, description })
        )} />
        <div className={s.chapter}>
          <small>05 / Client stories</small>
          <ReviewsSection />
        </div>
        <section className={s.chapter}>
          <small>06 / Services</small>
          <h2>What we do</h2>
          <div className={s.rows}>
            {SERVICES.map(service => (
              <Link key={service.slug} href={`/services/${service.slug}`}>{service.title}<span>↗</span></Link>
            ))}
          </div>
          <LeadMagnetSection />
        </section>
        <section className={s.chapter}>
          <small>07 / From the studio</small>
          <h2>Field notes</h2>
          <div className={s.rows}>
            {BLOG_POSTS.slice(0,3).map(post => (
              <Link key={post.slug} href={`/blog/${post.slug}`}>{post.title}<span>↗</span></Link>
            ))}
          </div>
          <Link className="mt-8" href="/blog">All articles ↗</Link>
        </section>
        <div className={s.chapter}>
          <small>08 / Before we start</small>
          <FaqSection faqs={HOME_FAQS} />
        </div>
      </div>
      <div className={s.finish}><CtaSection /></div>
      <Footer />
    </main>
  );
}
