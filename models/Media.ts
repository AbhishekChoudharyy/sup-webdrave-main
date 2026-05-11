import mongoose, { Document, Model, Schema } from 'mongoose';

export interface IMedia extends Document {
    url: string;
    public_id: string;
    resource_type: 'image' | 'video' | 'raw' | 'auto';
    format?: string;
    size?: number;
    filename?: string;
    createdAt: Date;
    updatedAt: Date;
}

const MediaSchema = new Schema<IMedia>({
    url: { type: String, required: true },
    public_id: { type: String, required: true },
    resource_type: { type: String, required: true, enum: ['image', 'video', 'raw', 'auto'], default: 'image' },
    format: { type: String },
    size: { type: Number },
    filename: { type: String },
}, { timestamps: true });

export const Media: Model<IMedia> = mongoose.models.Media || mongoose.model<IMedia>('Media', MediaSchema);
