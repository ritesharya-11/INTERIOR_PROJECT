import mongoose from 'mongoose';
import { seoSubSchema } from './sharedSchemas.js';

const seoSettingsSchema = new mongoose.Schema(
  {
    routeKey: { type: String, required: true, unique: true, trim: true, lowercase: true },
    label: { type: String, required: true, trim: true },
    seo: { type: seoSubSchema, default: () => ({}) },
    structuredDataType: { type: String, trim: true, default: 'InteriorDesignBusiness' },
  },
  { timestamps: true }
);

export default mongoose.model('SEOSettings', seoSettingsSchema);
