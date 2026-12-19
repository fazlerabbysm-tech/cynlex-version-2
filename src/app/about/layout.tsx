import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cynlex Digital — Leading Digital Marketing Agency in Bangladesh",
  description:
    "Learn about Cynlex Digital — a leading digital marketing agency in Bangladesh specializing in Website Development, Meta Ads, Google Ads, and SEO & GEO.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "Cynlex Digital — Leading Digital Marketing Agency in Bangladesh",
    description:
      "Learn about Cynlex Digital — a leading digital marketing agency in Bangladesh specializing in Website Development, Meta Ads, Google Ads, and SEO & GEO.",
    type: "website",
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
