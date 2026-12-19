import { notFound } from "next/navigation";
import PageShell from "@/components/site/page-shell";
import BlogDetailPage from "@/components/site/blog-detail-page";
import { getAllBlogPosts, getDynamicBlogPostBySlug } from "@/lib/blog";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getDynamicBlogPostBySlug(slug);
  if (!post) return { title: "Article Not Found — Cynlex Digital" };

  return {
    title: post.metaTitle?.trim() || `${post.title} — Cynlex Digital Blog`,
    description: post.metaDescription?.trim() || post.excerpt,
    alternates: {
      canonical: `/blog/${slug}`,
    },
  };
}

export default async function SingleBlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [post, allPosts] = await Promise.all([
    getDynamicBlogPostBySlug(slug),
    getAllBlogPosts({ includeUnpublished: false }),
  ]);

  if (!post) {
    notFound();
  }

  return (
    <PageShell>
      <BlogDetailPage post={post} allPosts={allPosts} />
    </PageShell>
  );
}
