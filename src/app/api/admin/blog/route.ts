import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  deleteDynamicBlogPost,
  getAllBlogPosts,
  upsertBlogPost,
} from "@/lib/blog";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const posts = await getAllBlogPosts({ includeUnpublished: true });
  return NextResponse.json({ posts });
}

export async function POST(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const {
      slug,
      title,
      excerpt,
      category,
      tags,
      publishedAt,
      readTime,
      coverImage,
      authorName,
      authorInitials,
      keyTakeaways,
      sections,
      quoteText,
      quoteAttribution,
      metaTitle,
      metaDescription,
      published,
    } = body;

    if (!title?.trim() || !slug?.trim() || !excerpt?.trim()) {
      return NextResponse.json(
        { error: "Title, slug, and excerpt are required." },
        { status: 400 }
      );
    }

    const post = await upsertBlogPost({
      slug,
      title,
      excerpt,
      category: category || "Web Development",
      tags: Array.isArray(tags) ? tags : [],
      publishedAt,
      readTime,
      coverImage,
      authorName,
      authorInitials,
      keyTakeaways: Array.isArray(keyTakeaways) ? keyTakeaways : [],
      sections: Array.isArray(sections) ? sections : [],
      quoteText,
      quoteAttribution,
      metaTitle,
      metaDescription,
      published: published !== false,
    });

    return NextResponse.json({ success: true, post });
  } catch (err) {
    console.error("Admin Blog POST error:", err);
    return NextResponse.json(
      { error: "Failed to save blog post." },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const slug = req.nextUrl.searchParams.get("slug");
  if (!slug) {
    return NextResponse.json({ error: "Missing slug" }, { status: 400 });
  }

  const deleted = await deleteDynamicBlogPost(slug);
  if (!deleted) {
    return NextResponse.json(
      { error: "Only custom/dynamic posts can be deleted." },
      { status: 404 }
    );
  }

  return NextResponse.json({ success: true });
}
