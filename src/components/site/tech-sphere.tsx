"use client";

import { useEffect, useLayoutEffect, useRef } from "react";

interface PlatformItem {
  id: string;
  name: string;
  category: string;
  renderIcon: () => React.ReactNode;
}

const platforms: PlatformItem[] = [
  {
    id: "meta",
    name: "Meta Ads",
    category: "Paid Social",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <defs>
          <linearGradient id="metaG" x1="2" y1="8" x2="30" y2="24" gradientUnits="userSpaceOnUse">
            <stop stopColor="#0081FB" />
            <stop offset="0.5" stopColor="#0064E0" />
            <stop offset="1" stopColor="#8B5CF6" />
          </linearGradient>
        </defs>
        <path
          d="M5.4 22.3C3.5 22.3 2.5 20.6 2.5 18.2C2.5 13.8 5.4 9.5 8.8 9.5C11.1 9.5 12.8 11.1 15.1 14.5L16 15.9L16.9 14.5C19.2 11.1 20.9 9.5 23.2 9.5C26.6 9.5 29.5 13.8 29.5 18.2C29.5 20.6 28.5 22.3 26.6 22.3C24.5 22.3 23.1 20.8 21.1 17.5L18.4 13.1C17.4 11.5 16.7 10.9 16 10.9C15.3 10.9 14.6 11.5 13.6 13.1L10.9 17.5C8.9 20.8 7.5 22.3 5.4 22.3Z"
          stroke="url(#metaG)"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "facebook",
    name: "Facebook",
    category: "Meta Ads & Social",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <circle cx="16" cy="16" r="14" fill="#1877F2" />
        <path
          d="M21.2 20.6L21.9 16H17.6V13C17.6 11.7 18.2 10.5 20.2 10.5H22.2V6.6C22.2 6.6 20.4 6.3 18.6 6.3C14.9 6.3 12.6 8.5 12.6 12.5V16H8.6V20.6H12.6V30C13.7 30.2 14.8 30.3 16 30.3C16.5 30.3 17.1 30.2 17.6 30.1V20.6H21.2Z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    id: "instagram",
    name: "Instagram",
    category: "Reels & Ads",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <defs>
          <radialGradient id="igG" cx="30%" cy="107%" r="150%">
            <stop offset="0%" stopColor="#FDF497" />
            <stop offset="5%" stopColor="#FDF497" />
            <stop offset="45%" stopColor="#FD5949" />
            <stop offset="60%" stopColor="#D6249F" />
            <stop offset="90%" stopColor="#285AEB" />
          </radialGradient>
        </defs>
        <rect x="3" y="3" width="26" height="26" rx="7.5" fill="url(#igG)" />
        <rect x="8.5" y="8.5" width="15" height="15" rx="4.2" stroke="white" strokeWidth="2.1" />
        <circle cx="16" cy="16" r="3.5" stroke="white" strokeWidth="2.1" />
        <circle cx="20.6" cy="11.4" r="1.2" fill="white" />
      </svg>
    ),
  },
  {
    id: "google-ads",
    name: "Google Ads",
    category: "Search & PMax",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <path
          d="M12.2 5.4L4.4 21.8C3.6 23.5 4.3 25.5 6 26.3C7.7 27.1 9.7 26.4 10.5 24.7L18.3 8.3C19.1 6.6 18.4 4.6 16.7 3.8C15 3 13 3.7 12.2 5.4Z"
          fill="#FBBC04"
        />
        <path
          d="M19.8 5.4L27.6 21.8C28.4 23.5 27.7 25.5 26 26.3C24.3 27.1 22.3 26.4 21.5 24.7L13.7 8.3C12.9 6.6 13.6 4.6 15.3 3.8C17 3 19 3.7 19.8 5.4Z"
          fill="#4285F4"
        />
        <circle cx="7.6" cy="23.2" r="3.4" fill="#34A853" />
      </svg>
    ),
  },
  {
    id: "google-seo",
    name: "Google SEO",
    category: "Organic Ranking",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <path d="M28.6 16.3C28.6 15.4 28.5 14.5 28.4 13.6H16V18.7H23.1C22.8 20.3 21.9 21.7 20.5 22.6V25.9H24.7C27.2 23.6 28.6 20.3 28.6 16.3Z" fill="#4285F4" />
        <path d="M16 29.2C19.5 29.2 22.5 28 24.7 25.9L20.5 22.6C19.3 23.4 17.8 23.9 16 23.9C12.6 23.9 9.7 21.6 8.6 18.4H4.3V21.8C6.5 26.2 10.9 29.2 16 29.2Z" fill="#34A853" />
        <path d="M8.6 18.4C8.3 17.6 8.2 16.8 8.2 16C8.2 15.2 8.3 14.4 8.6 13.6V10.2H4.3C3.4 12 2.9 13.9 2.9 16C2.9 18.1 3.4 20 4.3 21.8L8.6 18.4Z" fill="#FBBC05" />
        <path d="M16 8.1C17.9 8.1 19.7 8.8 21 10.1L24.8 6.3C22.5 4.2 19.5 2.8 16 2.8C10.9 2.8 6.5 5.8 4.3 10.2L8.6 13.6C9.7 10.4 12.6 8.1 16 8.1Z" fill="#EA4335" />
      </svg>
    ),
  },
  {
    id: "ga4",
    name: "Google Analytics",
    category: "GA4 Tracking",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <rect x="21" y="5" width="5.5" height="22" rx="2.75" fill="#F9AB00" />
        <rect x="13.2" y="12.5" width="5.5" height="14.5" rx="2.75" fill="#E37400" />
        <circle cx="8.2" cy="24.2" r="2.8" fill="#E37400" />
      </svg>
    ),
  },
  {
    id: "nextjs",
    name: "Next.js",
    category: "Web Development",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <circle cx="16" cy="16" r="13.5" fill="#0A0A0A" />
        <path d="M11.5 21.5V10.5L22.8 24.4" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M20.5 10.5V18.2" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "react",
    name: "React",
    category: "Web Apps",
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
    id: "wordpress",
    name: "WordPress",
    category: "CMS & Stores",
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
    category: "E-commerce",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <path d="M23.5 9.2L25.5 25.8L16 28.2L6.5 25.2L8.6 9.2H23.5Z" fill="#95BF47" />
        <path d="M12.2 10.5V8.3C12.2 6.2 13.9 4.5 16 4.5C18.1 4.5 19.8 6.2 19.8 8.3V10.5" stroke="#5E8E3E" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M18.3 14.4C17.6 13.9 16.7 13.7 15.9 13.9C14.7 14.2 14.3 15.2 15.1 16C15.9 16.8 18.2 17.2 18.2 19.4C18.2 21.2 16.8 22.3 15 22.3C13.8 22.3 12.8 21.8 12.2 21.2" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "woocommerce",
    name: "WooCommerce",
    category: "BD E-commerce",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <rect x="3" y="7" width="26" height="16" rx="4.5" fill="#7F54B3" />
        <path d="M19 23L22.5 26.8L22.2 23" fill="#7F54B3" />
        <text x="16" y="18.2" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="800" fontFamily="sans-serif">
          WOO
        </text>
      </svg>
    ),
  },
  {
    id: "youtube",
    name: "YouTube Ads",
    category: "Video Marketing",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <rect x="3" y="7.5" width="26" height="17" rx="5" fill="#FF0000" />
        <path d="M13.5 12.2L20.5 16L13.5 19.8V12.2Z" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    id: "tiktok",
    name: "TikTok Ads",
    category: "Short-Form Video",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <path d="M18.8 6V19.6C18.8 22.2 16.7 24.3 14.1 24.3C11.5 24.3 9.4 22.2 9.4 19.6C9.4 17 11.5 14.9 14.1 14.9" stroke="#25F4EE" strokeWidth="2.8" strokeLinecap="round" transform="translate(-1,-0.8)" />
        <path d="M18.8 6C19.3 9.1 21.6 11.4 24.6 11.8" stroke="#FE2C55" strokeWidth="2.8" strokeLinecap="round" transform="translate(1,0.8)" />
        <path d="M18.8 6V19.6C18.8 22.2 16.7 24.3 14.1 24.3C11.5 24.3 9.4 22.2 9.4 19.6C9.4 17 11.5 14.9 14.1 14.9M18.8 6C19.3 9.1 21.6 11.4 24.6 11.8" stroke="#111111" strokeWidth="2.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    category: "B2B Growth",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <rect x="4" y="4" width="24" height="24" rx="5" fill="#0A66C2" />
        <circle cx="10.8" cy="11.2" r="1.6" fill="#FFFFFF" />
        <rect x="9.4" y="14.5" width="2.8" height="8.5" rx="0.6" fill="#FFFFFF" />
        <path d="M15.2 14.5H17.9V15.8C18.4 15 19.5 14.3 20.9 14.3C23.1 14.3 24.2 15.7 24.2 18.2V23H21.4V18.7C21.4 17.4 20.9 16.7 19.8 16.7C18.6 16.7 18 17.5 18 18.7V23H15.2V14.5Z" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    id: "whatsapp",
    name: "WhatsApp",
    category: "Direct Conversion",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <circle cx="16" cy="15.5" r="12" fill="#25D366" />
        <path d="M6.5 25.5L8.6 20.8L12.5 23.6L6.5 25.5Z" fill="#25D366" />
        <path d="M12.3 11.2C12.6 10.6 13.1 10.6 13.5 10.8L14.8 12.1C15 12.4 15 12.9 14.7 13.2L14 13.9C14.6 15.1 15.9 16.3 17.1 16.9L17.8 16.2C18.1 15.9 18.6 15.9 18.9 16.1L20.3 17.3C20.6 17.7 20.6 18.2 20.1 18.7C19.2 19.5 17.8 19.8 16.1 19C13.6 17.8 11.8 15.6 11.4 13.3C11.2 12.4 11.7 11.6 12.3 11.2Z" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    id: "figma",
    name: "Figma UI/UX",
    category: "Brand & Design",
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
    id: "tailwind",
    name: "Tailwind CSS",
    category: "Modern UI",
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
    id: "ai-seo",
    name: "AI Search (GEO)",
    category: "ChatGPT & Perplexity",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <defs>
          <linearGradient id="aiG" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
            <stop stopColor="#8B5CF6" />
            <stop offset="1" stopColor="#EC4899" />
          </linearGradient>
        </defs>
        <path
          d="M16 3L19.1 12.9L29 16L19.1 19.1L16 29L12.9 19.1L3 16L12.9 12.9L16 3Z"
          fill="url(#aiG)"
        />
      </svg>
    ),
  },
];

