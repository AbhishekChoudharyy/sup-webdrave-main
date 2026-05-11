import mongoose, { Schema, model, models } from "mongoose";

const CaseStudySchema = new Schema({

    // card 
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    title: { type: String, default: "" },
    brandName: { type: String, required: true },
    serviceName: { type: String, default: "" },
    description: { type: String, default: "" },
    imageSrc: { type: String, default: "" },
    mediaType: { type: String, enum: ["image", "video"], default: "image" },
    thumbnail: { type: String, default: "" },
    logoSrc: { type: String, default: "" },
    imageCaption: { type: String, default: "" },
    card1: { type: String, default: "" },
    card1Number: { type: String, default: "" },
    card2: { type: String, default: "" },
    card2Number: { type: String, default: "" },
    status: { type: String, enum: ["draft", "published"], default: "published" },
    order: { type: Number, default: 0 },
    showOnHomepage: { type: Boolean, default: true },
    category: { type: String, default: "Products Based" },
    link: { type: String, default: "" },
    seo: {
        metaTitle: { type: String, default: "" },
        metaDescription: { type: String, default: "" },
    },

    // page
    brandtype: { type: String, default: "Jewellery Brand" },
    card3: { type: String, default: "" },
    card3Number: { type: String, default: "" },
    card4: { type: String, default: "" },
    card4Number: { type: String, default: "" },

    images: [{
        type: {
            type: String,
            enum: ["image", "video"],
            default: "image"
        },
        src: String,
        alt: {
            type: String,
            default: ""
        }
    }],

    aboutBrand: { type: String, default: "" },
    campaignObjective: { type: String, default: "" },
    whatWeDid: { type: String, default: "" },
    results: { type: String, default: "" },
    resultscard1: { type: String, default: "" },
    resultscard1Number: { type: String, default: "" },
    resultscard2: { type: String, default: "" },
    resultscard2Number: { type: String, default: "" },


}, { timestamps: true });

export const CaseStudy = models.CaseStudy || model("CaseStudy", CaseStudySchema);
