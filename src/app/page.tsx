"use client";

import Navbar from "@/components/site/navbar";
import Hero from "@/components/site/hero";
import BrandMarquee from "@/components/site/marquee";
import StatsValues from "@/components/site/stats-values";
import Services from "@/components/site/services";
import PackagesSection from "@/components/site/packages-section";
import WorkShowcase from "@/components/site/work-showcase";
import Testimonials from "@/components/site/testimonials";
import FinalCTA from "@/components/site/final-cta";
import FAQ from "@/components/site/faq";
import Footer from "@/components/site/footer";
import CursorGlow from "@/components/site/cursor-glow";
import WaterEffect from "@/components/site/water-effect";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col text-white relative violet-canvas overflow-x-clip">
      {/* Persistent ambient obsidian-violet corner light blooms (desktop only — mobile uses lightweight CSS radial background) */}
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
      <main className="flex-1 relative z-10">
        {/* 01 — Hero */}
        <Hero />

        {/* 02 — Brand marquee */}
        <BrandMarquee />

        {/* 03 — Stats + What We Believe + Values */}
        <StatsValues />

        {/* 04 — Services — links to /services/<slug> */}
        <Services />

        {/* 05 — Growth Packages */}
        <PackagesSection />

        {/* 06 — Work showcase — links to /portfolio/<slug> */}
        <WorkShowcase />

        {/* 06 — Testimonials — client video reviews */}
        <Testimonials />

        {/* 07 — Final call to action */}
        <FinalCTA />

        {/* 08 — FAQ */}
        <FAQ />
      </main>
      <Footer className="relative z-10" />
    </div>
  );
}
