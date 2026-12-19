import { seoSeedPosts } from "./seo-seed-posts";

export interface BlogSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: {
    label: string;
    text: string;
  };
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category:
    | "Web Development"
    | "SEO & Organic"
    | "Meta Ads"
    | "Google Ads"
    | "AI & Automation";
  tags: string[];
  publishedAt: string;
  readTime: string;
  coverImage: string;
  author: {
    name: string;
    initials: string;
  };
  keyTakeaways: string[];
  sections: BlogSection[];
  quote?: {
    text: string;
    attribution: string;
  };
  metaTitle?: string;
  metaDescription?: string;
}

export const blogPosts: BlogPost[] = [
  ...seoSeedPosts,
  {
    slug: "why-bangladeshi-ecommerce-stores-lose-sales-on-mobile",
    title: "Why 80% of Bangladeshi E-commerce Stores Lose Mobile Buyers at Checkout",
    excerpt:
      "Most local online stores pour money into Facebook ads while leaking buyers on slow mobile pages and clunky checkout forms. Here is the exact UX blueprint that fixes it.",
    category: "Web Development",
    tags: ["E-commerce", "Next.js", "Mobile UX", "bKash & Nagad", "Conversion"],
    publishedAt: "December 10, 2026",
    readTime: "5 min read",
    coverImage: "/images/service-web-dev.jpg",
    author: {
      name: "Cynlex Digital",
      initials: "CD",
    },
    keyTakeaways: [
      "Over 80% of Bangladeshi e-commerce sessions happen on mid-range mobile devices over 4G/mobile data.",
      "Every extra second of load time past 2.5 seconds drops mobile checkout completion sharply.",
      "Guest checkout paired with clear COD, bKash, and Nagad options removes the biggest point of friction.",
    ],
    sections: [
      {
        id: "mobile-speed-reality",
        heading: "The 3-Second Mobile Reality in Bangladesh",
        paragraphs: [
          "When business owners test their own website, they usually open it on a fast office Wi-Fi connection on a laptop. Their customers do the exact opposite: they tap an ad inside the Facebook in-app browser while commuting on mobile data.",
          "Heavy uncompressed images, bloated page-builder scripts, and unoptimized themes regularly push load times past 5 to 7 seconds. By the time the product price appears, half the ad clicks have already bounced back to their feed.",
        ],
        callout: {
          label: "Benchmark To Target",
          text: "Aim for First Contentful Paint under 1.5 seconds and full interactive product pages under 2 seconds on throttled 4G mobile connections.",
        },
      },
      {
        id: "checkout-friction",
        heading: "Where Most Local Checkouts Break Down",
        paragraphs: [
          "Even when a shopper loves a product, forcing account creation before purchase or asking for 12 mandatory fields kills impulse conversions. Bangladeshi shoppers expect speed, clarity on delivery charges inside vs. outside Dhaka, and zero surprises.",
        ],
        bullets: [
          "Enable one-page guest checkout requiring only Name, Phone Number, Delivery Area, and Full Address.",
          "Show Inside Dhaka vs. Outside Dhaka shipping charges transparently before the final confirm button.",
          "Offer Cash on Delivery alongside native bKash, Nagad, and SSLCommerz payment flows.",
          "Keep sticky Add-to-Cart / Order Now buttons reachable with one thumb on mobile screens.",
        ],
      },
      {
        id: "engineering-for-conversion",
        heading: "Building Storefronts That Multiply Ad Spend",
        paragraphs: [
          "Fixing conversion rate on your website is the highest-leverage move in digital marketing. If your site converts at 3% instead of 1.5%, every single taka you spend on Meta Ads or SEO immediately becomes twice as profitable — without increasing your ad budget.",
          "Whether we build custom Next.js storefronts or stripped-down high-speed WordPress builds, our engineering checklist always starts with mobile speed, clean product taxonomy, and frictionless local checkout.",
        ],
      },
    ],
    quote: {
      text: "Traffic is rented; conversion architecture is owned. Fix your mobile checkout before scaling your ad budget.",
      attribution: "Cynlex Digital",
    },
  },
  {
    slug: "seo-and-ai-search-playbook-for-dhaka-businesses",
    title: "The 2026 SEO & AI Search (GEO) Playbook for Bangladeshi Brands",
    excerpt:
      "Search is no longer just ten blue links on Google. Buyers now ask ChatGPT, Perplexity, and Google AI Overviews before purchasing. Here is how to rank in both.",
    category: "SEO & Organic",
    tags: ["Technical SEO", "AI Search (GEO)", "Content Clusters", "Google Search Console"],
    publishedAt: "December 4, 2026",
    readTime: "6 min read",
    coverImage: "/images/service-seo.jpg",
    author: {
      name: "Cynlex Digital",
      initials: "CD",
    },
    keyTakeaways: [
      "Paid ads stop the second you pause spend; structured SEO compounds month over month into owned customer acquisition.",
      "Topic clusters combining commercial category pages with helpful buyer guides build lasting authority.",
      "Clear entities, schema markup, and direct answer formatting help AI engines cite your brand directly.",
    ],
    sections: [
      {
        id: "why-organic-wins",
        heading: "Why Relying Only on Paid Ads Gets More Expensive Every Quarter",
        paragraphs: [
          "Every year, more e-commerce pages and local service providers compete for the exact same Facebook audience in Bangladesh. CPMs climb, creative fatigue sets in faster, and margins tighten.",
          "Organic search flips that equation. When someone searches for a specific product or service on Google, they already have buying intent. Capturing that intent consistently lowers your blended Customer Acquisition Cost (CAC) and stabilizes monthly revenue.",
        ],
      },
      {
        id: "topic-clusters",
        heading: "Winning Commercial Intent with Topic Clusters",
        paragraphs: [
          "Publishing random disconnected blog posts rarely moves revenue. Instead, we map every high-intent commercial category a business sells and build focused content clusters around them.",
        ],
        bullets: [
          "Start with a rock-solid technical foundation: clean URL hierarchy, fast Core Web Vitals, and zero indexation waste in Google Search Console.",
          "Build dedicated pillar pages for core commercial keywords tailored to Bangladesh search phrasing.",
          "Support each pillar with comparison guides, pricing breakdowns, and FAQ answers that link back cleanly.",
          "Keep product and service schema markup validated so Google understands prices, reviews, and availability.",
        ],
      },
      {
        id: "geo-ai-visibility",
        heading: "Getting Cited by ChatGPT, Perplexity & Google AI Overviews",
        paragraphs: [
          "Generative Engine Optimization (GEO) rewards brands that state clear facts, real numbers, transparent pricing, and direct answers near the top of every page. AI models favor structured, authoritative sources over thin keyword-stuffed paragraphs.",
          "When your website becomes the clearest, most verifiable source in your Bangladeshi niche, you earn both top Google rankings and direct brand citations inside AI search answers.",
        ],
        callout: {
          label: "Pro Tip",
          text: "Include concise Q&A blocks, structured comparison tables, and clear Dhaka/Bangladesh location signals on your key landing pages to boost both local SEO and AI citations.",
        },
      },
    ],
    quote: {
      text: "The best time to build your organic search engine was a year ago. The second best time is before your competitors lock in the top spots.",
      attribution: "Cynlex Digital",
    },
  },
  {
    slug: "scaling-meta-ads-in-bangladesh-without-creative-fatigue",
    title: "How to Scale Meta Ads in Bangladesh Without Burning Your Ad Spend",
    excerpt:
      "Running boosted posts is not a growth strategy. Learn the campaign structure, Conversions API tracking, and weekly creative system behind profitable Facebook & Instagram ads.",
    category: "Meta Ads",
    tags: ["Meta Ads", "Facebook Ads", "Creative Strategy", "Conversions API", "ROAS"],
    publishedAt: "November 26, 2026",
    readTime: "5 min read",
    coverImage: "/images/service-meta-ads.jpg",
    author: {
      name: "Cynlex Digital",
      initials: "CD",
    },
    keyTakeaways: [
      "Creative fatigue is the #1 reason profitable Meta campaigns suddenly see rising Cost Per Purchase.",
      "Server-side Conversions API (CAPI) paired with Pixel feeds Meta's algorithm clean buyer signals.",
      "Testing 3–5 fresh hooks weekly keeps your acquisition costs predictable while scaling daily budget.",
    ],
    sections: [
      {
        id: "beyond-boost-button",
        heading: "Why Boosting Posts Leaves Money on the Table",
        paragraphs: [
          "The Boost Post button optimizes for cheap likes and comments — not actual buyers. Without Ads Manager conversion objectives, proper event deduplication, and structured testing, you end up paying to reach people who never complete an order.",
          "Profitable Meta Ads accounts treat creative as the primary targeting lever while letting clean conversion data guide Meta's delivery algorithm.",
        ],
      },
      {
        id: "weekly-creative-engine",
        heading: "The Weekly Creative Refresh Framework",
        paragraphs: [
          "In Bangladesh's fast-scrolling Reels and Feed environment, even a winning ad starts fatiguing within 14 to 21 days. Instead of panicking when ROAS dips, top brands run a predictable creative testing rhythm:",
        ],
        bullets: [
          "Test multiple 3-second opening hooks on your best-selling product video — problem-first, demo-first, and social-proof-first.",
          "Mix short vertical Reels (9:16), clean static offer cards, and real customer unboxing/UGC clips.",
          "Write natural, conversational Bengali + English copy that answers delivery time, quality, and price objections upfront.",
          "Graduate proven winners from testing ad sets into dedicated scaling campaigns without resetting learning.",
        ],
      },
      {
        id: "tracking-and-retargeting",
        heading: "Clean Signal Tracking & Smart Retargeting",
        paragraphs: [
          "Browser privacy updates mean relying on a basic pixel alone drops 20–30% of purchase events. Pairing Meta Pixel with server-side Conversions API (CAPI) restores attribution accuracy and gives the algorithm stronger data to find similar buyers.",
          "Layer a lightweight retargeting sequence for website visitors, cart abandoners, and page engagers — showing testimonials, guarantee highlights, and clear WhatsApp or website checkout paths.",
        ],
        callout: {
          label: "Account Hygiene",
          text: "Avoid splitting small budgets across 15 tiny ad sets. Consolidate spend into fewer, cleaner campaigns so Meta exits the learning phase faster.",
        },
      },
    ],
    quote: {
      text: "Great media buying cannot save tired creatives — and great creatives cannot scale without clean conversion tracking.",
      attribution: "Cynlex Digital",
    },
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export const blogCategories = [
  "All Posts",
  "Web Development",
  "SEO & Organic",
  "Meta Ads",
  "Google Ads",
  "AI & Automation",
] as const;
