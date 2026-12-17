export interface SubService {
  title: string;
  desc: string;
  image?: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  desc: string;
  duration: string;
}

export interface FAQItem {
  q: string;
  a: string;
}

export interface WorkCard {
  title: string;
  cat: string;
  image: string;
  href: string;
}

export interface PricingModel {
  name: string;
  starting: string;
  bestFor: string;
  desc: string;
}

export interface ServiceDetail {
  slug: string;
  no: string;
  name: string;
  tagline: string;
  heroTitle: string;
  heroOutcome: string;
  heroImage: string;
  bestFor: string[];
  problemTitle: string;
  problemImage?: string;
  problemPoints: string[];
  includedTitle: string;
  subServices: SubService[];
  notSureText?: string;
  processTitle: string;
  processImage?: string;
  processSteps: ProcessStep[];
  deliverablesTitle: string;
  deliverablesScope: string;
  deliverablesStarting: string;
  pricingModels: PricingModel[];
  caseStudyMetric: string;
  caseStudyImage?: string;
  caseStudyQuote: string;
  caseStudyAuthor: string;
  caseStudySlug: string;
  relatedWork: WorkCard[];
  faqTitle: string;
  faqs: FAQItem[];
  relatedServices: { slug: string; name: string; no: string }[];
}

export const serviceDetails: ServiceDetail[] = [
  {
    slug: "web-development",
    no: "01",
    name: "Website Development",
    tagline: "Fast, mobile-first websites engineered for conversion",
    heroTitle: "Beautiful websites that turn visitors into customers.",
    heroOutcome:
      "Custom-built, mobile-first websites with modern tech (Next.js, React) optimized for Bangladesh's mobile-first audience. E-commerce with bKash/Nagad integration available.",
    heroImage: "/images/svc-web-development.jpg",
    bestFor: [
      "E-commerce stores needing bKash/Nagad",
      "Service businesses wanting leads",
      "Corporate sites that need credibility",
    ],
    problemTitle: "Your website isn't pulling its weight",
    problemPoints: [
      "Slow load times on mobile (where 80%+ of Bangladesh browses) kill your conversion rate",
      "Outdated design makes your business look smaller than it actually is",
      "No payment gateway integration means lost sales from bKash/Nagad users",
      "You can't update content yourself — every change requires a developer",
      "Poor SEO foundations mean Google can't find you even when customers search",
    ],
    includedTitle: "What our web development includes",
    subServices: [
      { title: "Custom Web Design", desc: "Pixel-perfect, brand-aligned design that makes your business look world-class." },
      { title: "Frontend Development", desc: "Built with Next.js, React, and modern TypeScript for speed and maintainability." },
      { title: "E-commerce Integration", desc: "bKash, Nagad, SSL Commerz, and international gateways (Stripe, PayPal) wired up." },
      { title: "CMS Integration", desc: "WordPress, Sanity, or Strapi — your team can update content without a developer." },
      { title: "Performance Optimization", desc: "90+ Lighthouse scores, sub-2s load times, optimized for slow mobile connections." },
      { title: "SEO Foundations", desc: "Technical SEO baked in — schema markup, sitemaps, fast indexing, semantic HTML." },
    ],
    processTitle: "How we build your website",
    processSteps: [
      { step: "01", title: "Discovery & Audit", desc: "Deep-dive into your business, audience, and competitors. Audit current site if exists.", duration: "Week 1" },
      { step: "02", title: "Design & Wireframe", desc: "Wireframes, then high-fidelity Figma design — you approve before any code is written.", duration: "Week 2" },
      { step: "03", title: "Develop & Integrate", desc: "Build with modern tech, integrate payments, set up CMS, mobile-responsive testing.", duration: "Week 3–4" },
      { step: "04", title: "Launch & Optimize", desc: "Deploy to production, monitor performance, train your team on CMS, 30-day support.", duration: "Week 5" },
    ],
    deliverablesTitle: "Engagement & pricing models",
    deliverablesScope:
      "Full custom website: design, frontend, backend, payment integration, CMS, deployment, and 30-day post-launch support.",
    deliverablesStarting: "Starting from ৳45,000",
    pricingModels: [
      {
        name: "Fixed-Scope Project",
        starting: "৳45,000",
        bestFor: "New websites, redesigns, landing pages",
        desc: "Clear deliverables, locked timeline, milestone reviews, full source code ownership on handoff.",
      },
      {
        name: "E-commerce Build",
        starting: "৳85,000",
        bestFor: "Online stores with bKash/Nagad integration",
        desc: "Full e-commerce: product catalog, cart, checkout, payment gateway, order management, analytics.",
      },
      {
        name: "Monthly Retainer",
        starting: "৳15,000/month",
        bestFor: "Ongoing updates, security, new features",
        desc: "Dedicated developer hours, security patches, performance monitoring, priority support.",
      },
    ],
    caseStudyMetric: "40%+ sales increase",
    caseStudyQuote:
      "We redesigned their entire website from scratch — and the results spoke for themselves. BD71 Pet Shop saw a 40%+ increase in sales within months of launching.",
    caseStudyAuthor: "Cynlex Team — BD71 Pet Shop Project",
    caseStudySlug: "bd71-pet-shop",
    relatedWork: [
      { title: "BD71 Pet Shop", cat: "Web Development · 40%+ sales", image: "/images/portfolio-bd71-pet-shop.jpg", href: "/portfolio/bd71-pet-shop" },
      { title: "BD71Shop", cat: "Web Development · WordPress build", image: "/images/portfolio-bd71shop.jpg", href: "/portfolio/bd71shop" },
      { title: "CYOS", cat: "Website Design + Meta Ads", image: "/images/clients/cyos.png", href: "/portfolio/cyos" },
      { title: "Zaara's Beauty Lounge", cat: "Web Development + SEO", image: "/images/portfolio-zaara-beauty.jpg", href: "/portfolio/zaara-beauty-lounge" },
    ],
    faqTitle: "Frequently asked questions",
    faqs: [
      { q: "Do you build with WordPress or custom code?", a: "Both. For e-commerce and content-heavy sites we recommend WordPress with custom themes. For performance-critical sites we build with Next.js + React + TypeScript. We'll recommend the right stack based on your needs." },
      { q: "Can you integrate bKash and Nagad?", a: "Yes. We have working integrations with bKash, Nagad, SSL Commerz, and international gateways like Stripe and PayPal. We've deployed these for multiple Bangladeshi e-commerce stores." },
      { q: "How long does a website take to build?", a: "Landing pages: 1–2 weeks. Standard business websites: 4–5 weeks. E-commerce stores: 6–8 weeks. Complex web applications: 8–12 weeks. We'll give you an exact timeline after the discovery call." },
      { q: "Will my site work well on mobile?", a: "Absolutely. 80%+ of Bangladeshi users browse on mobile, so we build mobile-first. Every site is tested on real devices across screen sizes, with focus on slow 3G performance." },
      { q: "Can I update content myself?", a: "Yes. We integrate a CMS (WordPress, Sanity, or Strapi) so your team can update text, images, products, and blog posts without touching code. We provide training videos in Bengali and English." },
      { q: "Do you offer post-launch support?", a: "Every project includes 30 days of free post-launch support. After that, you can move to a monthly retainer for ongoing updates, security patches, and priority support." },
    ],
    relatedServices: [
      { slug: "meta-ads", name: "Meta Ads", no: "02" },
      { slug: "google-ads", name: "Google Ads", no: "03" },
      { slug: "seo", name: "Search Engine Optimization", no: "04" },
    ],
  },

  {
    slug: "meta-ads",
    no: "02",
    name: "Meta Ads",
    tagline: "Facebook & Instagram ads that drive qualified leads",
    heroTitle: "Meta ads engineered for Bangladeshi buyers.",
    heroOutcome:
      "Facebook & Instagram ad campaigns with detailed audience targeting, scroll-stopping creatives, and continuous optimization. We help Bangladeshi businesses from Dhaka to Chittagong turn ad spend into revenue.",
    heroImage: "/images/svc-meta-ads.jpg",
    bestFor: [
      "E-commerce brands scaling ROAS",
      "Local service businesses",
      "DTC brands targeting Bangladeshi audiences",
    ],
    problemTitle: "Why your Meta ads aren't profitable",
    problemPoints: [
      "Ad spend rises every month while conversions stay flat — no clear return",
      "Boosted posts and random creatives don't qualify buyers — just burn money",
      "You're targeting 'interests' instead of intent-based custom audiences",
      "No pixel tracking means you can't retarget warm leads or measure ROAS",
      "Creative fatigue kills performance — your ads stop converting after 7 days",
    ],
    includedTitle: "What our Meta Ads management includes",
    subServices: [
      { title: "Account Audit & Setup", desc: "Full audit of your ad account, pixel installation, conversion tracking, and audience research." },
      { title: "Creative Production", desc: "Scroll-stopping ad creatives — static, video, and Reels — built specifically for Bangladeshi audiences." },
      { title: "Audience Targeting", desc: "Custom audiences, lookalikes, interest stacks, and retargeting sequences tuned to your buyer journey." },
      { title: "Campaign Management", desc: "Daily monitoring, bid optimization, A/B testing of hooks and offers, scaling what works." },
      { title: "Conversion Tracking", desc: "Server-side pixel, Conversions API, and CRM pipeline sync so you know exact ROAS." },
      { title: "Reporting & Analytics", desc: "Weekly performance reports with revenue attribution, not just impressions and clicks." },
    ],
    processTitle: "How we run your Meta Ads",
    processSteps: [
      { step: "01", title: "Audit & Strategy", desc: "Audit existing account, study your audience, study competitors, design campaign structure.", duration: "Week 1" },
      { step: "02", title: "Creative Production", desc: "Produce 6–12 ad creatives (video + static), write hooks and copy, A/B test angles.", duration: "Week 2" },
      { step: "03", title: "Launch & Optimize", desc: "Launch campaigns, monitor daily, kill losers, scale winners, refresh creatives weekly.", duration: "Week 3+" },
      { step: "04", title: "Scale & Report", desc: "Scale winning campaigns, expand audiences, deliver weekly revenue reports and monthly deep-dives.", duration: "Ongoing" },
    ],
    deliverablesTitle: "Engagement & pricing models",
    deliverablesScope:
      "Full Meta Ads management: account setup, creative production, campaign management, conversion tracking, and weekly reporting. Minimum 3-month engagement.",
    deliverablesStarting: "Starting from ৳25,000/month",
    pricingModels: [
      {
        name: "Starter — Local Business",
        starting: "৳25,000/month + ad spend",
        bestFor: "Service businesses, local shops",
        desc: "Up to ৳50,000/month ad spend. 4 active campaigns, weekly reporting, bi-weekly creative refresh.",
      },
      {
        name: "Growth — E-commerce",
        starting: "৳45,000/month + ad spend",
        bestFor: "E-commerce stores scaling ROAS",
        desc: "Up to ৳2,00,000/month ad spend. 8 active campaigns, daily monitoring, weekly creative refresh, dedicated account manager.",
      },
      {
        name: "Scale — High Volume",
        starting: "Custom quote",
        bestFor: "Brands spending ৳2L+/month on ads",
        desc: "Unlimited campaigns, full creative team, dedicated strategist, weekly strategy calls, server-side tracking.",
      },
    ],
    caseStudyMetric: "Ongoing monthly orders",
    caseStudyQuote:
      "We took over Zyro Fashion's Facebook Ads with detailed audience targeting and scroll-stopping creatives. The result: ongoing monthly orders driven by profitable ad spend.",
    caseStudyAuthor: "Cynlex Team — Zyro Fashion Project",
    caseStudySlug: "zyro-fashion",
    relatedWork: [
      { title: "Zyro Fashion", cat: "Meta Ads · Monthly orders", image: "/images/portfolio-zyro-fashion.jpg", href: "/portfolio/zyro-fashion" },
      { title: "CYOS", cat: "Website Design + Meta Ads", image: "/images/clients/cyos.png", href: "/portfolio/cyos" },
      { title: "Shoe Brand", cat: "Meta Ads · E-commerce", image: "/images/portfolio-shoe-brand.jpg", href: "/portfolio/shoe-brand" },
      { title: "SlimZenbd", cat: "Meta Ads · Health & Wellness", image: "/images/portfolio-slimzenbd.jpg", href: "/portfolio/slimzenbd" },
    ],
    faqTitle: "Frequently asked questions",
    faqs: [
      { q: "What ad spend do you require to start?", a: "We recommend a minimum of ৳15,000/month in ad spend for Meta Ads. Below that, organic channels (SEO, content) are more cost-effective. We'll tell you honestly which channels make sense for your budget." },
      { q: "Do you produce the ad creatives?", a: "Yes. We have an in-house creative team that produces static images, video ads, and Reels in Bengali and English. Creative is included in your monthly fee — no extra charge." },
      { q: "How soon will I see results?", a: "Most clients see meaningful results (qualified leads or sales) within 2–4 weeks. Profitable scaling usually happens in months 2–3 as we optimize audiences and creatives." },
      { q: "Can you run Instagram ads separately from Facebook?", a: "Yes. We can run Facebook-only, Instagram-only, or combined campaigns based on where your audience is. For Bangladeshi businesses, Facebook usually has the largest reach." },
      { q: "How do you report on performance?", a: "Weekly performance reports with ROAS, CPA, revenue attributed, creative performance, and audience insights. You also get a live dashboard (Looker Studio) so you can check numbers anytime." },
      { q: "Can you help with Messenger marketing?", a: "Yes. We set up Messenger auto-responders, lead capture flows, and retargeting sequences through Facebook Messenger. This is especially effective for Bangladeshi e-commerce." },
    ],
    relatedServices: [
      { slug: "web-development", name: "Website Development", no: "01" },
      { slug: "google-ads", name: "Google Ads", no: "03" },
      { slug: "seo", name: "Search Engine Optimization", no: "04" },
    ],
  },

  {
    slug: "google-ads",
    no: "03",
    name: "Google Ads",
    tagline: "Capture high-intent buyers searching for you",
    heroTitle: "Google ads that capture buyers at the moment of intent.",
    heroOutcome:
      "Search, Display, YouTube, and Performance Max campaigns optimized strictly for revenue. We capture Bangladeshi buyers actively searching for your services and turn clicks into qualified leads.",
    heroImage: "/images/svc-google-ads.jpg",
    bestFor: [
      "Service businesses with high-intent keywords",
      "B2B companies targeting decision-makers",
      "E-commerce with product-specific searches",
    ],
    problemTitle: "Why your Google Ads waste money",
    problemPoints: [
      "You're paying for broad match keywords that bring irrelevant traffic",
      "No negative keyword list means you're wasting spend on 'free' and 'cheap' searches",
      "Landing pages don't match ad copy — Quality Score tanks, CPC rises",
      "No conversion tracking means you can't tell which campaigns are actually profitable",
      "You're not using Performance Max or smart bidding — missing 30%+ efficiency gains",
    ],
    includedTitle: "What our Google Ads management includes",
    subServices: [
      { title: "Account Audit & Restructure", desc: "Full audit, account restructuring, campaign architecture, and conversion tracking setup." },
      { title: "Keyword Research", desc: "High-intent keyword mapping, negative keyword lists, and match-type strategy for your niche." },
      { title: "Search Campaigns", desc: "Search ads with hyper-relevant ad copy, sitelink extensions, and landing page alignment." },
      { title: "Performance Max", desc: "Google's AI-driven campaigns across Search, Display, YouTube, Discover, and Gmail — fully optimized." },
      { title: "YouTube & Display", desc: "Brand awareness and retargeting across YouTube and Display network for Bangladeshi audiences." },
      { title: "Conversion Tracking", desc: "Server-side tracking, GA4 integration, and CRM sync so you know exact cost per acquisition." },
    ],
    processTitle: "How we run your Google Ads",
    processSteps: [
      { step: "01", title: "Audit & Research", desc: "Audit existing account, research keywords, study competitors, identify quick wins.", duration: "Week 1" },
      { step: "02", title: "Setup & Launch", desc: "Restructure account, build campaigns, install conversion tracking, write ad copy.", duration: "Week 2" },
      { step: "03", title: "Optimize & Test", desc: "Daily monitoring, A/B test ad copy, expand negative keywords, tune smart bidding.", duration: "Week 3+" },
      { step: "04", title: "Scale & Report", desc: "Scale winning campaigns, expand to new keyword verticals, deliver weekly revenue reports.", duration: "Ongoing" },
    ],
    deliverablesTitle: "Engagement & pricing models",
    deliverablesScope:
      "Full Google Ads management: account audit, campaign setup, conversion tracking, daily optimization, and weekly reporting. Minimum 3-month engagement.",
    deliverablesStarting: "Starting from ৳30,000/month",
    pricingModels: [
      {
        name: "Starter — Search Only",
        starting: "৳30,000/month + ad spend",
        bestFor: "Local service businesses",
        desc: "Up to ৳50,000/month ad spend. Search campaigns only, weekly reporting, bi-weekly optimization.",
      },
      {
        name: "Growth — Multi-Channel",
        starting: "৳50,000/month + ad spend",
        bestFor: "E-commerce & B2B scaling",
        desc: "Up to ৳2,00,000/month ad spend. Search + PMax + YouTube, daily monitoring, weekly creative refresh.",
      },
      {
        name: "Scale — Full Funnel",
        starting: "Custom quote",
        bestFor: "Brands spending ৳2L+/month",
        desc: "All channels, full creative team, dedicated strategist, weekly strategy calls, GA4 + CRM integration.",
      },
    ],
    caseStudyMetric: "32,000+ organic customers",
    caseStudyQuote:
      "Our Google Ads + SEO combination drove 32,000+ organic customers to BD71Shop in 16 months. Search intent is the highest-converting traffic you can buy.",
    caseStudyAuthor: "Cynlex Team — BD71Shop Project",
    caseStudySlug: "bd71shop",
    relatedWork: [
      { title: "BD71Shop", cat: "Google Ads · 32K+ customers", image: "/images/portfolio-bd71shop.jpg", href: "/portfolio/bd71shop" },
      { title: "Dailyneed", cat: "Google Ads + Marketing", image: "/images/portfolio-dailyneed.jpg", href: "/portfolio/dailyneed" },
      { title: "Zaara's Beauty Lounge", cat: "Google Ads + SEO", image: "/images/portfolio-zaara-beauty.jpg", href: "/portfolio/zaara-beauty-lounge" },
    ],
    faqTitle: "Frequently asked questions",
    faqs: [
      { q: "What ad spend do you require to start?", a: "We recommend a minimum of ৳20,000/month in ad spend for Google Ads. Search campaigns can be profitable at lower budgets; PMax and YouTube need higher budgets to scale." },
      { q: "Do you handle the ad copy?", a: "Yes. We write all ad copy, sitelink extensions, call extensions, and structured snippets. Copy is A/B tested weekly to find what converts best for your audience." },
      { q: "How soon will I see results?", a: "Search campaigns can show qualified leads within 1–2 weeks. PMax and YouTube typically need 3–4 weeks to optimize. Meaningful scale happens in months 2–3." },
      { q: "Do you do Google Ads in Bengali?", a: "Yes. We write and run ads in both Bengali and English based on your target audience. For Bangladeshi local businesses, Bengali ad copy often outperforms English." },
      { q: "Can you track phone calls and WhatsApp leads?", a: "Yes. We set up Google's call tracking, WhatsApp click tracking, and form-fill tracking so every conversion is attributed. You'll know exactly which campaigns drive phone calls vs. form leads." },
      { q: "How do you report on performance?", a: "Weekly reports with cost per acquisition, conversion rate, ROAS, and revenue attributed. You get a live Looker Studio dashboard and monthly deep-dive call." },
    ],
    relatedServices: [
      { slug: "web-development", name: "Website Development", no: "01" },
      { slug: "meta-ads", name: "Meta Ads", no: "02" },
      { slug: "seo", name: "Search Engine Optimization", no: "04" },
    ],
  },

  {
    slug: "seo",
    no: "04",
    name: "Search Engine Optimization",
    tagline: "Rank higher on Google with data-driven SEO",
    heroTitle: "SEO that compounds organic demand for years.",
    heroOutcome:
      "Technical SEO, content optimization, and local SEO that put your business where Bangladeshi customers are searching. 53% of website traffic comes from organic search — we help you capture your share.",
    heroImage: "/images/svc-seo.jpg",
    bestFor: [
      "Local businesses wanting Google Maps visibility",
      "E-commerce targeting product searches",
      "Service businesses targeting intent keywords",
    ],
    problemTitle: "Why your SEO isn't working",
    problemPoints: [
      "Your site is technically broken — Google can't crawl or index your pages properly",
      "You're targeting broad keywords with high competition instead of long-tail intent",
      "No content strategy means you publish random blog posts that never rank",
      "Local SEO (Google Business Profile) is unoptimized — you don't show in Maps results",
      "No backlink strategy means your domain authority stays low and competitors outrank you",
    ],
    includedTitle: "What our SEO includes",
    subServices: [
      { title: "Technical SEO Audit", desc: "Full crawl, index, and Core Web Vitals audit. Fix what's blocking Google from ranking you." },
      { title: "Keyword Research", desc: "High-intent keyword mapping for your Bangladeshi audience — commercial, informational, and local." },
      { title: "Content Optimization", desc: "Optimize existing pages, write new SEO content, and build topical authority clusters." },
      { title: "Local SEO", desc: "Google Business Profile optimization, local citations, review strategy, and Maps ranking for Dhaka/Chittagong." },
      { title: "Link Building", desc: "Earn high-quality backlinks from Bangladeshi and international sites in your niche — no spam." },
      { title: "AI Search Optimization (GEO)", desc: "Get cited by ChatGPT, Perplexity, and Google AI Overviews with structured data and answer-first content." },
    ],
    processTitle: "How we run your SEO",
    processSteps: [
      { step: "01", title: "Technical Audit", desc: "Full crawl, index, and Core Web Vitals audit. Fix what's blocking Google from ranking you.", duration: "Week 1" },
      { step: "02", title: "Keyword & Content Strategy", desc: "Map high-intent keywords, plan content clusters, and identify quick-win pages.", duration: "Week 2" },
      { step: "03", title: "Execute & Optimize", desc: "Fix technical issues, optimize existing pages, publish new content, build local citations.", duration: "Month 2+" },
      { step: "04", title: "Build Authority", desc: "Earn backlinks, expand content clusters, monitor rankings, scale what's working.", duration: "Ongoing" },
    ],
    deliverablesTitle: "Engagement & pricing models",
    deliverablesScope:
      "Full SEO management: technical audit, content optimization, local SEO, link building, and monthly reporting. Minimum 6-month engagement (SEO compounds over time).",
    deliverablesStarting: "Starting from ৳20,000/month",
    pricingModels: [
      {
        name: "Local Business SEO",
        starting: "৳20,000/month",
        bestFor: "Service businesses targeting local searches",
        desc: "GBP optimization, local citations, 4 SEO content pieces/month, monthly reporting. Best for Dhaka-based service businesses.",
      },
      {
        name: "E-commerce SEO",
        starting: "৳35,000/month",
        bestFor: "Online stores targeting product searches",
        desc: "Product page optimization, category page SEO, 8 content pieces/month, technical fixes, monthly reporting.",
      },
      {
        name: "Enterprise SEO",
        starting: "Custom quote",
        bestFor: "Multi-location or competitive niches",
        desc: "Full technical + content + link building, dedicated strategist, weekly reporting, multi-location SEO, AI Search (GEO) optimization.",
      },
    ],
    caseStudyMetric: "32,000+ organic customers in 16 months",
    caseStudyQuote:
      "After their website launched, BD71Shop partnered with Cynlex for long-term SEO and web maintenance. In just 16 months, we brought them over 32,000 organic customers — turning search traffic into consistent revenue.",
    caseStudyAuthor: "Cynlex Team — BD71Shop SEO Case Study",
    caseStudySlug: "bd71shop-seo",
    relatedWork: [
      { title: "BD71Shop", cat: "SEO · 32K+ organic customers", image: "/images/portfolio-bd71shop.jpg", href: "/portfolio/bd71shop" },
      { title: "BD71 Pet Shop", cat: "SEO + Web Development", image: "/images/portfolio-bd71-pet-shop.jpg", href: "/portfolio/bd71-pet-shop" },
      { title: "Zaara's Beauty Lounge", cat: "SEO + Web Dev", image: "/images/portfolio-zaara-beauty.jpg", href: "/portfolio/zaara-beauty-lounge" },
    ],
    faqTitle: "Frequently asked questions",
    faqs: [
      { q: "How long does SEO take to show results?", a: "Technical fixes can show results in 2–4 weeks. Content optimization shows results in 2–3 months. Authority building (links, content clusters) compounds over 6–12 months. We set realistic expectations in our strategy document." },
      { q: "Do you do SEO in Bengali?", a: "Yes. We optimize for both English and Bengali search queries. For Bangladeshi local businesses, Bengali SEO often has less competition and higher conversion rates." },
      { q: "Can you guarantee #1 ranking?", a: "No reputable SEO agency can guarantee #1 ranking — Google's algorithm has 200+ factors. We can guarantee transparent execution, regular reporting, and measurable improvements in rankings, traffic, and conversions." },
      { q: "Do you write the content?", a: "Yes. We have in-house content writers who produce SEO-optimized content in Bengali and English. Content is included in your monthly fee — typically 4–8 pieces per month depending on plan." },
      { q: "Do you do local SEO for Google Maps?", a: "Yes. We optimize your Google Business Profile, build local citations (Yellow Pages Bangladesh, local directories), manage reviews, and improve your Maps ranking for Dhaka, Chittagong, and other cities." },
      { q: "What is AI Search Optimization (GEO)?", a: "Generative Engine Optimization — getting your brand cited by ChatGPT, Perplexity, and Google AI Overviews. We use structured data, answer-first content, and entity clarity to make AI engines cite you as the source." },
    ],
    relatedServices: [
      { slug: "web-development", name: "Website Development", no: "01" },
      { slug: "meta-ads", name: "Meta Ads", no: "02" },
      { slug: "google-ads", name: "Google Ads", no: "03" },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return serviceDetails.find((s) => s.slug === slug);
}
