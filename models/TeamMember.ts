import { Schema, model, models } from "mongoose";

const TeamMemberSchema = new Schema({
    name: { type: String, required: true },
    role: { type: String, default: "" },
    subtitle: { type: String, default: "" },
    description: { type: String, default: "" },
    image: { type: String, default: "" },
    connectLink: { type: String, default: "" },
    socials: {
        type: [{
            platform: { type: String, enum: ["instagram", "linkedin", "x", "github"], default: "instagram" },
            href: { type: String, default: "" },
        }],
        default: [],
    },
    order: { type: Number, default: 0 },
}, { timestamps: true });

export const TeamMember = models.TeamMember || model("TeamMember", TeamMemberSchema);
