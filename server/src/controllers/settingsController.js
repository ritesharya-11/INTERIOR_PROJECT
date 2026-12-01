import Page from '../models/Page.js';
import PageSection from '../models/PageSection.js';
import Service from '../models/Service.js';
import Project from '../models/Project.js';
import Gallery from '../models/Gallery.js';
import Testimonial from '../models/Testimonial.js';
import TeamMember from '../models/TeamMember.js';
import Enquiry from '../models/Enquiry.js';
import ContactMessage from '../models/ContactMessage.js';
import NavigationMenu from '../models/NavigationMenu.js';
import WebsiteSettings from '../models/WebsiteSettings.js';
import SEOSettings from '../models/SEOSettings.js';
import { sanitizeStructuredContent } from '../utils/sanitize.js';
import { storeUploadedFile, deleteStoredFile } from '../middleware/upload.js';
import { isCloudinaryConfigured } from '../config/cloudinary.js';

export const getDashboardStats = async (_req, res, next) => {
  try {
    const [
      pagesCount,
      publishedPagesCount,
      sectionsCount,
      servicesCount,
      projectsCount,
      galleryCount,
      testimonialsCount,
      teamCount,
      newEnquiriesCount,
      unreadMessagesCount,
      recentEnquiries,
      recentMessages,
    ] = await Promise.all([
      Page.countDocuments(),
      Page.countDocuments({ status: 'published' }),
      PageSection.countDocuments(),
      Service.countDocuments(),
      Project.countDocuments(),
      Gallery.countDocuments(),
      Testimonial.countDocuments(),
      TeamMember.countDocuments(),
      Enquiry.countDocuments({ status: 'new' }),
      ContactMessage.countDocuments({ status: 'unread' }),
      Enquiry.find().populate('serviceCategory', 'name').sort({ createdAt: -1 }).limit(5).lean(),
      ContactMessage.find().sort({ createdAt: -1 }).limit(5).lean(),
    ]);

    res.json({
      success: true,
      data: {
        counts: {
          pages: pagesCount,
          publishedPages: publishedPagesCount,
          sections: sectionsCount,
          services: servicesCount,
          projects: projectsCount,
          gallery: galleryCount,
          testimonials: testimonialsCount,
          team: teamCount,
          newEnquiries: newEnquiriesCount,
          unreadMessages: unreadMessagesCount,
        },
        recentEnquiries,
        recentMessages,
        cloudinaryConfigured: isCloudinaryConfigured(),
      },
    });
  } catch (err) {
    next(err);
  }
};

// ---- Website Global Settings ----
export const getWebsiteSettings = async (_req, res, next) => {
  try {
    let settings = await WebsiteSettings.findOne({ key: 'global' }).lean();
    if (!settings) {
      settings = await WebsiteSettings.create({
        key: 'global',
        brandName: 'Prikshita Interiors',
      });
    }
    res.json({ success: true, data: settings });
  } catch (err) {
    next(err);
  }
};

export const updateWebsiteSettings = async (req, res, next) => {
  try {
    const payload = sanitizeStructuredContent(req.body);
    delete payload.key;
    delete payload._id;
    const settings = await WebsiteSettings.findOneAndUpdate(
      { key: 'global' },
      { $set: payload },
      { new: true, upsert: true, runValidators: true }
    );
    res.json({ success: true, message: 'Website settings updated', data: settings });
  } catch (err) {
    next(err);
  }
};

// ---- Navigation Menus ----
export const listNavigationMenus = async (_req, res, next) => {
  try {
    const menus = await NavigationMenu.find().sort({ location: 1 }).lean();
    res.json({ success: true, data: menus });
  } catch (err) {
    next(err);
  }
};

export const updateNavigationMenu = async (req, res, next) => {
  try {
    const { location } = req.params;
    const payload = sanitizeStructuredContent(req.body);
    const menu = await NavigationMenu.findOneAndUpdate(
      { location },
      {
        $set: {
          location,
          title: payload.title || location,
          items: (payload.items || []).map((item, idx) => ({
            ...item,
            order: item.order !== undefined ? item.order : idx,
            children: (item.children || []).map((child, cIdx) => ({
              ...child,
              order: child.order !== undefined ? child.order : cIdx,
            })),
          })),
        },
      },
      { new: true, upsert: true, runValidators: true }
    );
    res.json({ success: true, message: 'Navigation menu updated', data: menu });
  } catch (err) {
    next(err);
  }
};

