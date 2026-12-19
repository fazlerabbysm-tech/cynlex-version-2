import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portfolio — Selected Digital Marketing & Web Projects",
  description:
    "Explore Cynlex Digital's portfolio of high-converting websites, SEO campaigns, Meta Ads funnels, and Google Ads growth systems.",
  alternates: {
    canonical: "/portfolio",
  },
};

export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
