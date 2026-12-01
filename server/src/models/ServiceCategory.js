import mongoose from 'mongoose';
import { seoSubSchema } from './sharedSchemas.js';

const serviceCategorySchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Category name is required'], trim: true },
    slug: {
      type: String,
      required: [true, 'Category slug is required'],
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    tagline: { type: String, trim: true, default: '' },
    description: { type: String, trim: true, default: '' },
    bannerImage: { type: String, trim: true, default: '' },
    bannerPublicId: { type: String, trim: true, default: '' },
    icon: { type: String, trim: true, default: 'layers' },
    order: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: true, index: true },
    seo: { type: seoSubSchema, default: () => ({}) },
  },
  { timestamps: true }
);

export default mongoose.model('ServiceCategory', serviceCategorySchema);
