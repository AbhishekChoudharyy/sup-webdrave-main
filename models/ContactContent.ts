import mongoose, { Schema, model, models } from "mongoose";

const ContactContentSchema = new Schema({
    headingLine1: { type: String, default: "Let's" },
    headingCrossWord: { type: String, default: "Build" },
    headingLine2: { type: String, default: "Something" },
    headingLine3: { type: String, default: "That Performs" },
    description: { type: String, default: "Have a project in mind or want to grow your brand on social? We'd love to hear from you. Tell us about your goals, and we'll help you turn them into high-performing content and strategies that deliver real results." },
    ctaText: { type: String, default: "Get in Touch" },
    ctaLink: { type: String, default: "/contact-us" },
    brandsPartneredLabel: { type: String, default: "Brands Partnered" },
    brandsPartneredSubtext: { type: String, default: "Trusted by fast-growing and established brands across industries" },
    ugcDeliveredLabel: { type: String, default: "UGC Delivered" },
    ugcDeliveredSubtext: { type: String, default: "Scroll-stopping videos crafted to convert and perform" },
    mapEmbedUrl: { type: String, default: "" },
    contactInfo: {
        email: { type: String, default: "" },
        phone: { type: String, default: "" },
        address: { type: String, default: "" },
    },
    seo: {
        metaTitle: { type: String, default: "Contact Us | SUP Webdrave" },
        metaDescription: { type: String, default: "" },
    },
}, { timestamps: true });

export const ContactContent = models.ContactContent || model("ContactContent", ContactContentSchema);
