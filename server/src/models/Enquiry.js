import mongoose from 'mongoose';

const enquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Name is required'], trim: true },
    email: { type: String, required: [true, 'Email is required'], trim: true, lowercase: true },
    phone: { type: String, required: [true, 'Phone is required'], trim: true },
    serviceCategory: { type: mongoose.Schema.Types.ObjectId, ref: 'ServiceCategory' },
    service: { type: mongoose.Schema.Types.ObjectId, ref: 'Service' },
    projectType: { type: String, trim: true, default: '' },
    propertySize: { type: String, trim: true, default: '' },
    budgetRange: { type: String, trim: true, default: '' },
    location: { type: String, trim: true, default: '' },
    message: { type: String, trim: true, default: '' },
    status: {
      type: String,
      enum: ['new', 'in_review', 'contacted', 'quoted', 'closed'],
      default: 'new',
      index: true,
    },
    adminNotes: { type: String, trim: true, default: '' },
  },
  { timestamps: true }
);

export default mongoose.model('Enquiry', enquirySchema);
