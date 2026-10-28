import { NextResponse } from "next/server";
import { getBlogs, PURGED_BLOG_SLUGS } from "@/lib/content";

function escapeXml(unsafe: string): string {
  return (unsafe || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function normalizeAuthor(rawAuthor?: string): string {
  const trimmed = (rawAuthor || "SUP Editorial Team").trim();
  if (!trimmed) return "SUP Editorial Team";
  // Convert words to Title Case to fix lowercase/mixed casing issues like "Ananya tyagi"
  return trimmed
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

export async function GET() {
  const baseUrl = "https://www.socialupmarketing.in";

  let blogs: any[] = [];
  try {
    blogs = await getBlogs();
  } catch (err) {
    console.error("Failed to load blogs for RSS feed:", err);
  }

  const seenSlugs = new Set<string>();

  const itemsXml = (blogs || [])
    .filter((blog) => {
      const rawSlug = (blog.slug || "").toLowerCase().trim();
      const cleanSlug = rawSlug.replace(/^-+|-+$/g, "");
      if (!cleanSlug || PURGED_BLOG_SLUGS.has(cleanSlug) || PURGED_BLOG_SLUGS.has(rawSlug)) return false;
      if (seenSlugs.has(cleanSlug)) return false;
      seenSlugs.add(cleanSlug);
      return true;
    })
    .map((blog) => {
      const cleanSlug = (blog.slug || "").replace(/^-+|-+$/g, "");
      const link = `${baseUrl}/blogs/${cleanSlug}`;
      const pubDate = new Date(blog.publishDate || blog.createdAt || Date.now()).toUTCString();
      const title = escapeXml(blog.title || "SUP Insights");

      // Populate description with article meta description or first 160 chars of body
      const rawBody = (blog.seo?.metaDescription || blog.excerpt || blog.introText || blog.section1Text || "").trim();
      const cleanBody = rawBody.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
      const summaryText = cleanBody.length > 0 
        ? (cleanBody.length > 160 ? cleanBody.slice(0, 157).trim() + "..." : cleanBody)
        : `${blog.title || "SUP Insights"} - Insights, playbooks, and strategies from Social Up Marketing.`;
      const description = escapeXml(summaryText);

      const author = escapeXml(normalizeAuthor(blog.author));

      return `
    <item>
      <title>${title}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <pubDate>${pubDate}</pubDate>
      <description>${description}</description>
      <author>${author}</author>
    </item>`;
    })
    .join("");

  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Social Up Marketing (SUP) Insights &amp; Updates</title>
    <link>${baseUrl}</link>
    <description>Latest UGC frameworks, social media playbooks, creator marketing trends, and performance creative insights from Social Up Marketing.</description>
    <language>en</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${baseUrl}/rss.xml" rel="self" type="application/rss+xml"/>
${itemsXml}
  </channel>
</rss>`;

  return new NextResponse(rssXml.trim(), {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400"
    }
  });
}