// ---- SEO Settings ----
export const listSeoSettings = async (_req, res, next) => {
  try {
    const items = await SEOSettings.find().sort({ routeKey: 1 }).lean();
    res.json({ success: true, data: items });
  } catch (err) {
    next(err);
  }
};

export const upsertSeoSetting = async (req, res, next) => {
  try {
    const payload = sanitizeStructuredContent(req.body);
    const routeKey = String(payload.routeKey || '').toLowerCase().trim();
    if (!routeKey) {
      return res.status(400).json({ success: false, message: 'routeKey is required' });
    }
    const item = await SEOSettings.findOneAndUpdate(
      { routeKey },
      { $set: { ...payload, routeKey } },
      { new: true, upsert: true, runValidators: true }
    );
    res.json({ success: true, message: 'SEO settings saved', data: item });
  } catch (err) {
    next(err);
  }
};

export const deleteSeoSetting = async (req, res, next) => {
  try {
    const item = await SEOSettings.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'SEO entry not found' });
    res.json({ success: true, message: 'SEO entry deleted' });
  } catch (err) {
    next(err);
  }
};

// ---- Enquiries ----
export const listEnquiries = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    const items = await Enquiry.find(filter)
      .populate('serviceCategory', 'name slug')
      .populate('service', 'title slug')
      .sort({ createdAt: -1 })
      .lean();
    res.json({ success: true, data: items });
  } catch (err) {
    next(err);
  }
};

export const updateEnquiry = async (req, res, next) => {
  try {
    const payload = sanitizeStructuredContent(req.body);
    const item = await Enquiry.findByIdAndUpdate(
      req.params.id,
      { $set: { status: payload.status, adminNotes: payload.adminNotes } },
      { new: true, runValidators: true }
    );
    if (!item) return res.status(404).json({ success: false, message: 'Enquiry not found' });
    res.json({ success: true, message: 'Enquiry updated', data: item });
  } catch (err) {
    next(err);
  }
};

export const deleteEnquiry = async (req, res, next) => {
  try {
    const item = await Enquiry.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Enquiry not found' });
    res.json({ success: true, message: 'Enquiry deleted' });
  } catch (err) {
    next(err);
  }
};

// ---- Contact Messages ----
export const listContactMessages = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    const items = await ContactMessage.find(filter).sort({ createdAt: -1 }).lean();
    res.json({ success: true, data: items });
  } catch (err) {
    next(err);
  }
};

export const updateContactMessage = async (req, res, next) => {
  try {
    const payload = sanitizeStructuredContent(req.body);
    const item = await ContactMessage.findByIdAndUpdate(
      req.params.id,
      { $set: { status: payload.status, adminNotes: payload.adminNotes } },
      { new: true, runValidators: true }
    );
    if (!item) return res.status(404).json({ success: false, message: 'Message not found' });
    res.json({ success: true, message: 'Contact message updated', data: item });
  } catch (err) {
    next(err);
  }
};

export const deleteContactMessage = async (req, res, next) => {
  try {
    const item = await ContactMessage.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Message not found' });
    res.json({ success: true, message: 'Contact message deleted' });
  } catch (err) {
    next(err);
  }
};

// ---- Media Upload ----
export const uploadSingleMedia = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No image file provided' });
    }
    const folder = req.body.folder || 'prikshita-interiors';
    const result = await storeUploadedFile(req.file, folder);
    res.status(201).json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
};

export const uploadMultipleMedia = async (req, res, next) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ success: false, message: 'No image files provided' });
    }
    const folder = req.body.folder || 'prikshita-interiors';
    const results = await Promise.all(req.files.map((file) => storeUploadedFile(file, folder)));
    res.status(201).json({ success: true, data: results });
  } catch (err) {
    next(err);
  }
};

export const deleteMediaAsset = async (req, res, next) => {
  try {
    const { publicId } = req.body;
    await deleteStoredFile(publicId);
    res.json({ success: true, message: 'Media asset removed' });
  } catch (err) {
    next(err);
  }
};
