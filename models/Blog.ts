import mongoose, { Schema, model, models } from "mongoose";

const BlogSchema = new Schema({
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    title: { type: String, required: true, default: "" },
    category: { type: String, default: "Marketing" },
    author: { type: String, default: "" },
    readTime: { type: String, default: "5 min read" },
    publishDate: { type: Date, default: null },

    // Listing / Card
    excerpt: { type: String, default: "" },
    coverImage: { type: String, default: "" },
    coverImageAlt: { type: String, default: "" },

    // Header Style (matching Site Aesthetics)
    titleLine1: { type: String, default: "" },
    titleCrossWord: { type: String, default: "" },
    titleLine2: { type: String, default: "" },

    // Page Content - Intro Section
    introHeading: { type: String, default: "" },
    introText: { type: String, default: "" },

    // Page Content - Media 1
    media1Src: { type: String, default: "" },
    media1Alt: { type: String, default: "" },

    // Page Content - Body Section 1
    section1Heading: { type: String, default: "" },
    section1Text: { type: String, default: "" },

    // Page Content - Highlight / Quote
    quoteText: { type: String, default: "" },
    quoteAuthor: { type: String, default: "" },

    // Page Content - Body Section 2
    section2Heading: { type: String, default: "" },
    section2Text: { type: String, default: "" },

    // Page Content - Media 2
    media2Src: { type: String, default: "" },
    media2Alt: { type: String, default: "" },

    // Page Content - Conclusion
    conclusionHeading: { type: String, default: "" },
    conclusionText: { type: String, default: "" },

    status: { type: String, enum: ["draft", "published"], default: "draft" },

    seo: {
        metaTitle: { type: String, default: "" },
        metaDescription: { type: String, default: "" },
    },
}, { timestamps: true });

export const Blog = models.Blog || model("Blog", BlogSchema);
