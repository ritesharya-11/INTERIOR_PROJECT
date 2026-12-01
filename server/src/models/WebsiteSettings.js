import mongoose from 'mongoose';
import { seoSubSchema } from './sharedSchemas.js';

const websiteSettingsSchema = new mongoose.Schema(
  {
    key: { type: String, default: 'global', unique: true },
    brandName: { type: String, required: true, trim: true },
    tagline: { type: String, trim: true, default: '' },
    logo: { type: String, trim: true, default: '' },
    logoLight: { type: String, trim: true, default: '' },
    logoFull: { type: String, trim: true, default: '' },
    favicon: { type: String, trim: true, default: '' },
    primaryColor: { type: String, default: '#1E1B18' },
    secondaryColor: { type: String, default: '#B8924A' },
    accentColor: { type: String, default: '#C9A45C' },
    backgroundColor: { type: String, default: '#FAF8F5' },
    surfaceColor: { type: String, default: '#EFE9E1' },
    textColor: { type: String, default: '#1E1B18' },
    headingFont: { type: String, default: 'Cormorant Garamond' },
    accentFont: { type: String, default: 'Playfair Display' },
    bodyFont: { type: String, default: 'Plus Jakarta Sans' },
    headerCta: {
      label: { type: String, trim: true, default: 'CONTACT' },
      url: { type: String, trim: true, default: '/contact' },
      isVisible: { type: Boolean, default: true },
    },
    footerDescription: { type: String, trim: true, default: '' },
    copyrightText: { type: String, trim: true, default: '' },
    marqueeText: { type: String, trim: true, default: 'GET IN TOUCH' },
    contactInfo: {
      companyName: { type: String, trim: true, default: '' },
      addresses: [{ label: String, line1: String, line2: String, city: String }],
      phones: [{ label: String, number: String }],
      emails: [{ label: String, email: String }],
      whatsappNumber: { type: String, trim: true, default: '' },
      businessHours: { type: String, trim: true, default: '' },
      googleMapsEmbedUrl: { type: String, trim: true, default: '' },
      googleMapsLink: { type: String, trim: true, default: '' },
    },
    socialLinks: {
      instagram: { type: String, trim: true, default: '' },
      facebook: { type: String, trim: true, default: '' },
      linkedin: { type: String, trim: true, default: '' },
      pinterest: { type: String, trim: true, default: '' },
      youtube: { type: String, trim: true, default: '' },
      behance: { type: String, trim: true, default: '' },
    },
    defaultSeo: { type: seoSubSchema, default: () => ({}) },
  },
  { timestamps: true }
);

export default mongoose.model('WebsiteSettings', websiteSettingsSchema);
