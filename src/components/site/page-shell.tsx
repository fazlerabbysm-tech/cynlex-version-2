"use client";

import Navbar from "@/components/site/navbar";
import Footer from "@/components/site/footer";
import CursorGlow from "@/components/site/cursor-glow";
import WaterEffect from "@/components/site/water-effect";

interface PageShellProps {
  children: React.ReactNode;
}

/**
 * Universal page shell used by every static detail page
 * (services, portfolio, case studies, about, careers, contact).
 */
export default function PageShell({ children }: PageShellProps) {
  return (
    <div className="min-h-screen flex flex-col text-white relative violet-canvas overflow-x-clip">
      {/* Persistent ambient obsidian-violet corner light blooms (desktop only) */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden hidden md:block" aria-hidden="true">
        <div
          className="absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full blur-[130px] opacity-40 animate-violet-bloom"
          style={{
            background: "radial-gradient(circle, #CA7CF4 0%, #7D53C3 42%, transparent 72%)",
          }}
        />
        <div
          className="absolute -bottom-44 -right-40 h-[560px] w-[560px] rounded-full blur-[140px] opacity-35 animate-violet-bloom"
          style={{
            background: "radial-gradient(circle, #DB84F9 0%, #572F88 45%, transparent 72%)",
            animationDelay: "3s",
          }}
        />
      </div>

      <CursorGlow />
      <WaterEffect />
      <Navbar />
      <main className="flex-1 relative z-10">{children}</main>
      <Footer className="relative z-10" />
    </div>
  );
}
