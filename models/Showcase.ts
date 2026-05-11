import { Schema, model, models } from "mongoose";

const ShowcaseSchema = new Schema({
    title: { type: String, required: true },
    category: { type: String, required: true },
    badge: { type: String, required: true },
    description: { type: String, required: true },
    accentColor: { type: String, default: "#7E3BED" },
    sticker1: { type: String, default: "BRAND DESIGN" },
    sticker2: { type: String, default: "LOGO DESIGN" },

    // Front images (overlaid on top)
    frontImages: {
        type: [{
            src: { type: String, required: true },
            alt: { type: String, default: "" },
            className: { type: String, default: "" }
        }],
        default: []
    },

    // Back images (background carousel)
    backImages: {
        type: [String],
        default: []
    },

    order: { type: Number, default: 0 },
    status: { type: String, enum: ["draft", "published"], default: "published" },
}, { timestamps: true });

export const Showcase = models.Showcase || model("Showcase", ShowcaseSchema);
