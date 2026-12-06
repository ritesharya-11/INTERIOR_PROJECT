import mongoose from 'mongoose';
import { seoSubSchema, mediaItemSchema, specItemSchema } from './sharedSchemas.js';

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, 'Project title is required'], trim: true },
    slug: {
      type: String,
      required: [true, 'Project slug is required'],
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'ServiceCategory',
      required: [true, 'Project category is required'],
      index: true,
    },
    service: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Service',
    },
    shortDescription: { type: String, trim: true, default: '' },
    description: { type: String, trim: true, default: '' },
    location: { type: String, trim: true, default: '' },
    completionDate: { type: String, trim: true, default: '' },
    clientName: { type: String, trim: true, default: '' },
    areaSize: { type: String, trim: true, default: '' },
    status: {
      type: String,
      enum: ['ongoing', 'completed'],
      default: 'completed',
      index: true,
    },
    mainImage: { type: String, trim: true, default: '' },
    mainImagePublicId: { type: String, trim: true, default: '' },
    gallery: { type: [mediaItemSchema], default: [] },
    materialsUsed: [{ type: String, trim: true }],
    specifications: { type: [specItemSchema], default: [] },
    isFeatured: { type: Boolean, default: false, index: true },
    isPublished: { type: Boolean, default: true, index: true },
    order: { type: Number, default: 0 },
    seo: { type: seoSubSchema, default: () => ({}) },
  },
  { timestamps: true }
);

export default mongoose.model('Project', projectSchema);
