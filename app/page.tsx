import ProjectOrbit from "@/components/sections/ProjectOrbit";
import StudioJournal from "@/components/sections/StudioJournal";
import HeroSection from "@/components/sections/HeroSection";
import Journey from "@/components/sections/Journey";
import s from "@/components/sections/Journey.module.css";
import ReviewsSection from "@/components/sections/ReviewsSection";
import Footer from "@/components/sections/Footer";
import FaqSection from "@/components/sections/FaqSection";
import LeadMagnetSection from "@/components/sections/LeadMagnetSection";
import CtaSection from "@/components/sections/CtaSection";
import ServiceShowcase from "@/components/sections/ServiceShowcase";
import { SERVICES } from "@/lib/services";
import { FEATURED_PROJECTS } from "@/lib/featured";
import { BLOG_POSTS } from "@/lib/blog";
import { JsonLd, faqSchema } from "@/components/seo/JsonLd";

import { homepageFaqs } from "@/lib/homepageFaqs";

export default function Home() {
  return (
    <main className="bg-black">
      <JsonLd data={faqSchema(homepageFaqs.flatMap(group => group.questions))} />
      <HeroSection />
      <Journey />
      <div className={s.world}>
        <ProjectOrbit projects={FEATURED_PROJECTS} />
        <ReviewsSection />
        <ServiceShowcase services={SERVICES.map(({ slug, title }) => ({ slug, title }))} />
        <div className={s.chapter}>
          <LeadMagnetSection />
        </div>
        <StudioJournal posts={BLOG_POSTS.slice(0, 3).map(
          ({ slug, title, image, category, readTime, excerpt }) => ({ slug, title, image, category, readTime, excerpt })
        )} />
        <FaqSection groups={homepageFaqs} />
      </div>
      <div className={s.finish}><CtaSection /></div>
      <Footer />
    </main>
  );
}