// Evenly distribute N points on a 3D unit sphere using Fibonacci lattice
function computeFibonacciPoints(count: number) {
  const pts: { x: number; y: number; z: number }[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    pts.push({
      x: Math.cos(theta) * radiusAtY,
      y,
      z: Math.sin(theta) * radiusAtY,
    });
  }
  return pts;
}

const basePoints = computeFibonacciPoints(platforms.length);

const INITIAL_SIZE = 640;
const INITIAL_RADIUS = INITIAL_SIZE * 0.42;
const INITIAL_PERSPECTIVE = INITIAL_SIZE * 1.65;
const INITIAL_ROT_X = 0.22;
const INITIAL_ROT_Y = 0;

const initialOrbStyles = basePoints.map((p) => {
  const cosY = Math.cos(INITIAL_ROT_Y);
  const sinY = Math.sin(INITIAL_ROT_Y);
  const cosX = Math.cos(INITIAL_ROT_X);
  const sinX = Math.sin(INITIAL_ROT_X);

  const x1 = p.x * cosY - p.z * sinY;
  const z1 = p.z * cosY + p.x * sinY;
  const y2 = p.y * cosX - z1 * sinX;
  const z2 = z1 * cosX + p.y * sinX;

  const depth = INITIAL_PERSPECTIVE / (INITIAL_PERSPECTIVE - z2 * INITIAL_RADIUS);
  const x2d = (x1 * INITIAL_RADIUS * depth).toFixed(2);
  const y2d = (y2 * INITIAL_RADIUS * depth).toFixed(2);

  const norm = (z2 + 1) / 2;
  const scale = (0.56 + norm * 0.62).toFixed(3);
  const opacity = (0.25 + norm * 0.75).toFixed(3);
  const zIndex = Math.round(norm * 100);

  return {
    transform: `translate3d(${x2d}px, ${y2d}px, 0) translate(-50%, -50%) scale(${scale})`,
    opacity,
    zIndex,
  } as const;
});

