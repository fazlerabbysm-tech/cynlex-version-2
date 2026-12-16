"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, TrendingUp, X } from "lucide-react";

export interface WebTechPlatform {
  id: string;
  name: string;
  category: string;
  tagline: string;
  whatWeBuild: string;
  leadAdvantage: string;
  bestFor: string;
  highlights: string[];
  accent: string;
  renderIcon: () => React.ReactNode;
}

const webPlatforms: WebTechPlatform[] = [
  {
    id: "wordpress",
    name: "WordPress",
    category: "CMS & Business Websites",
    tagline: "Flexible, SEO-ready websites your team can edit effortlessly.",
    whatWeBuild:
      "Custom-designed business websites, corporate portals, blogs, and WooCommerce stores integrated with bKash, Nagad, SSL Commerz, and Stripe.",
    leadAdvantage:
      "Rapid landing-page updates, RankMath/Yoast SEO structure, and instant WhatsApp + CRM lead forms.",
    bestFor: "Service businesses, BD & global e-commerce, content-driven brands",
    highlights: ["Custom Themes", "Easy CMS Editing", "SEO-Ready Architecture"],
    accent: "#21759B",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <circle cx="16" cy="16" r="13" stroke="#21759B" strokeWidth="2.2" />
        <path
          d="M7.8 11.8H11.5L13.7 19.3L16 12.2L18.4 19.3L20.5 12.3C21.1 13.7 21.2 15.1 20.6 16.9L18.4 23.2L16 16.4L13.6 23.2L9.3 11.8"
          stroke="#21759B"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "shopify",
    name: "Shopify",
    category: "Global & DTC E-Commerce",
    tagline: "High-converting online stores engineered to scale paid ad ROAS.",
    whatWeBuild:
      "Custom Shopify 2.0 storefronts, conversion-tuned product pages, bundle & upsell funnels, international Stripe/PayPal checkout, and Meta CAPI sync.",
    leadAdvantage:
      "Frictionless 1-page mobile checkout built to reduce cart abandonment and maximize ad return.",
    bestFor: "Fashion, beauty, lifestyle & DTC brands selling locally or worldwide",
    highlights: ["Shopify 2.0 Custom UI", "Upsell & Bundle Funnels", "Pixel + CAPI Ready"],
    accent: "#95BF47",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <path d="M23.5 9.2L25.5 25.8L16 28.2L6.5 25.2L8.6 9.2H23.5Z" fill="#95BF47" />
        <path
          d="M12.2 10.5V8.3C12.2 6.2 13.9 4.5 16 4.5C18.1 4.5 19.8 6.2 19.8 8.3V10.5"
          stroke="#5E8E3E"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M18.3 14.4C17.6 13.9 16.7 13.7 15.9 13.9C14.7 14.2 14.3 15.2 15.1 16C15.9 16.8 18.2 17.2 18.2 19.4C18.2 21.2 16.8 22.3 15 22.3C13.8 22.3 12.8 21.8 12.2 21.2"
          stroke="#FFFFFF"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "wix",
    name: "Wix & Wix Studio",
    category: "Rapid Visual Launch",
    tagline: "Polished, fast-turnaround sites with intuitive drag-and-drop control.",
    whatWeBuild:
      "Modern Wix & Wix Studio websites for consultants, clinics, agencies, portfolios, and service businesses that want fast launch and easy self-edits.",
    leadAdvantage:
      "Built-in appointment booking, lead capture forms, and quick campaign landing pages.",
    bestFor: "Consultants, local service providers, portfolios & rapid launches",
    highlights: ["Fast Turnaround", "Built-in Booking & Forms", "No-Code Self Updates"],
    accent: "#111111",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <path
          d="M3.5 11.5L6.8 21.5L10 13.8L13.2 21.5L16.5 11.5"
          stroke="#111111"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M20.2 14V21.5" stroke="#111111" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="20.2" cy="10.8" r="1.4" fill="#111111" />
        <path d="M23.8 14L29 21.5M29 14L23.8 21.5" stroke="#111111" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "nextjs",
    name: "Next.js",
    category: "High-Speed Custom Web",
    tagline: "Sub-second load speed, elite technical SEO & app-grade UX.",
    whatWeBuild:
      "Bespoke high-converting brand websites, headless e-commerce, lightning-fast ad landing pages, and scalable full-stack TypeScript web apps.",
    leadAdvantage:
      "90+ Lighthouse scores and instant page transitions that keep mobile ad clicks converting.",
    bestFor: "Growth brands, SaaS, high-traffic e-commerce & conversion funnels",
    highlights: ["Sub-2s Mobile Load", "Top-Tier SEO + GEO", "Full Source Ownership"],
    accent: "#0A0A0A",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <circle cx="16" cy="16" r="13.5" fill="#0A0A0A" />
        <path
          d="M11.5 21.5V10.5L22.8 24.4"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M20.5 10.5V18.2" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "react",
    name: "React",
    category: "Interactive Frontend & Apps",
    tagline: "Dynamic web apps, interactive funnels & modern UI systems.",
    whatWeBuild:
      "Custom single-page applications, interactive quote calculators, booking dashboards, client portals, and reusable component libraries.",
    leadAdvantage:
      "Multi-step interactive lead forms & calculators that boost prospect engagement and qualification.",
    bestFor: "Custom web apps, interactive sales tools & SaaS frontends",
    highlights: ["Interactive Funnels", "Custom Dashboards", "Smooth 60fps UI"],
    accent: "#06B6D4",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <circle cx="16" cy="16" r="2.4" fill="#06B6D4" />
        <ellipse cx="16" cy="16" rx="12" ry="4.8" stroke="#06B6D4" strokeWidth="1.7" />
        <ellipse cx="16" cy="16" rx="12" ry="4.8" transform="rotate(60 16 16)" stroke="#06B6D4" strokeWidth="1.7" />
        <ellipse cx="16" cy="16" rx="12" ry="4.8" transform="rotate(120 16 16)" stroke="#06B6D4" strokeWidth="1.7" />
      </svg>
    ),
  },
  {
    id: "nodejs",
    name: "Node.js",
    category: "Scalable Backend & APIs",
    tagline: "Fast APIs, payment webhooks & real-time lead automation.",
    whatWeBuild:
      "Custom REST & GraphQL backends, bKash/Nagad/SSL Commerz/Stripe webhook servers, CRM lead pipelines, and real-time SaaS APIs.",
    leadAdvantage:
      "Routes every website inquiry straight to WhatsApp, email, or CRM in seconds so no lead goes cold.",
    bestFor: "SaaS backends, API integrations & high-volume business platforms",
    highlights: ["Real-Time APIs", "Payment Webhooks", "CRM & WhatsApp Sync"],
    accent: "#3C873A",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <path
          d="M16 3.5L27 9.8V22.2L16 28.5L5 22.2V9.8L16 3.5Z"
          fill="#3C873A"
        />
        <path
          d="M12.2 20V12L19.8 20V12"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "laravel",
    name: "Laravel",
    category: "Enterprise PHP & Portals",
    tagline: "Rock-solid custom business platforms, ERPs & marketplaces.",
    whatWeBuild:
      "Multi-vendor marketplaces, custom e-commerce systems, booking & inventory portals, role-based admin panels, and secure enterprise web apps.",
    leadAdvantage:
      "Tailored lead/order pipelines, automated invoicing, and battle-tested security for growing operations.",
    bestFor: "Marketplaces, custom business portals & complex web applications",
    highlights: ["Custom Admin Panels", "Multi-Vendor Ready", "Enterprise Security"],
    accent: "#FF2D20",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <path
          d="M5.5 8.5L11.2 5.2L16.8 8.5V16.5L22.4 13.2L27.5 16.2V22.5L16.8 28.5L5.5 22V8.5Z"
          stroke="#FF2D20"
          strokeWidth="2.1"
          strokeLinejoin="round"
          fill="#FF2D20"
          fillOpacity="0.1"
        />
        <path
          d="M11.2 11.5V21.5L16.8 24.8M16.8 16.5L22.4 19.8"
          stroke="#FF2D20"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "woocommerce",
    name: "WooCommerce",
    category: "BD & Global E-Commerce",
    tagline: "Complete online stores with bKash, Nagad, SSL Commerz & COD.",
    whatWeBuild:
      "Custom WooCommerce storefronts tuned for mobile checkout speed, Steadfast/Pathao courier hooks, bKash/Nagad/SSL Commerz & international gateways.",
    leadAdvantage:
      "Streamlined 3-step checkout & Messenger/WhatsApp order capture engineered for Bangladeshi shoppers.",
    bestFor: "Bangladeshi e-commerce stores & multi-product retail brands",
    highlights: ["bKash / Nagad / COD", "Courier Integration", "Fast Mobile Checkout"],
    accent: "#7F54B3",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <rect x="3" y="7" width="26" height="16" rx="4.5" fill="#7F54B3" />
        <path d="M19 23L22.5 26.8L22.2 23" fill="#7F54B3" />
        <text
          x="16"
          y="18.2"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="9"
          fontWeight="800"
          fontFamily="sans-serif"
        >
          WOO
        </text>
      </svg>
    ),
  },
  {
    id: "typescript",
    name: "TypeScript",
    category: "Reliable Clean Code",
    tagline: "Type-safe, maintainable engineering that scales cleanly.",
    whatWeBuild:
      "Zero-crash frontends, scalable Next.js/Node.js applications, and clean codebases your future in-house engineers will love working on.",
    leadAdvantage:
      "Reliable forms, checkouts, and tracking scripts that never silently break during high-spend ad campaigns.",
    bestFor: "Custom web platforms, SaaS products & long-term brand sites",
    highlights: ["Bug-Resistant Code", "Easy Future Scaling", "Clean Architecture"],
    accent: "#3178C6",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <rect x="4" y="4" width="24" height="24" rx="5" fill="#3178C6" />
        <text
          x="17.5"
          y="22.5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="12"
          fontWeight="800"
          fontFamily="sans-serif"
        >
          TS
        </text>
      </svg>
    ),
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    category: "Pixel-Perfect Design",
    tagline: "Bespoke, ultra-lightweight responsive UI for every screen size.",
    whatWeBuild:
      "Custom mobile-first design systems, crisp animations, and ethical redesigns/clones with zero heavy CSS bloat.",
    leadAdvantage:
      "Tiny CSS bundles and razor-sharp visual hierarchy that build instant trust on mobile screens.",
    bestFor: "Modern brand sites, SaaS UI & ethical website redesigns",
    highlights: ["Mobile-First UI", "Zero CSS Bloat", "Brand-Matched Styling"],
    accent: "#38BDF8",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <path
          d="M16 9.5C12.7 9.5 10.6 11.1 9.8 14.4C11 12.8 12.4 12.2 14.1 12.6C15 12.8 15.7 13.5 16.4 14.2C17.6 15.4 19 16.8 22 16.8C25.3 16.8 27.4 15.2 28.2 11.9C27 13.5 25.6 14.1 23.9 13.7C23 13.5 22.3 12.8 21.6 12.1C20.4 10.9 19 9.5 16 9.5ZM9.8 17C6.5 17 4.4 18.6 3.6 21.9C4.8 20.3 6.2 19.7 7.9 20.1C8.8 20.3 9.5 21 10.2 21.7C11.4 22.9 12.8 24.3 15.8 24.3C19.1 24.3 21.2 22.7 22 19.4C20.8 21 19.4 21.6 17.7 21.2C16.8 21 16.1 20.3 15.4 19.6C14.2 18.4 12.8 17 9.8 17Z"
          fill="#38BDF8"
        />
      </svg>
    ),
  },
  {
    id: "figma",
    name: "Figma UI/UX",
    category: "Conversion Design",
    tagline: "Wireframes & high-fidelity designs approved before code begins.",
    whatWeBuild:
      "User-journey wireframes, conversion-focused landing page designs, ethical redesign concepts, and mobile-first UI prototypes.",
    leadAdvantage:
      "Every section is designed around buyer psychology, visual trust, and unmistakable CTA placement.",
    bestFor: "Custom builds, website redesigns & high-ticket service brands",
    highlights: ["Approved Before Coding", "Conversion UX Flows", "Mobile + Desktop Specs"],
    accent: "#A259FF",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <path d="M12.5 5H16V12H12.5C10.6 12 9 10.4 9 8.5C9 6.6 10.6 5 12.5 5Z" fill="#F24E1E" />
        <path d="M16 5H19.5C21.4 5 23 6.6 23 8.5C23 10.4 21.4 12 19.5 12H16V5Z" fill="#FF7262" />
        <path d="M16 12H19.5C21.4 12 23 13.6 23 15.5C23 17.4 21.4 19 19.5 19C17.6 19 16 17.4 16 15.5V12Z" fill="#1ABCFE" />
        <path d="M12.5 12H16V19H12.5C10.6 19 9 17.4 9 15.5C9 13.6 10.6 12 12.5 12Z" fill="#A259FF" />
        <path d="M12.5 19H16V22.5C16 24.4 14.4 26 12.5 26C10.6 26 9 24.4 9 22.5C9 20.6 10.6 19 12.5 19Z" fill="#0ACF83" />
      </svg>
    ),
  },
  {
    id: "stripe",
    name: "Stripe & Global Pay",
    category: "International Payments",
    tagline: "Seamless global card, subscription & multi-currency checkout.",
    whatWeBuild:
      "Stripe Checkout, PayPal, SaaS subscriptions, automated invoicing, and international e-commerce payment pipelines.",
    leadAdvantage:
      "Lets global clients pay you in USD, GBP, EUR & more in under 30 seconds with trusted checkout UI.",
    bestFor: "International agencies, SaaS platforms & global e-commerce",
    highlights: ["Cards & Apple/Google Pay", "Recurring Subscriptions", "Global Multi-Currency"],
    accent: "#635BFF",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <rect x="4" y="4" width="24" height="24" rx="6" fill="#635BFF" />
        <path
          d="M19.8 12.6C18.8 11.9 17.4 11.6 16.1 11.6C13.7 11.6 12.2 12.8 12.2 14.6C12.2 17.5 16.8 17 16.8 18.8C16.8 19.5 16.1 19.9 15 19.9C13.6 19.9 12.2 19.3 11.3 18.7V21.7C12.4 22.3 13.8 22.6 15.2 22.6C18 22.6 19.8 21.3 19.8 19.1C19.8 15.9 15.2 16.5 15.2 14.8C15.2 14.2 15.7 13.8 16.7 13.8C17.8 13.8 18.9 14.2 19.8 14.7V12.6Z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    id: "bd-pay",
    name: "bKash · Nagad · SSL",
    category: "Bangladesh Payments",
    tagline: "Frictionless local BD payments wired right into checkout.",
    whatWeBuild:
      "Verified bKash, Nagad, Rocket, SSL Commerz, and Cash-on-Delivery (COD) integrations with instant order confirmation.",
    leadAdvantage:
      "Eliminates manual inbox payment friction and dramatically lifts mobile checkout conversion in Bangladesh.",
    bestFor: "Bangladeshi e-commerce, courses, bookings & digital products",
    highlights: ["bKash & Nagad API", "SSL Commerz & COD", "Instant Order Sync"],
    accent: "#E2136E",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <rect x="4" y="4" width="24" height="24" rx="6" fill="#E2136E" />
        <path
          d="M10 10L16 14.5L22 10L18.5 19.5L13.5 22L10 10Z"
          fill="#FFFFFF"
          fillOpacity="0.95"
        />
        <path d="M16 14.5L18.5 19.5L13.5 22L16 14.5Z" fill="#F9A8D4" />
      </svg>
    ),
  },
  {
    id: "ethical-clone",
    name: "Ethical Cloning",
    category: "Redesign & Migration",
    tagline: "Rebuild proven layouts & migrate sites ethically with your brand.",
    whatWeBuild:
      "Faithful layout recreations, speed overhauls, and clean migrations (Wix/WordPress → Next.js or vice versa) using 100% original brand content.",
    leadAdvantage:
      "Start from proven high-converting layouts while upgrading mobile speed, SEO, and lead capture.",
    bestFor: "Brands upgrading slow websites or inspired by top global designs",
    highlights: ["100% Original Brand Assets", "Zero Rip/Bloat Code", "SEO-Safe Migration"],
    accent: "#A855F7",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <rect x="6" y="10" width="13" height="15" rx="3" stroke="#8B5CF6" strokeWidth="2.2" fill="#8B5CF6" fillOpacity="0.14" />
        <rect x="13" y="6" width="13" height="15" rx="3" stroke="#A855F7" strokeWidth="2.2" fill="#FFFFFF" />
        <path d="M17 13.5L19 15.5L22.5 11.5" stroke="#8B5CF6" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export default function WebDevSphere() {
  const stageRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [hovered, setHovered] = useState<WebTechPlatform | null>(null);
  const [selected, setSelected] = useState<WebTechPlatform | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const activeIdxRef = useRef(0);

  const stateRef = useRef({
    angle: -Math.PI * 0.15,
    speed: 0.0042,
    isHovering: false,
  });

  // Lock body scroll & close modal on Escape when popup is open
  useEffect(() => {
    if (!selected) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();
    const total = webPlatforms.length;

    const animate = (now: number) => {
      const dt = Math.min((now - lastTime) / 16.667, 2.5);
      lastTime = now;

      const s = stateRef.current;
      const stage = stageRef.current;

      if (stage && stage.clientWidth > 0) {
        const targetSpeed = s.isHovering ? 0.001 : 0.0042;
        const ease = 1 - Math.pow(0.94, dt);
        s.speed += (targetSpeed - s.speed) * ease;
        s.angle += s.speed * dt;

        const radius = stage.clientWidth * 0.5;
        let bestIdx = 0;
        let minCos = Infinity;

        for (let i = 0; i < total; i++) {
          const el = itemRefs.current[i];
          const theta = s.angle + (i / total) * Math.PI * 2;
          const cosT = Math.cos(theta);
          const sinT = Math.sin(theta);

          // Closest to 9 o'clock inline middle (theta = PI -> cos = -1)
          if (cosT < minCos) {
            minCos = cosT;
            bestIdx = i;
          }

          if (!el) continue;
          const x = cosT * radius;
          const y = sinT * radius;

          el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) translate(-50%, -50%)`;
        }

        if (bestIdx !== activeIdxRef.current) {
          activeIdxRef.current = bestIdx;
          setActiveIdx(bestIdx);
        }
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const openQuoteModal = () => {
    setSelected(null);
    window.dispatchEvent(new CustomEvent("open-contact-modal"));
  };

  const activePlatform = webPlatforms[activeIdx] ?? webPlatforms[0];

  return (
    <>
      {/* Auto-Rotating Orbital Tech Wheel:
          - Mobile (<lg): centered full circle below hero copy
          - Desktop (lg+): giant full-height half-circle anchored to the right edge of the hero */}
      <div className="relative flex items-center justify-center w-full lg:w-auto lg:h-full lg:pointer-events-none select-none mt-10 lg:mt-0">
        <div
          ref={stageRef}
          onMouseEnter={() => {
            stateRef.current.isHovering = true;
          }}
          onMouseLeave={() => {
            stateRef.current.isHovering = false;
            setHovered(null);
          }}
          className="pointer-events-auto relative w-[310px] h-[310px] sm:w-[420px] sm:h-[420px] lg:w-[780px] lg:h-[780px] xl:w-[920px] xl:h-[920px] 2xl:w-[1000px] 2xl:h-[1000px] lg:translate-x-[38%] xl:translate-x-[36%] flex items-center justify-center shrink-0"
          aria-label="Auto-rotating web development tech stack orbit — click any icon for details"
        >
          {/* Ambient Violet Glow behind the Orbital Core */}
          <div
            className="pointer-events-none absolute inset-[4%] rounded-full md:blur-[75px] opacity-80"
            style={{
              background:
                "radial-gradient(circle, rgba(202,122,255,0.4) 0%, rgba(125,83,195,0.22) 50%, rgba(23,0,52,0) 76%)",
            }}
          />

          {/* Outer Dashed Orbital Track where icons auto-rotate */}
          <div className="pointer-events-none absolute inset-0 rounded-full border-[1.5px] border-dashed border-[#CA7AFF]/45" />

          {/* Outer Translucent Violet Halo Disc (matching outer light disc in reference) */}
          <div
            className="pointer-events-none absolute inset-[9%] rounded-full border border-[#CA7AFF]/25"
            style={{
              background:
                "radial-gradient(circle, rgba(168,85,247,0.24) 0%, rgba(125,83,195,0.14) 65%, rgba(59,11,120,0.08) 100%)",
            }}
          />

          {/* Inner Solid/Gradient Glowing Core Circle — auto-displays the inline-middle icon */}
          <button
            type="button"
            onClick={() => setSelected(activePlatform)}
            className="absolute inset-[25%] rounded-full border border-[#FFE3FF]/30 shadow-[inset_0_0_60px_rgba(202,122,255,0.42),0_0_80px_rgba(168,85,247,0.38)] flex items-center justify-center cursor-pointer group focus:outline-none"
            style={{
              background:
                "radial-gradient(circle at 30% 30%, rgba(202,122,255,0.58) 0%, rgba(125,83,195,0.52) 48%, rgba(45,9,94,0.92) 100%)",
            }}
            aria-label={`View ${activePlatform.name} details`}
          >
            {/* Subtle glowing core ring */}
            <div className="pointer-events-none absolute inset-[13%] rounded-full border border-white/15" />

            {/* Auto-synced Centerpiece Icon & Label */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activePlatform.id}
                initial={{ opacity: 0, scale: 0.84 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.88 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 flex flex-col items-center justify-center text-center px-4 lg:-translate-x-[10%]"
              >
                <div className="h-16 w-16 sm:h-20 sm:w-20 lg:h-28 lg:w-28 xl:h-32 xl:w-32 rounded-3xl bg-[#FFFCFF] flex items-center justify-center shadow-[0_18px_45px_rgba(4,1,10,0.55),0_0_40px_rgba(202,122,255,0.55)] group-hover:scale-105 transition-transform duration-300">
                  <div className="scale-125 sm:scale-150 lg:scale-[2.1] xl:scale-[2.35]">
                    {activePlatform.renderIcon()}
                  </div>
                </div>
                <span className="mt-3 sm:mt-4 font-display font-bold text-sm sm:text-base lg:text-xl xl:text-2xl text-[#FFFCFF] drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
                  {activePlatform.name}
                </span>
                <span className="hidden sm:block mt-0.5 text-[11px] lg:text-xs font-medium text-[#FFE3FF]/80">
                  {activePlatform.category}
                </span>
              </motion.div>
            </AnimatePresence>
          </button>

          {/* 14 Clickable Real Tech Icons Orbiting Along the Dashed Ring */}
          {webPlatforms.map((platform, idx) => {
            const isMiddle = idx === activeIdx;
            const isHovered = hovered?.id === platform.id;

            return (
              <button
                key={platform.id}
                type="button"
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                onClick={() => setSelected(platform)}
                onMouseEnter={() => setHovered(platform)}
                onMouseLeave={() => setHovered((prev) => (prev?.id === platform.id ? null : prev))}
                className="absolute top-1/2 left-1/2 z-10 will-change-transform cursor-pointer focus:outline-none group"
                aria-label={`View ${platform.name} details`}
                title={platform.name}
              >
                <div
                  className={`h-14 w-14 sm:h-16 sm:w-16 lg:h-[82px] lg:w-[82px] xl:h-[92px] xl:w-[92px] rounded-full bg-[#FFFCFF] flex items-center justify-center transition-all duration-300 border ${
                    isHovered || isMiddle
                      ? "scale-115 border-[#CA7AFF] shadow-[0_0_36px_rgba(202,122,255,0.95),0_12px_32px_rgba(4,1,10,0.65)] ring-2 ring-[#CA7AFF]/65"
                      : "border-white/90 shadow-[0_10px_28px_rgba(4,1,10,0.6),0_0_20px_rgba(168,85,247,0.3)] group-hover:scale-110"
                  }`}
                >
                  <div className="scale-110 sm:scale-125 lg:scale-[1.45] xl:scale-[1.6]">
                    {platform.renderIcon()}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ============ CLICK-TO-OPEN PLATFORM DETAILS POPUP MODAL ============ */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {selected && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setSelected(null)}
                className="fixed inset-0 z-[220] bg-[#04010A]/85 md:backdrop-blur-xl flex items-center justify-center p-4 sm:p-6"
                role="dialog"
                aria-modal="true"
                aria-labelledby="tech-popup-title"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.93, y: 14 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: 10 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-lg rounded-3xl border border-[#CA7AFF]/45 bg-gradient-to-b from-[#1B0738]/98 via-[#0E0321]/98 to-[#060110]/99 p-6 sm:p-8 text-white shadow-[0_28px_90px_rgba(0,0,0,0.9),0_0_60px_rgba(168,85,247,0.3)] overflow-hidden"
                >
                  {/* Top specular rim */}
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFE3FF]/75 to-transparent" />

                  {/* Close button */}
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    aria-label="Close popup"
                    className="absolute top-5 right-5 h-9 w-9 rounded-full border border-[#CA7AFF]/35 bg-[#090216]/85 text-white/80 hover:text-white hover:border-[#DB84F9] hover:bg-[#A855F7]/25 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <X size={16} />
                  </button>

                  {/* Header: Orb Icon + Name + Category */}
                  <div className="flex items-center gap-4 pr-10">
                    <div className="h-14 w-14 rounded-2xl bg-[#FFFCFF] flex items-center justify-center shadow-[0_0_28px_rgba(202,122,255,0.45)] shrink-0">
                      <div className="scale-110">{selected.renderIcon()}</div>
                    </div>
                    <div>
                      <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#CA7AFF] block">
                        {selected.category}
                      </span>
                      <h3
                        id="tech-popup-title"
                        className="font-display font-bold text-2xl sm:text-[26px] text-[#FFFCFF] leading-tight mt-0.5"
                      >
                        {selected.name}
                      </h3>
                    </div>
                  </div>

                  {/* Tagline & What We Build */}
                  <p className="mt-5 text-base font-semibold text-[#FFE3FF] leading-snug">
                    {selected.tagline}
                  </p>
                  <p className="mt-2.5 text-sm sm:text-[15px] text-white/75 leading-relaxed">
                    {selected.whatWeBuild}
                  </p>

                  {/* Lead-Gen Edge Callout */}
                  <div className="mt-5 rounded-2xl bg-emerald-400/10 border border-emerald-400/30 px-4 py-3 flex items-start gap-2.5">
                    <TrendingUp size={16} className="text-emerald-300 shrink-0 mt-0.5" />
                    <p className="text-xs sm:text-sm text-emerald-100 leading-relaxed">
                      <strong className="font-semibold text-emerald-200">Lead-Gen Edge:</strong>{" "}
                      {selected.leadAdvantage}
                    </p>
                  </div>

                  {/* Key Highlights Pills */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {selected.highlights.map((h) => (
                      <span
                        key={h}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.06] border border-[#CA7AFF]/25 text-xs font-medium text-white/90"
                      >
                        <CheckCircle2 size={12} className="text-[#CA7AFF]" />
                        {h}
                      </span>
                    ))}
                  </div>

                  {/* Best For + CTA */}
                  <div className="mt-6 pt-5 border-t border-white/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs text-white/60 leading-relaxed">
                      <strong className="text-white/85 font-semibold">Best for:</strong>{" "}
                      {selected.bestFor}
                    </p>
                    <button
                      type="button"
                      onClick={openQuoteModal}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold violet-btn-primary cursor-pointer shrink-0"
                    >
                      <span>Get Quote</span>
                      <ArrowUpRight size={15} />
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
