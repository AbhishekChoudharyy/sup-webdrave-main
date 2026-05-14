"use client";

import LandingLayout from "@/components/landing/LandingLayout";
import LandingContactForm from "@/components/landing/LandingContactForm";
import FreshWhyUs from "@/components/landing/FreshWhyUs";
import FreshHero from "@/components/landing/FreshHero";
import InfiniteLogos from "@/components/small/InfiniteLogos";
import FreshCaseStudies from "@/components/landing/FreshCaseStudies";
import FreshTestimonials from "@/components/landing/FreshTestimonials";
import ServiceReelGrid from "@/components/small/ServiceReelGrid";
import { Footer } from "@/components/Footer";

interface SMMPageClientProps {
  marqueeLogos: any[];
  caseStudies: any[];
  testimonials: any[];
  homepage: any;
  landingPage: any;
}

export default function SMMPageClient({
  marqueeLogos,
  caseStudies,
  testimonials,
  homepage,
  landingPage,
}: SMMPageClientProps) {
  // Use landingPage data with fallbacks to high-quality defaults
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
          titleLine1={hero?.titleLine1 || "We Build"}
          titleCrossWord={hero?.titleCrossWord || "Socials"}
          titleLine2Parts={hero?.titleLine2Parts || ["That", "Sell", ""]}
          subtitle={hero?.subtitle || "We help brands grow on social media through strategic planning, consistent execution, and performance-focused campaigns. From content calendars to community engagement, we don’t fluff - we play on data and deliver strategies built to perform."}
          ctaText={hero?.ctaText || "Get in Touch"}
          globalBadgeText={hero?.globalBadgeText || "SMM"}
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

      {/* 2. CONTENT REEL */}
      <div id="portfolio-section" className="bg-white pt-0 pb-[10px] px-6 lg:px-20 overflow-hidden">
        <div className="w-full">
          {/* For SMM, we might want to keep the reel grid flexible or link to case studies */}
          <ServiceReelGrid 
            sectionNumber="01"
            label={landingPage?.videoReel?.label || "Results"}
            title1={landingPage?.videoReel?.heading?.split(' ')?.[0] || "Socials"}
            titleCross={landingPage?.videoReel?.heading?.split(' ')?.slice(1)?.join(' ') || "We've Built"}
            autoPlay={false}
            hideControls={true}
            preload="auto"
            media={landingPage?.videoReel?.media?.length > 0 ? landingPage?.videoReel?.media : [
              { type: "image", src: "https://images.unsplash.com/photo-1611162617263-4ec3060a058e?q=80&w=800&auto=format&fit=crop", alt: "SMM Content 1", title: "Content Strategy", description: "Monthly content systems built for growth, reach, and consistency." },
              { type: "image", src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop", alt: "SMM Content 2", title: "Creative Execution", description: "Scroll-stopping creatives designed to improve engagement and brand recall." },
              { type: "image", src: "https://images.unsplash.com/photo-1551288049-bbbda536639a?q=80&w=800&auto=format&fit=crop", alt: "SMM Content 3", title: "Performance-Focused Growth", description: "Campaigns and content aligned to visibility, leads, and conversions." },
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
        source="smm_landing" 
        service="smm" 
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
          heading={whyUs?.heading || "Why Brands Choose Us"}
          subtext={whyUs?.subtext || "Expert social media management that builds authority, engages your audience, and converts followers into loyal customers."}
          image={whyUs?.image}
          stats={whyUs?.stats?.length > 0 ? whyUs.stats : [
            { value: "1B+", label: "Organic Views Achieved" },
            { value: "100+", label: "Trusted by Brands" },
            { value: "18%+", label: "Engagement Rate Achieved" },
          ]}
        />
      </div>

      {/* 6. FRESH CASE STUDIES */}
      <FreshCaseStudies
        sectionNumber="04"
        sectionLabel={cmsCaseStudies?.label || "Success Stories"}
        heading={cmsCaseStudies?.heading || "Success <span class='font-heading font-normal'>Stories</span> <span class='text-primary-2'>Worth Checking.</span>"}
        subtext={cmsCaseStudies?.subtext || "Take a look at how we've helped diverse brands scale through powerful content and data-driven strategies."}
        ctaText={cmsCaseStudies?.ctaText || "Check More Case Studies"}
        caseStudies={cmsCaseStudies?.customCaseStudies?.length > 0 ? cmsCaseStudies.customCaseStudies : []}
      />

      {/* 7. TESTIMONIALS */}
      <FreshTestimonials
        testimonialsList={testimonials}
        sectionNumber="05"
        sectionLabel={landingPage?.testimonials?.label || "Testimonials"}
        heading={landingPage?.testimonials?.heading || "Client <span class='font-heading font-light'>Voices.</span>"}
        subtext={landingPage?.testimonials?.subtext || "Real feedback from brands that trusted us with their growth."}
      />

      {/* 8. FOOTER */}
      <Footer data={homepage?.globalBadges} globalBadgeText={homepage?.globalBadgeText} footerData={homepage?.footer} hideBlogs={true} isLP={true} />
    </LandingLayout>
  );
}
