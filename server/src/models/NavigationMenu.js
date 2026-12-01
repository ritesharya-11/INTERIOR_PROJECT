import mongoose from 'mongoose';

const subMenuItemSchema = new mongoose.Schema(
  {
    label: { type: String, required: true, trim: true },
    url: { type: String, required: true, trim: true },
    isExternal: { type: Boolean, default: false },
    openInNewTab: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
    isVisible: { type: Boolean, default: true },
  },
  { _id: true }
);

const menuItemSchema = new mongoose.Schema(
  {
    label: { type: String, required: true, trim: true },
    url: { type: String, required: true, trim: true },
    pageSlug: { type: String, trim: true, default: '' },
    isExternal: { type: Boolean, default: false },
    openInNewTab: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
    isVisible: { type: Boolean, default: true },
    children: { type: [subMenuItemSchema], default: [] },
  },
  { _id: true }
);

const navigationMenuSchema = new mongoose.Schema(
  {
    location: {
      type: String,
      enum: ['header', 'footer_menu', 'footer_services', 'footer_legal'],
      required: true,
      unique: true,
    },
    title: { type: String, trim: true, default: '' },
    items: { type: [menuItemSchema], default: [] },
  },
  { timestamps: true }
);

export default mongoose.model('NavigationMenu', navigationMenuSchema);
