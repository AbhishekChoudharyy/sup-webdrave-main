import { MetadataRoute } from 'next';
import { getServices, getCaseStudies, getBlogs, PURGED_BLOG_SLUGS } from '@/lib/content';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://www.socialupmarketing.in';

  let services: any[] = [];
  let caseStudies: any[] = [];
  let blogs: any[] = [];

  try {
    [services, caseStudies, blogs] = await Promise.all([
      getServices(),
      getCaseStudies(),
      getBlogs(),
    ]);
  } catch (err) {
    console.error("Error generating sitemap dynamic routes:", err);
  }

  const now = new Date();

  // Helper to resolve dynamic database timestamp
  const resolveTimestamp = (item: any): Date => {
    const raw = item?.updatedAt || item?.updated_at || item?.publishDate || item?.createdAt || item?.created_at;
    if (raw) {
      const parsed = new Date(raw);
      if (!isNaN(parsed.getTime())) return parsed;
    }
    return now;
  };

  // 1. Core and active service pages
  const canonicalServices = [
    { slug: "ugc", priority: 0.8 },
    { slug: "social-media-marketing", priority: 0.8 },
    { slug: "performance-marketing", priority: 0.8 },
    { slug: "personal-branding", priority: 0.8 },
  ];

  const serviceSlugMap = new Map<string, any>();
  // Pre-seed canonical services
  canonicalServices.forEach((s) => {
    serviceSlugMap.set(s.slug, {
      slug: s.slug,
      updatedAt: now,
      priority: s.priority,
    });
  });

  // Merge any dynamic services from DB (remapping smm to social-media-marketing)
  (services || []).forEach((service: any) => {
    let cleanSlug = (service.slug || "").replace(/^-+|-+$/g, "");
    if (cleanSlug === "smm") cleanSlug = "social-media-marketing";
    if (cleanSlug) {
      serviceSlugMap.set(cleanSlug, {
        slug: cleanSlug,
        updatedAt: resolveTimestamp(service),
        priority: 0.8,
      });
    }
  });

  const serviceUrls = Array.from(serviceSlugMap.values()).map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: service.updatedAt,
    changeFrequency: 'weekly' as const,
    priority: service.priority,
  }));

  // 2. Case studies: sanitize hyphens, deduplicate, and exclude legacy jimmybeverage
  const seenCaseStudies = new Set<string>();
  const caseStudyUrls: MetadataRoute.Sitemap = [];

  (caseStudies || []).forEach((caseStudy: any) => {
    let cleanSlug = (caseStudy.slug || "").replace(/^-+|-+$/g, "");
    if (cleanSlug === "jimmybeverage") cleanSlug = "jimmys-beverages";
    if (!cleanSlug || seenCaseStudies.has(cleanSlug)) return;
    seenCaseStudies.add(cleanSlug);

    caseStudyUrls.push({
      url: `${baseUrl}/case-studies/${cleanSlug}`,
      lastModified: resolveTimestamp(caseStudy),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    });
  });

  // 3. Blog posts: sanitize hyphens, filter thin/test slugs, deduplicate
  const seenBlogs = new Set<string>();
  const blogUrls: MetadataRoute.Sitemap = [];

  (blogs || []).forEach((blog: any) => {
    const rawSlug = (blog.slug || "").toLowerCase().trim();
    const cleanSlug = rawSlug.replace(/^-+|-+$/g, "");
    if (!cleanSlug || PURGED_BLOG_SLUGS.has(cleanSlug) || PURGED_BLOG_SLUGS.has(rawSlug)) return;
    if (seenBlogs.has(cleanSlug)) return;
    seenBlogs.add(cleanSlug);

    blogUrls.push({
      url: `${baseUrl}/blogs/${cleanSlug}`,
      lastModified: resolveTimestamp(blog),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    });
  });

  return [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/about-us`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact-us`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blogs`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/case-studies`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    ...serviceUrls,
    ...caseStudyUrls,
    ...blogUrls,
  ];
}
