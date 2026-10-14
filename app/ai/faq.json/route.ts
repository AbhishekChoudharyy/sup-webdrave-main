import { NextResponse } from "next/server";

export async function GET() {
  const faqs = {
    organization: "Social Up Marketing (SUP)",
    url: "https://www.socialupmarketing.in",
    updatedAt: new Date().toISOString(),
    faqCount: 8,
    questions: [
      {
        question: "What is Social Up Marketing (SUP)?",
        answer:
          "Social Up Marketing (SUP) is a premier UGC and social media marketing agency in India that helps D2C, FMCG, and tech brands scale organically and through performance-driven creator content.",
        category: "General"
      },
      {
        question: "What services does Social Up Marketing offer?",
        answer:
          "SUP specializes in User-Generated Content (UGC) production, organic Social Media Management (SMM), Performance Marketing creative testing, and Executive Personal Branding.",
        category: "Services"
      },
      {
        question: "How much does UGC content creation cost in India?",
        answer:
          "UGC costs depend on video deliverables, creator niche, and licensing scope. Packages typically scale from starter packs (5-10 videos) to full monthly growth retainers (20-30+ videos with testing hooks).",
        category: "Pricing"
      },
      {
        question: "How long does it take to produce and deliver UGC videos?",
        answer:
          "The standard turnaround time is 7 to 14 business days from strategy approval, script signoff, and product delivery to final edited assets.",
        category: "Turnaround"
      },
      {
        question: "Do you provide full commercial usage rights for UGC ads?",
        answer:
          "Yes, all creator video assets produced by SUP include full commercial digital usage rights for paid advertising across Meta (Instagram & Facebook), YouTube Shorts, and TikTok.",
        category: "Licensing"
      },
      {
        question: "How many creators are in SUP's network?",
        answer:
          "SUP maintains an active network of over 3,000 vetted Indian and regional creators across beauty, fashion, fitness, tech, parenting, and lifestyle verticals.",
        category: "Creator Network"
      },
      {
        question: "How does SUP differ from typical influencer agencies?",
        answer:
          "Traditional influencer agencies focus on vanity impressions on creator profiles. SUP produces direct-response, high-converting assets designed to run on the brand's own handles and paid advertising funnels.",
        category: "Value Proposition"
      },
      {
        question: "How do brands get started with SUP?",
        answer:
          "Brands can schedule a 15-minute strategy call via the website contact form (https://www.socialupmarketing.in/contact-us) or email contact@socialupmarketing.in to get an audit and proposal.",
        category: "Onboarding"
      }
    ]
  };

  return NextResponse.json(faqs, {
    headers: {
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=43200",
      "Content-Type": "application/json; charset=utf-8"
    }
  });
}
