import { NextResponse } from "next/server";
import { getAllBlogPosts } from "@/lib/blog";

export const dynamic = "force-dynamic";

export async function GET() {
  const posts = await getAllBlogPosts({ includeUnpublished: false });
  return NextResponse.json({ posts });
}
