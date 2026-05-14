import mongoose, { Schema, model, models } from "mongoose";

const MediaItemSchema = new Schema({
    src: { type: String },
    alt: { type: String },
    thumbnail: { type: String }, // New field for manual video thumbnails
    type: { type: String, enum: ["image", "video"], default: "image" },
}, { _id: false });

const StatItemSchema = new Schema({
    value: String,
    label: String,
}, { _id: false });

const FeatureCardSchema = new Schema({
    title: String,
    description: String,
    category: String,
    image: String,
}, { _id: false });

const LandingPageSchema = new Schema({
    slug: { type: String, required: true, unique: true }, // e.g., 'smm', 'ugc', 'brandkit'
    hero: {
        titleLine1: { type: String },
        titleCrossWord: { type: String },
        titleLine2Parts: { type: [String] },
        subtitle: { type: String },
        ctaText: { type: String },
        secondaryCtaText: { type: String },
        globalBadgeText: { type: String },
        media1: { type: [MediaItemSchema] },
        media1Mode: { type: String, enum: ["vertical", "square"], default: "vertical" },
        media2: { type: [MediaItemSchema] },
        media2Mode: { type: String, enum: ["vertical", "square"], default: "vertical" },
        media3: { type: [MediaItemSchema] },
        media3Mode: { type: String, enum: ["vertical", "square"], default: "vertical" },
        media4: { type: [MediaItemSchema] },
        media4Mode: { type: String, enum: ["vertical", "square"], default: "vertical" },
    },
    whyUs: {
        label: { type: String },
        heading: { type: String },
        subtext: { type: String },
        stats: { type: [StatItemSchema] },
        image: { type: String }
    },
    caseStudies: {
        label: { type: String },
        heading: { type: String },
        subtext: { type: String },
        ctaText: { type: String },
        customCaseStudies: [{
            brandName: String,
            description: String,
            category: String,
            imageSrc: String,
            link: { type: String, default: "/case-studies" },
            results: [{ label: String, value: String }]
        }]
    },
    testimonials: {
        label: { type: String },
        heading: { type: String },
        subtext: { type: String }
    },
    contactForm: {
        heading: { type: String },
        subtext: { type: String },
        buttonText: { type: String },
        calendlyLink: { type: String, default: "https://calendly.com" }
    },
    videoReel: {
        label: { type: String },
        heading: String,
        subtext: String,
        media: [MediaItemSchema]
    },
    brandKitIncludes: { type: [FeatureCardSchema] }, // Optional: For BrandKit specific sections
    seo: {
        metaTitle: { type: String },
        metaDescription: { type: String },
    },
}, { timestamps: true });

export const LandingPage = models.LandingPage || model("LandingPage", LandingPageSchema);
