import { promises as fs } from "fs";
import path from "path";
import { db, ensureDbTables } from "@/lib/db";
import { blogPosts as staticPosts, type BlogPost, type BlogSection } from "@/data/blog";

export interface DynamicBlogPost extends BlogPost {
  published?: boolean;
  isDynamic?: boolean;
  updatedAt?: string;
}

export interface UpsertBlogPostInput {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  publishedAt?: string;
  readTime?: string;
  coverImage?: string;
  authorName?: string;
  authorInitials?: string;
  keyTakeaways: string[];
  sections: BlogSection[];
  quoteText?: string;
  quoteAttribution?: string;
  metaTitle?: string;
  metaDescription?: string;
  published?: boolean;
}

const FALLBACK_BLOG_FILE = path.join(
  process.env.VERCEL ? "/tmp" : path.join(process.cwd(), ".next"),
  "cynlex-blog-posts.json"
);

function parseJson<T>(raw: string | null | undefined, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function mapPrismaPost(row: {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  tags: string;
  publishedAt: string;
  readTime: string;
  coverImage: string;
  authorName: string;
  authorInitials: string;
  keyTakeaways: string;
  sections: string;
  quoteText: string;
  quoteAttribution: string;
  metaTitle: string;
  metaDescription: string;
  published: boolean;
  updatedAt: Date;
}): DynamicBlogPost {
  return {
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    category: row.category as BlogPost["category"],
    tags: parseJson<string[]>(row.tags, []),
    publishedAt: row.publishedAt,
    readTime: row.readTime,
    coverImage: row.coverImage || "/images/service-web-dev.jpg",
    author: {
      name: row.authorName || "Cynlex Digital",
      initials: row.authorInitials || "CD",
    },
    keyTakeaways: parseJson<string[]>(row.keyTakeaways, []),
    sections: parseJson<BlogSection[]>(row.sections, []),
    ...(row.quoteText
      ? {
          quote: {
            text: row.quoteText,
            attribution: row.quoteAttribution || "Cynlex Digital",
          },
        }
      : {}),
    ...(row.metaTitle ? { metaTitle: row.metaTitle } : {}),
    ...(row.metaDescription ? { metaDescription: row.metaDescription } : {}),
    published: row.published,
    isDynamic: true,
    updatedAt: row.updatedAt.toISOString(),
  };
}

async function readFallbackPosts(): Promise<DynamicBlogPost[]> {
  try {
    const content = await fs.readFile(FALLBACK_BLOG_FILE, "utf-8");
    const parsed = JSON.parse(content);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeFallbackPosts(posts: DynamicBlogPost[]): Promise<void> {
  try {
    await fs.mkdir(path.dirname(FALLBACK_BLOG_FILE), { recursive: true });
    await fs.writeFile(FALLBACK_BLOG_FILE, JSON.stringify(posts, null, 2), "utf-8");
  } catch (err) {
    console.error("[Blog Fallback] Write failed:", err);
  }
}

let seedSyncPromise: Promise<void> | null = null;

async function syncSeedBlogPostsToDb(): Promise<void> {
  if (seedSyncPromise) return seedSyncPromise;
  seedSyncPromise = (async () => {
    try {
      const existing = await db.blogPost.findMany({
        select: { slug: true },
      });
      const existingSlugs = new Set(existing.map((r) => r.slug));
      const missing = staticPosts.filter((p) => !existingSlugs.has(p.slug));
      if (missing.length === 0) return;

      await db.blogPost.createMany({
        data: missing.map((p) => ({
          slug: p.slug,
          title: p.title,
          excerpt: p.excerpt,
          category: p.category,
          tags: JSON.stringify(p.tags),
          publishedAt: p.publishedAt,
          readTime: p.readTime,
          coverImage: p.coverImage,
          authorName: p.author.name,
          authorInitials: p.author.initials,
          keyTakeaways: JSON.stringify(p.keyTakeaways),
          sections: JSON.stringify(p.sections),
          quoteText: p.quote?.text || "",
          quoteAttribution: p.quote?.attribution || "",
          metaTitle: p.metaTitle || "",
          metaDescription: p.metaDescription || "",
          published: true,
        })),
        skipDuplicates: true,
      });
    } catch (err) {
      seedSyncPromise = null;
      throw err;
    }
  })();
  return seedSyncPromise;
}

async function readDynamicPosts(): Promise<DynamicBlogPost[]> {
  try {
    await ensureDbTables();
    await syncSeedBlogPostsToDb();
    const rows = await db.blogPost.findMany({
      orderBy: { createdAt: "desc" },
    });
    const fallback = await readFallbackPosts();
    const mapped = rows.map(mapPrismaPost);
    if (fallback.length === 0) return mapped;
    const seen = new Set(mapped.map((p) => p.slug));
    return [...mapped, ...fallback.filter((p) => !seen.has(p.slug))];
  } catch {
    return readFallbackPosts();
  }
}

export async function getAllBlogPosts(options?: {
  includeUnpublished?: boolean;
}): Promise<DynamicBlogPost[]> {
  const dynamicPosts = await readDynamicPosts();
  const dynamicMap = new Map(dynamicPosts.map((p) => [p.slug, p]));

  const seeded = staticPosts
    .filter((p) => !dynamicMap.has(p.slug))
    .map((p) => ({ ...p, published: true, isDynamic: false }));

  const combined = [...dynamicPosts, ...seeded];
  if (options?.includeUnpublished) {
    return combined;
  }
  return combined.filter((p) => p.published !== false);
}

export async function getDynamicBlogPostBySlug(
  slug: string
): Promise<DynamicBlogPost | undefined> {
  const all = await getAllBlogPosts({ includeUnpublished: false });
  return all.find((p) => p.slug === slug);
}

export async function upsertBlogPost(
  input: UpsertBlogPostInput
): Promise<DynamicBlogPost> {
  const cleanSlug = input.slug
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "");

  const publishedAt =
    input.publishedAt?.trim() ||
    new Date().toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });

  const payload = {
    slug: cleanSlug,
    title: input.title.trim(),
    excerpt: input.excerpt.trim(),
    category: input.category.trim() || "Web Development",
    tags: JSON.stringify(input.tags),
    publishedAt,
    readTime: input.readTime?.trim() || "5 min read",
    coverImage: input.coverImage?.trim() || "/images/service-web-dev.jpg",
    authorName: input.authorName?.trim() || "Cynlex Digital",
    authorInitials: input.authorInitials?.trim() || "CD",
    keyTakeaways: JSON.stringify(input.keyTakeaways),
    sections: JSON.stringify(input.sections),
    quoteText: input.quoteText?.trim() || "",
    quoteAttribution: input.quoteAttribution?.trim() || "",
    metaTitle: input.metaTitle?.trim() || "",
    metaDescription: input.metaDescription?.trim() || "",
    published: input.published ?? true,
  };

  try {
    await ensureDbTables();
    const saved = await db.blogPost.upsert({
      where: { slug: cleanSlug },
      create: payload,
      update: payload,
    });
    return mapPrismaPost(saved);
  } catch (err) {
    console.warn("[Blog] Prisma upsert failed, using fallback store:", err);
    const dynamicPost: DynamicBlogPost = {
      slug: cleanSlug,
      title: payload.title,
      excerpt: payload.excerpt,
      category: payload.category as BlogPost["category"],
      tags: input.tags,
      publishedAt,
      readTime: payload.readTime,
      coverImage: payload.coverImage,
      author: {
        name: payload.authorName,
        initials: payload.authorInitials,
      },
      keyTakeaways: input.keyTakeaways,
      sections: input.sections,
      ...(payload.quoteText
        ? {
            quote: {
              text: payload.quoteText,
              attribution: payload.quoteAttribution || "Cynlex Digital",
            },
          }
        : {}),
      ...(payload.metaTitle ? { metaTitle: payload.metaTitle } : {}),
      ...(payload.metaDescription ? { metaDescription: payload.metaDescription } : {}),
      published: payload.published,
      isDynamic: true,
      updatedAt: new Date().toISOString(),
    };

    const existing = await readFallbackPosts();
    const idx = existing.findIndex((p) => p.slug === cleanSlug);
    if (idx >= 0) {
      existing[idx] = dynamicPost;
    } else {
      existing.unshift(dynamicPost);
    }
    await writeFallbackPosts(existing);
    return dynamicPost;
  }
}

export async function deleteDynamicBlogPost(slug: string): Promise<boolean> {
  let deleted = false;
  try {
    await db.blogPost.delete({ where: { slug } });
    deleted = true;
  } catch {
    // ignore if not in Prisma
  }
  const existing = await readFallbackPosts();
  const next = existing.filter((p) => p.slug !== slug);
  if (next.length !== existing.length) {
    await writeFallbackPosts(next);
    deleted = true;
  }
  return deleted;
}
