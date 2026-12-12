"use client";

const brandsTop = [
  "BD71 PET SHOP",
  "BDTREAT",
  "BDGIFTORA",
  "ALRAKIB.COM",
  "T-HAVEN BD",
  "RIMELLE FOOTWEAR",
  "BD71SHOP",
  "ZYRO FASHION",
  "KIDDO NEED",
  "SLIMZEN",
  "DAILY NEED",
  "ZAARA'S BEAUTY LOUNGE",
];

const brandsBottom = [
  "ZAARA'S BEAUTY LOUNGE",
  "DAILY NEED",
  "SLIMZEN",
  "KIDDO NEED",
  "ZYRO FASHION",
  "BD71SHOP",
  "RIMELLE FOOTWEAR",
  "T-HAVEN BD",
  "ALRAKIB.COM",
  "BDGIFTORA",
  "BDTREAT",
  "BD71 PET SHOP",
];

export default function BrandMarquee() {
  return (
    <section
      aria-label="Client brands we partner with"
      className="relative violet-section-deep text-white py-12 sm:py-16 md:py-22 overflow-hidden border-y border-[#CA7AFF]/20"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-6 md:px-10 mb-7 sm:mb-10 md:mb-14">
        <p className="font-mono text-xs sm:text-sm tracking-[0.22em] uppercase text-[#CA7AFF]/90">
          ✦ Real Brands We Partner With — Cynlex Digital Portfolio
        </p>
      </div>

      {/* Top line — moves LEFT */}
      <div className="marquee-pause relative">
        <div className="flex w-max marquee-track-left">
          {[...brandsTop, ...brandsTop].map((b, i) => (
            <BrandItem key={`top-${i}`} name={b} index={i} />
          ))}
        </div>
      </div>

      {/* Bottom line — moves RIGHT */}
      <div className="marquee-pause relative mt-3 sm:mt-4 md:mt-5">
        <div className="flex w-max marquee-track-right">
          {[...brandsBottom, ...brandsBottom].map((b, i) => (
            <BrandItem key={`bot-${i}`} name={b} index={i} variant="outline" />
          ))}
        </div>
      </div>
    </section>
  );
}

function BrandItem({
  name,
  variant = "solid",
}: {
  name: string;
  index: number;
  variant?: "solid" | "outline";
}) {
  return (
    <span className="flex items-center shrink-0">
      <span
        className={`font-display font-semibold tracking-tight text-[8vw] sm:text-[6vw] md:text-[5vw] lg:text-[4.2vw] leading-none px-5 sm:px-8 md:px-12 ${
          variant === "outline"
            ? "text-transparent [-webkit-text-stroke:1px_rgba(202,122,255,0.6)]"
            : "text-[#FFFCFF]"
        }`}
      >
        {name}
      </span>
      <span className="text-[#CA7AFF] text-xl sm:text-2xl md:text-3xl drop-shadow-[0_0_12px_rgba(202,122,255,0.85)]">
        ✦
      </span>
    </span>
  );
}
