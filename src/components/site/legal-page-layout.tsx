import Link from "next/link";
import { ArrowLeft, Shield } from "lucide-react";
import PageShell from "@/components/site/page-shell";

export interface LegalSection {
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

export default function LegalPageLayout({
  eyebrow,
  title,
  highlight,
  updatedAt,
  intro,
  sections,
}: {
  eyebrow: string;
  title: string;
  highlight: string;
  updatedAt: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <PageShell>
      <section className="relative overflow-hidden bg-[#04010A] text-white pt-28 md:pt-36 pb-14 md:pb-20 border-b border-[#CA7AFF]/20">
        <div
          className="pointer-events-none absolute -top-28 -left-24 w-[480px] h-[480px] rounded-full opacity-35 md:blur-[130px]"
          style={{
            background: "radial-gradient(circle, #CA7CF4 0%, #7D53C3 45%, transparent 72%)",
          }}
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-[960px] px-5 sm:px-6 md:px-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.18em] uppercase text-[#CA7AFF] hover:text-[#FFE3FF] transition-colors mb-6"
          >
            <ArrowLeft size={14} />
            Back to Home
          </Link>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#170034]/90 border border-[#CA7AFF]/35 text-[11px] font-mono tracking-[0.18em] uppercase text-[#FFE3FF] mb-5 ml-0 sm:ml-4">
            <Shield size={12} className="text-[#CA7AFF]" />
            <span>{eyebrow}</span>
          </div>

          <h1 className="font-display font-bold tracking-[-0.03em] leading-[1.02] text-4xl sm:text-5xl md:text-6xl text-[#FFFCFF]">
            {title} <span className="violet-text-gradient">{highlight}</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/70 leading-relaxed max-w-2xl">
            {intro}
          </p>
          <p className="mt-4 text-xs font-mono tracking-[0.16em] uppercase text-white/45">
            Last Updated: {updatedAt}
          </p>
        </div>
      </section>

      <section className="bg-[#04010A] text-white py-14 md:py-20">
        <div className="mx-auto max-w-[960px] px-5 sm:px-6 md:px-10 space-y-8">
          {sections.map((sec, idx) => (
            <div
              key={sec.title}
              className="rounded-3xl p-6 sm:p-8 violet-glass-card space-y-4"
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs tracking-[0.2em] text-[#CA7AFF]">
                  0{idx + 1}
                </span>
                <h2 className="font-display font-bold text-xl sm:text-2xl text-[#FFFCFF]">
                  {sec.title}
                </h2>
              </div>

              <div className="space-y-3">
                {sec.paragraphs.map((p, i) => (
                  <p key={i} className="text-sm sm:text-base text-white/75 leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>

              {sec.bullets && sec.bullets.length > 0 && (
                <ul className="pt-2 space-y-2.5">
                  {sec.bullets.map((b, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm sm:text-base text-white/80 leading-relaxed"
                    >
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#CA7AFF] shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
