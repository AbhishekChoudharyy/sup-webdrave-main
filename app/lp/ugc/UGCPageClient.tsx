"use client";

import LandingLayout from "@/components/landing/LandingLayout";
import LandingContactForm from "@/components/landing/LandingContactForm";
import FreshWhyUs from "@/components/landing/FreshWhyUs";
import MockupHero from "@/components/landing/MockupHero";
import FreshHero from "@/components/landing/FreshHero";
import InfiniteLogos from "@/components/small/InfiniteLogos";
import FreshCaseStudies from "@/components/landing/FreshCaseStudies";
import FreshTestimonials from "@/components/landing/FreshTestimonials";
import ServiceReelGrid from "@/components/small/ServiceReelGrid";
import { Footer } from "@/components/Footer";

interface UGCPageClientProps {
  marqueeLogos: any[];
  caseStudies: any[];
  testimonials: any[];
  homepage: any;
  landingPage: any;
}

export default function UGCPageClient({
  marqueeLogos,
  caseStudies,
  testimonials,
  homepage,
  landingPage,
}: UGCPageClientProps) {
  // Use landingPage data with fallbacks
  const hero = landingPage?.hero;
  const whyUs = landingPage?.whyUs;
  const cmsCaseStudies = landingPage?.caseStudies;
  const contactForm = landingPage?.contactForm;

  return (
    <LandingLayout>
      {/* 1. HERO */}
      <div id="hero-section" className="mb-10">
        <FreshHero
          data={hero}
          titleLine1={hero?.titleLine1 || "Get Better"}
          titleCrossWord={hero?.titleCrossWord || "ROAS"}
          titleLine2Parts={hero?.titleLine2Parts || ["with", "UGC Ads"]}
          subtitle={hero?.subtitle || "We create authentic, real creator-led content that connects with audiences and drives action. Our UGC blends storytelling with strategy, delivering relatable visuals that build credibility and boost engagement with sales across platforms."}
          ctaText={hero?.ctaText || "Get in Touch"}
          globalBadgeText={hero?.globalBadgeText || "UGC"}
          globalBadges={homepage?.globalBadges}
          media1={hero?.media1}
          media1Mode={hero?.media1Mode}
          media2={hero?.media2}
          media2Mode={hero?.media2Mode}
          media3={hero?.media3}
          media3Mode={hero?.media3Mode}
          media4={hero?.media4}
          media4Mode={hero?.media4Mode}
          overlappingImages={homepage?.hero?.overlappingImages}
          autoPlay={false}
          hideControls={true}
        />
      </div>

      {/* 2. UGC SHOWCASE */}
      <div id="portfolio-section" className="bg-white pt-0 pb-[10px] px-6 lg:px-20 overflow-hidden">
        <div className="w-full">
          <ServiceReelGrid 
            sectionNumber="01"
            label={landingPage?.videoReel?.label || "Showcase"}
            title1={landingPage?.videoReel?.heading?.split(' ')?.[0] || "UGC"}
            titleCross={landingPage?.videoReel?.heading?.split(' ')?.slice(1)?.join(' ') || "Showcase"}
            autoPlay={false}
            hideControls={true}
            preload="auto"
            media={landingPage?.videoReel?.media?.length > 0 ? landingPage?.videoReel?.media : [
                { type: "video" as const, src: "https://www.w3schools.com/html/mov_bbb.mp4", alt: "UGC video", title: "UGC Ad Creative", description: "Authentic short-form content built to stop the scroll and drive action.", thumbnail: "" },
                { type: "video" as const, src: "https://www.w3schools.com/html/movie.mp4", alt: "UGC video", title: "Product Storytelling", description: "Relatable creator-led videos that build trust and explain your product naturally.", thumbnail: "" },
                { type: "video" as const, src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4", alt: "UGC video", title: "Performance Content", description: "UGC made for paid ads, retention, and better campaign efficiency.", thumbnail: "" },
            ]}
          />
        </div>
      </div>

      {/* 3. LOGOS */}
      <div className="pt-8 pb-0 sm:pt-12 sm:pb-0 border-b border-slate-100 overflow-hidden bg-white px-6 lg:px-20 -mt-1">
        <InfiniteLogos logosList={marqueeLogos} />
      </div>

      {/* 4. CONTACT FORM */}
      <LandingContactForm 
        source="ugc_landing" 
        service="ugc" 
        sectionNumber="02"
        headingLine1={contactForm?.heading?.split(" ")[0] || "Start"}
        headingAccent={contactForm?.heading?.split(" ")[1] || "the"}
        headingLine2={contactForm?.heading?.split(" ").slice(2).join(" ") || "Conversation"}
        subtext={contactForm?.subtext || "Ready to grow your brand with content that performs? Share your details and tell us about your goals."}
        buttonText={contactForm?.buttonText || "Send Message"}
        calendlyLink={contactForm?.calendlyLink}
      />

      {/* 5. WHY US */}
      <div id="why-us-section">
        <FreshWhyUs
          sectionNumber="03"
          sectionLabel={whyUs?.label || "Why Us"}
          heading={whyUs?.heading || "Why Brands Choose Our UGC"}
          subtext={whyUs?.subtext || "From creators to creatives, everything is built to help your brand look more real, relatable, and ad-ready."}
          image={whyUs?.image}
          stats={whyUs?.stats?.length > 0 ? whyUs.stats : [
            { value: "800+", label: "UGC Delivered" },
            { value: "100+", label: "Trusted by Brands" },
            { value: "3000+", label: "Creator Community" },
          ]}
        />
      </div>

      {/* 6. FRESH CASE STUDIES */}
      <FreshCaseStudies
        sectionNumber="04"
        sectionLabel={cmsCaseStudies?.label || "Success Stories"}
        heading={cmsCaseStudies?.heading || "Success <span class='font-heading font-normal'>Stories</span> <span class='text-primary-2'>Worth Checking.</span>"}
        subtext={cmsCaseStudies?.subtext || "Take a look at how we've helped diverse brands scale through powerful UGC, SMM, and Identity work."}
        ctaText={cmsCaseStudies?.ctaText || "Check More Case Studies"}
        caseStudies={cmsCaseStudies?.customCaseStudies?.length > 0 ? cmsCaseStudies.customCaseStudies : []}
      />

      {/* 7. TESTIMONIALS */}
      <FreshTestimonials
        testimonialsList={testimonials?.length > 0 ? testimonials : []}
        sectionNumber="05"
        sectionLabel={landingPage?.testimonials?.label || "Testimonials"}
        heading={landingPage?.testimonials?.heading || "What Brands Say About Our UGC Work"}
        subtext={landingPage?.testimonials?.subtext || "Feedback from brands that used our creator network and content systems to scale their campaigns better."}
      />

      {/* 8. FOOTER */}
      <Footer data={homepage?.globalBadges} globalBadgeText={homepage?.globalBadgeText} footerData={homepage?.footer} hideBlogs={true} isLP={true} />
    </LandingLayout>
  );
}
