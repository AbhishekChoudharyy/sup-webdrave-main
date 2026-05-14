import Image from "next/image";
import React from "react";

interface BlogContentProps {
  introHeading?: string;
  introText?: string;
  section1Heading?: string;
  section1Text?: string;
  section2Heading?: string;
  section2Text?: string;
  quoteText?: string;
  quoteAuthor?: string;
  media1Src?: string;
  media2Src?: string;
  conclusionHeading?: string;
  conclusionText?: string;
}

const BlogContent = ({
  introHeading,
  introText,
  section1Heading,
  section1Text,
  section2Heading,
  section2Text,
  quoteText,
  quoteAuthor,
  media1Src,
  media2Src,
  conclusionHeading,
  conclusionText,
}: BlogContentProps) => {
  
    // Helper to render text with paragraphs
    const renderText = (text?: string) => {
        if (!text) return null;
        return text.split('\n').map((paragraph, index) => (
            paragraph.trim() ? <p key={index} className="mb-6 last:mb-0 leading-relaxed text-foreground font-medium text-lg md:text-2xl lg:text-3xl font-Gilroy">{paragraph}</p> : null
        ));
    };

    return (
        <article className="max-w-7xl mx-auto px-5 sm:px-4 md:px-8 py-10 md:py-20 text-base md:text-lg">
            {/* Intro Section */}
            {(introHeading || introText) && (
                <div className="mb-16 md:mb-24">
                    {introHeading && (
                        <div className="flex flex-col gap-2 mb-8">
                            <span className="font-HelveticaNowText text-xs text-primary font-bold tracking-widest uppercase">Introduction</span>
                            <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight">{introHeading}</h2>
                        </div>
                    )}
                    {introText && (
                        <div className="prose prose-lg max-w-none">
                            {renderText(introText)}
                        </div>
                    )}
                </div>
            )}

            {/* Media 1 + Section 1: Floated image with wrapping text on desktop */}
            {(media1Src || section1Heading || section1Text) && (
                <div className="mb-16 md:mb-24 block overflow-hidden">
                    {media1Src && (
                        <div className="relative aspect-video rounded-3xl md:float-left md:mr-10 md:mb-8 overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.06)] w-full md:w-[45%]">
                            <Image
                                src={media1Src}
                                alt="Blog illustration 1"
                                fill
                                sizes="(max-width: 768px) 100vw, 45vw"
                                className="object-cover"
                            />
                        </div>
                    )}
                    {(section1Heading || section1Text) && (
                        <div className="">
                            {section1Heading && (
                                <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-foreground mb-6 leading-tight">{section1Heading}</h3>
                            )}
                            {section1Text && (
                                <div className="prose prose-lg max-w-none">
                                    {renderText(section1Text)}
                                </div>
                            )}
                        </div>
                    )}
                    <div className="clear-both" />
                </div>
            )}

            

            {/* Media 2: Centered, smaller on mobile */}

            {/* Quote + Media 2 as a section */}
            {(media2Src || quoteText) && (
                <section className="flex flex-col md:flex-row md:items-start gap-10 md:gap-16 mb-16 md:mb-24">
                    {media2Src && (
                        <div className="relative aspect-[3/4] rounded-3xl md:sticky md:top-32 overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.06)] w-full max-w-full md:max-w-[340px] lg:max-w-[400px] xl:max-w-[480px] mx-auto md:mx-0 flex-shrink-0 self-start">
                            <Image
                                src={media2Src}
                                alt="Blog illustration 2"
                                fill
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 400px, 480px"
                                className="object-cover"
                            />
                        </div>
                    )}
                    {quoteText && (

                        <div className="flex-1 flex flex-col justify-center items-start md:pl-4">
                            <span className="text-5xl md:text-7xl text-primary font-heading opacity-40 mb-2">&ldquo;</span>
                            <p className="text-xl md:text-3xl font-medium text-foreground leading-snug italic font-heading break-words px-2 md:px-4 mb-4">
                                {quoteText}
                            </p>
                            {quoteAuthor && (
                                <footer className="mt-2 font-bold text-xs md:text-sm uppercase tracking-widest text-foreground">
                                    — {quoteAuthor}
                                </footer>
                            )}
                            <span className="text-5xl md:text-7xl text-primary font-heading opacity-40 mt-2">&rdquo;</span>
                        </div>
                    )}
                </section>
            )}

            {/* Section 2 Section */}
            {(section2Heading || section2Text) && (
                <div className="mb-16 md:mb-24">
                    {section2Heading && (
                        <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-foreground mb-6 leading-tight">{section2Heading}</h3>
                    )}
                    {section2Text && (
                        <div className="prose prose-lg max-w-none">
                            {renderText(section2Text)}
                        </div>
                    )}
                </div>
            )}

            {/* Conclusion Section */}
            {(conclusionHeading || conclusionText) && (
                <div className="mt-20 pt-16 border-t border-gray-200">
                    {conclusionHeading && (
                        <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-foreground mb-6 leading-tight">{conclusionHeading}</h3>
                    )}
                    {conclusionText && (
                        <div className="prose prose-lg max-w-none">
                            {renderText(conclusionText)}
                        </div>
                    )}
                </div>
            )}
        </article>
    );
};

export default BlogContent;
