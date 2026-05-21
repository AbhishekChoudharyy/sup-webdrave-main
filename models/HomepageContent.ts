import mongoose, { Schema, model, models } from "mongoose";

const MediaItemSchema = new Schema({
    src: { type: String, default: "/images/homepage/first.png" },
    alt: { type: String, default: "Phone analytics" },
    thumbnail: { type: String }, // New field for manual video thumbnails
    type: { type: String, enum: ["image", "video"], default: "image" },
}, { _id: false });

const OverlappingImageSchema = new Schema({
    src: { type: String },
    label: { type: String },
    bgColor: { type: String, default: "#ffffff" },
}, { _id: false });

const StatItemSchema = new Schema({
    value: String,
    label: String,
    desc: String,
}, { _id: false });

const BadgeSchema = new Schema({
    imageSrc: String,
    imageAlt: String,
}, { _id: false });

const HomepageContentSchema = new Schema({
    hero: {
        badge: { type: String, default: "Experts in" },
        badgeImageSrc: { type: String, default: "/images/metaLogo.png" },
        badgeImageAlt: { type: String, default: "Meta" },
        titleLine1: { type: String, default: "We Build" },
        titleCrossWord: { type: String, default: "brands" },
        titleLine2Parts: { type: [String], default: ["Through", "real", "experiences"] },
        subtitle: { type: String, default: "We help brands grow by creating authentic content and managing their social presence in a way that feels natural, builds trust, and drives meaningful long-term growth." },
        ctaText: { type: String, default: "Schedule a call" },
        ctaLink: { type: String, default: "/contact-us" },
        media1: {
            type: [MediaItemSchema],
            default: [{ src: "/images/homepage/first.png", alt: "Phone analytics", type: "image" }]
        },
        media1Layout: { type: String, enum: ["vertical", "rectangle"], default: "vertical" },
        media2: {
            type: [MediaItemSchema],
            default: [{ src: "/images/homepage/second.png", alt: "Phone analytics", type: "image" }]
        },
        media2Layout: { type: String, enum: ["vertical", "rectangle"], default: "vertical" },
        media3: {
            type: [MediaItemSchema],
            default: [{ src: "/images/homepage/third.png", alt: "Phone analytics", type: "image" }]
        },
        media3Layout: { type: String, enum: ["vertical", "rectangle"], default: "rectangle" },
        media4: {
            type: [MediaItemSchema],
            default: [{ src: "/images/homepage/fourth.png", alt: "Phone analytics", type: "image" }]
        },
        media4Layout: { type: String, enum: ["vertical", "rectangle"], default: "rectangle" },
        media5: {
            type: [MediaItemSchema],
            default: [{ src: "/images/homepage/fifth.png", alt: "Phone analytics", type: "image" }]
        },
        media5Layout: { type: String, enum: ["vertical", "rectangle"], default: "rectangle" },
        media6: {
            type: [MediaItemSchema],
            default: [{ src: "/images/homepage/sixth.png", alt: "Phone analytics", type: "image" }]
        },
        media6Layout: { type: String, enum: ["vertical", "rectangle"], default: "rectangle" },
        overlappingImages: {
            type: [OverlappingImageSchema],
            default: [
                { src: "/images/overlapping/overlap1.png", bgColor: "#ffffff" },
                { src: "/images/overlapping/overlap2.png", bgColor: "#F97316" },
                { src: "/images/overlapping/overlap3.png", bgColor: "#000000" },
                { src: "/images/overlapping/overlap4.png", bgColor: "#1E40AF" },
                { src: "/images/overlapping/overlap5.png", bgColor: "#1E40AF" },
                { label: "1K+", bgColor: "var(--color-primary)" },
            ]
        },
    },
    stats: {
        sectionNumber: { type: String, default: "01" },
        sectionLabel: { type: String, default: "Stats" },
        bodyText: { type: String, default: "We design systems that allow brands to scale without losing authenticity. By combining a strong creator network, streamlined workflows, and proven distribution frameworks, we help brands expand their reach from thousands to millions while maintaining consistency, quality, and brand voice." },
        ctaText: { type: String, default: "Let's talk" },
        ctaLink: { type: String, default: "/contact-us" },
        items: {
            type: [StatItemSchema],
            default: [
                { value: "100+", label: "Brands Partnered", desc: "Trusted by fast-growing and established brands across industries" },
                { value: "1B+", label: "Organic Views Generated", desc: "Content that consistently reaches massive audiences without paid push" },
                { value: "800+", label: "UGC Delivered", desc: "Scroll-stopping videos crafted to convert and perform" },
                { value: "3K+", label: "Active Creators Network", desc: "A diverse creator pool matched perfectly to each brand's voice" },
            ],
        },
    },
    services: {
        sectionNumber: { type: String, default: "02" },
        sectionLabel: { type: String, default: "Our Services" },
        heading: {
            type: String,
            default: "Services That Drive Real Growth",
        },
        highlightWord: { type: String, default: "Real" },
        accentWord: { type: String, default: "Growth" },
        description: { type: String, default: "We help brands capture attention, build genuine trust, and convert that trust into consistent sales by crafting content and social strategies designed for how today's digital audiences think, scroll, and engage." },
    },
    caseStudies: {
        sectionNumber: { type: String, default: "03" },
        sectionLabel: { type: String, default: "Case Studies" },
        headingPart1: { type: String, default: "Success" },
        headingItalicWord: { type: String, default: "Stories" },
        headingPart2: { type: String, default: "That" },
        headingAccentWord: { type: String, default: "Speak" },
    },
    testimonials: {
        sectionNumber: { type: String, default: "04" },
        sectionLabel: { type: String, default: "Testimonials" },
        headingLine1: { type: String, default: "Worked with" },
        headingCount: { type: String, default: "300+" },
        headingLine2: { type: String, default: "Clients" },
    },
    contactUs: {
        headingLine1: { type: String, default: "Start" },
        headingItalicWord: { type: String, default: "the" },
        headingLine2: { type: String, default: "Conversation" },
        description: { type: String, default: "Ready to grow your brand with content that performs? Share your details and tell us about your goals." },
        ctaText: { type: String, default: "Schedule a Call on Calendly" },
        ctaLink: { type: String, default: "/contact-us" },
    },
    ctaSection: {
        media1: {
            src: { type: String, default: "/images/khushi.png" },
            thumbnail: { type: String },
            type: { type: String, enum: ["image", "video"], default: "image" },
        },
        media2: {
            src: { type: String, default: "/images/aman.png" },
            thumbnail: { type: String },
            type: { type: String, enum: ["image", "video"], default: "image" },
        },
        headingLine1: { type: String, default: "READY TO" },
        headingLine2: { type: String, default: "GROW YOUR" },
        headingLine3: { type: String, default: "BRAND?" },
        ctaText: { type: String, default: "Book a Call on Topmate" },
        ctaLink: { type: String, default: "/contact" },
    },
    seo: {
        metaTitle: { type: String, default: "SUP | Social Media Marketing Agency" },
        metaDescription: { type: String, default: "We help brands grow through authentic UGC and social media strategies." },
    },
    blogsSeo: {
        metaTitle: { type: String, default: "Insights & Updates | SUP" },
        metaDescription: { type: String, default: "Dive into our latest strategies, industry trends, and creative insights to help your brand grow authentically." },
    },
    caseStudiesSeo: {
        metaTitle: { type: String, default: "Success Stories & Case Studies | SUP" },
        metaDescription: { type: String, default: "Read how we partner with brands to scale their social presence and deliver high-performance UGC." },
    },
    globalBadgeText: { type: String, default: "Experts in" },
    globalBadges: {
        type: [BadgeSchema],
        default: [
            { imageSrc: "/images/metaLogo.png", imageAlt: "Meta" }
        ]
    },
    footer: {
        instagram: { type: String, default: "https://instagram.com" },
        linkedin: { type: String, default: "https://linkedin.com" },
        twitter: { type: String, default: "https://twitter.com" },
        facebook: { type: String, default: "https://facebook.com" },
        youtube: { type: String, default: "https://youtube.com" },
        followUsText: { type: String, default: "Follow Us On" },
    },
}, { timestamps: true });

export const HomepageContent = models.HomepageContent || model("HomepageContent", HomepageContentSchema);
