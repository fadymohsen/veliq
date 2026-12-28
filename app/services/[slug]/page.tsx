import { notFound } from "next/navigation";
import Footer from "@/components/sections/Footer";
import Link from "next/link";
import Image from "next/image";
import { SERVICES, getService } from "@/lib/services";
import { PORTFOLIO } from "@/lib/projects";
import { BLOG_POSTS } from "@/lib/blog";
import ProjectCard from "@/components/ui/ProjectCard";
import { JsonLd, serviceSchema, faqSchema, breadcrumbSchema } from "@/components/seo/JsonLd";
import OpenPopupButton from "@/components/ui/OpenPopupButton";

const SERVICE_TO_CATEGORIES: Record<string, string[]> = {
  "website-development": ["Web Development", "Mobile Development", "Brand Strategy", "White Label"],
  "seo": ["SEO", "Digital Marketing", "Local SEO"],
  "mobile-applications": ["Mobile Development", "Mobile Apps"],
  "social-media": ["Digital Marketing", "Brand Strategy", "Social Media"],
  "marketing-strategy": ["Digital Marketing", "Brand Strategy", "Data & Analytics", "Marketing Strategy", "Branding"],
  "media-buying": ["Digital Marketing", "Data & Analytics", "Media Buying", "Automation"],
};

const ICONS: Record<string, React.ReactNode> = {
  "website-development": (
    <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20" />
      <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
    </svg>
  ),
  "seo": (
    <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
      <path d="M11 8v6M8 11h6" />
    </svg>
  ),
  "mobile-applications": (
    <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="2" width="14" height="20" rx="2" />
      <path d="M12 18h.01" />
    </svg>
  ),
  "social-media": (
    <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" />
      <path d="M8.6 10.6l6.8-3.2M8.6 13.4l6.8 3.2" />
    </svg>
  ),
  "marketing-strategy": (
    <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" />
      <path d="M19 5l-4.5 4.5" />
    </svg>
  ),
  "media-buying": (
    <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 11v2a1 1 0 001 1h2l4 4V6l-4 4H4a1 1 0 00-1 1z" />
      <path d="M14 9a3 3 0 010 6M17 6a7 7 0 010 12" />
    </svg>
  ),
};

const INDIGO = "rgb(99,102,241)";

