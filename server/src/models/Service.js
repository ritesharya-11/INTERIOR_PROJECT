import mongoose from 'mongoose';
import { seoSubSchema, mediaItemSchema, specItemSchema } from './sharedSchemas.js';

const featureItemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true, default: '' },
  },
  { _id: false }
);

const materialItemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, trim: true, default: '' },
  },
  { _id: false }
);

const serviceSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, 'Service title is required'], unique: true, trim: true },
    slug: {
      type: String,
      required: [true, 'Service slug is required'],
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'ServiceCategory',
      required: [true, 'Service category is required'],
      index: true,
    },
    shortDescription: { type: String, trim: true, default: '' },
    description: { type: String, trim: true, default: '' },
    mainImage: { type: String, trim: true, default: '' },
    mainImagePublicId: { type: String, trim: true, default: '' },
    imageGallery: { type: [mediaItemSchema], default: [] },
    features: { type: [featureItemSchema], default: [] },
    specifications: { type: [specItemSchema], default: [] },
    materials: { type: [materialItemSchema], default: [] },
    relatedProjects: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Project' }],
    priceIndicator: { type: String, trim: true, default: '' },
    timeline: { type: String, trim: true, default: '' },
    order: { type: Number, default: 0 },
    isFeatured: { type: Boolean, default: false },
    isPublished: { type: Boolean, default: true, index: true },
    seo: { type: seoSubSchema, default: () => ({}) },
  },
  { timestamps: true }
);

export default mongoose.model('Service', serviceSchema);
