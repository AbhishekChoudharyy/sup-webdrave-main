import mongoose, { Schema, model, models } from "mongoose";

const FAQSchema = new Schema({
    question: { type: String, required: true },
    answer: { type: String, required: true }, 
    pages: {
        type: [String],
        enum: ["homepage", "contact", "about", "services"],
        default: ["contact"],
    },
    order: { type: Number, default: 0 },
}, { timestamps: true });

export const FAQ = models.FAQ || model("FAQ", FAQSchema);
