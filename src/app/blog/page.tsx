import BlogArchiveClient from "@/components/site/blog-archive-client";
import { getAllBlogPosts } from "@/lib/blog";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Blog & Digital Growth Insights — Cynlex Digital Bangladesh",
  description:
    "Actionable playbooks on website development, SEO & AI search (GEO), and Meta Ads written for Bangladeshi businesses.",
  alternates: {
    canonical: "/blog",
  },
};

export default async function BlogArchivePage() {
  const posts = await getAllBlogPosts({ includeUnpublished: false });
  return <BlogArchiveClient posts={posts} />;
}
