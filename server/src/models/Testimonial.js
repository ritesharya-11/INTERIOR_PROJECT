import mongoose from 'mongoose';

const testimonialSchema = new mongoose.Schema(
  {
    clientName: { type: String, required: [true, 'Client name is required'], trim: true },
    roleOrCompany: { type: String, trim: true, default: '' },
    location: { type: String, trim: true, default: '' },
    projectType: { type: String, trim: true, default: '' },
    quote: { type: String, required: [true, 'Testimonial quote is required'], trim: true },
    rating: { type: Number, min: 1, max: 5, default: 5 },
    avatar: { type: String, trim: true, default: '' },
    avatarPublicId: { type: String, trim: true, default: '' },
    project: { type: mongoose.Schema.Types.ObjectId, ref: 'Project' },
    isFeatured: { type: Boolean, default: true },
    isPublished: { type: Boolean, default: true, index: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('Testimonial', testimonialSchema);
