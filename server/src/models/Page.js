import mongoose from 'mongoose';
import { seoSubSchema } from './sharedSchemas.js';

const pageSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, 'Page title is required'], trim: true },
    slug: {
      type: String,
      required: [true, 'Page slug is required'],
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    description: { type: String, trim: true, default: '' },
    status: {
      type: String,
      enum: ['draft', 'published'],
      default: 'draft',
      index: true,
    },
    pageType: {
      type: String,
      enum: [
        'home',
        'about',
        'services',
        'service_category',
        'projects',
        'gallery',
        'contact',
        'journal',
        'custom',
      ],
      default: 'custom',
    },
    isSystemPage: { type: Boolean, default: false },
    seo: { type: seoSubSchema, default: () => ({}) },
    publishedAt: { type: Date },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin' },
  },
  { timestamps: true }
);

pageSchema.pre('save', function (next) {
  if (this.status === 'published' && !this.publishedAt) {
    this.publishedAt = new Date();
  }
  next();
});

export default mongoose.model('Page', pageSchema);
