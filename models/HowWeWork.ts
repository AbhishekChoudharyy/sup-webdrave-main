import mongoose, { Schema, model, models } from "mongoose";

const HowWeWorkSchema = new Schema({
    step: { type: String, required: true }, // e.g., "01", "02", etc.
    title: { type: String, required: true },
    description: { type: String, required: true },
    status: { type: String, enum: ["draft", "published"], default: "published" },
    order: { type: Number, default: 0 },
}, {
    timestamps: true,
});

export default models?.HowWeWork || model("HowWeWork", HowWeWorkSchema);