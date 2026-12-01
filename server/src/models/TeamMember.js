import mongoose from 'mongoose';

const teamMemberSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Member name is required'], trim: true },
    designation: { type: String, required: [true, 'Designation is required'], trim: true },
    bio: { type: String, trim: true, default: '' },
    photo: { type: String, trim: true, default: '' },
    photoPublicId: { type: String, trim: true, default: '' },
    email: { type: String, trim: true, default: '' },
    linkedin: { type: String, trim: true, default: '' },
    experienceYears: { type: String, trim: true, default: '' },
    specialty: { type: String, trim: true, default: '' },
    isPublished: { type: Boolean, default: true, index: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('TeamMember', teamMemberSchema);
