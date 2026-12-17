import { NextResponse } from "next/server";
import { serviceDetails } from "@/data/services";
import { portfolioDetails } from "@/data/portfolio";
import { caseStudyDetails } from "@/data/caseStudies";
import { getAllBlogPosts } from "@/lib/blog";

export const dynamic = "force-dynamic";

const BASE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://cynlex.com").replace(/\/$/, "");

export async function GET() {
  const blogPosts = await getAllBlogPosts({ includeUnpublished: false });

  const lines: string[] = [
    "# Cynlex Digital",
    "",
    "> Bangladesh's premier digital marketing and web engineering agency based in Dhaka, Bangladesh. Founded by MD. Fazle Rabby (Founder) and Najmul Hossain (Co-Founder & CEO), Cynlex Digital helps local and global businesses scale revenue through conversion-focused Website Development, Meta Ads, Google Ads, and SEO & AI Search (GEO).",
    "",
    "## Company & Contact",
    "- Brand: Cynlex Digital",
    `- Website: ${BASE_URL}`,
    "- Email: info@cynlex.com",
    "- Phone / WhatsApp: +880 1792112950 (https://wa.me/8801792112950)",
    "- Address: House 3, Road No. 5, F-Block, Mirpur-1, Dhaka 1216, Bangladesh",
    "- Leadership: MD. Fazle Rabby (Founder), Najmul Hossain (Co-Founder & CEO), MD. Parvez Mosharof (Managing Director)",
    "- Socials:",
    "  - Instagram: https://www.instagram.com/cynlexdigital/",
    "  - LinkedIn: https://www.linkedin.com/in/cynlexdigital/",
    "  - YouTube: https://www.youtube.com/@cynlexdigital",
    "  - X (Twitter): https://x.com/cynlexdigital/",
    "",
    "## Core Pages",
    `- [Home](${BASE_URL}/): Overview of Cynlex Digital's full-funnel growth services, packages, portfolio, and client testimonials.`,
    `- [About Us](${BASE_URL}/about): Agency story, leadership team, values, and milestones.`,
    `- [Packages](${BASE_URL}/packages): Transparent growth packages for Website Development, Meta Ads, Google Ads, and SEO.`,
    `- [Portfolio](${BASE_URL}/portfolio): Client websites, e-commerce builds, and performance marketing engagements.`,
    `- [Case Studies](${BASE_URL}/case-studies): Measurable revenue, ROAS, and organic growth case studies.`,
    `- [Blog](${BASE_URL}/blog): Actionable playbooks on web engineering, Meta Ads, and SEO/GEO for Bangladeshi businesses.`,
    `- [Refer & Earn](${BASE_URL}/refer-and-earn): 20% commission referral partner program.`,
    `- [Careers](${BASE_URL}/careers): Open roles in SEO, Social Media, and Web Engineering in Dhaka / Remote.`,
    `- [Contact](${BASE_URL}/contact): Book a free 30-minute strategy consultation or request a custom proposal.`,
    "",
    "## Services",
    ...serviceDetails.map(
      (s) => `- [${s.name}](${BASE_URL}/services/${s.slug}): ${s.tagline}`
    ),
    "",
    "## Case Studies",
    ...caseStudyDetails.map(
      (cs) =>
        `- [${cs.title}](${BASE_URL}/case-studies/${cs.slug}): ${cs.snapshot.industry}${
          cs.metrics[0] ? ` — ${cs.metrics[0].value} ${cs.metrics[0].label}` : ""
        }`
    ),
    "",
    "## Client Portfolio",
    ...portfolioDetails.map(
      (p) => `- [${p.title}](${BASE_URL}/portfolio/${p.slug}): ${p.industry} (${p.services.join(", ")})`
    ),
    "",
    "## Blog & Insights",
    ...blogPosts.map(
      (post) => `- [${post.title}](${BASE_URL}/blog/${post.slug}) (${post.category}): ${post.excerpt}`
    ),
    "",
  ];

  return new NextResponse(lines.join("\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
