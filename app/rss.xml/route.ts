import { NextResponse } from "next/server";
import { getBlogs } from "@/lib/content";

function escapeXml(unsafe: string): string {
  return (unsafe || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const baseUrl = "https://www.socialupmarketing.in";

  let blogs: any[] = [];
  try {
    blogs = await getBlogs();
  } catch (err) {
    console.error("Failed to load blogs for RSS feed:", err);
  }

  const itemsXml = (blogs || [])
    .map((blog) => {
      const pubDate = new Date(blog.publishDate || blog.createdAt || Date.now()).toUTCString();
      const link = `${baseUrl}/blogs/${blog.slug}`;
      const title = escapeXml(blog.title || "SUP Insights");
      const description = escapeXml(blog.excerpt || blog.description || "");
      const author = escapeXml(blog.author || "SUP Editorial Team");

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
