"use client";

import LandingLayout from "@/components/landing/LandingLayout";
import LandingContactForm from "@/components/landing/LandingContactForm";
import FreshWhyUs from "@/components/landing/FreshWhyUs";
import FreshHero from "@/components/landing/FreshHero";
import InfiniteLogos from "@/components/small/InfiniteLogos";
import FreshTestimonials from "@/components/landing/FreshTestimonials";
import BentoFlipCard from "@/components/small/BentoFlipCard";
import { Footer } from "@/components/Footer";

interface BrandKitPageClientProps {
  marqueeLogos: any[];
  testimonials: any[];
  homepage: any;
  landingPage: any;
}

export default function BrandKitPageClient({
  marqueeLogos,
  testimonials,
  homepage,
  landingPage,
}: BrandKitPageClientProps) {
  // Use landingPage data with fallbacks
  const hero = landingPage?.hero;
  const whyUs = landingPage?.whyUs;
  const contactForm = landingPage?.contactForm;

  return (
    <LandingLayout>
      {/* 1. HERO */}
      <div id="hero-section" className="mb-10">
        <FreshHero
          data={hero}
          titleLine1={hero?.titleLine1}
          titleCrossWord={hero?.titleCrossWord}
          titleLine2Parts={hero?.titleLine2Parts}
          subtitle={hero?.subtitle}
          ctaText={hero?.ctaText}
          globalBadgeText={homepage?.globalBadgeText}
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

      {/* 2. SHOWCASE (Inclusions) */}
      <div id="portfolio-section" className="bg-white pt-0 pb-[20px] px-6 lg:px-20 overflow-hidden">
        <div className="w-full">
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8 max-w-[1600px] mx-auto py-12">
            {(landingPage?.brandKitIncludes?.length > 0 ? landingPage?.brandKitIncludes : [
              { title: "Logo Design", description: "Minimalist, bold, and iconic logo designs that define your brand identity.", category: "Identity" },
              { title: "Brand Identity", description: "Complete brand guidelines including color palettes, typography, and visual tone.", category: "Branding" },
              { title: "Business Kit", description: "Visiting cards, letterheads, and digital stationery for a premium professional look.", category: "Kit" },
              { title: "Socials Prep", description: "Instagram grid templates and highlights to launch your social presence with style.", category: "Socials" },
            ]).map((item: any, idx: number) => (
              <div key={idx} className="flex justify-center w-full">
                <BentoFlipCard 
                  title={item.title}
                  description={item.description}
                  category={item.category || "Include"}
                  accentColor={idx % 2 === 0 ? "#985AFF" : "#B6F65B"} 
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. LOGOS */}
      <div className="pt-8 pb-0 sm:pt-12 sm:pb-0 border-b border-slate-100 overflow-hidden bg-white px-6 lg:px-20 -mt-1">
        <InfiniteLogos logosList={marqueeLogos} />
      </div>

      {/* 4. CONTACT FORM */}
      <LandingContactForm 
        source="brandkit_landing" 
        service="brandkit" 
        sectionNumber="01"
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
          sectionNumber="02"
          sectionLabel={whyUs?.label || "Why Us"}
          heading={whyUs?.heading || "Why Founders Choose Our BrandKit"}
          subtext={whyUs?.subtext || "Complete brand identity solutions that make your business unforgettable and set you apart from the competition."}
          image={whyUs?.image}
          stats={whyUs?.stats?.length > 0 ? whyUs.stats : [
            { value: "50+", label: "Brands Launched" },
            { value: "100+", label: "Trusted by Businesses" },
            { value: "1st", label: "Strong Impression" },
          ]}
        />
      </div>

      {/* 6. TESTIMONIALS */}
      <FreshTestimonials
        testimonialsList={testimonials}
        sectionNumber="03"
        sectionLabel={landingPage?.testimonials?.label || "Testimonials"}
        heading={landingPage?.testimonials?.heading || "What Founders Say About Working With Us"}
        subtext={landingPage?.testimonials?.subtext || "From first-time launches to brand revamps, here’s what businesses say about the experience."}
      />

      {/* 8. FOOTER */}
      <Footer data={homepage?.globalBadges} globalBadgeText={homepage?.globalBadgeText} footerData={homepage?.footer} hideBlogs={true} isLP={true} />
    </LandingLayout>
  );
}
