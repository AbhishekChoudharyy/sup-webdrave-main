import { Schema, model, models } from "mongoose";

const TestimonialSchema = new Schema({
    name: { type: String, required: true },
    role: { type: String, default: "" },
    image: { type: String, default: "/images/testimonial/person.png" },
    rating: { type: Number, default: 5, min: 1, max: 5 },
    content: { type: String, required: true },
    gradient: { type: String, enum: ["purple", "green"], default: "purple" },
    featured: { type: Boolean, default: false },
    // Orbit logo info
    orbitSrc: { type: String, default: "" },
    orbitAlt: { type: String, default: "" },
    orbitAngle: { type: Number, default: 0 },
    orbitWidth: { type: Number, default: 56 },
    orbitHeight: { type: Number, default: 56 },
    orbitRing: { type: String, enum: ["inner", "outer", "none"], default: "none" },
    order: { type: Number, default: 0 },
}, { timestamps: true });

export const Testimonial = models.Testimonial || model("Testimonial", TestimonialSchema);
