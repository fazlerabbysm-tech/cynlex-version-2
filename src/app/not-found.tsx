import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Compass, Sparkles } from "lucide-react";
import PageShell from "@/components/site/page-shell";

const quickLinks = [
  { label: "Website Development", href: "/services/web-development" },
  { label: "Meta Ads", href: "/services/meta-ads" },
  { label: "Google Ads", href: "/services/google-ads" },
  { label: "SEO & GEO", href: "/services/seo" },
  { label: "Packages", href: "/packages" },
  { label: "Contact Us", href: "/contact" },
];

export default function NotFound() {
  return (
    <PageShell>
      <section className="relative min-h-[82vh] flex items-center justify-center overflow-hidden bg-[#04010A] text-white pt-32 pb-20 px-5 sm:px-6 md:px-10">
        {/* Ambient violet radial glow */}
        <div
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[640px] h-[420px] rounded-full opacity-25 md:blur-[130px]"
          style={{
            background: "radial-gradient(ellipse, #CA7AFF 0%, #572F88 45%, transparent 72%)",
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-[760px] w-full text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#170034]/90 border border-[#CA7AFF]/35 text-xs font-mono tracking-[0.2em] uppercase text-[#FFE3FF] mb-6">
            <Sparkles size={13} className="text-[#CA7AFF]" />
            <span>Error 404 — Page Not Found</span>
          </div>

          <h1 className="font-display font-bold tracking-[-0.04em] leading-none text-[24vw] sm:text-[130px] md:text-[160px] violet-text-gradient select-none">
            404
          </h1>

          <h2 className="mt-3 font-display font-bold tracking-[-0.02em] text-2xl sm:text-4xl text-[#FFFCFF]">
            This page couldn&apos;t be found.
          </h2>

          <p className="mt-4 text-base sm:text-lg text-white/65 max-w-lg mx-auto leading-relaxed">
            The URL you visited may have moved or doesn&apos;t exist. Head back home or explore one
            of our core growth pages below.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-semibold tracking-wider uppercase violet-btn-primary"
            >
              <ArrowLeft size={16} />
              <span>Back to Home</span>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold tracking-wider uppercase border border-[#CA7AFF]/35 bg-[#120524]/85 text-white hover:border-[#DB84F9] hover:bg-[#A855F7]/20 transition-all"
            >
              <Compass size={16} className="text-[#CA7AFF]" />
              <span>Get Free Audit</span>
            </Link>
          </div>

          <div className="mt-12 pt-8 border-t border-[#CA7AFF]/20">
            <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#CA7AFF] mb-4">
              Popular Destinations
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {quickLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider bg-[#0D031E] border border-[#CA7AFF]/25 text-white/80 hover:border-[#CA7AFF] hover:text-[#FFE3FF] transition-colors"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight size={12} className="text-[#CA7AFF]" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
