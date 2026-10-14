import { MetadataRoute } from 'next';
import { getServices, getCaseStudies, getBlogs } from '@/lib/content';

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

  const serviceUrls = (services || []).map((service: any) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: service.updatedAt ? new Date(service.updatedAt) : now,
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  const caseStudyUrls = (caseStudies || []).map((caseStudy: any) => ({
    url: `${baseUrl}/case-studies/${caseStudy.slug}`,
    lastModified: caseStudy.updatedAt ? new Date(caseStudy.updatedAt) : now,
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  const blogUrls = (blogs || []).map((blog: any) => ({
    url: `${baseUrl}/blogs/${blog.slug}`,
    lastModified: new Date(blog.updatedAt || blog.publishDate || blog.createdAt || now),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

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
