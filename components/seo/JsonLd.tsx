export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.veliq.co/#organization",
  name: "VELIQ",
  url: "https://www.veliq.co",
  logo: "https://www.veliq.co/branding/colored-logo.png",
  description: "VELIQ is a digital growth agency based in Cairo, Egypt. We build websites and mobile apps, run SEO (including GEO/AEO and Google Business Profile), social media, media buying, marketing strategy, WhatsApp automation and white-label development — in Arabic and English. We serve businesses in Egypt, Saudi Arabia, the UAE, the UK, Europe and the US.",
  email: "admin@veliq.co",
  telephone: "+201551164671",
  address: {
    "@type": "PostalAddress",
    streetAddress: "8 Samoiel Markos St, Shobra",
    addressLocality: "Cairo",
    addressCountry: "EG",
  },
  areaServed: [
    { "@type": "Country", name: "Egypt" },
    { "@type": "Country", name: "Saudi Arabia" },
    { "@type": "Country", name: "United Arab Emirates" },
    { "@type": "Country", name: "United States" },
  ],
  sameAs: [
    "https://www.instagram.com/veliq.co",
    "https://www.facebook.com/veliq.co/",
    "https://www.linkedin.com/company/veliq-co",
  ],
  foundingDate: "2024",
  numberOfEmployees: { "@type": "QuantitativeValue", minValue: 5, maxValue: 15 },
  slogan: "Built for those who don't settle.",
  knowsLanguage: ["en", "ar"],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "11",
    bestRating: "5",
    worstRating: "1",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Website Development, SEO & Marketing Services",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Website Development", description: "Custom website development with SEO built in from day one" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Mobile Applications", description: "iOS and Android app development in agile, client-reviewed sprints" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "SEO", description: "Technical SEO, GEO/AEO, and content for commercial-intent keywords and AI citation" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Social Media", description: "Platform-native content, calendar, and community management" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Marketing Strategy", description: "Positioning, priorities, and a channel plan every other service works from" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Media Buying", description: "Accountable paid media across Meta, Google, and TikTok" } },
    ],
  },
};

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://www.veliq.co/#business",
  name: "VELIQ",
  alternateName: "VELIQ Website Development Company",
  url: "https://www.veliq.co",
  logo: "https://www.veliq.co/branding/colored-logo.png",
  image: "https://www.veliq.co/branding/colored-logo.png",
  description: "VELIQ is a digital growth agency in Cairo, Egypt offering website development, mobile apps, SEO (including GEO/AEO), social media, media buying, marketing strategy, WhatsApp automation and white-label development in Arabic and English.",
  email: "admin@veliq.co",
  telephone: "+201551164671",
  address: {
    "@type": "PostalAddress",
    streetAddress: "8 Samoiel Markos St, Shobra",
    addressLocality: "Cairo",
    addressCountry: "EG",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 30.0986,
    longitude: 31.2507,
  },
  priceRange: "$$",
  serviceType: ["Website Development", "Website Development with SEO", "SEO", "Mobile Application Development", "Social Media Management", "Marketing Strategy Consulting", "Paid Media Management"],
  areaServed: [
    { "@type": "Country", name: "Egypt" },
    { "@type": "Country", name: "Saudi Arabia" },
    { "@type": "Country", name: "United Arab Emirates" },
    { "@type": "Country", name: "United States" },
  ],
  knowsLanguage: ["en", "ar"],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "11",
    bestRating: "5",
    worstRating: "1",
  },
};

export function serviceSchema(service: {
  title: string;
  slug: string;
  desc: string;
  fullDesc: string;
  serviceType?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    url: `https://www.veliq.co/services/${service.slug}`,
    description: service.fullDesc,
    provider: {
      "@type": "Organization",
      name: "VELIQ",
      url: "https://www.veliq.co",
      logo: "https://www.veliq.co/branding/colored-logo.png",
      sameAs: [
        "https://www.instagram.com/veliq.co",
        "https://www.facebook.com/veliq.co/",
        "https://www.linkedin.com/company/veliq-co",
      ],
    },
    areaServed: [
      { "@type": "Country", name: "Egypt" },
      { "@type": "Country", name: "Saudi Arabia" },
      { "@type": "Place", name: "MENA region" },
    ],
    serviceType: service.serviceType ?? service.title,
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };
}

export function articleSchema(post: {
  title: string;
  slug: string;
  excerpt: string;
  date: string;
  dateISO?: string;
  category: string;
  author?: string;
}) {
  const isoDate = post.dateISO ?? post.date;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    url: `https://www.veliq.co/blog/${post.slug}`,
    datePublished: isoDate,
    dateModified: isoDate,
    image: `https://www.veliq.co/blog/${post.slug}/opengraph-image`,
    author: {
      "@type": "Organization",
      name: "VELIQ",
      url: "https://www.veliq.co",
    },
    publisher: {
      "@type": "Organization",
      name: "VELIQ",
      url: "https://www.veliq.co",
      logo: {
        "@type": "ImageObject",
        url: "https://www.veliq.co/branding/colored-logo.png",
      },
    },
    articleSection: post.category,
    inLanguage: "en",
  };
}

export function jobPostingSchema(job: {
  title: string;
  slug: string;
  description: string;
  type: string;
  location: string;
  posted: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: job.description,
    url: `https://www.veliq.co/careers/${job.slug}`,
    datePosted: new Date(job.posted).toISOString().split("T")[0],
    employmentType: job.type.toUpperCase().replace(/-/g, "_"),
    hiringOrganization: {
      "@type": "Organization",
      name: "VELIQ",
      sameAs: "https://www.veliq.co",
      logo: "https://www.veliq.co/branding/colored-logo.png",
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Cairo",
        addressCountry: "EG",
      },
    },
    applicantLocationRequirements: { "@type": "Country", name: "Egypt" },
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
