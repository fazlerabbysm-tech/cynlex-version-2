import { getCaseStudyBySlug } from "@/data/caseStudies";

export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
}

export interface Credit {
  role: string;
  name: string;
}

export interface PortfolioDetail {
  slug: string;
  no: string;
  title: string;
  subtitle: string;
  heroImage: string;
  client: string;
  industry: string;
  year: string;
  services: string[];
  serviceSlug: string;
  overviewTitle: string;
  overviewText: string[];
  gallery: GalleryImage[];
  credits: Credit[];
  /** Only set when this exact brand/project has a published Case Study in caseStudies.ts */
  caseStudySlug?: string;
  results: { label: string; value: string }[];
  ctaTitle: string;
}

export const portfolioDetails: PortfolioDetail[] = [
  {
    slug: "bd71-pet-shop",
    no: "01",
    title: "BD71 Pet Shop",
    subtitle: "Web design & development for Bangladesh's growing online pet food store",
    heroImage: "/images/portfolio-aurora-1.jpg",
    client: "BD71 Pet Shop",
    industry: "E-commerce / Pet Food",
    year: "2024",
    services: ["Web Design", "Web Development", "SEO"],
    serviceSlug: "web-development",
    overviewTitle: "An outdated website that wasn't converting — rebuilt from scratch",
    overviewText: [
      "BD71 Pet Shop is one of Bangladesh's growing online pet food stores, selling premium cat food, dog food, bird food, and fish food. They came to Cynlex with an outdated website that wasn't converting visitors into buyers.",
      "We redesigned their entire website from scratch — modern, mobile-first, fast, and optimized for conversion. The new site loads in under 2 seconds on 3G, has clear product categories, easy checkout with bKash/Nagad integration, and SEO foundations baked in.",
      "The results spoke for themselves. Within months of launching, BD71 Pet Shop saw a 40%+ increase in sales. The new website became their primary revenue channel, with organic search traffic compounding month over month.",
    ],
    gallery: [
      { src: "/images/portfolio-aurora-1.jpg", alt: "BD71 Pet Shop homepage", caption: "Modern, mobile-first homepage" },
      { src: "/images/portfolio-aurora-2.jpg", alt: "Product category page", caption: "Clear product categories for pet food" },
      { src: "/images/portfolio-aurora-3.jpg", alt: "Checkout with bKash/Nagad", caption: "Easy checkout with bKash/Nagad integration" },
    ],
    credits: [
      { role: "Project Lead", name: "Fazle Rabby" },
      { role: "Lead Developer", name: "Najmul Hossain" },
      { role: "Designer", name: "Cynlex Team" },
      { role: "SEO Strategist", name: "Cynlex Team" },
    ],
    caseStudySlug: "bd71-pet-shop",
    results: [
      { label: "Sales increase", value: "40%+" },
      { label: "Load time", value: "Under 2s on 3G" },
      { label: "Mobile conversion", value: "+38%" },
      { label: "Timeline", value: "4 weeks" },
    ],
    ctaTitle: "Want a website that sells like this?",
  },

  {
    slug: "bd71shop",
    no: "02",
    title: "BD71Shop",
    subtitle: "E-commerce store built from scratch on WordPress + long-term SEO",
    heroImage: "/images/portfolio-agency-1.jpg",
    client: "BD71Shop",
    industry: "E-commerce / Digital Products",
    year: "2023",
    services: ["Web Development", "SEO", "WordPress"],
    serviceSlug: "web-development",
    overviewTitle: "From zero to 32,000+ organic customers in 16 months",
    overviewText: [
      "BD71Shop is one of Bangladesh's fast-growing online digital product stores, selling gaming top-ups and gift cards — from Free Fire and PUBG to Google Play, Amazon, and Apple Gift Cards.",
      "They came to Cynlex with no proper website and needed a professional e-commerce store built from scratch. We designed and developed their entire WordPress website with custom theme, payment integration, and SEO foundations.",
      "After their website launched, they partnered with Cynlex for long-term SEO and web maintenance. In just 16 months, we brought them over 32,000 organic customers — turning search traffic into consistent revenue.",
    ],
    gallery: [
      { src: "/images/portfolio-agency-1.jpg", alt: "BD71Shop homepage", caption: "WordPress e-commerce homepage" },
      { src: "/images/portfolio-agency-2.jpg", alt: "Product listing page", caption: "Gaming top-ups and gift cards catalog" },
      { src: "/images/portfolio-agency-3.jpg", alt: "SEO ranking growth", caption: "16-month organic traffic growth" },
    ],
    credits: [
      { role: "Project Lead", name: "Fazle Rabby" },
      { role: "WordPress Developer", name: "Najmul Hossain" },
      { role: "SEO Lead", name: "Cynlex Team" },
      { role: "Content Writer", name: "Cynlex Team" },
    ],
    caseStudySlug: "bd71shop",
    results: [
      { label: "Organic customers", value: "32,000+" },
      { label: "Timeline", value: "16 months" },
      { label: "Built from", value: "100% scratch" },
      { label: "Platform", value: "WordPress" },
    ],
    ctaTitle: "Want to build your e-commerce store?",
  },

  {
    slug: "zyro-fashion",
    no: "03",
    title: "Zyro Fashion",
    subtitle: "Ongoing Meta Ads management for a fashion e-commerce brand",
    heroImage: "/images/portfolio-maison-1.jpg",
    client: "Zyro Fashion",
    industry: "Fashion / E-commerce",
    year: "2024",
    services: ["Meta Ads", "Facebook Ads", "Creative Production"],
    serviceSlug: "meta-ads",
    overviewTitle: "Facebook Ads driving ongoing monthly orders",
    overviewText: [
      "Zyro Fashion is a Bangladeshi fashion e-commerce brand selling clothing and accessories. They needed ongoing Facebook Ads management to drive consistent monthly orders.",
      "We took over their Facebook Ads with detailed audience targeting, scroll-stopping creatives, and continuous optimization. Our creative team produces fresh ad content weekly to combat creative fatigue.",
      "The result: ongoing monthly Facebook Ads management driving orders at profitable ROAS. We continue to scale the account while maintaining profitability.",
    ],
    gallery: [
      { src: "/images/portfolio-maison-1.jpg", alt: "Zyro Fashion ad creatives", caption: "Scroll-stopping ad creatives" },
      { src: "/images/portfolio-maison-2.jpg", alt: "Facebook Ads dashboard", caption: "Ongoing campaign management" },
      { src: "/images/portfolio-maison-3.jpg", alt: "Creative A/B testing", caption: "Weekly creative refresh" },
    ],
    credits: [
      { role: "Ads Strategist", name: "Fazle Rabby" },
      { role: "Creative Lead", name: "Cynlex Team" },
      { role: "Account Manager", name: "MD. PARVEZ MOSHAROF" },
      { role: "Performance Analyst", name: "Cynlex Team" },
    ],
    caseStudySlug: "zyro-fashion",
    results: [
      { label: "Campaign type", value: "Ongoing monthly" },
      { label: "Channel", value: "Facebook + Instagram" },
      { label: "Creative refresh", value: "Weekly" },
      { label: "Status", value: "Active retainer" },
    ],
    ctaTitle: "Want Meta Ads that drive monthly orders?",
  },

  {
    slug: "kiddo-need",
    no: "04",
    title: "Kiddo Need",
    subtitle: "Graphics design + video editing building a 36K+ Facebook community",
    heroImage: "/images/portfolio-echo-1.jpg",
    client: "Kiddo Need",
    industry: "Baby Products / E-commerce",
    year: "2024",
    services: ["Graphics Design", "Video Editing", "Social Media"],
    serviceSlug: "meta-ads",
    overviewTitle: "A consistent design system + engaging video content",
    overviewText: [
      "Kiddo Need is a Bangladeshi baby products brand building a loyal Facebook community. They needed consistent graphic design and engaging video content to grow their audience.",
      "We created a consistent, beautiful design system across all their social media posts, product photography, and packaging. Our video team produced polished, warm, and engaging video content for their Facebook page.",
      "The result: 36K+ Facebook followers engaging with branded content. Kiddo Need's community became their primary marketing channel, driving organic word-of-mouth growth.",
    ],
    gallery: [
      { src: "/images/portfolio-echo-1.jpg", alt: "Kiddo Need branded design system", caption: "Consistent design system" },
      { src: "/images/portfolio-echo-2.jpg", alt: "Facebook video content", caption: "Warm, engaging video content" },
      { src: "/images/portfolio-echo-3.jpg", alt: "36K+ Facebook audience", caption: "36K+ Facebook community" },
    ],
    credits: [
      { role: "Design Lead", name: "Cynlex Team" },
      { role: "Video Editor", name: "Cynlex Team" },
      { role: "Content Strategist", name: "Fazle Rabby" },
      { role: "Account Manager", name: "MD. PARVEZ MOSHAROF" },
    ],
    caseStudySlug: "kiddo-need",
    results: [
      { label: "Facebook followers", value: "36K+" },
      { label: "Engagement rate", value: "+220%" },
      { label: "Content produced", value: "120+ posts" },
      { label: "Timeline", value: "8 months" },
    ],
    ctaTitle: "Want to build a brand community?",
  },

  {
    slug: "shoe-brand",
    no: "05",
    title: "Shoe Brand",
    subtitle: "Meta Ads scaling online shoe sales in Bangladesh",
    heroImage: "/images/portfolio-maison-4.jpg",
    client: "Shoe Brand",
    industry: "Footwear / E-commerce",
    year: "2024",
    services: ["Meta Ads", "Facebook Ads"],
    serviceSlug: "meta-ads",
    overviewTitle: "Scaling shoe e-commerce with profitable Meta Ads",
    overviewText: [
      "A Bangladeshi shoe e-commerce brand needed to scale their online sales through Meta Ads. They were running ads but couldn't get past break-even ROAS.",
      "We restructured their account, rebuilt their creative strategy with product-focused video ads, and implemented advanced audience targeting with lookalikes based on past buyers.",
      "The result: profitable ROAS at scale, with ongoing monthly orders driven by their Meta Ads campaigns.",
    ],
    gallery: [
      { src: "/images/portfolio-maison-4.jpg", alt: "Shoe brand product ads", caption: "Product-focused video ads" },
      { src: "/images/portfolio-maison-5.jpg", alt: "Facebook Ads dashboard", caption: "Profitable ROAS at scale" },
      { src: "/images/portfolio-maison-6.jpg", alt: "Audience targeting strategy", caption: "Lookalike audience strategy" },
    ],
    credits: [
      { role: "Ads Strategist", name: "Fazle Rabby" },
      { role: "Creative Producer", name: "Cynlex Team" },
      { role: "Account Manager", name: "MD. PARVEZ MOSHAROF" },
    ],
    results: [
      { label: "ROAS", value: "Profitable" },
      { label: "Channel", value: "Facebook + Instagram" },
      { label: "Ad formats", value: "Video + Carousel" },
      { label: "Status", value: "Ongoing" },
    ],
    ctaTitle: "Want to scale your e-commerce with Meta Ads?",
  },

  {
    slug: "slimzenbd",
    no: "06",
    title: "SlimZenbd",
    subtitle: "Meta Ads for a Bangladeshi health & wellness brand",
    heroImage: "/images/portfolio-aurora-4.jpg",
    client: "SlimZenbd",
    industry: "Health & Wellness / E-commerce",
    year: "2024",
    services: ["Meta Ads", "Facebook Ads", "Creative Production"],
    serviceSlug: "meta-ads",
    overviewTitle: "Health & wellness Meta Ads with intent-driven targeting",
    overviewText: [
      "SlimZenbd is a Bangladeshi health & wellness brand offering weight management and fitness products. They needed Meta Ads to reach their target audience of health-conscious Bangladeshi women.",
      "We built audience targeting focused on health interests, fitness pages, and wellness communities. Creative production emphasized transformation stories and social proof, in both Bengali and English.",
      "The result: ongoing Meta Ads driving qualified leads and sales at profitable cost per acquisition.",
    ],
    gallery: [
      { src: "/images/portfolio-aurora-4.jpg", alt: "SlimZenbd product photography", caption: "Health & wellness creative" },
      { src: "/images/portfolio-aurora-5.jpg", alt: "Facebook ad creatives", caption: "Transformation-focused ads" },
      { src: "/images/portfolio-aurora-6.jpg", alt: "Audience targeting dashboard", caption: "Health-interest audience targeting" },
    ],
    credits: [
      { role: "Ads Strategist", name: "Fazle Rabby" },
      { role: "Creative Lead", name: "Cynlex Team" },
      { role: "Account Manager", name: "MD. PARVEZ MOSHAROF" },
    ],
    results: [
      { label: "Target audience", value: "Health-conscious BD women" },
      { label: "Languages", value: "Bengali + English" },
      { label: "Channel", value: "Facebook + Instagram" },
      { label: "Status", value: "Active" },
    ],
    ctaTitle: "Want health & wellness Meta Ads?",
  },

  {
    slug: "dailyneed",
    no: "07",
    title: "Dailyneed",
    subtitle: "Web maintenance + marketing for an online daily essentials store",
    heroImage: "/images/portfolio-agency-4.jpg",
    client: "Dailyneed",
    industry: "E-commerce / Daily Essentials",
    year: "2024",
    services: ["Web Maintenance", "Marketing", "SEO"],
    serviceSlug: "web-development",
    overviewTitle: "Ongoing web maintenance + marketing partnership",
    overviewText: [
      "Dailyneed is a Bangladeshi online store selling daily essentials. They needed ongoing web maintenance and marketing support to grow their online presence.",
      "We took over their website maintenance, security updates, performance optimization, and content updates. We also run ongoing marketing across Meta Ads and SEO to drive consistent traffic.",
      "The result: a stable, fast, secure website with ongoing marketing driving qualified traffic and sales.",
    ],
    gallery: [
      { src: "/images/portfolio-agency-4.jpg", alt: "Dailyneed homepage", caption: "Online daily essentials store" },
      { src: "/images/portfolio-agency-5.jpg", alt: "Website maintenance dashboard", caption: "Ongoing maintenance + security" },
      { src: "/images/portfolio-agency-6.jpg", alt: "Marketing performance", caption: "Ongoing marketing performance" },
    ],
    credits: [
      { role: "Project Lead", name: "Najmul Hossain" },
      { role: "Marketing Lead", name: "Fazle Rabby" },
      { role: "Account Manager", name: "MD. PARVEZ MOSHAROF" },
    ],
    results: [
      { label: "Engagement", value: "Monthly retainer" },
      { label: "Services", value: "Maintenance + Marketing" },
      { label: "Uptime", value: "99.9%" },
      { label: "Status", value: "Active" },
    ],
    ctaTitle: "Want ongoing web + marketing support?",
  },

  {
    slug: "zaara-beauty-lounge",
    no: "08",
    title: "Zaara's Beauty Lounge & Fitness Centre",
    subtitle: "Web development + SEO for a Bangladeshi beauty & fitness brand",
    heroImage: "/images/portfolio-maison-7.jpg",
    client: "Zaara's Beauty Lounge & Fitness Centre",
    industry: "Beauty & Fitness / Service",
    year: "2024",
    services: ["Web Development", "SEO"],
    serviceSlug: "web-development",
    overviewTitle: "A premium website for a premium beauty & fitness brand",
    overviewText: [
      "Zaara's Beauty Lounge & Fitness Centre is a Bangladeshi beauty and fitness brand offering services and memberships. They needed a premium website that matched their brand positioning.",
      "We built a custom, mobile-first website with online booking, service catalog, membership signup, and SEO foundations. The design emphasized elegance and trust — key for a beauty & fitness brand.",
      "The result: a premium website that converts visitors into bookings and memberships, with SEO driving consistent organic traffic.",
    ],
    gallery: [
      { src: "/images/portfolio-maison-7.jpg", alt: "Zaara's Beauty Lounge homepage", caption: "Premium beauty & fitness website" },
      { src: "/images/portfolio-maison-8.jpg", alt: "Online booking system", caption: "Online booking + membership signup" },
      { src: "/images/portfolio-aurora-7.jpg", alt: "SEO ranking growth", caption: "SEO driving organic bookings" },
    ],
    credits: [
      { role: "Project Lead", name: "Fazle Rabby" },
      { role: "Lead Developer", name: "Najmul Hossain" },
      { role: "Designer", name: "Cynlex Team" },
      { role: "SEO Strategist", name: "Cynlex Team" },
    ],
    results: [
      { label: "Online bookings", value: "Live" },
      { label: "Membership signup", value: "Active" },
      { label: "SEO traffic", value: "Growing" },
      { label: "Timeline", value: "5 weeks" },
    ],
    ctaTitle: "Want a premium website for your brand?",
  },

  {
    slug: "bd71shop-seo",
    no: "09",
    title: "BD71Shop SEO",
    subtitle: "Long-term SEO driving 32,000+ organic customers",
    heroImage: "/images/portfolio-agency-1.jpg",
    client: "BD71Shop",
    industry: "E-commerce / Digital Products",
    year: "2023–2024",
    services: ["SEO", "Content Strategy", "Technical SEO"],
    serviceSlug: "seo",
    overviewTitle: "16 months of compounding organic growth",
    overviewText: [
      "After launching BD71Shop's website, they partnered with Cynlex for long-term SEO and web maintenance. The goal: build organic traffic that compounds month over month.",
      "We executed a full SEO strategy: technical audit and fixes, keyword research for gaming top-ups and gift cards in Bangladesh, content clusters, and AI Search Optimization (GEO) to get cited by ChatGPT and Perplexity.",
      "In 16 months, we brought them over 32,000 organic customers — turning search traffic into consistent revenue. SEO is now their primary customer acquisition channel.",
    ],
    gallery: [
      { src: "/images/portfolio-agency-1.jpg", alt: "BD71Shop SEO ranking growth", caption: "16-month organic traffic growth" },
      { src: "/images/portfolio-agency-2.jpg", alt: "Keyword ranking dashboard", caption: "Top rankings for gaming top-up keywords" },
      { src: "/images/portfolio-agency-3.jpg", alt: "AI Search citations", caption: "Cited by ChatGPT and Perplexity" },
    ],
    credits: [
      { role: "SEO Lead", name: "Fazle Rabby" },
      { role: "Content Strategist", name: "Cynlex Team" },
      { role: "Technical SEO", name: "Najmul Hossain" },
    ],
    caseStudySlug: "bd71shop-seo",
    results: [
      { label: "Organic customers", value: "32,000+" },
      { label: "Timeline", value: "16 months" },
      { label: "Top rankings", value: "50+ keywords" },
      { label: "AI citations", value: "ChatGPT + Perplexity" },
    ],
    ctaTitle: "Want SEO that compounds for years?",
  },

  {
    slug: "bd71shop-web",
    no: "10",
    title: "BD71Shop Web Development",
    subtitle: "WordPress e-commerce store built from scratch",
    heroImage: "/images/portfolio-agency-1.jpg",
    client: "BD71Shop",
    industry: "E-commerce / Digital Products",
    year: "2023",
    services: ["Web Development", "WordPress", "E-commerce"],
    serviceSlug: "web-development",
    overviewTitle: "From zero to a full e-commerce store in 4 weeks",
    overviewText: [
      "BD71Shop came to Cynlex with no proper website and needed a professional e-commerce store built from scratch. They sold gaming top-ups and digital gift cards — Free Fire, PUBG, Google Play, Amazon, and Apple Gift Cards.",
      "We designed and developed their entire WordPress website with a custom theme, payment integration (bKash, Nagad, SSL Commerz), product catalog, and order management.",
      "The results were immediate. The new website launched and started driving sales from day one. This project became the foundation for their 16-month SEO engagement that brought 32,000+ organic customers.",
    ],
    gallery: [
      { src: "/images/portfolio-agency-1.jpg", alt: "BD71Shop WordPress homepage", caption: "Custom WordPress theme" },
      { src: "/images/portfolio-agency-2.jpg", alt: "Product catalog", caption: "Gaming top-ups and gift cards catalog" },
      { src: "/images/portfolio-agency-3.jpg", alt: "Payment integration", caption: "bKash, Nagad, SSL Commerz integrated" },
    ],
    credits: [
      { role: "Project Lead", name: "Fazle Rabby" },
      { role: "WordPress Developer", name: "Najmul Hossain" },
      { role: "Designer", name: "Cynlex Team" },
    ],
    caseStudySlug: "bd71shop-web",
    results: [
      { label: "Built from", value: "100% scratch" },
      { label: "Platform", value: "WordPress + Custom Theme" },
      { label: "Payment gateways", value: "bKash + Nagad + SSL" },
      { label: "Timeline", value: "4 weeks" },
    ],
    ctaTitle: "Want an e-commerce store built from scratch?",
  },
];

export function getPortfolioBySlug(slug: string): PortfolioDetail | undefined {
  return portfolioDetails.find((p) => p.slug === slug);
}

/**
 * Single source of truth connecting Portfolio projects -> Case Study routes.
 * Returns "/case-studies/<slug>" ONLY if this brand/project has its own
 * published Case Study in caseStudies.ts; otherwise returns null.
 */
export function getProjectCaseStudyUrl(project: PortfolioDetail): string | null {
  if (!project.caseStudySlug) return null;
  const cs = getCaseStudyBySlug(project.caseStudySlug);
  return cs ? `/case-studies/${cs.slug}` : null;
}

export function getCaseStudyUrlByPortfolioSlug(slug: string): string | null {
  const project = getPortfolioBySlug(slug);
  if (!project) return null;
  return getProjectCaseStudyUrl(project);
}
