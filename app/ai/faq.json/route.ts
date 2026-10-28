import { NextResponse } from "next/server";

export async function GET() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is Social Up Marketing (SUP)?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Social Up Marketing (SUP) is a premier UGC and social media marketing agency in India that helps D2C, FMCG, and tech brands scale organically and through performance-driven creator content."
        }
      },
      {
        "@type": "Question",
        "name": "What services does Social Up Marketing offer?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "SUP specializes in User-Generated Content (UGC) production, organic Social Media Management (SMM), Performance Marketing creative testing, and Executive Personal Branding."
        }
      },
      {
        "@type": "Question",
        "name": "How much does UGC content creation cost in India?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "UGC costs depend on video deliverables, creator niche, and licensing scope. Packages typically scale from starter packs (5-10 videos) to full monthly growth retainers (20-30+ videos with testing hooks)."
        }
      },
      {
        "@type": "Question",
        "name": "How long does it take to produce and deliver UGC videos?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The standard turnaround time is 7 to 14 business days from strategy approval, script signoff, and product delivery to final edited assets."
        }
      },
      {
        "@type": "Question",
        "name": "Do you provide full commercial usage rights for UGC ads?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, all creator video assets produced by SUP include full commercial digital usage rights for paid advertising across Meta (Instagram & Facebook), YouTube Shorts, and TikTok."
        }
      },
      {
        "@type": "Question",
        "name": "How many creators are in SUP's network?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "SUP maintains an active network of over 3,000 vetted Indian and regional creators across beauty, fashion, fitness, tech, parenting, and lifestyle verticals."
        }
      },
      {
        "@type": "Question",
        "name": "How does SUP differ from typical influencer agencies?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Traditional influencer agencies focus on vanity impressions on creator profiles. SUP produces direct-response, high-converting assets designed to run on the brand's own handles and paid advertising funnels."
        }
      },
      {
        "@type": "Question",
        "name": "How do brands get started with SUP?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Brands can schedule a 15-minute strategy call via the website contact form (https://www.socialupmarketing.in/contact-us) or email contact@socialupmarketing.in to get an audit and proposal."
        }
      }
    ]
  };

  return NextResponse.json(faqSchema, {
    headers: {
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=43200",
      "Content-Type": "application/ld+json; charset=utf-8"
    }
  });
}
