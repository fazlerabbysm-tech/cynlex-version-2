import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Careers at Cynlex Digital — Digital Marketing & Tech Jobs in Dhaka",
  description:
    "Join Cynlex Digital in Dhaka, Bangladesh. Explore open roles in SEO, Meta Ads, Google Ads, content writing, and web development.",
  alternates: {
    canonical: "/careers",
  },
};

export default function CareersLayout({ children }: { children: React.ReactNode }) {
  return children;
}
