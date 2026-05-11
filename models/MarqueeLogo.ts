import mongoose, { Schema, model, models } from "mongoose";

const MarqueeLogoSchema = new Schema({
    src: { type: String, required: true },
    alt: { type: String, default: "Partner logo" },
    order: { type: Number, default: 0 },
}, { timestamps: true });

export const MarqueeLogo = models.MarqueeLogo || model("MarqueeLogo", MarqueeLogoSchema);
