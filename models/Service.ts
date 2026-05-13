import mongoose, { Schema, model, models } from "mongoose";

const ServiceSchema = new Schema({
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    name: { type: String, required: true },
    count: { type: String, default: "01" }, // display number e.g. "01"

    items: { type: [String], default: [] }, // bullet points
    status: { type: String, enum: ["draft", "published"], default: "published" },
    order: { type: Number, default: 0 },
    link: { type: String, default: "" }, // /services/<slug>
    seo: {
        metaTitle: { type: String, default: "" },
        metaDescription: { type: String, default: "" },
    },


    // service page content
    heroHeadings: {
        type: [{
            titleLine1: { type: String, default: "" },
            titleWithBackground: { type: String, default: "" },
            titleCrossWord: { type: String, default: "" },
            titleLine2: { type: String, default: "" }
        }],
        default: () => ([
            {
                titleLine1: "Authentic",
                titleWithBackground: "Content",
                titleCrossWord: "That",
                titleLine2: "Performs"
            }
        ])
    },
    // fallback flat fields for backward compatibility
    titleLine1: { type: String, default: "Authentic" },
    titleWithBackground: { type: String, default: "Content" },
    titleCrossWord: { type: String, default: "That" },
    titleLine2: { type: String, default: "Performs" },

    videoSrc: { type: String, default: "" },
    videoAlt: { type: String, default: "" },
    description: { type: String, default: "" },
    callButtonText: { type: String, default: "Schedule a call" },
    callButtonLink: { type: String, default: "" },

    media1: {
        type: [new Schema({
            src: { type: String, default: "" },
            alt: { type: String, default: "" },
            thumbnail: { type: String, default: "" },
            type: { type: String, enum: ["image", "video"], default: "image" },
        }, { _id: false })],
        default: []
    },
    imageLayout: { type: String, enum: ["vertical", "rectangle"], default: "vertical" },

    media2: {
        type: [new Schema({
            src: { type: String, default: "" },
            alt: { type: String, default: "" },
            thumbnail: { type: String, default: "" },
            type: { type: String, enum: ["image", "video"], default: "image" },
        }, { _id: false })],
        default: []
    },
    image2Layout: { type: String, enum: ["vertical", "rectangle"], default: "vertical" },

    media3: {
        type: [new Schema({
            src: { type: String, default: "" },
            alt: { type: String, default: "" },
            thumbnail: { type: String, default: "" },
            type: { type: String, enum: ["image", "video"], default: "image" },
        }, { _id: false })],
        default: []
    },
    image3Layout: { type: String, enum: ["vertical", "rectangle"], default: "rectangle" },

    media4: {
        type: [new Schema({
            src: { type: String, default: "" },
            alt: { type: String, default: "" },
            thumbnail: { type: String, default: "" },
            type: { type: String, enum: ["image", "video"], default: "image" },
        }, { _id: false })],
        default: []
    },
    image4Layout: { type: String, enum: ["vertical", "rectangle"], default: "vertical" },

    // Old fields for backward compatibility
    imageSrc: { type: String, default: "" },
    imageAlt: { type: String, default: "" },
    imageType: { type: String, enum: ["image", "video"], default: "image" },
    image2Src: { type: String, default: "" },
    image2Alt: { type: String, default: "" },
    image2Type: { type: String, enum: ["image", "video"], default: "image" },
    image3Src: { type: String, default: "" },
    image3Alt: { type: String, default: "" },
    image3Type: { type: String, enum: ["image", "video"], default: "image" },
    image4Src: { type: String, default: "" },
    image4Alt: { type: String, default: "" },
    image4Type: { type: String, enum: ["image", "video"], default: "image" },

    // Reel Grid Media
    reelGridLabel: { type: String, default: "Results" },
    reelGridTitleLine1: { type: String, default: "Why" },
    reelGridTitleCrossWord: { type: String, default: "Us?" },
    reelGrid: {
        type: [{
            type: { type: String, enum: ["image", "video"], default: "image" },
            src: { type: String, default: "" },
            alt: { type: String, default: "" }
        }],
        default: []
    },

    // page 2nd 
    p2titleLine1: { type: String, default: "UGC Is Not" },
    p2titleCrossWord: { type: String, default: "Just" },
    p2titleWithBackground: { type: String, default: "About" },
    p2titleLine2: { type: String, default: "Creators" },


    // page 3rd
    p3titleLine1: { type: String, default: "It's A" },
    p3titleCrossWord: { type: String, default: "Whole" },
    p3titleLine2: { type: String, default: "Process" },
    p3titleWithBackground: { type: String, default: "And" },
    p3titleLine3: { type: String, default: "We've" },
    p3titleCrossWord2: { type: String, default: "Mastered" },
    p3titleLine4: { type: String, default: "It." },

    // Per-service custom "How We Work" steps
    howWeWork: {
        type: [{
            step: { type: String, default: "" },
            title: { type: String, default: "" },
            description: { type: String, default: "" },
            order: { type: Number, default: 0 }
        }],
        default: []
    },

}, { timestamps: true });

// Bypass Next.js model caching in development by deleting the existing model before redefining it.
if (mongoose.models.Service) {
    delete mongoose.models.Service;
}

export const Service = model("Service", ServiceSchema);
