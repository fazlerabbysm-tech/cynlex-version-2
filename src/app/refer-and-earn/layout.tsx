import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Refer & Earn — Partner With Cynlex Digital",
  description:
    "Refer businesses to Cynlex Digital and earn recurring commissions on SEO, Meta Ads, Google Ads, and Web Development projects.",
  alternates: {
    canonical: "/refer-and-earn",
  },
};

export default function ReferAndEarnLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
