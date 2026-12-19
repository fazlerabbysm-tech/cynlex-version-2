import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Growth Packages & Pricing in Bangladesh — Cynlex Digital",
  description:
    "Transparent digital marketing, website development, SEO, Meta Ads, and Google Ads packages tailored for Bangladeshi businesses.",
  alternates: {
    canonical: "/packages",
  },
};

export default function PackagesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
