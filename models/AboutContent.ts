import mongoose, { Schema, model, models } from "mongoose";

const AboutContentSchema = new Schema({
    hero: {
        badge: { type: String, default: "About Us" },
        headingLine1: { type: String, default: "The" },
        headingAccentWord: { type: String, default: "Story" },
        headingLine2: { type: String, default: "Behind" },
        headingLine3: { type: String, default: "Social Up" },
        subtitle: { type: String, default: "Helping brands grow through authentic storytelling and performance-driven strategies defined for today's digital audience." },
        media1: { type: String, default: "/images/khushi.png" },
        media1Type: { type: String, enum: ["image", "video"], default: "image" },
        media1Thumbnail: { type: String, default: "" },
        media1Layout: { type: String, enum: ["vertical", "rectangle"], default: "vertical" },
        media2: { type: String, default: "/images/aman.png" },
        media2Type: { type: String, enum: ["image", "video"], default: "image" },
        media2Thumbnail: { type: String, default: "" },
        media2Layout: { type: String, enum: ["vertical", "rectangle"], default: "vertical" },
        media3: { type: String, default: "/images/homepage/first.png" },
        media3Type: { type: String, enum: ["image", "video"], default: "image" },
        media3Thumbnail: { type: String, default: "" },
        media3Layout: { type: String, enum: ["vertical", "rectangle"], default: "rectangle" },
        media4: { type: String, default: "/images/homepage/second.png" },
        media4Type: { type: String, enum: ["image", "video"], default: "image" },
        media4Thumbnail: { type: String, default: "" },
        media4Layout: { type: String, enum: ["vertical", "rectangle"], default: "rectangle" },
    },
    foundersSection: {
        sectionNumber: { type: String, default: "01" },
        sectionLabel: { type: String, default: "Founders" },
        headingLine1: { type: String, default: "The" },
        headingCrossWord: { type: String, default: "People" },
        headingLine2: { type: String, default: "Behind" },
        headingAccentWord: { type: String, default: "Brand" },
        headingLine3: { type: String, default: "the" },
    },
    journey: {
        sectionNumber: { type: String, default: "02" },
        sectionLabel: { type: String, default: "Our Journey" },
        headingLine1: { type: String, default: "How It" },
        headingItalicWord: { type: String, default: "All" },
        headingLine2: { type: String, default: "Started" },
        items: {
            type: [{
                date: String,
                title: String,
                image: String,
                rotate: Number,
                translate: String,
            }],
            default: [
                { date: "Aug, 2024", title: "Started Content Creating", image: "/images/journey/journey1.png", rotate: -3.85, translate: "0px" },
                { date: "Dec, 2024", title: "Reel Got Viral", image: "/images/journey/journey2.png", rotate: 2.28, translate: "0px" },
                { date: "March, 2025", title: "Started Our Agency!", image: "/images/journey/journey3.png", rotate: -3.29, translate: "50px" },
                { date: "Nov, 2025", title: "Reached 1B Organic Views", image: "/images/journey/journey4.png", rotate: 3.43, translate: "0px" },
                { date: "Jan, 2026", title: "Served 100+ Brands", image: "/images/journey/journey5.png", rotate: -4.17, translate: "30px" },
            ],
        },
    },
    vision: {
        headingLine1: { type: String, default: "Our" },
        headingAccentWord: { type: String, default: "Vision" },
        body: { type: String, default: "" },
    },
    seo: {
        metaTitle: { type: String, default: "About Us | SUP Webdrave" },
        metaDescription: { type: String, default: "" },
    },
}, { timestamps: true });

export const AboutContent = models.AboutContent || model("AboutContent", AboutContentSchema);