export default function TechSphere() {
  const stageRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Mutable physics state inside ref for zero-lag 60fps animation
  const stateRef = useRef({
    rotX: 0.22,
    rotY: 0,
    velX: 0.0012,
    velY: 0.0052,
    isDragging: false,
    isHovering: false,
    lastX: 0,
    lastY: 0,
  });

  const projectOrbs = () => {
    const stage = stageRef.current;
    if (!stage || stage.clientWidth <= 0) return;
    const s = stateRef.current;

    const size = Math.min(stage.clientWidth, stage.clientHeight);
    const radius = size * 0.42;
    const perspective = size * 1.65;

    const cosY = Math.cos(s.rotY);
    const sinY = Math.sin(s.rotY);
    const cosX = Math.cos(s.rotX);
    const sinX = Math.sin(s.rotX);

    for (let i = 0; i < basePoints.length; i++) {
      const el = itemRefs.current[i];
      if (!el) continue;

      const p = basePoints[i];
      const x1 = p.x * cosY - p.z * sinY;
      const z1 = p.z * cosY + p.x * sinY;
      const y2 = p.y * cosX - z1 * sinX;
      const z2 = z1 * cosX + p.y * sinX;

      const depth = perspective / (perspective - z2 * radius);
      const x2d = x1 * radius * depth;
      const y2d = y2 * radius * depth;

      const norm = (z2 + 1) / 2;
      const scale = 0.56 + norm * 0.62;
      const opacity = 0.25 + norm * 0.75;
      const zIndex = Math.round(norm * 100);

      el.style.transform = `translate3d(${x2d.toFixed(2)}px, ${y2d.toFixed(2)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
      el.style.opacity = opacity.toFixed(3);
      el.style.zIndex = String(zIndex);
    }
  };

  useLayoutEffect(() => {
    projectOrbs();
  }, []);

  useEffect(() => {
    let rafId = 0;
    let lastTime = 0;
    let isVisible = true;

    const animate = (now: number) => {
      if (!isVisible) {
        rafId = 0;
        lastTime = 0;
        return;
      }

      if (lastTime === 0) {
        lastTime = now;
        rafId = requestAnimationFrame(animate);
        return;
      }

      const dt = Math.min((now - lastTime) / 16.667, 2); // normalize to 60fps step
      lastTime = now;

      const s = stateRef.current;
      const stage = stageRef.current;

      if (stage && stage.clientWidth > 0) {
        if (!s.isDragging) {
          const targetVelY = s.isHovering ? 0.0022 : 0.0048;
          const targetVelX = s.isHovering ? 0.0005 : 0.001;
          const ease = 1 - Math.pow(0.965, dt);
          s.velY += (targetVelY - s.velY) * ease;
          s.velX += (targetVelX - s.velX) * ease;
          s.rotY += s.velY * dt;
          s.rotX += s.velX * dt;
        }
        projectOrbs();
      }

      rafId = requestAnimationFrame(animate);
    };

    const stage = stageRef.current;
    let observer: IntersectionObserver | null = null;
    if (stage && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        ([entry]) => {
          isVisible = entry.isIntersecting;
          if (isVisible && !rafId) {
            lastTime = 0;
            rafId = requestAnimationFrame(animate);
          }
        },
        { rootMargin: "100px" }
      );
      observer.observe(stage);
    }

    rafId = requestAnimationFrame(animate);
    return () => {
      observer?.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    e.currentTarget.classList.remove("cursor-grab");
    e.currentTarget.classList.add("cursor-grabbing");
    const s = stateRef.current;
    s.isDragging = true;
    s.lastX = e.clientX;
    s.lastY = e.clientY;
    s.velX = 0;
    s.velY = 0;
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = stateRef.current;
    if (!s.isDragging) return;
    const dx = e.clientX - s.lastX;
    const dy = e.clientY - s.lastY;
    s.lastX = e.clientX;
    s.lastY = e.clientY;

    const rotDeltaY = dx * 0.0075;
    const rotDeltaX = -dy * 0.0075;
    s.rotY += rotDeltaY;
    s.rotX += rotDeltaX;
    s.velY = rotDeltaY;
    s.velX = rotDeltaX;
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    e.currentTarget.classList.remove("cursor-grabbing");
    e.currentTarget.classList.add("cursor-grab");
    stateRef.current.isDragging = false;
  };

  return (
    <div className="relative flex flex-col items-center justify-center w-full select-none">
      {/* Interactive 3D Sphere Stage */}
      <div
        ref={stageRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onMouseEnter={() => {
          stateRef.current.isHovering = true;
        }}
        onMouseLeave={() => {
          stateRef.current.isHovering = false;
        }}
        className="relative w-full max-w-[640px] lg:w-[500px] lg:h-[500px] xl:w-[580px] xl:h-[580px] 2xl:w-[640px] 2xl:h-[640px] aspect-square touch-none flex items-center justify-center cursor-grab shrink-0"
        aria-label="Interactive 3D platform ecosystem globe — drag to spin"
      >
        {/* Volumetric Obsidian-Violet Ambient Aura behind the Globe */}
        <div
          className="pointer-events-none absolute inset-[8%] rounded-full opacity-80"
          style={{
            background:
              "radial-gradient(circle, rgba(202,122,255,0.42) 0%, rgba(125,83,195,0.22) 45%, rgba(23,0,52,0) 75%)",
          }}
        />

        {/* Subtle geometric orbital halo rings */}
        <div className="pointer-events-none absolute inset-[12%] rounded-full border border-[#CA7AFF]/15" />
        <div className="pointer-events-none absolute inset-[24%] rounded-full border border-dashed border-[#CA7AFF]/12" />

        {/* 18 Floating 3D Icon Orbs */}
        {platforms.map((platform, idx) => (
          <div
            key={platform.id}
            ref={(el) => {
              itemRefs.current[idx] = el;
            }}
            style={initialOrbStyles[idx]}
            className="absolute top-1/2 left-1/2 will-change-transform"
          >
            <div
              className="h-16 w-16 sm:h-[72px] sm:w-[72px] rounded-full bg-[#FFFCFF] flex items-center justify-center transition-shadow duration-200 border border-white/85 shadow-[0_12px_32px_rgba(4,1,10,0.6),0_0_24px_rgba(168,85,247,0.28)] hover:border-[#CA7AFF] hover:shadow-[0_0_36px_rgba(202,122,255,0.9),0_14px_34px_rgba(4,1,10,0.65)] hover:ring-2 hover:ring-[#CA7AFF]/55"
              title={`${platform.name} — ${platform.category}`}
            >
              <div className="scale-110">{platform.renderIcon()}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
