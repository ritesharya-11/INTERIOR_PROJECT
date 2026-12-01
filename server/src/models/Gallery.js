import mongoose from 'mongoose';

const gallerySchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, 'Image title is required'], trim: true },
    description: { type: String, trim: true, default: '' },
    imageUrl: { type: String, required: [true, 'Image URL is required'], trim: true },
    publicId: { type: String, trim: true, default: '' },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'ServiceCategory',
      required: [true, 'Category is required'],
      index: true,
    },
    tags: [{ type: String, trim: true }],
    isFeatured: { type: Boolean, default: false, index: true },
    isPublished: { type: Boolean, default: true, index: true },
    order: { type: Number, default: 0, index: true },
  },
  { timestamps: true }
);

export default mongoose.model('Gallery', gallerySchema);
