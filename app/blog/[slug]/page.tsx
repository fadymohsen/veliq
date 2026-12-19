import { notFound } from "next/navigation";
import Footer from "@/components/sections/Footer";
import Link from "next/link";
import Image from "next/image";
import { BLOG_POSTS, getBlogPost } from "@/lib/blog";
import { getService } from "@/lib/services";
import { JsonLd, articleSchema, breadcrumbSchema } from "@/components/seo/JsonLd";
import OpenPopupButton from "@/components/ui/OpenPopupButton";

const CATEGORY_TO_SERVICE: Record<string, string> = {
  "Web Development": "website-development",
  "Mobile Development": "mobile-applications",
  "Mobile Apps": "mobile-applications",
  "Brand Strategy": "marketing-strategy",
  "Digital Marketing": "marketing-strategy",
  "Marketing Strategy": "marketing-strategy",
  "Branding": "marketing-strategy",
  "SEO": "seo",
  "Local SEO": "seo",
  "Data & Analytics": "marketing-strategy",
  "Media Buying": "media-buying",
  "Social Media": "social-media",
  "Automation": "media-buying",
  "White Label": "website-development",
};

const CATEGORY_COVER: Record<string, { accent: string }> = {
  "Web Development":   { accent: "#818cf8" },
  "SEO":               { accent: "#c084fc" },
  "Mobile Development":{ accent: "#fb923c" },
  "Data & Analytics":  { accent: "#22d3ee" },
  "Brand Strategy":    { accent: "#fbbf24" },
  "Digital Marketing": { accent: "#4ade80" },
};

function BlogCoverImage({ category, image, title }: { category: string; image: string; title: string }) {
  const cover = CATEGORY_COVER[category] ?? CATEGORY_COVER["Web Development"];
  return (
    <div className="w-full rounded-2xl overflow-hidden relative">
      <Image
        src={image}
        alt={title}
        width={1200}
        height={420}
        className="w-full h-auto block"
        style={{ objectFit: "cover", objectPosition: "center" }}
        priority
        fetchPriority="high"
      />
      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-between p-8 sm:p-12" style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0.45) 100%)" }}>
        <div className="flex items-center gap-3">
          <span className="text-white font-bold tracking-widest" style={{ fontSize: 13, letterSpacing: "3px" }}>VELIQ</span>
          <span className="opacity-30 text-white">·</span>
          <span style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", letterSpacing: "2px" }}>BLOG</span>
        </div>
        <div className="flex items-end justify-between gap-4">
          <div
            className="px-4 py-2 rounded-full text-white font-semibold"
            style={{ fontSize: 12, letterSpacing: "0.5px", border: `1px solid ${cover.accent}55`, color: cover.accent, background: "rgba(0,0,0,0.6)" }}
          >
            {category}
          </div>
        </div>
      </div>
    </div>
  );
}

function slugify(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function renderInline(text: string): React.ReactNode[] {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      return (
        <Link key={i} href={linkMatch[2]} className="text-[rgb(99,102,241)] hover:underline transition-colors">
          {linkMatch[1]}
        </Link>
      );
    }
    const boldMatch = part.match(/^\*\*([^*]+)\*\*$/);
    if (boldMatch) {
      return <strong key={i} className="text-white font-semibold">{boldMatch[1]}</strong>;
    }
    return part;
  });
}

