import mongoose from 'mongoose';
import { mediaItemSchema } from './sharedSchemas.js';

export const SECTION_TYPES = [
  'hero',
  'about_intro',
  'services_overview',
  'service_category_showcase',
  'featured_projects',
  'why_choose_us',
  'working_process',
  'stats',
  'testimonials',
  'client_logos',
  'gallery',
  'journal_notes',
  'contact_cta',
  'team',
  'company_story',
  'rich_content',
  'marquee_banner',
];

const pageSectionSchema = new mongoose.Schema(
  {
    page: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Page',
      required: true,
      index: true,
    },
    sectionType: {
      type: String,
      enum: SECTION_TYPES,
      required: [true, 'Section type is required'],
    },
    adminLabel: { type: String, trim: true, default: '' },
    order: { type: Number, default: 0, index: true },
    isVisible: { type: Boolean, default: true, index: true },
    content: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    images: {
      type: [mediaItemSchema],
      default: [],
    },
    config: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
  },
  { timestamps: true }
);

pageSectionSchema.index({ page: 1, order: 1 });

export default mongoose.model('PageSection', pageSectionSchema);
