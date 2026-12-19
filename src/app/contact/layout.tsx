import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Cynlex Digital — Free Growth Consultation in Bangladesh",
  description:
    "Book a free strategy call or send a project inquiry to Cynlex Digital in Dhaka, Bangladesh for Website Development, Meta Ads, Google Ads, and SEO.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
