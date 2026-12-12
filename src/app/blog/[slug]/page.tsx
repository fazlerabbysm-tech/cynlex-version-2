import { notFound } from "next/navigation";
import PageShell from "@/components/site/page-shell";
import BlogDetailPage from "@/components/site/blog-detail-page";
import { blogPosts, getBlogPostBySlug } from "@/data/blog";

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return { title: "Article Not Found — Cynlex Digital" };

  return {
    title: `${post.title} — Cynlex Digital Blog`,
    description: post.excerpt,
  };
}

export default async function SingleBlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <PageShell>
      <BlogDetailPage post={post} />
    </PageShell>
  );
}
