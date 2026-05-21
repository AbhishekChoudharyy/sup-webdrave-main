import React from 'react';
import { getBlogBySlug, getMarqueeLogos, getBlogs, getHomepageContent } from '@/lib/content';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import Navbar from '@/components/navbar';
import BackgroundLines from '@/components/small/BackgroundLines';
import InfiniteLogos from '@/components/small/InfiniteLogos';
import { ContactUs } from '@/components/ContactUs';
import { Footer } from '@/components/Footer';
import JsonLd from "@/components/SEO/JsonLd";
import BlogHero from '@/components/BlogDetail/BlogHero';
import BlogContent from '@/components/BlogDetail/BlogContent';
import BlogList from '@/components/BlogList';

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);
  if (!blog) return { title: "Blog Not Found" };

  return {
    title: blog.seo?.metaTitle || `${blog.title} - Insight`,
    description: blog.seo?.metaDescription || blog.excerpt,
    openGraph: {
      title: blog.seo?.metaTitle || `${blog.title} - Insight`,
      description: blog.seo?.metaDescription || blog.excerpt,
      images: blog.coverImage ? [{ url: blog.coverImage }] : [{ url: "/SUP_logo.png" }],
    },
    twitter: {
      title: blog.seo?.metaTitle || `${blog.title} - Insight`,
      description: blog.seo?.metaDescription || blog.excerpt,
      images: blog.coverImage ? [blog.coverImage] : ["/SUP_logo.png"],
    },
    icons: {
      icon: "/SUP_logo_black.png",
      shortcut: "/SUP_logo_black.png",
      apple: "/SUP_logo_black.png",
    }
  };
}

export default async function Page({
  params,
}: {
  params: { slug: string };
}) {
  const { slug } = await params;
  const [blog, marqueeLogos, allBlogs, homepage] = await Promise.all([
    getBlogBySlug(slug),
    getMarqueeLogos(),
    getBlogs(),
    getHomepageContent(),
  ]);

  if (!blog) {
    notFound();
  }

  // Related insights (exclude current, limit to 3)
  const relatedInsights = allBlogs
     .filter((b: any) => b.slug !== slug)
     .slice(0, 3);

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://socialupmarketing.in"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Insights",
        "item": "https://socialupmarketing.in/blogs"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": blog.title,
        "item": `https://socialupmarketing.in/blogs/${blog.slug}`
      }
    ]
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://socialupmarketing.in/blogs/${blog.slug}`
    },
    "headline": blog.title,
    "description": blog.excerpt,
    "image": blog.coverImage,  
    "author": {
      "@type": "Person",
      "name": blog.author || "SUP Team"
    },  
    "publisher": {
      "@type": "Organization",
      "name": "SUP",
      "logo": {
        "@type": "ImageObject",
        "url": "https://socialupmarketing.in/SUP_logo_black.png"
      }
    },
    "datePublished": blog.publishDate || blog.createdAt,
    "dateModified": blog.updatedAt || blog.publishDate || blog.createdAt
  };

  return (
    <div className="w-full overflow-x-hidden bg-white">
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={articleSchema} />
      
      <Navbar activePage="blogs" />

      <BackgroundLines>
        <BlogHero
          title={blog.title}
          titleLine1={blog.titleLine1}
          titleCrossWord={blog.titleCrossWord}
          titleLine2={blog.titleLine2}
          category={blog.category}
          author={blog.author}
          readTime={blog.readTime}
          publishDate={blog.publishDate}
          coverImage={blog.coverImage}
          coverImageAlt={blog.coverImageAlt}
        />
      </BackgroundLines>

      <InfiniteLogos logosList={marqueeLogos} />

      <main>
        <BlogContent
          introHeading={blog.introHeading}
          introText={blog.introText}
          section1Heading={blog.section1Heading}
          section1Text={blog.section1Text}
          section2Heading={blog.section2Heading}
          section2Text={blog.section2Text}
          quoteText={blog.quoteText}
          quoteAuthor={blog.quoteAuthor}
          media1Src={blog.media1Src}
          media2Src={blog.media2Src}
          conclusionHeading={blog.conclusionHeading}
          conclusionText={blog.conclusionText}
        />
      </main>

      {/* Suggested Reading */}
      {relatedInsights.length > 0 && (
         <section className="bg-gray-50 border-t border-gray-100 py-16">
            <div className="max-w-[1200px] mx-auto px-4 md:px-8">
               <h3 className="text-3xl font-bold font-Gilroy text-black mb-12">Keep Reading</h3>
               <BlogList blogs={relatedInsights} />
            </div>
         </section>
      )}

      <ContactUs sectionNumber="01" data={homepage?.contactUs} />

      <Footer data={homepage?.globalBadges} globalBadgeText={homepage?.globalBadgeText} footerData={homepage?.footer} />
    </div>
  );
}
