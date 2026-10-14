import { NextResponse } from "next/server";

export async function GET() {
  const serviceCapabilities = {
    provider: {
      name: "Social Up Marketing",
      alternateName: "SUP",
      url: "https://www.socialupmarketing.in"
    },
    capabilities: [
      {
        service: "User Generated Content (UGC)",
        deliverables: [
          "Direct-response scriptwriting and hook variations",
          "Vetted creator sourcing and product dispatch coordination",
          "Professional post-production with native captions and trending audio",
          "Full digital commercial usage rights for paid ads"
        ],
        typicalTurnaround: "7-14 business days",
        platforms: ["Instagram Reels", "YouTube Shorts", "TikTok", "Meta Ads"],
        url: "https://www.socialupmarketing.in/services/ugc"
      },
      {
        service: "Social Media Management",
        deliverables: [
          "Monthly content strategy and editorial calendars",
          "Static, carousel, and video asset creation",
          "Community moderation, comment management, and DM engagement",
          "Comprehensive monthly analytics and growth reporting"
        ],
        typicalTurnaround: "Monthly retainer",
        platforms: ["Instagram", "LinkedIn", "YouTube", "Twitter/X"],
        url: "https://www.socialupmarketing.in/services/social-media-marketing"
      },
      {
        service: "Performance Marketing",
        deliverables: [
          "Creative testing framework (hook, body, CTA testing)",
          "Meta Ads and Google Ads campaign architecture",
          "Audience segmentation and retargeting funnels",
          "Continuous ROAS and CPA optimization"
        ],
        typicalTurnaround: "Ongoing management",
        platforms: ["Meta Ads", "Google Ads"],
        url: "https://www.socialupmarketing.in/services/performance-marketing"
      },
      {
        service: "Personal Branding",
        deliverables: [
          "Founder and executive positioning strategy",
          "Ghostwriting for LinkedIn and Twitter/X",
          "Micro-video podcast clips and keynote excerpts",
          "Authority network building"
        ],
        typicalTurnaround: "Monthly retainer",
        platforms: ["LinkedIn", "Twitter/X", "Instagram"],
        url: "https://www.socialupmarketing.in/services/personal-branding"
      }
    ]
  };

  return NextResponse.json(serviceCapabilities, {
    headers: {
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=43200",
      "Content-Type": "application/json; charset=utf-8"
    }
  });
}
