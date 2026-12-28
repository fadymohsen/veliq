export type Project = {
  slug: string;
  title: string;
  category: string;
  client: string;
  year: string;
  description: string;
  preview: string;
  previewMobile?: string;
  url: string;
  noEmbed?: boolean;
  problemHeading: string;
  problemBody: string;
  solutionHeading: string;
  solutionBody: string;
  image1: string;
  image2: string;
  gallery: string[];
  results?: { metric: string; detail: string }[];
  journey?: { step: string; date: string; body: string }[];
};

export const PROJECTS: Project[] = [
  {
    slug: "captain-shiko",
    title: "Captain Shiko",
    category: "Website Development",
    client: "Captain Shiko",
    year: "2026",
    url: "https://www.coachmohamedroshdy.com",
    description: "Turning a 1M-follower audience into a tracked revenue engine — with the website and backend infrastructure to capture every transaction.",
    preview: "/uploads/coach-shiko-screen.webp",
    problemHeading: "Captain Shiko had the audience. He didn\u2019t have the infrastructure.",
    problemBody: "With almost 1 million followers on Instagram and a highly active presence across social media, visibility was never the issue. But he had no website, no system to capture the transactions his following was generating, and no dashboard to see what was actually converting. His reach was scaling in public, with nothing behind it to turn that attention into tracked, manageable business.",
    solutionHeading: "We didn\u2019t build him an audience \u2014 he already had one. We built the infrastructure to run a business behind it.",
    solutionBody: "VELIQ designed and built Captain Shiko\u2019s website along with the backend infrastructure to capture every transaction generated through the site and route it into a single dashboard \u2014 so he can see leads, bookings, and revenue in real time, instead of guessing at what his following is actually converting into. Every phase was built in partnership with him, reviewed and approved before we moved forward, so what launched in April was exactly what he needed.",
    image1: "/uploads/coach-shiko-1.webp",
    image2: "/uploads/coach-shiko-2.webp",
    gallery: [
      "/uploads/coach-shiko-3.webp",
      "/uploads/coach-shiko-4.webp",
      "/uploads/coach-shiko-5.webp",
    ],
    results: [
      { metric: "300+", detail: "Qualified leads generated" },
      { metric: "EGP 500K+", detail: "Revenue generated through the site" },
      { metric: "200K+", detail: "Site sessions" },
    ],
    journey: [
      {
        step: "Discovery",
        date: "February 2026",
        body: "We started from zero infrastructure \u2014 no website, no way to capture or track what his large following was already generating. The journey began with a meeting with Captain Shiko to understand exactly what he needed the site and backend to do for his business: his goals, his audience, and his method.",
      },
      {
        step: "Blueprint & Sign-off",
        date: "February \u2013 March 2026",
        body: "We took the time to prepare the site\u2019s skeleton and shape the overall direction, then brought it back to him in a dedicated review meeting to confirm everything before moving into execution.",
      },
      {
        step: "Execution, in Lockstep",
        date: "March \u2013 April 2026",
        body: "We built the site phase by phase, in continuous alignment with Captain Shiko throughout. After every phase, we held a review session with him \u2014 nothing moved forward without his green light.",
      },
      {
        step: "Launch",
        date: "April 2026",
        body: "The site went live: built around his methodology, connected to the transaction infrastructure, and structured to capture and track every lead his audience sent to it.",
      },
      {
        step: "Ongoing Care",
        date: "April 2026 \u2013 Present",
        body: "Launch wasn\u2019t the finish line. We stayed in the backend, proactively checking that everything kept working \u2014 whether he asked us to or not. When he flagged something, we moved on it immediately.",
      },
    ],
  },
  {
    slug: "initio",
    title: "Initio",
    category: "Website Development",
    client: "Initio",
    year: "2026",
    url: "https://www.initio.sa",
    description: "An enterprise-grade web presence for a software startup that helped close a funding round and land two enterprise contracts.",
    preview: "/uploads/initio-screen.webp",
    problemHeading: "An enterprise software startup had a world-class product but a website that made them look like a side project.",
    problemBody: "Initio's platform solved a real enterprise problem, but their website communicated none of that credibility. Investors, potential enterprise clients, and technical hires all landed on a basic landing page that failed to convey the depth of the product or the quality of the founding team.",
    solutionHeading: "We built an enterprise-grade web presence that matched the sophistication of their actual product.",
    solutionBody: "We designed a product-led website with clear use-case positioning, an interactive demo flow, and investor-ready trust signals. The new site played a key role in closing their next funding round and landing two enterprise contracts within 60 days of launch.",
    image1: "/uploads/initio-1.webp",
    image2: "/uploads/initio-2.webp",
    gallery: [
      "/uploads/initio-3.webp",
      "/uploads/initio-4.webp",
      "/uploads/initio-5.webp",
    ],
    results: [
      { metric: "1", detail: "Funding round closed with new site" },
      { metric: "2", detail: "Enterprise contracts landed in 60 days" },
      { metric: "100%", detail: "Credibility gap eliminated" },
    ],
  },
  {
    slug: "nothing-ads",
    title: "Nothing Ads",
    category: "Website Development",
    client: "Nothing Ads",
    year: "2026",
    url: "https://nothing-ads.com",
    description: "A high-converting digital presence for a performance marketing agency built to turn traffic into signed clients.",
    preview: "/uploads/nothing-ads-screen.webp",
    problemHeading: "A performance marketing agency with a strong track record had a website that didn\u2019t reflect any of it.",
    problemBody: "Nothing Ads was generating real results for clients across paid media and digital advertising, but their own website didn\u2019t communicate that credibility. The site failed to convert the traffic it was already getting \u2014 a performance agency that wasn\u2019t performing for itself.",
    solutionHeading: "We built a site that sells the way they sell: direct, results-led, and built to convert.",
    solutionBody: "VELIQ designed and built Nothing Ads\u2019 website with conversion as the primary lens from day one. Clear positioning, case study structure, and a lead flow designed to qualify and book discovery calls \u2014 so the site does the same job their campaigns do.",
    image1: "/uploads/nothing-ads-1.webp",
    image2: "/uploads/nothing-ads-2.webp",
    gallery: [
      "/uploads/nothing-ads-3.webp",
      "/uploads/nothing-ads-4.webp",
      "/uploads/nothing-ads-5.webp",
    ],
    results: [
      { metric: "Live", detail: "Conversion-led website built from scratch" },
      { metric: "Direct", detail: "Lead flow replacing referral-only pipeline" },
    ],
  },
  {
    slug: "diwan-coffee",
    title: "Diwan Coffee",
    category: "Website Development",
    client: "Diwan Coffee",
    year: "2026",
    url: "https://diwancoffee.com",
    description: "A brand-first digital presence for a specialty coffee brand that brought their identity online and opened a direct ordering channel.",
    preview: "/uploads/diwan-coffee-screen.webp",
    problemHeading: "A specialty coffee brand with a distinctive identity had no digital home to match it.",
    problemBody: "Diwan Coffee had a strong brand, loyal customers, and a product worth showing off \u2014 but no website to do it. Their online presence was limited to social media, with no way to tell the full brand story, showcase their range, or take orders directly.",
    solutionHeading: "We built a brand-first website that reflects the quality of what\u2019s in the cup.",
    solutionBody: "VELIQ designed and built Diwan Coffee\u2019s website from scratch, putting the brand identity front and center: their story, their products, and a direct ordering flow that turned social followers into paying customers without leaving the site.",
    image1: "/uploads/diwan-coffee-1.webp",
    image2: "/uploads/diwan-coffee-2.webp",
    gallery: [
      "/uploads/diwan-coffee-3.webp",
      "/uploads/diwan-coffee-4.webp",
      "/uploads/diwan-coffee-5.webp",
    ],
    results: [
      { metric: "Live", detail: "Brand-first website built from scratch" },
      { metric: "Direct", detail: "Online ordering channel launched" },
    ],
  },
  {
    slug: "isc-motors",
    title: "ISC Motors",
    category: "Website Development",
    client: "ISC Motors",
    year: "2026",
    url: "https://iscmotors.com",
    description: "A professional automotive digital presence that brought ISC Motors\u2019 inventory and services online and opened a direct inquiry pipeline.",
    preview: "/uploads/isc-motors-screen.webp",
    problemHeading: "ISC Motors had the inventory and the expertise. They didn\u2019t have the digital infrastructure to show for it.",
    problemBody: "ISC Motors was operating with no meaningful web presence \u2014 no way for buyers to browse inventory, learn about services, or submit an inquiry without walking in. In an automotive market increasingly driven by online research before any in-person visit, that gap was costing them leads.",
    solutionHeading: "We built a professional automotive website that turns online research into showroom visits.",
    solutionBody: "VELIQ designed and built ISC Motors\u2019 website from scratch: inventory showcase, services breakdown, and a lead capture flow designed around how automotive buyers actually shop \u2014 research first, then contact. The result is a site that works as a first point of contact, not an afterthought.",
    image1: "/uploads/isc-motors-1.webp",
    image2: "/uploads/isc-motors-2.webp",
    gallery: [
      "/uploads/isc-motors-3.webp",
      "/uploads/isc-motors-4.webp",
      "/uploads/isc-motors-5.webp",
    ],
    results: [
      { metric: "Live", detail: "Full automotive website built from scratch" },
      { metric: "Direct", detail: "Online inquiry pipeline replacing walk-in only" },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getOtherProjects(slug: string, count = 4): Project[] {
  const start = PROJECTS.findIndex((p) => p.slug === slug);
  const ordered = [...PROJECTS.slice(start + 1), ...PROJECTS.slice(0, start + 1)];
  return ordered.filter((p) => p.slug !== slug).slice(0, count);
}