// Only slugs from generateStaticParams exist. Unknown slugs must 404 at routing
// time: the segment's loading.tsx would otherwise start streaming a 200
// before notFound() runs, producing a soft 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  return {
    title: post.metaTitle ?? post.title,
    description: post.excerpt,
    alternates: { canonical: `https://www.veliq.co/blog/${slug}` },
    robots: { index: true, follow: true, googleBot: { "max-snippet": -1, "max-image-preview": "large" as const, "max-video-preview": -1 } },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `https://www.veliq.co/blog/${slug}`,
      type: "article",
      publishedTime: post.dateISO ?? post.date,
      modifiedTime: post.dateISO ?? post.date,
      section: post.category,
      images: [{ url: `/blog/${slug}/opengraph-image`, width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [`/blog/${slug}/opengraph-image`],
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const relatedServiceSlug = CATEGORY_TO_SERVICE[post.category];
  const relatedService = relatedServiceSlug ? getService(relatedServiceSlug) : undefined;

  const toc = post.content
    .filter((block) => block.startsWith("## "))
    .map((block) => {
      const text = block.replace("## ", "");
      return { id: slugify(text), text };
    });

  const faqStartIndex = post.content.findIndex((b) => b.toLowerCase() === "## frequently asked questions");

  return (
    <main className="bg-black min-h-screen pt-16">
      {post.customSchema ? (
        <JsonLd data={post.customSchema} />
      ) : (
        <>
          <JsonLd data={articleSchema({ ...post, author: post.author })} />
          <JsonLd data={breadcrumbSchema([
            { name: "Home", url: "https://www.veliq.co" },
            { name: "Blog", url: "https://www.veliq.co/blog" },
            { name: post.title, url: `https://www.veliq.co/blog/${post.slug}` },
          ])} />
        </>
      )}

      <div className="section-padding max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_240px] gap-x-16 gap-y-12">

        <article className="max-w-[700px] flex flex-col gap-10">

          {/* Breadcrumb */}
          <Link
            href="/blog"
            className="group inline-flex items-center gap-1.5 text-[rgb(124,124,124)] hover:text-white transition-colors w-fit"
            style={{ fontSize: "13px", fontWeight: 500 }}
          >
            <svg
              width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
              className="transition-transform group-hover:-translate-x-0.5"
            >
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Back to Blog
          </Link>

          {/* Cover image */}
          <BlogCoverImage category={post.category} image={post.image} title={post.title} />

          {/* Header */}
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-3 flex-wrap">
              <span
                className="rounded-full text-black"
                style={{
                  backgroundColor: "rgb(99,102,241)",
                  fontSize: "12px",
                  fontWeight: 600,
                  padding: "4px 14px",
                  letterSpacing: "-0.2px",
                }}
              >
                {post.category}
              </span>
              <span className="para-12 text-[rgb(201,201,201)]">{post.date} &middot; {post.readTime}</span>
            </div>
            <h1
              className="text-white"
              style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 600, lineHeight: "108%", letterSpacing: "-0.04em" }}
            >
              {post.title}
            </h1>
            <p style={{ fontSize: "19px", fontWeight: 450, lineHeight: 1.65, color: "rgb(210,210,210)" }}>
              {post.excerpt}
            </p>
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-[rgb(28,28,28)]" />

          {/* Content */}
          <div className="flex flex-col gap-6">
            {post.content.flatMap((block, i) => {
              const elements: React.ReactNode[] = [];

              // Inject mid-article CTA before the FAQ section
              if (faqStartIndex > 0 && i === faqStartIndex) {
                elements.push(
                  <div
                    key="mid-cta"
                    className="rounded-[16px] p-6 flex flex-col gap-3"
                    style={{ background: "rgba(99,102,241,0.05)", border: "1px solid rgba(99,102,241,0.2)", marginTop: "12px" }}
                  >
                    <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgb(99,102,241)" }}>
                      Ready to take action?
                    </span>
                    <h3 className="text-white" style={{ fontSize: "17px", fontWeight: 700, letterSpacing: "-0.03em", margin: 0 }}>
                      Get a free quote for your project
                    </h3>
                    <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.5)", lineHeight: 1.65, margin: 0 }}>
                      Tell us what you&apos;re building. We respond within one business day.
                    </p>
                    <Link
                      href="/pricing"
                      className="self-start inline-flex items-center gap-1.5 rounded-full text-white hover:brightness-110 transition-all"
                      style={{ backgroundColor: "rgb(99,102,241)", fontSize: "13px", fontWeight: 600, padding: "9px 18px" }}
                    >
                      Get a Quote
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                );
              }

              if (block.startsWith("## ")) {
                const text = block.replace("## ", "");
                elements.push(
                  <div key={i} id={slugify(text)} className="flex items-center gap-3 scroll-mt-28" style={{ marginTop: "20px" }}>
                    <span aria-hidden style={{ width: "20px", height: "1px", backgroundColor: "rgb(99,102,241)", flexShrink: 0 }} />
                    <h2
                      className="text-white"
                      style={{ fontSize: "clamp(1.25rem, 2.5vw, 1.75rem)", fontWeight: 600, letterSpacing: "-0.03em" }}
                    >
                      {text}
                    </h2>
                  </div>
                );
              } else if (block.startsWith("### ")) {
                const text = block.replace("### ", "");
                elements.push(
                  <h3 key={i} className="text-white" style={{ fontSize: "17px", fontWeight: 600, letterSpacing: "-0.02em", lineHeight: 1.4, marginTop: "16px" }}>
                    {text}
                  </h3>
                );
              } else if (block.startsWith(">")) {
                const lines = block.split("\n").map((l) => l.replace(/^>\s?/, ""));
                elements.push(
                  <div
                    key={i}
                    className="flex flex-col gap-2.5 rounded-[14px] p-5"
                    style={{ background: "rgba(99,102,241,0.04)", borderLeft: "3px solid rgba(99,102,241,0.4)", border: "1px solid rgba(99,102,241,0.15)", borderLeftWidth: "3px", marginTop: "8px" }}
                  >
                    {lines.map((line, j) =>
                      line.startsWith("- ") ? (
                        <div key={j} className="flex items-start gap-2.5">
                          <span style={{ color: "rgb(99,102,241)", flexShrink: 0, marginTop: "3px", fontSize: "12px" }}>—</span>
                          <span style={{ fontSize: "15px", color: "rgb(170,170,170)", lineHeight: 1.65 }}>{renderInline(line.slice(2))}</span>
                        </div>
                      ) : (
                        <p key={j} className="text-white font-semibold" style={{ fontSize: "15px", letterSpacing: "-0.01em", margin: 0 }}>
                          {renderInline(line)}
                        </p>
                      )
                    )}
                  </div>
                );
              } else if (block.startsWith("|")) {
                const rows = block.split("\n").filter((l) => !/^\|[-| ]+\|$/.test(l));
                const parseRow = (row: string) => row.split("|").slice(1, -1).map((c) => c.trim());
                const headers = parseRow(rows[0]);
                const dataRows = rows.slice(1);
                elements.push(
                  <div key={i} className="overflow-x-auto rounded-[12px]" style={{ marginTop: "8px", border: "1px solid rgb(28,28,28)" }}>
                    <table className="w-full text-left border-collapse" style={{ fontSize: "14px" }}>
                      <thead>
                        <tr style={{ borderBottom: "1px solid rgb(40,40,40)", background: "rgb(14,14,14)" }}>
                          {headers.map((h, j) => (
                            <th key={j} className="text-white" style={{ padding: "10px 14px", fontWeight: 600, letterSpacing: "-0.01em", whiteSpace: "nowrap" }}>
                              {renderInline(h)}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {dataRows.map((row, j) => {
                          const cells = parseRow(row);
                          return (
                            <tr key={j} style={{ borderBottom: j < dataRows.length - 1 ? "1px solid rgb(28,28,28)" : "none" }}>
                              {cells.map((cell, k) => (
                                <td key={k} className="text-[rgb(170,170,170)]" style={{ padding: "10px 14px", lineHeight: 1.6, verticalAlign: "top" }}>
                                  {renderInline(cell)}
                                </td>
                              ))}
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                );
              } else if (block.startsWith("- ")) {
                const items = block.split("\n").map((l) => l.replace(/^- /, ""));
                elements.push(
                  <ul key={i} className="flex flex-col gap-2.5" style={{ marginTop: "4px", paddingLeft: "2px" }}>
                    {items.map((item, j) => (
                      <li key={j} className="flex items-start gap-3">
                        <span style={{ color: "rgb(99,102,241)", marginTop: "10px", flexShrink: 0, width: "5px", height: "5px", borderRadius: "50%", background: "rgb(99,102,241)", display: "inline-block" }} />
                        <span style={{ fontSize: "17px", fontWeight: 400, lineHeight: 1.75, color: "rgb(180,180,180)" }}>{renderInline(item)}</span>
                      </li>
                    ))}
                  </ul>
                );
              } else if (/^\d+\. /.test(block)) {
                const items = block.split("\n").map((l) => l.replace(/^\d+\. /, ""));
                elements.push(
                  <ol key={i} className="flex flex-col gap-2.5" style={{ marginTop: "4px", paddingLeft: "2px" }}>
                    {items.map((item, j) => (
                      <li key={j} className="flex items-start gap-3">
                        <span className="shrink-0 flex items-center justify-center rounded-full font-bold" style={{ width: "22px", height: "22px", minWidth: "22px", background: "rgba(99,102,241,0.12)", border: "1px solid rgba(99,102,241,0.3)", fontSize: "11px", color: "rgb(99,102,241)", marginTop: "3px" }}>
                          {j + 1}
                        </span>
                        <span style={{ fontSize: "17px", fontWeight: 400, lineHeight: 1.75, color: "rgb(180,180,180)" }}>{renderInline(item)}</span>
                      </li>
                    ))}
                  </ol>
                );
              } else {
                const isFirst = i === 0;
                elements.push(
                  <p
                    key={i}
                    className={isFirst ? "post-short-answer" : undefined}
                    style={{ fontSize: "17px", fontWeight: 400, letterSpacing: "-0.01em", lineHeight: 1.75, color: "rgb(180,180,180)" }}
                  >
                    {renderInline(block)}
                  </p>
                );
              }

              return elements;
            })}
          </div>

          {/* Related service */}
          {relatedService && (
            <Link
              href={`/services/${relatedService.slug}`}
              className="group flex items-center justify-between gap-4 rounded-[16px] p-6 transition-colors hover:border-[rgba(99,102,241,0.4)]"
              style={{ backgroundColor: "rgb(14,14,14)", border: "1px solid rgb(28,28,28)" }}
            >
              <div className="flex flex-col gap-1">
                <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgb(99,102,241)" }}>
                  Related Service
                </span>
                <span className="text-white" style={{ fontSize: "17px", fontWeight: 600, letterSpacing: "-0.02em" }}>
                  {relatedService.title}
                </span>
                <span className="text-[rgb(160,160,160)]" style={{ fontSize: "13px", lineHeight: 1.5, maxWidth: "56ch" }}>
                  {relatedService.desc}
                </span>
              </div>
              <svg
                className="shrink-0 transition-transform group-hover:translate-x-1"
                width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgb(99,102,241)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          )}

          {/* End-of-article CTA */}
          <div
            className="rounded-[20px] p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
            style={{ background: "linear-gradient(135deg, rgba(99,102,241,0.08) 0%, rgba(99,102,241,0.03) 100%)", border: "1px solid rgba(99,102,241,0.2)" }}
          >
            <div className="flex flex-col gap-2">
              <h3 className="text-white" style={{ fontSize: "19px", fontWeight: 700, letterSpacing: "-0.03em", margin: 0 }}>
                Let&apos;s build something together.
              </h3>
              <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.5)", lineHeight: 1.6, margin: 0 }}>
                Tell us about your project. We get back to you within one business day.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <OpenPopupButton
                className="inline-flex items-center gap-2 rounded-full text-white hover:opacity-80 transition-opacity cursor-pointer"
                style={{ border: "1px solid rgba(99,102,241,0.4)", fontSize: "13px", fontWeight: 500, padding: "10px 18px", color: "rgba(255,255,255,0.8)" }}
              >
                Contact Us
              </OpenPopupButton>
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 rounded-full text-white hover:brightness-110 transition-all"
                style={{ backgroundColor: "rgb(99,102,241)", fontSize: "13px", fontWeight: 600, padding: "10px 18px" }}
              >
                Get a Quote →
              </Link>
            </div>
          </div>
        </article>

        {/* On this page */}
        {toc.length > 0 && (
          <aside className="hidden lg:block">
            <div
              className="sticky flex flex-col gap-4"
              style={{ top: "112px", maxHeight: "calc(100vh - 136px)", overflowY: "auto" }}
            >
              <span className="section-label-sm text-[rgb(124,124,124)]">On this page</span>
              <nav className="flex flex-col gap-3 border-l border-[rgb(28,28,28)] pl-4 pb-2">
                {toc.map((t) => (
                  <a
                    key={t.id}
                    href={`#${t.id}`}
                    className="text-[rgb(140,140,140)] hover:text-white transition-colors"
                    style={{ fontSize: "13px", lineHeight: 1.4 }}
                  >
                    {t.text}
                  </a>
                ))}
              </nav>

              {/* Sidebar CTA */}
              <div
                className="rounded-[14px] p-4 flex flex-col gap-2.5"
                style={{ backgroundColor: "rgb(10,10,10)", border: "1px solid rgba(99,102,241,0.2)" }}
              >
                <span style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgb(99,102,241)" }}>
                  Free consultation
                </span>
                <p className="text-white" style={{ fontSize: "13px", fontWeight: 600, letterSpacing: "-0.02em", lineHeight: 1.4, margin: 0 }}>
                  Ready to build something great?
                </p>
                <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.45)", lineHeight: 1.5, margin: 0 }}>
                  No commitment. We respond within one business day.
                </p>
                <Link
                  href="/pricing"
                  className="inline-flex items-center justify-center gap-1 rounded-full text-white hover:brightness-110 transition-all"
                  style={{ backgroundColor: "rgb(99,102,241)", fontSize: "12px", fontWeight: 600, padding: "8px 14px", marginTop: "2px" }}
                >
                  Get a Quote →
                </Link>
              </div>
            </div>
          </aside>
        )}

        {/* Related Blog Posts */}
        {(() => {
          const sameCategory = BLOG_POSTS.filter((p) => p.slug !== post.slug && p.category === post.category);
          const others = BLOG_POSTS.filter((p) => p.slug !== post.slug && p.category !== post.category);
          const related = [...sameCategory, ...others].slice(0, 3);
          if (related.length === 0) return null;
          return (
            <div className="lg:col-span-2 flex flex-col gap-6 pt-10 border-t border-[rgb(28,28,28)]">
              <h2
                className="text-white"
                style={{ fontSize: "clamp(1.25rem, 2.5vw, 1.75rem)", fontWeight: 600, letterSpacing: "-0.03em" }}
              >
                Related articles
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {related.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/blog/${r.slug}`}
                    className="group flex flex-col justify-between gap-4 h-full rounded-[16px] p-5 transition-colors hover:border-[rgba(99,102,241,0.4)]"
                    style={{ backgroundColor: "rgb(14,14,14)", border: "1px solid rgb(28,28,28)" }}
                  >
                    <div className="flex flex-col gap-1">
                      <span className="text-white group-hover:text-[rgb(201,201,201)] transition-colors" style={{ fontSize: "15px", fontWeight: 600, letterSpacing: "-0.02em" }}>
                        {r.title}
                      </span>
                      <span className="text-[rgb(160,160,160)]" style={{ fontSize: "12px" }}>
                        {r.date} &middot; {r.readTime}
                      </span>
                    </div>
                    <svg
                      className="shrink-0 transition-transform group-hover:translate-x-1"
                      width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgb(99,102,241)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </Link>
                ))}
              </div>
            </div>
          );
        })()}

      </div>
      <Footer />
    </main>
  );
}
