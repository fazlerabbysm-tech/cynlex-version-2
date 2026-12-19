import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Navbar from "@/components/site/navbar";
import Hero from "@/components/site/hero";
import BrandMarquee from "@/components/site/marquee";
import Footer from "@/components/site/footer";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const StatsValues = dynamic(() => import("@/components/site/stats-values"));
const Services = dynamic(() => import("@/components/site/services"));
const PackagesSection = dynamic(() => import("@/components/site/packages-section"));
const WorkShowcase = dynamic(() => import("@/components/site/work-showcase"));
const Testimonials = dynamic(() => import("@/components/site/testimonials"));
const FinalCTA = dynamic(() => import("@/components/site/final-cta"));
const FAQ = dynamic(() => import("@/components/site/faq"));
const CursorGlow = dynamic(() => import("@/components/site/cursor-glow"));
const WaterEffect = dynamic(() => import("@/components/site/water-effect"));

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col text-white relative violet-canvas overflow-x-clip">
      {/* Persistent ambient obsidian-violet corner light blooms (desktop only — pure radial gradient without heavy GPU blur) */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden hidden md:block" aria-hidden="true">
        <div
          className="absolute -top-40 -left-40 h-[560px] w-[560px] rounded-full opacity-35"
          style={{
            background: "radial-gradient(circle, #CA7CF4 0%, #7D53C3 38%, transparent 70%)",
          }}
        />
        <div
          className="absolute -bottom-44 -right-40 h-[600px] w-[600px] rounded-full opacity-30"
          style={{
            background: "radial-gradient(circle, #DB84F9 0%, #572F88 40%, transparent 70%)",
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
