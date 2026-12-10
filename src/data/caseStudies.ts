export interface Metric {
  label: string;
  value: string;
}

export interface CaseStudySection {
  title: string;
  text: string[];
  image?: string;
}

export interface ShipItem {
  title: string;
  desc: string;
  image: string;
}

export interface CaseStudyDetail {
  slug: string;
  title: string;
  clientName: string;
  clientLogo: string;
  metrics: Metric[];
  ctaSticky: string;
  snapshot: {
    client: string;
    industry: string;
    services: string[];
    timeline: string;
  };
  serviceSlug: string;
  challengeTitle: string;
  challengeText: string[];
  challengeImage: string;
  approachTitle: string;
  approachText: string[];
  approachImage: string;
  shippedTitle: string;
  shippedIntro: string;
  shipItems: ShipItem[];
  resultsTitle: string;
  resultsMetrics: Metric[];
  resultsImage: string;
  testimonial: {
    quote: string;
    name: string;
    role: string;
  };
  learningsTitle: string;
  learningsText: string[];
  servicesUsed: string[];
  relatedTitle: string;
  ctaTitle: string;
}

export const caseStudyDetails: CaseStudyDetail[] = [
  {
    slug: "bd71-pet-shop",
    title: "BD71 Pet Shop: 40%+ sales increase in months",
    clientName: "BD71 Pet Shop",
    clientLogo: "/images/casestudy-bd71-pet-shop-logo.png",
    metrics: [
      { label: "Sales increase", value: "40%+" },
      { label: "Mobile conversion", value: "+38%" },
      { label: "Load time", value: "Under 2s" },
      { label: "Timeline", value: "4 weeks" },
    ],
    ctaSticky: "Get results like this",
    snapshot: {
      client: "BD71 Pet Shop",
      industry: "E-commerce / Pet Food",
      services: ["Web Design", "Web Development", "SEO"],
      timeline: "4 weeks · 2024",
    },
    serviceSlug: "web-development",
    challengeTitle: "An outdated website that wasn't converting visitors into buyers",
    challengeText: [
      "BD71 Pet Shop is one of Bangladesh's growing online pet food stores, selling premium cat food, dog food, bird food, and fish food. They came to Cynlex with an outdated website that wasn't converting visitors into buyers.",
      "Their old website was slow on mobile (5+ second load time), had a confusing checkout process, no bKash/Nagad integration, and poor product categorization. Mobile users (80%+ of their traffic) were abandoning before checkout.",
      "They knew the website was the problem, but didn't have the in-house team to rebuild it. They needed a partner who could design, develop, and launch a new site in weeks, not months.",
    ],
    challengeImage: "/images/casestudy-bd71-pet-shop-challenge.jpg",
    approachTitle: "Modern, mobile-first, conversion-optimized rebuild",
    approachText: [
      "We redesigned their entire website from scratch. The new site was mobile-first, loaded in under 2 seconds on 3G, and had a clear product categorization (cat food, dog food, bird food, fish food).",
      "We integrated bKash, Nagad, and SSL Commerz payment gateways for seamless checkout. The cart and checkout flow was streamlined to 3 steps, with guest checkout and clear shipping costs upfront.",
      "SEO foundations were baked in: technical SEO, schema markup, semantic HTML, and optimized product pages targeting Bangladeshi pet food searches.",
    ],
    approachImage: "/images/casestudy-bd71-pet-shop-approach.jpg",
    shippedTitle: "What we shipped",
    shippedIntro: "A complete e-commerce website built from scratch in 4 weeks — modern, fast, mobile-first, and optimized for conversion.",
    shipItems: [
      { title: "Custom WordPress theme", desc: "Built from scratch with custom design, mobile-first responsive layout, and optimized for speed.", image: "/images/casestudy-bd71-pet-shop-ship-1.jpg" },
      { title: "Payment integration", desc: "bKash, Nagad, SSL Commerz, and COD integrated. Streamlined 3-step checkout with guest checkout option.", image: "/images/casestudy-bd71-pet-shop-ship-2.jpg" },
      { title: "SEO foundations", desc: "Technical SEO, schema markup, product page optimization, and sitemap submission. Ranked for 30+ pet food keywords within 3 months.", image: "/images/casestudy-bd71-pet-shop-ship-3.jpg" },
    ],
    resultsTitle: "The numbers, before and after",
    resultsMetrics: [
      { label: "Sales", value: "+40% in 3 months" },
      { label: "Mobile conversion", value: "+38%" },
      { label: "Load time", value: "5s → 1.8s" },
      { label: "Cart abandonment", value: "-22%" },
    ],
    resultsImage: "/images/casestudy-bd71-pet-shop-results.jpg",
    testimonial: {
      quote: "We redesigned their entire website from scratch — and the results spoke for themselves. BD71 Pet Shop saw a 40%+ increase in sales within months of launching.",
      name: "Cynlex Team",
      role: "BD71 Pet Shop Project — Cynlex Digital",
    },
    learningsTitle: "What we'd repeat or change",
    learningsText: [
      "We'd repeat the mobile-first approach. With 80%+ of Bangladeshi traffic on mobile, building for mobile first isn't optional — it's the only way.",
      "We'd add a product recommendation engine earlier. Cross-selling related pet food products (e.g., cat food → cat treats) would have driven even higher AOV from day one.",
    ],
    servicesUsed: ["Web Design", "Web Development", "SEO"],
    relatedTitle: "Related case studies",
    ctaTitle: "Want results like this?",
  },

  {
    slug: "bd71shop",
    title: "BD71Shop: 32,000+ organic customers in 16 months",
    clientName: "BD71Shop",
    clientLogo: "/images/casestudy-bd71shop-logo.png",
    metrics: [
      { label: "Organic customers", value: "32,000+" },
      { label: "Timeline", value: "16 months" },
      { label: "Top rankings", value: "50+ keywords" },
      { label: "AI citations", value: "ChatGPT + Perplexity" },
    ],
    ctaSticky: "Get results like this",
    snapshot: {
      client: "BD71Shop",
      industry: "E-commerce / Digital Products",
      services: ["SEO", "Content Strategy", "Technical SEO", "AI Search (GEO)"],
      timeline: "16 months · 2023–2024",
    },
    serviceSlug: "seo",
    challengeTitle: "A new website with no organic traffic — and a competitive niche",
    challengeText: [
      "BD71Shop is one of Bangladesh's fast-growing online digital product stores, selling gaming top-ups and gift cards — Free Fire, PUBG, Google Play, Amazon, and Apple Gift Cards.",
      "After launching their website, they had zero organic traffic. They were entirely dependent on paid ads for customer acquisition, which was getting expensive as competition increased.",
      "They needed an SEO strategy that could build organic traffic over time, reducing their dependence on paid ads and creating a sustainable customer acquisition channel.",
    ],
    challengeImage: "/images/casestudy-bd71shop-challenge.jpg",
    approachTitle: "A 16-month SEO strategy built for compounding growth",
    approachText: [
      "We started with a full technical audit and keyword research for the gaming top-up and gift card niche in Bangladesh. We mapped high-intent commercial keywords (e.g., 'free fire top up bangladesh', 'google play gift card buy bangladesh').",
      "We built content clusters around each product category — Free Fire, PUBG, Google Play, Amazon, Apple Gift Cards. Each cluster had a pillar page + supporting blog posts answering common questions.",
      "We also implemented AI Search Optimization (GEO) with structured data and answer-first content, getting BD71Shop cited by ChatGPT and Perplexity for queries about gaming top-ups in Bangladesh.",
    ],
    approachImage: "/images/casestudy-bd71shop-approach.jpg",
    shippedTitle: "What we shipped",
    shippedIntro: "A complete SEO strategy executed over 16 months — technical fixes, content clusters, link building, and AI Search Optimization.",
    shipItems: [
      { title: "Technical SEO foundation", desc: "Full crawl audit, Core Web Vitals optimization, schema markup, sitemap submission, and indexation strategy.", image: "/images/casestudy-bd71shop-ship-1.jpg" },
      { title: "Content clusters", desc: "5 product cluster pillars + 40+ supporting blog posts in Bengali and English targeting commercial intent keywords.", image: "/images/casestudy-bd71shop-ship-2.jpg" },
      { title: "AI Search (GEO) optimization", desc: "Structured data, answer-first content, and entity clarity to get cited by ChatGPT, Perplexity, and Google AI Overviews.", image: "/images/casestudy-bd71shop-ship-3.jpg" },
    ],
    resultsTitle: "The numbers, before and after",
    resultsMetrics: [
      { label: "Organic customers", value: "0 → 32,000+" },
      { label: "Top 3 rankings", value: "50+ keywords" },
      { label: "AI citations", value: "ChatGPT + Perplexity" },
      { label: "Paid ad dependency", value: "Reduced 60%" },
    ],
    resultsImage: "/images/casestudy-bd71shop-results.jpg",
    testimonial: {
      quote: "After their website launched, BD71Shop partnered with Cynlex for long-term SEO and web maintenance. In just 16 months, we brought them over 32,000 organic customers — turning search traffic into consistent revenue.",
      name: "Cynlex Team",
      role: "BD71Shop SEO Project — Cynlex Digital",
    },
    learningsTitle: "What we'd repeat or change",
    learningsText: [
      "We'd repeat the content cluster approach. Building topical authority around each product category created compounding ranking growth — each new post lifted the entire cluster.",
      "We'd start AI Search Optimization (GEO) earlier. By month 6, we noticed ChatGPT and Perplexity citing competitors. Implementing GEO in month 1 would have captured more AI-driven traffic.",
    ],
    servicesUsed: ["SEO", "Content Strategy", "AI Search Optimization"],
    relatedTitle: "Related case studies",
    ctaTitle: "Want results like this?",
  },

  {
    slug: "bd71shop-seo",
    title: "BD71Shop SEO: 32,000+ organic customers in 16 months",
    clientName: "BD71Shop",
    clientLogo: "/images/casestudy-bd71shop-logo.png",
    metrics: [
      { label: "Organic customers", value: "32,000+" },
      { label: "Timeline", value: "16 months" },
      { label: "Top 3 rankings", value: "50+ keywords" },
      { label: "Content published", value: "40+ posts" },
    ],
    ctaSticky: "Get results like this",
    snapshot: {
      client: "BD71Shop",
      industry: "E-commerce / Digital Products",
      services: ["SEO", "Content Strategy", "Technical SEO", "AI Search (GEO)"],
      timeline: "16 months · 2023–2024",
    },
    serviceSlug: "seo",
    challengeTitle: "Building organic traffic from zero in a competitive niche",
    challengeText: [
      "After BD71Shop's website launched, they partnered with Cynlex for long-term SEO. The goal was to build organic traffic that compounds month over month, reducing their dependence on paid ads.",
      "The gaming top-up and gift card niche in Bangladesh is competitive — multiple players competing for the same commercial keywords. We needed a strategy that could win over time, not overnight.",
      "We also saw an opportunity in AI Search — ChatGPT, Perplexity, and Google AI Overviews were starting to cite sources for product queries. Getting BD71Shop cited would drive a new channel of traffic.",
    ],
    challengeImage: "/images/casestudy-bd71shop-challenge.jpg",
    approachTitle: "A 16-month compounding SEO strategy",
    approachText: [
      "We executed a multi-layer SEO strategy: technical foundation, content clusters, link building, and AI Search Optimization (GEO).",
      "Technical SEO: full crawl audit, Core Web Vitals optimization, schema markup, and indexation strategy. We fixed every technical issue blocking Google from ranking the site.",
      "Content clusters: 5 product cluster pillars (Free Fire, PUBG, Google Play, Amazon, Apple Gift Cards) + 40+ supporting blog posts in Bengali and English targeting commercial intent keywords.",
      "AI Search (GEO): structured data, answer-first content, and entity clarity to get cited by ChatGPT, Perplexity, and Google AI Overviews.",
    ],
    approachImage: "/images/casestudy-bd71shop-approach.jpg",
    shippedTitle: "What we shipped",
    shippedIntro: "A complete SEO strategy executed over 16 months — technical foundation, content clusters, link building, and AI Search Optimization.",
    shipItems: [
      { title: "Technical SEO foundation", desc: "Full crawl audit, Core Web Vitals optimization, schema markup, sitemap, and indexation strategy.", image: "/images/casestudy-bd71shop-ship-1.jpg" },
      { title: "Content clusters", desc: "5 product cluster pillars + 40+ supporting blog posts in Bengali and English targeting commercial intent.", image: "/images/casestudy-bd71shop-ship-2.jpg" },
      { title: "AI Search (GEO)", desc: "Structured data, answer-first content, entity clarity — cited by ChatGPT, Perplexity, and Google AI Overviews.", image: "/images/casestudy-bd71shop-ship-3.jpg" },
    ],
    resultsTitle: "The numbers, before and after",
    resultsMetrics: [
      { label: "Organic customers", value: "0 → 32,000+" },
      { label: "Top 3 rankings", value: "50+ keywords" },
      { label: "Content published", value: "40+ posts" },
      { label: "AI citations", value: "3+ AI engines" },
    ],
    resultsImage: "/images/casestudy-bd71shop-results.jpg",
    testimonial: {
      quote: "In just 16 months, we brought them over 32,000 organic customers — turning search traffic into consistent revenue. SEO is now their primary customer acquisition channel.",
      name: "Cynlex Team",
      role: "BD71Shop SEO Project — Cynlex Digital",
    },
    learningsTitle: "What we'd repeat or change",
    learningsText: [
      "We'd repeat the content cluster approach. Building topical authority around each product category created compounding ranking growth — each new post lifted the entire cluster.",
      "We'd start AI Search Optimization (GEO) in month 1, not month 6. AI engines were citing competitors before we optimized. Earlier GEO would have captured more AI-driven traffic.",
    ],
    servicesUsed: ["SEO", "Content Strategy", "AI Search Optimization"],
    relatedTitle: "Related case studies",
    ctaTitle: "Want SEO that compounds for years?",
  },

  {
    slug: "zyro-fashion",
    title: "Zyro Fashion: Ongoing Meta Ads driving monthly orders",
    clientName: "Zyro Fashion",
    clientLogo: "/images/casestudy-zyro-fashion-logo.png",
    metrics: [
      { label: "Campaign type", value: "Ongoing" },
      { label: "ROAS", value: "Profitable" },
      { label: "Creative refresh", value: "Weekly" },
      { label: "Status", value: "Active retainer" },
    ],
    ctaSticky: "Get results like this",
    snapshot: {
      client: "Zyro Fashion",
      industry: "Fashion / E-commerce",
      services: ["Meta Ads", "Facebook Ads", "Creative Production"],
      timeline: "Ongoing · 2024+",
    },
    serviceSlug: "meta-ads",
    challengeTitle: "A fashion brand needing consistent monthly orders from Meta Ads",
    challengeText: [
      "Zyro Fashion is a Bangladeshi fashion e-commerce brand selling clothing and accessories. They needed ongoing Facebook Ads management to drive consistent monthly orders.",
      "Their previous agency was running ads with creative fatigue — same ad creatives for weeks, leading to declining performance and rising costs. They needed a partner who could produce fresh creatives weekly.",
      "They also needed advanced audience targeting — lookalikes based on past buyers, retargeting sequences, and intent-based custom audiences.",
    ],
    challengeImage: "/images/casestudy-zyro-fashion-challenge.jpg",
    approachTitle: "Detailed audience targeting + weekly creative refresh",
    approachText: [
      "We took over their Facebook Ads with detailed audience targeting, scroll-stopping creatives, and continuous optimization. Our creative team produces fresh ad content weekly to combat creative fatigue.",
      "We built custom audiences based on past buyers, website visitors, and engagement. We created lookalike audiences from these segments to scale to new potential customers.",
      "We implemented retargeting sequences — cart abandoners, product page viewers, and video viewers — with tailored creatives for each segment.",
    ],
    approachImage: "/images/casestudy-zyro-fashion-approach.jpg",
    shippedTitle: "What we shipped",
    shippedIntro: "Ongoing Meta Ads management with weekly creative production, advanced audience targeting, and continuous optimization.",
    shipItems: [
      { title: "Account restructure + tracking", desc: "Account restructure, pixel + Conversions API setup, conversion tracking, and audience research.", image: "/images/casestudy-zyro-fashion-ship-1.jpg" },
      { title: "Weekly creative production", desc: "6–12 fresh ad creatives per week — video, static, and Reels — built for Bangladeshi fashion audiences.", image: "/images/casestudy-zyro-fashion-ship-2.jpg" },
      { title: "Advanced audience targeting", desc: "Custom audiences, lookalikes, retargeting sequences, and intent-based targeting tuned to the buyer journey.", image: "/images/casestudy-zyro-fashion-ship-3.jpg" },
    ],
    resultsTitle: "The numbers, before and after",
    resultsMetrics: [
      { label: "ROAS", value: "Profitable at scale" },
      { label: "Monthly orders", value: "Consistent" },
      { label: "Creative fatigue", value: "Eliminated" },
      { label: "Engagement", value: "+85%" },
    ],
    resultsImage: "/images/casestudy-zyro-fashion-results.jpg",
    testimonial: {
      quote: "We took over Zyro Fashion's Facebook Ads with detailed audience targeting and scroll-stopping creatives. The result: ongoing monthly orders driven by profitable ad spend.",
      name: "Cynlex Team",
      role: "Zyro Fashion Project — Cynlex Digital",
    },
    learningsTitle: "What we'd repeat or change",
    learningsText: [
      "We'd repeat the weekly creative refresh. Creative fatigue is the #1 killer of Meta Ads performance in fashion e-commerce. Weekly refresh keeps cost per acquisition stable.",
      "We'd add UGC (user-generated content) creatives earlier. UGC-style videos outperform studio content in fashion — adding them in month 2 would have lifted ROAS even faster.",
    ],
    servicesUsed: ["Meta Ads", "Creative Production", "Audience Targeting"],
    relatedTitle: "Related case studies",
    ctaTitle: "Want Meta Ads that drive monthly orders?",
  },

  {
    slug: "kiddo-need",
    title: "Kiddo Need: 36K+ Facebook community with design + video",
    clientName: "Kiddo Need",
    clientLogo: "/images/casestudy-kiddo-need-logo.png",
    metrics: [
      { label: "Facebook followers", value: "36K+" },
      { label: "Engagement rate", value: "+220%" },
      { label: "Content produced", value: "120+ posts" },
      { label: "Timeline", value: "8 months" },
    ],
    ctaSticky: "Get results like this",
    snapshot: {
      client: "Kiddo Need",
      industry: "Baby Products / E-commerce",
      services: ["Graphics Design", "Video Editing", "Social Media"],
      timeline: "8 months · 2024",
    },
    serviceSlug: "meta-ads",
    challengeTitle: "Building a loyal Facebook community from scratch",
    challengeText: [
      "Kiddo Need is a Bangladeshi baby products brand. They wanted to build a loyal Facebook community as their primary marketing channel — organic word-of-mouth growth.",
      "They had no consistent design system and no engaging video content. Their Facebook page had under 2,000 followers and low engagement.",
      "They needed a partner who could produce consistent, beautiful design and engaging video content for 8+ months to build a community.",
    ],
    challengeImage: "/images/casestudy-kiddo-need-challenge.jpg",
    approachTitle: "A consistent design system + warm, engaging video content",
    approachText: [
      "We created a consistent, beautiful design system across all their social media posts, product photography, and packaging. The design system emphasized warmth, trust, and baby-friendly colors.",
      "Our video team produced polished, warm, and engaging video content for their Facebook page — product demos, parent testimonials, and educational content for new parents.",
      "We posted 4–5 times per week, mixing static posts, video, and Reels to keep the audience engaged and the algorithm happy.",
    ],
    approachImage: "/images/casestudy-kiddo-need-approach.jpg",
    shippedTitle: "What we shipped",
    shippedIntro: "8 months of consistent design + video content production, building a 36K+ Facebook community from under 2K.",
    shipItems: [
      { title: "Design system", desc: "A consistent design system across all social posts, product photography, and packaging. Warm, baby-friendly colors and typography.", image: "/images/casestudy-kiddo-need-ship-1.jpg" },
      { title: "Video content production", desc: "120+ video posts — product demos, parent testimonials, educational content for new parents. Polished, warm, and engaging.", image: "/images/casestudy-kiddo-need-ship-2.jpg" },
      { title: "Community management", desc: "4–5 posts per week mixing static, video, and Reels. Engagement responses, comment moderation, and community building.", image: "/images/casestudy-kiddo-need-ship-3.jpg" },
    ],
    resultsTitle: "The numbers, before and after",
    resultsMetrics: [
      { label: "Facebook followers", value: "2K → 36K+" },
      { label: "Engagement rate", value: "+220%" },
      { label: "Content produced", value: "120+ posts" },
      { label: "Word-of-mouth", value: "Primary channel" },
    ],
    resultsImage: "/images/casestudy-kiddo-need-results.jpg",
    testimonial: {
      quote: "We created a consistent, beautiful design system and polished, warm, engaging video content. Kiddo Need's community became their primary marketing channel, driving organic word-of-mouth growth.",
      name: "Cynlex Team",
      role: "Kiddo Need Project — Cynlex Digital",
    },
    learningsTitle: "What we'd repeat or change",
    learningsText: [
      "We'd repeat the consistent design system. Brand consistency across every touchpoint is what builds trust — and trust is what builds communities.",
      "We'd add Facebook Live sessions earlier. Live video outperforms recorded video in engagement — adding monthly Lives would have accelerated community growth.",
    ],
    servicesUsed: ["Graphics Design", "Video Editing", "Social Media"],
    relatedTitle: "Related case studies",
    ctaTitle: "Want to build a brand community?",
  },

  {
    slug: "bd71shop-web",
    title: "BD71Shop Web: Built from scratch on WordPress in 4 weeks",
    clientName: "BD71Shop",
    clientLogo: "/images/casestudy-bd71shop-logo.png",
    metrics: [
      { label: "Built from", value: "100% scratch" },
      { label: "Platform", value: "WordPress + Custom" },
      { label: "Payment gateways", value: "bKash + Nagad + SSL" },
      { label: "Timeline", value: "4 weeks" },
    ],
    ctaSticky: "Get results like this",
    snapshot: {
      client: "BD71Shop",
      industry: "E-commerce / Digital Products",
      services: ["Web Development", "WordPress", "E-commerce"],
      timeline: "4 weeks · 2023",
    },
    serviceSlug: "web-development",
    challengeTitle: "A digital product store needing a website built from scratch",
    challengeText: [
      "BD71Shop is one of Bangladesh's fast-growing online digital product stores, selling gaming top-ups and gift cards — Free Fire, PUBG, Google Play, Amazon, and Apple Gift Cards.",
      "They came to Cynlex with no proper website and needed a professional e-commerce store built from scratch. They were selling through Facebook and WhatsApp, but couldn't scale without a proper website.",
      "They needed payment integration (bKash, Nagad, SSL Commerz), a product catalog for digital products, order management, and SEO foundations — all in 4 weeks.",
    ],
    challengeImage: "/images/casestudy-bd71shop-challenge.jpg",
    approachTitle: "A custom WordPress e-commerce build in 4 weeks",
    approachText: [
      "We designed and developed their entire WordPress website with a custom theme. The design was mobile-first, fast, and optimized for digital product sales.",
      "We integrated bKash, Nagad, and SSL Commerz payment gateways. The checkout flow was streamlined for digital products — instant delivery after payment confirmation.",
      "We built a product catalog organized by category (Free Fire, PUBG, Google Play, Amazon, Apple Gift Cards) with search, filtering, and related products.",
      "SEO foundations were baked in — technical SEO, schema markup, semantic HTML, and optimized product pages.",
    ],
    approachImage: "/images/casestudy-bd71shop-approach.jpg",
    shippedTitle: "What we shipped",
    shippedIntro: "A complete WordPress e-commerce store built from scratch in 4 weeks — design, development, payment integration, and SEO.",
    shipItems: [
      { title: "Custom WordPress theme", desc: "Built from scratch with custom design, mobile-first responsive layout, optimized for speed and SEO.", image: "/images/casestudy-bd71shop-ship-1.jpg" },
      { title: "Payment integration", desc: "bKash, Nagad, SSL Commerz integrated. Instant digital product delivery after payment confirmation.", image: "/images/casestudy-bd71shop-ship-2.jpg" },
      { title: "Product catalog + order management", desc: "Catalog organized by category (Free Fire, PUBG, Google Play, Amazon, Apple), with search, filtering, and order management dashboard.", image: "/images/casestudy-bd71shop-ship-3.jpg" },
    ],
    resultsTitle: "The numbers, before and after",
    resultsMetrics: [
      { label: "Built from", value: "100% scratch" },
      { label: "Timeline", value: "4 weeks" },
      { label: "Payment gateways", value: "3 integrated" },
      { label: "Day 1 sales", value: "Immediate" },
    ],
    resultsImage: "/images/casestudy-bd71shop-results.jpg",
    testimonial: {
      quote: "We designed and developed their entire WordPress website — and the results were immediate. The new website launched and started driving sales from day one.",
      name: "Cynlex Team",
      role: "BD71Shop Web Development — Cynlex Digital",
    },
    learningsTitle: "What we'd repeat or change",
    learningsText: [
      "We'd repeat the 4-week timeline. With clear scope and a dedicated team, custom WordPress builds can be done quickly without sacrificing quality.",
      "We'd add a product recommendation engine earlier. Cross-selling related digital products (e.g., Free Fire diamonds → PUBG UC) would have lifted AOV from day one.",
    ],
    servicesUsed: ["Web Development", "WordPress", "E-commerce"],
    relatedTitle: "Related case studies",
    ctaTitle: "Want an e-commerce store built from scratch?",
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudyDetail | undefined {
  return caseStudyDetails.find((c) => c.slug === slug);
}
