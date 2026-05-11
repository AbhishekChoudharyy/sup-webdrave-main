import mongoose, { Schema, model, models } from "mongoose";

const LeadSchema = new Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    brandName: { type: String, default: "" },
    phone: { type: String, default: "" },
    instagram: { type: String, default: "" },
    requirement: { type: String, default: "" },
    source: { type: String, default: "website" },
    service: { type: String, default: "general" },
    utm_source: { type: String, default: "" },
    utm_medium: { type: String, default: "" },
    utm_campaign: { type: String, default: "" },
    utm_content: { type: String, default: "" },
    utm_term: { type: String, default: "" },
    status: { type: String, enum: ["new", "contacted", "qualified", "lost"], default: "new" },
    createdAt: { type: Date, default: Date.now },
});

export const Lead = models.Lead || model("Lead", LeadSchema);
