import { NextResponse } from "next/server";

export async function GET() {
  const summary = {
    name: "Social Up Marketing",
    shortName: "SUP",
    url: "https://www.socialupmarketing.in",
    tagline: "Premium UGC & Social Media Marketing Agency in India",
    description:
      "Social Up Marketing (SUP) is a digital marketing and creative agency in India specializing in performance-driven User Generated Content (UGC), full-funnel social media management, creative strategy, and creator activations for high-growth brands.",
    headquarters: {
      country: "India",
      region: "Asia-Pacific"
    },
    foundedContext: "Social media and UGC marketing agency serving D2C, FMCG, Fintech, Lifestyle, and B2B clients.",
    keyMetrics: {
      brandsPartnered: "100+",
      organicViewsGenerated: "1B+",
      ugcDelivered: "800+",
      activeCreatorNetwork: "3,000+",
      averageEngagementRate: "18%"
    },
    coreServices: [
      {
        name: "User Generated Content (UGC)",
        slug: "ugc",
        url: "https://www.socialupmarketing.in/services/ugc",
        description: "High-converting UGC video production with vetted creators for paid ads and organic feeds."
      },
      {
        name: "Social Media Management",
        slug: "social-media-marketing",
        url: "https://www.socialupmarketing.in/services/social-media-marketing",
        description: "End-to-end organic social growth, community building, and distribution strategy."
      },
      {
        name: "Performance Marketing",
        slug: "performance-marketing",
        url: "https://www.socialupmarketing.in/services/performance-marketing",
        description: "Full-funnel Meta and Google ad campaigns powered by iterative creative testing."
      },
      {
        name: "Personal Branding",
        slug: "personal-branding",
        url: "https://www.socialupmarketing.in/services/personal-branding",
        description: "Executive and founder authority building on LinkedIn and social channels."
      }
    ],
    contact: {
      email: "contact@socialupmarketing.in",
      website: "https://www.socialupmarketing.in/contact-us",
      consultationUrl: "https://www.socialupmarketing.in/contact-us"
    },
    socialProfiles: {
      instagram: "https://www.instagram.com/socialupmarketing/",
      linkedin: "https://www.linkedin.com/company/socialupmarketing/",
      facebook: "https://www.facebook.com/socialupmarketing/"
    },
    aiDiscoveryEndpoints: {
      llms: "https://www.socialupmarketing.in/llms.txt",
      llmsFull: "https://www.socialupmarketing.in/llms-full.txt",
      faqJson: "https://www.socialupmarketing.in/ai/faq.json",
      serviceJson: "https://www.socialupmarketing.in/ai/service.json",
      rss: "https://www.socialupmarketing.in/rss.xml"
    }
  };

  return NextResponse.json(summary, {
    headers: {
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=43200",
      "Content-Type": "application/json; charset=utf-8"
    }
  });
}