// Only slugs from generateStaticParams exist. Unknown slugs must 404 at routing
// time: the segment's loading.tsx would otherwise start streaming a 200
// before notFound() runs, producing a soft 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  const url = `https://www.veliq.co/services/${slug}`;
  return {
    title: { absolute: service.metaTitle },
    description: service.metaDescription,
    keywords: service.metaKeywords,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      title: service.metaTitle,
      description: service.metaDescription,
      url,
      siteName: "VELIQ",
      locale: "en_US",
      images: [{ url: `https://www.veliq.co/services/${slug}/opengraph-image`, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: service.metaTitle,
      description: service.metaDescription,
      images: [`https://www.veliq.co/services/${slug}/opengraph-image`],
    },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  return (
    <main className="bg-black min-h-screen pt-16">
      <JsonLd data={serviceSchema(service)} />
      <JsonLd data={faqSchema([...service.whyFaq, ...service.faq])} />
      <JsonLd data={breadcrumbSchema([
        { name: "Home", url: "https://www.veliq.co" },
        { name: "Services", url: "https://www.veliq.co/services" },
        { name: service.title, url: `https://www.veliq.co/services/${service.slug}` },
      ])} />
      <article className="max-w-[1200px] mx-auto section-padding flex flex-col gap-20">

        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-[var(--text-body-light)]">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <span className="text-[var(--text-dim)]">/</span>
          <Link href="/services" className="hover:text-white transition-colors">Services</Link>
          <span className="text-[var(--text-dim)]">/</span>
          <span className="text-white font-medium">{service.title}</span>
        </nav>

        {/* Hero */}
        <div className="flex flex-col gap-6 max-w-[760px]">
          <div
            className="flex items-center justify-center rounded-[20px] self-start"
            style={{ width: 80, height: 80, backgroundColor: INDIGO }}
          >
            {ICONS[service.slug]}
          </div>
          <h1
            className="text-white"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", fontWeight: 600, letterSpacing: "-0.05em", lineHeight: 1.05 }}
          >
            {service.title}
          </h1>
          <p style={{ fontSize: "20px", fontWeight: 500, color: INDIGO, letterSpacing: "-0.01em" }}>
            {service.subtitle}
          </p>
        </div>

        {/* Cover image */}
        <div
          className="relative w-full overflow-hidden"
          style={{ borderRadius: "24px", border: "1px solid rgb(28,28,28)" }}
        >
          <Image
            src={service.image}
            alt={service.title}
            width={2100}
            height={900}
            className="w-full h-auto block"
            style={{ objectFit: "cover" }}
            priority
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{ background: "linear-gradient(180deg, rgba(0,0,0,0) 50%, rgba(0,0,0,0.55) 100%)" }}
          />
        </div>

        <p className="text-[rgb(201,201,201)]" style={{ fontSize: "17px", lineHeight: 1.75, maxWidth: "56ch" }}>
          {service.fullDesc}
        </p>

        {/* The Problem We Saw */}
        <div className="flex flex-col gap-6">
          <h2 className="text-white" style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)", fontWeight: 600, letterSpacing: "-0.04em" }}>
            {service.problemHeading}
          </h2>
          <p className="text-[rgb(160,160,160)]" style={{ fontSize: "16px", lineHeight: 1.8, maxWidth: "64ch" }}>
            {service.problemBody}
          </p>
        </div>

        {/* How VELIQ Does It Differently */}
        <div className="flex flex-col gap-8">
          <h2 className="text-white" style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)", fontWeight: 600, letterSpacing: "-0.04em" }}>
            How VELIQ does it differently.
          </h2>
          <div className="flex flex-col gap-4">
            {service.differentiators.map((d, i) => (
              <div
                key={i}
                className="flex items-start gap-5 p-6 rounded-[16px]"
                style={{ backgroundColor: "rgb(14,14,14)", border: "1px solid rgb(28,28,28)" }}
              >
                <span
                  className="shrink-0 text-white flex items-center justify-center rounded-full"
                  style={{ width: 32, height: 32, backgroundColor: INDIGO, fontSize: "14px", fontWeight: 700 }}
                >
                  {i + 1}
                </span>
                <p className="text-[rgb(201,201,201)]" style={{ fontSize: "15px", lineHeight: 1.7 }}>
                  {d}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Tiers */}
        <div className="flex flex-col gap-8">
          <h2 className="text-white" style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)", fontWeight: 600, letterSpacing: "-0.04em" }}>
            What you get.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {service.tiers.map((tier, i) => (
              <div
                key={tier.name}
                className="flex flex-col gap-5 rounded-[20px] p-7"
                style={{
                  backgroundColor: "rgb(14,14,14)",
                  border: i === 2 ? `1px solid rgba(99,102,241,0.35)` : "1px solid rgb(28,28,28)",
                }}
              >
                <div className="flex flex-col gap-1">
                  <h3 className="text-white" style={{ fontSize: "20px", fontWeight: 700, letterSpacing: "-0.03em" }}>
                    {tier.name}
                  </h3>
                  <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.4)" }}>{tier.tagline}</span>
                </div>
                <div className="w-full h-px" style={{ backgroundColor: "rgba(255,255,255,0.08)" }} />
                <ul className="flex flex-col gap-2.5">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <span className="shrink-0 mt-[5px]" style={{ display: "inline-block", width: 2, height: 12, borderRadius: 2, backgroundColor: "rgb(255,210,0)" }} />
                      <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.65)", lineHeight: 1.45 }}>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Signature Module */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h2 className="text-white" style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)", fontWeight: 600, letterSpacing: "-0.04em" }}>
              {service.signatureTitle}
            </h2>
            <p style={{ fontSize: "16px", color: INDIGO, fontWeight: 500 }}>{service.signaturePromise}</p>
          </div>
          <div
            className="rounded-[20px] p-8 flex flex-col gap-4"
            style={{ backgroundColor: "rgb(14,14,14)", border: `1px solid rgba(99,102,241,0.2)` }}
          >
            {service.signatureItems.map((item, i) => (
              <div key={i} className="flex items-start gap-4">
                <span
                  className="shrink-0 flex items-center justify-center rounded-full"
                  style={{ width: 26, height: 26, backgroundColor: "rgba(99,102,241,0.15)", color: INDIGO, fontSize: "12px", fontWeight: 700 }}
                >
                  {i + 1}
                </span>
                <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.6)", lineHeight: 1.65 }}>{item}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Results */}
        <div className="flex flex-col gap-6">
          <h2 className="text-white" style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)", fontWeight: 600, letterSpacing: "-0.04em" }}>
            What results look like.
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {service.results.map((r) => (
              <div
                key={r}
                className="flex items-start gap-3 p-5 rounded-[16px]"
                style={{ backgroundColor: "rgb(14,14,14)", border: "1px solid rgb(28,28,28)" }}
              >
                <span
                  className="shrink-0 mt-0.5 rounded-full flex items-center justify-center text-white"
                  style={{ width: 20, height: 20, backgroundColor: INDIGO, fontSize: "11px", fontWeight: 700 }}
                >
                  ✓
                </span>
                <span style={{ fontSize: "14px", color: "rgba(255,255,255,0.65)", lineHeight: 1.55 }}>{r}</span>
              </div>
            ))}
          </div>
        </div>

        {/* WHY FAQ */}
        <div className="flex flex-col gap-8">
          <h2 className="text-white" style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)", fontWeight: 600, letterSpacing: "-0.04em" }}>
            The WHY FAQ.
          </h2>
          <div className="flex flex-col gap-4">
            {service.whyFaq.map((faq) => (
              <div
                key={faq.q}
                className="flex flex-col gap-3 p-6 rounded-[16px]"
                style={{ backgroundColor: "rgb(14,14,14)", border: "1px solid rgb(28,28,28)" }}
              >
                <h3 className="text-white" style={{ fontSize: "15px", fontWeight: 600, letterSpacing: "-0.02em" }}>
                  WHY: {faq.q}
                </h3>
                <p style={{ fontSize: "14px", color: "rgb(180,180,180)", lineHeight: 1.7 }}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Frequently Asked Questions */}
        <div className="flex flex-col gap-8">
          <h2 className="text-white" style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)", fontWeight: 600, letterSpacing: "-0.04em" }}>
            Frequently asked questions.
          </h2>
          <div className="flex flex-col gap-4">
            {service.faq.map((faq) => (
              <div
                key={faq.q}
                className="flex flex-col gap-3 p-6 rounded-[16px]"
                style={{ backgroundColor: "rgb(14,14,14)", border: "1px solid rgb(28,28,28)" }}
              >
                <h3 className="text-white" style={{ fontSize: "15px", fontWeight: 600, letterSpacing: "-0.02em" }}>
                  {faq.q}
                </h3>
                <p style={{ fontSize: "14px", color: "rgb(180,180,180)", lineHeight: 1.7 }}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Process */}
        <div className="flex flex-col gap-8">
          <h2 className="text-white" style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)", fontWeight: 600, letterSpacing: "-0.04em" }}>
            Our process.
          </h2>
          <div className="flex flex-col gap-4">
            {service.process.map((item, i) => (
              <div
                key={item.step}
                className="flex items-start gap-5 p-6 rounded-[16px]"
                style={{ backgroundColor: "rgb(14,14,14)", border: "1px solid rgb(28,28,28)" }}
              >
                <span className="shrink-0 text-white/30" style={{ fontSize: "3rem", fontWeight: 900, letterSpacing: "-0.08em", lineHeight: 1 }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex flex-col gap-1">
                  <span className="text-white" style={{ fontSize: "17px", fontWeight: 600, letterSpacing: "-0.02em" }}>{item.step}</span>
                  <span className="text-[rgb(201,201,201)]" style={{ fontSize: "14px", lineHeight: 1.6 }}>{item.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>


        {/* Trust Statement */}
        <div
          className="rounded-[20px] p-8 text-center"
          style={{ backgroundColor: "rgb(14,14,14)", border: "1px solid rgb(28,28,28)" }}
        >
          <p style={{ fontSize: "16px", color: "rgba(255,255,255,0.5)", lineHeight: 1.7, fontStyle: "italic" }}>
            &ldquo;After our discovery meeting, we recommend the tier that fits your actual needs, not the one that fits our revenue targets.&rdquo;
          </p>
        </div>

        {/* Related Projects */}
        {(() => {
          const related = PORTFOLIO.filter((p) => p.category === service.title);
          if (related.length === 0) return null;
          return (
            <div className="flex flex-col gap-8">
              <h2 className="text-white" style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)", fontWeight: 600, letterSpacing: "-0.04em" }}>
                Projects using this service.
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-[10px] gap-y-10">
                {related.map((p) => (
                  <ProjectCard key={p.slug} project={p} />
                ))}
              </div>
            </div>
          );
        })()}

        {/* Related Blog Posts */}
        {(() => {
          const categories = SERVICE_TO_CATEGORIES[service.slug] ?? [];
          const relatedPosts = BLOG_POSTS.filter((p) => categories.includes(p.category));
          if (relatedPosts.length === 0) return null;
          return (
            <div className="flex flex-col gap-8">
              <h2 className="text-white" style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)", fontWeight: 600, letterSpacing: "-0.04em" }}>
                From the blog.
              </h2>
              <div className="flex flex-col gap-4">
                {relatedPosts.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="group flex items-center justify-between gap-4 rounded-[16px] p-6 transition-colors hover:border-[rgba(99,102,241,0.4)]"
                    style={{ backgroundColor: "rgb(14,14,14)", border: "1px solid rgb(28,28,28)" }}
                  >
                    <div className="flex flex-col gap-1">
                      <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgb(99,102,241)" }}>
                        {post.category}
                      </span>
                      <span className="text-white group-hover:text-[rgb(201,201,201)] transition-colors" style={{ fontSize: "17px", fontWeight: 600, letterSpacing: "-0.02em" }}>
                        {post.title}
                      </span>
                      <span className="text-[rgb(160,160,160)]" style={{ fontSize: "13px", lineHeight: 1.5 }}>
                        {post.readTime}
                      </span>
                    </div>
                    <svg
                      className="shrink-0 transition-transform group-hover:translate-x-1"
                      width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgb(99,102,241)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </Link>
                ))}
              </div>
            </div>
          );
        })()}

        {/* Other Services */}
        {(() => {
          const otherServices = SERVICES.filter((s) => s.slug !== service.slug);
          if (otherServices.length === 0) return null;
          return (
            <div className="flex flex-col gap-8">
              <h2 className="text-white" style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)", fontWeight: 600, letterSpacing: "-0.04em" }}>
                Explore other services.
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {otherServices.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    className="group flex items-center justify-between gap-4 rounded-[16px] p-6 transition-colors hover:border-[rgba(99,102,241,0.4)]"
                    style={{ backgroundColor: "rgb(14,14,14)", border: "1px solid rgb(28,28,28)" }}
                  >
                    <div className="flex flex-col gap-1">
                      <span className="text-white group-hover:text-[rgb(201,201,201)] transition-colors" style={{ fontSize: "17px", fontWeight: 600, letterSpacing: "-0.02em" }}>
                        {s.title}
                      </span>
                      <span className="text-[rgb(160,160,160)]" style={{ fontSize: "13px", lineHeight: 1.5, maxWidth: "40ch" }}>
                        {s.desc}
                      </span>
                    </div>
                    <svg
                      className="shrink-0 transition-transform group-hover:translate-x-1"
                      width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgb(99,102,241)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </Link>
                ))}
              </div>
            </div>
          );
        })()}

        {/* SEO landing page cross-link */}
        <Link
          href="/website-development-with-seo"
          className="group card p-7 flex items-center justify-between gap-4 transition-colors hover:border-[rgba(99,102,241,0.4)]"
        >
          <div className="flex flex-col gap-1">
            <span className="text-white text-[17px] font-semibold tracking-[-0.02em]">
              Website Development with SEO Built In
            </span>
            <span className="text-[rgb(160,160,160)] text-[13px] leading-[1.5]">
              See how we combine development and SEO from day one.
            </span>
          </div>
          <svg
            className="shrink-0 transition-transform group-hover:translate-x-1"
            width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgb(99,102,241)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </Link>

        {/* Back + CTA */}
        <div className="flex items-center gap-4 flex-wrap">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-full text-white hover:opacity-80 transition-opacity"
            style={{ border: "1px solid rgb(40,40,40)", fontSize: "14px", fontWeight: 500, padding: "12px 24px" }}
          >
            ← All Services
          </Link>
          <OpenPopupButton
            className="inline-flex items-center gap-2 rounded-full text-white hover:opacity-90 transition-opacity cursor-pointer"
            style={{ backgroundColor: INDIGO, fontSize: "14px", fontWeight: 600, padding: "12px 28px" }}
          >
            Book Discovery Meeting →
          </OpenPopupButton>
        </div>
      </article>
      <Footer />
    </main>
  );
}
