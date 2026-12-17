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

export type LogoPresentation =
  | "dark-frame"
  | "dark-circle"
  | "light-plaque"
  | "light-circle"
  | "full-bleed";

export interface PortfolioDetail {
  slug: string;
  no: string;
  title: string;
  subtitle: string;
  heroImage: string;
  logo: string;
  logoStyle: LogoPresentation;
  client: string;
  industry: string;
  year: string;
  services: string[];
  serviceSlug: string;
  overviewTitle: string;
  overviewText: string[];
  gallery: GalleryImage[];
  credits: Credit[];
  /** Only set when this exact brand has a published Case Study in caseStudies.ts */
  caseStudySlug?: string;
  results: { label: string; value: string }[];
  ctaTitle: string;
  relatedTitle?: string;
  isNew?: boolean;
}

export const portfolioDetails: PortfolioDetail[] = [
  {
    slug: "bd71-pet-shop",
    no: "01",
    title: "BD71 Pet Shop",
    subtitle:
      "Full-stack e-commerce website redesign and technical SEO for Bangladesh's online pet food store.",
    heroImage: "/images/portfolio-aurora-1.jpg",
    logo: "/images/clients/bd71-pet.png",
    logoStyle: "light-plaque",
    client: "BD71 Pet Shop",
    industry: "E-commerce / Pet Food",
    year: "2024",
    services: ["Web Design", "Web Development", "SEO"],
    serviceSlug: "web-development",
    overviewTitle: "Mobile-first e-commerce rebuild and SEO foundations",
    overviewText: [
      "BD71 Pet Shop is an online Bangladeshi pet food store offering cat food, dog food, bird food, and fish food. We rebuilt their e-commerce experience from scratch with local payment integration and technical SEO.",
    ],
    gallery: [
      {
        src: "/images/portfolio-aurora-1.jpg",
        alt: "BD71 Pet Shop homepage",
        caption: "Modern, mobile-first homepage",
      },
    ],
    credits: [
      { role: "Project Lead", name: "MD. Fazle Rabby" },
      { role: "Lead Developer", name: "Najmul Hossain" },
    ],
    caseStudySlug: "bd71-pet-shop",
    results: [
      { label: "Platform", value: "WordPress" },
      { label: "Timeline", value: "4 weeks" },
    ],
    ctaTitle: "Want a website that sells like this?",
  },

  {
    slug: "bd71shop",
    no: "02",
    title: "BD71Shop",
    subtitle:
      "Custom WordPress e-commerce build from scratch alongside long-term SEO and content strategy for digital products.",
    heroImage: "/images/portfolio-agency-1.jpg",
    logo: "/images/clients/bd71shop.png",
    logoStyle: "dark-frame",
    client: "BD71Shop",
    industry: "E-commerce / Digital Products",
    year: "2025",
    services: ["Web Development", "WordPress", "SEO", "Content Strategy"],
    serviceSlug: "web-development",
    overviewTitle: "Custom digital products storefront and organic search growth",
    overviewText: [
      "BD71Shop is an online Bangladeshi digital product store offering gaming top-ups and digital gift cards. We built their custom WordPress storefront with local payments and partnered with them on long-term SEO.",
    ],
    gallery: [
      {
        src: "/images/portfolio-agency-1.jpg",
        alt: "BD71Shop homepage",
        caption: "WordPress e-commerce homepage",
      },
    ],
    credits: [
      { role: "Project Lead", name: "MD. Fazle Rabby" },
      { role: "WordPress Developer", name: "Najmul Hossain" },
    ],
    caseStudySlug: "bd71shop",
    results: [
      { label: "Platform", value: "WordPress" },
      { label: "Scope", value: "Web + SEO" },
    ],
    ctaTitle: "Want to build your e-commerce store?",
  },

  {
    slug: "bdtreat",
    no: "03",
    title: "BDTreat",
    subtitle:
      "Custom mobile-first e-commerce storefront designed and developed for a Bangladeshi gifting and treats brand.",
    heroImage: "/images/portfolio-aurora-4.jpg",
    logo: "/images/clients/bdtreat.jpg",
    logoStyle: "light-circle",
    client: "BDTreat",
    industry: "Gifting & Treats / E-commerce",
    year: "2025",
    services: ["Web Development", "Web Design", "E-commerce"],
    serviceSlug: "web-development",
    overviewTitle: "A fast, joyful gifting storefront built for seamless online ordering",
    overviewText: [
      "BDTreat partnered with Cynlex Digital to build a vibrant, conversion-ready online store for gift boxes, treats, and occasion bundles across Bangladesh.",
    ],
    gallery: [
      {
        src: "/images/clients/bdtreat.jpg",
        alt: "BDTreat brand",
        caption: "BDTreat gifting e-commerce store",
      },
    ],
    credits: [
      { role: "Project Lead", name: "MD. Fazle Rabby" },
      { role: "Lead Developer", name: "Najmul Hossain" },
    ],
    results: [{ label: "Scope", value: "Web Development" }],
    ctaTitle: "Want an e-commerce store built for growth?",
    isNew: true,
  },

  {
    slug: "bdgiftora",
    no: "04",
    title: "BDGiftora",
    subtitle:
      "End-to-end e-commerce web development built for seamless gift curation and nationwide online ordering.",
    heroImage: "/images/portfolio-agency-4.jpg",
    logo: "/images/clients/bdgiftora.jpg",
    logoStyle: "light-circle",
    client: "BDGiftora",
    industry: "Online Gifting / E-commerce",
    year: "2025",
    services: ["Web Development", "Web Design", "E-commerce"],
    serviceSlug: "web-development",
    overviewTitle: "Clean, high-speed gifting storefront built for effortless product discovery",
    overviewText: [
      "BDGiftora partnered with Cynlex Digital for a complete e-commerce website build tailored for curated online gifting across Bangladesh.",
    ],
    gallery: [
      {
        src: "/images/clients/bdgiftora.jpg",
        alt: "BDGiftora brand",
        caption: "BDGiftora e-commerce platform",
      },
    ],
    credits: [
      { role: "Project Lead", name: "MD. Fazle Rabby" },
      { role: "Lead Developer", name: "Najmul Hossain" },
    ],
    results: [{ label: "Scope", value: "Web Development" }],
    ctaTitle: "Need a modern storefront for your brand?",
    isNew: true,
  },

  {
    slug: "alrakib",
    no: "05",
    title: "AlRakib.com",
    subtitle:
      "Complete e-commerce website development paired with targeted Meta Ads campaigns across Facebook and Instagram.",
    heroImage: "/images/portfolio-maison-4.jpg",
    logo: "/images/clients/alrakib.png",
    logoStyle: "dark-frame",
    client: "AlRakib.com",
    industry: "E-commerce / Retail",
    year: "2025",
    services: ["Web Development", "Meta Ads", "Facebook Ads"],
    serviceSlug: "meta-ads",
    overviewTitle: "Custom website paired with targeted Meta Ads campaigns",
    overviewText: [
      "AlRakib.com partnered with Cynlex Digital for end-to-end website development alongside targeted Meta Ads campaigns across Bangladesh.",
    ],
    gallery: [
      {
        src: "/images/clients/alrakib.png",
        alt: "AlRakib.com brand",
        caption: "AlRakib.com website & Meta Ads",
      },
    ],
    credits: [
      { role: "Strategy & Ads", name: "MD. Fazle Rabby" },
      { role: "Lead Developer", name: "Najmul Hossain" },
    ],
    results: [{ label: "Scope", value: "Web + Meta Ads" }],
    ctaTitle: "Want website + Meta Ads working together?",
    isNew: true,
  },

  {
    slug: "t-haven-bd",
    no: "06",
    title: "T-Haven BD",
    subtitle:
      "Performance-driven Meta Ads campaigns tailored for a kitchen, home, and lifestyle brand in Bangladesh.",
    heroImage: "/images/clients/t-haven-bd.jpg",
    logo: "/images/clients/t-haven-bd.jpg",
    logoStyle: "light-circle",
    client: "T-Haven BD",
    industry: "Kitchen, Home & Lifestyle",
    year: "2025",
    services: ["Meta Ads", "Facebook Ads"],
    serviceSlug: "meta-ads",
    overviewTitle: "Targeted Meta Ads for kitchen, home, and lifestyle shoppers",
    overviewText: [
      "T-Haven BD partnered with Cynlex Digital to run audience-targeted Meta Ads across Facebook and Instagram for their kitchen, home, and lifestyle catalog.",
    ],
    gallery: [
      {
        src: "/images/clients/t-haven-bd.jpg",
        alt: "T-Haven BD brand",
        caption: "T-Haven BD Meta Ads",
      },
    ],
    credits: [
      { role: "Ads Strategist", name: "MD. Fazle Rabby" },
      { role: "Account Manager", name: "MD. PARVEZ MOSHAROF" },
    ],
    results: [{ label: "Scope", value: "Meta Ads" }],
    ctaTitle: "Want Meta Ads tailored for your store?",
    isNew: true,
  },

  {
    slug: "rimelle-footwear",
    no: "07",
    title: "Rimelle Footwear",
    subtitle:
      "Targeted Facebook and Instagram Meta Ads campaigns crafted for a contemporary Bangladeshi footwear brand.",
    heroImage: "/images/clients/rimelle-footwear.jpg",
    logo: "/images/clients/rimelle-footwear.jpg",
    logoStyle: "dark-circle",
    client: "Rimelle Footwear",
    industry: "Footwear & Fashion",
    year: "2025",
    services: ["Meta Ads", "Facebook Ads"],
    serviceSlug: "meta-ads",
    overviewTitle: "Audience-first Meta Ads for a contemporary footwear label",
    overviewText: [
      "Rimelle Footwear partnered with Cynlex Digital to plan, launch, and optimize Meta Ads campaigns connecting their footwear collection with shoppers across Bangladesh.",
    ],
    gallery: [
      {
        src: "/images/clients/rimelle-footwear.jpg",
        alt: "Rimelle Footwear brand",
        caption: "Rimelle Footwear Meta Ads",
      },
    ],
    credits: [
      { role: "Ads Strategist", name: "MD. Fazle Rabby" },
      { role: "Account Manager", name: "MD. PARVEZ MOSHAROF" },
    ],
    results: [{ label: "Scope", value: "Meta Ads" }],
    ctaTitle: "Want Meta Ads tailored for your fashion brand?",
    isNew: true,
  },

  {
    slug: "zyro-fashion",
    no: "08",
    title: "Zyro Fashion",
    subtitle:
      "Structured Meta Ads campaigns and fresh creative direction for a modern Bangladeshi fashion e-commerce brand.",
    heroImage: "/images/portfolio-maison-1.jpg",
    logo: "/images/clients/zyro-fashion.webp",
    logoStyle: "dark-frame",
    client: "Zyro Fashion",
    industry: "Fashion / E-commerce",
    year: "2024",
    services: ["Meta Ads", "Facebook Ads", "Creative Production"],
    serviceSlug: "meta-ads",
    overviewTitle: "Structured Meta Ads & creative testing for fashion e-commerce",
    overviewText: [
      "Zyro Fashion is a Bangladeshi fashion e-commerce brand selling clothing and accessories. We manage their Meta Ads structure, audience targeting, and fresh ad creatives.",
    ],
    gallery: [
      {
        src: "/images/portfolio-maison-1.jpg",
        alt: "Zyro Fashion ad creatives",
        caption: "Fashion Meta Ads",
      },
    ],
    credits: [
      { role: "Ads Strategist", name: "MD. Fazle Rabby" },
      { role: "Account Manager", name: "MD. PARVEZ MOSHAROF" },
    ],
    caseStudySlug: "zyro-fashion",
    results: [{ label: "Scope", value: "Meta Ads" }],
    ctaTitle: "Want Meta Ads for your fashion brand?",
  },

  {
    slug: "kiddo-need",
    no: "09",
    title: "Kiddo Need",
    subtitle:
      "Cohesive social media design system and engaging video production for a Bangladeshi baby products brand.",
    heroImage: "/images/portfolio-echo-1.jpg",
    logo: "/images/clients/kiddo-need.png",
    logoStyle: "light-plaque",
    client: "Kiddo Need",
    industry: "Baby Products / E-commerce",
    year: "2024",
    services: ["Graphics Design", "Video Editing", "Social Media"],
    serviceSlug: "meta-ads",
    overviewTitle: "Consistent visual identity and video storytelling",
    overviewText: [
      "Kiddo Need is a Bangladeshi baby products brand. We designed a cohesive social media visual system and produced warm, engaging video content for their community.",
    ],
    gallery: [
      {
        src: "/images/portfolio-echo-1.jpg",
        alt: "Kiddo Need branded design system",
        caption: "Consistent design system",
      },
    ],
    credits: [
      { role: "Content Strategist", name: "MD. Fazle Rabby" },
      { role: "Account Manager", name: "MD. PARVEZ MOSHAROF" },
    ],
    caseStudySlug: "kiddo-need",
    results: [{ label: "Scope", value: "Design + Video" }],
    ctaTitle: "Want to build a brand community?",
  },

  {
    slug: "slimzenbd",
    no: "10",
    title: "SlimZen",
    subtitle:
      "Audience-focused Meta Ads campaigns crafted for a Bangladeshi health and wellness e-commerce brand.",
    heroImage: "/images/portfolio-aurora-4.jpg",
    logo: "/images/clients/slimzen.jpg",
    logoStyle: "light-circle",
    client: "SlimZen",
    industry: "Health & Wellness / E-commerce",
    year: "2024",
    services: ["Meta Ads", "Facebook Ads", "Creative Production"],
    serviceSlug: "meta-ads",
    overviewTitle: "Health & wellness Meta Ads with intent-driven targeting",
    overviewText: [
      "SlimZen is a Bangladeshi health and wellness brand. We managed targeted Facebook and Instagram advertising campaigns with tailored bilingual creatives.",
    ],
    gallery: [
      {
        src: "/images/portfolio-aurora-4.jpg",
        alt: "SlimZen creative",
        caption: "Health & wellness creative",
      },
    ],
    credits: [
      { role: "Ads Strategist", name: "MD. Fazle Rabby" },
      { role: "Account Manager", name: "MD. PARVEZ MOSHAROF" },
    ],
    results: [{ label: "Scope", value: "Meta Ads" }],
    ctaTitle: "Want health & wellness Meta Ads?",
  },

  {
    slug: "dailyneed",
    no: "11",
    title: "Daily Need",
    subtitle:
      "Website maintenance, performance care, and digital marketing support for an online daily essentials store.",
    heroImage: "/images/portfolio-agency-4.jpg",
    logo: "/images/clients/dailyneed.png",
    logoStyle: "light-plaque",
    client: "Daily Need",
    industry: "E-commerce / Daily Essentials",
    year: "2024",
    services: ["Web Maintenance", "Marketing", "SEO"],
    serviceSlug: "web-development",
    overviewTitle: "Web maintenance and digital marketing support",
    overviewText: [
      "Daily Need is an online Bangladeshi daily essentials store. We handle website upkeep, technical performance, and digital marketing across search and social.",
    ],
    gallery: [
      {
        src: "/images/portfolio-agency-4.jpg",
        alt: "Daily Need homepage",
        caption: "Online daily essentials store",
      },
    ],
    credits: [
      { role: "Project Lead", name: "Najmul Hossain" },
      { role: "Marketing Lead", name: "MD. Fazle Rabby" },
    ],
    results: [{ label: "Scope", value: "Web + Marketing" }],
    ctaTitle: "Want dedicated web and marketing support?",
  },

  {
    slug: "zaara-beauty-lounge",
    no: "12",
    title: "Zaara's Beauty Lounge & Fitness Centre",
    subtitle:
      "Custom mobile-first website development and SEO foundations for a beauty lounge and fitness brand.",
    heroImage: "/images/portfolio-maison-7.jpg",
    logo: "/images/clients/zaara-beauty.jpg",
    logoStyle: "dark-frame",
    client: "Zaara's Beauty Lounge & Fitness Centre",
    industry: "Beauty & Fitness / Service",
    year: "2024",
    services: ["Web Development", "SEO"],
    serviceSlug: "web-development",
    overviewTitle: "Custom website development for a beauty & fitness destination",
    overviewText: [
      "Zaara's Beauty Lounge & Fitness Centre partnered with Cynlex Digital for a bespoke mobile-first website featuring service showcase, booking inquiry flow, and SEO foundations.",
    ],
    gallery: [
      {
        src: "/images/portfolio-maison-7.jpg",
        alt: "Zaara's Beauty Lounge homepage",
        caption: "Beauty & fitness website",
      },
    ],
    credits: [
      { role: "Project Lead", name: "MD. Fazle Rabby" },
      { role: "Lead Developer", name: "Najmul Hossain" },
    ],
    results: [{ label: "Scope", value: "Web + SEO" }],
    ctaTitle: "Want a tailored website for your brand?",
  },

  {
    slug: "cyos",
    no: "13",
    title: "CYOS",
    subtitle:
      "Bespoke lifestyle platform website design paired with conversion-focused Meta Ads campaigns for Create Your Own Style (CYOS).",
    heroImage: "/images/portfolio-aurora-2.jpg",
    logo: "/images/clients/cyos.png",
    logoStyle: "full-bleed",
    client: "CYOS — Create Your Own Style",
    industry: "Lifestyle & Fashion / E-commerce",
    year: "2026",
    services: ["Website Design", "Meta Ads", "Pixel & Conversion Tracking"],
    serviceSlug: "web-development",
    overviewTitle: "Custom lifestyle storefront design & performance Meta Ads",
    overviewText: [
      "CYOS (Create Your Own Style) is a modern lifestyle platform built around personal expression and curated fashion. Cynlex Digital designed their conversion-focused website experience from the ground up and launched targeted Meta Ads campaigns with full Pixel & CAPI tracking to drive consistent daily orders and brand growth.",
    ],
    gallery: [
      {
        src: "/images/portfolio-aurora-2.jpg",
        alt: "CYOS lifestyle platform website design",
        caption: "Custom lifestyle e-commerce & Meta Ads",
      },
    ],
    credits: [
      { role: "Project Lead & Meta Ads", name: "MD. Fazle Rabby" },
      { role: "Website Design & Dev", name: "Najmul Hossain" },
    ],
    results: [
      { label: "Scope", value: "Web Design + Meta Ads" },
      { label: "Platform", value: "Custom Lifestyle Store" },
    ],
    ctaTitle: "Want website design & Meta Ads that scale?",
    isNew: true,
  },
];

export function getPortfolioBySlug(slug: string): PortfolioDetail | undefined {
  return portfolioDetails.find((p) => p.slug === slug);
}

/**
 * Single source of truth connecting Portfolio projects -> Case Study routes.
 * Returns "/case-studies/<slug>" ONLY if this brand has its own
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
