import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Case Studies — Proven Growth Results by Cynlex Digital",
  description:
    "Detailed performance case studies showcasing ROAS, organic traffic growth, and conversion improvements for Cynlex Digital clients.",
  alternates: {
    canonical: "/case-studies",
  },
};

export default function CaseStudiesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
