import slugify from 'slugify';
import ServiceCategory from '../models/ServiceCategory.js';
import Service from '../models/Service.js';
import Project from '../models/Project.js';
import Gallery from '../models/Gallery.js';
import Testimonial from '../models/Testimonial.js';
import TeamMember from '../models/TeamMember.js';
import { sanitizeStructuredContent } from '../utils/sanitize.js';

const toSlug = (val) => slugify(String(val || ''), { lower: true, strict: true, trim: true });

// ---- Service Categories ----
export const listCategories = async (_req, res, next) => {
  try {
    const items = await ServiceCategory.find().sort({ order: 1, createdAt: 1 }).lean();
    res.json({ success: true, data: items });
  } catch (err) {
    next(err);
  }
};

export const createCategory = async (req, res, next) => {
  try {
    const payload = sanitizeStructuredContent(req.body);
    if (!payload.name?.trim()) {
      return res.status(400).json({ success: false, message: 'Category name is required' });
    }
    payload.slug = toSlug(payload.slug || payload.name);
    if (!payload.slug) {
      return res.status(400).json({ success: false, message: 'Valid category slug is required' });
    }
    const item = await ServiceCategory.create(payload);
    res.status(201).json({ success: true, message: 'Service category created', data: item });
  } catch (err) {
    next(err);
  }
};

export const updateCategory = async (req, res, next) => {
  try {
    const payload = sanitizeStructuredContent(req.body);
    if (payload.slug) payload.slug = toSlug(payload.slug);
    const item = await ServiceCategory.findByIdAndUpdate(req.params.id, payload, {
      new: true,
      runValidators: true,
    });
    if (!item) return res.status(404).json({ success: false, message: 'Category not found' });
    res.json({ success: true, message: 'Service category updated', data: item });
  } catch (err) {
    next(err);
  }
};

export const deleteCategory = async (req, res, next) => {
  try {
    const linkedServices = await Service.countDocuments({ category: req.params.id });
    if (linkedServices > 0) {
      return res.status(400).json({
        success: false,
        message: `Cannot delete category: ${linkedServices} services are assigned to it.`,
      });
    }
    const item = await ServiceCategory.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Category not found' });
    res.json({ success: true, message: 'Service category deleted' });
  } catch (err) {
    next(err);
  }
};

// ---- Services ----
export const listServices = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.category) filter.category = req.query.category;
    const items = await Service.find(filter)
      .populate('category', 'name slug')
      .populate('relatedProjects', 'title slug mainImage')
      .sort({ order: 1, createdAt: -1 })
      .lean();
    res.json({ success: true, data: items });
  } catch (err) {
    next(err);
  }
};

export const createService = async (req, res, next) => {
  try {
    const payload = sanitizeStructuredContent(req.body);
    if (!payload.title?.trim()) {
      return res.status(400).json({ success: false, message: 'Subcategory title is required' });
    }
    if (!payload.category || !(await ServiceCategory.exists({ _id: payload.category }))) {
      return res.status(400).json({ success: false, message: 'Valid parent service category is required' });
    }
    payload.slug = toSlug(payload.slug || payload.title);
    if (!payload.slug) {
      return res.status(400).json({ success: false, message: 'Valid service slug is required' });
    }
    const item = await Service.create(payload);
    const populated = await Service.findById(item._id)
      .populate('category', 'name slug')
      .populate('relatedProjects', 'title slug mainImage');
    res.status(201).json({ success: true, message: 'Service created', data: populated });
  } catch (err) {
    next(err);
  }
};

export const updateService = async (req, res, next) => {
  try {
    const payload = sanitizeStructuredContent(req.body);
    if (payload.category && !(await ServiceCategory.exists({ _id: payload.category }))) {
      return res.status(400).json({ success: false, message: 'Valid parent service category is required' });
    }
    if (payload.slug) payload.slug = toSlug(payload.slug);
    const item = await Service.findByIdAndUpdate(req.params.id, payload, {
      new: true,
      runValidators: true,
    })
      .populate('category', 'name slug')
      .populate('relatedProjects', 'title slug mainImage');
    if (!item) return res.status(404).json({ success: false, message: 'Service not found' });
    res.json({ success: true, message: 'Service updated', data: item });
  } catch (err) {
    next(err);
  }
};

export const deleteService = async (req, res, next) => {
  try {
    const item = await Service.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Service not found' });
    res.json({ success: true, message: 'Service deleted' });
  } catch (err) {
    next(err);
  }
};

// ---- Projects ----
export const listProjects = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.category) filter.category = req.query.category;
    const items = await Project.find(filter)
      .populate('category', 'name slug')
      .populate('service', 'title slug')
      .sort({ isFeatured: -1, order: 1, createdAt: -1 })
      .lean();
    res.json({ success: true, data: items });
  } catch (err) {
    next(err);
  }
};

export const createProject = async (req, res, next) => {
  try {
    const payload = sanitizeStructuredContent(req.body);
    payload.slug = toSlug(payload.slug || payload.title);
    const item = await Project.create(payload);
    const populated = await Project.findById(item._id)
      .populate('category', 'name slug')
      .populate('service', 'title slug');
    res.status(201).json({ success: true, message: 'Project created', data: populated });
  } catch (err) {
    next(err);
  }
};

export const updateProject = async (req, res, next) => {
  try {
    const payload = sanitizeStructuredContent(req.body);
    if (payload.slug) payload.slug = toSlug(payload.slug);
    const item = await Project.findByIdAndUpdate(req.params.id, payload, {
      new: true,
      runValidators: true,
    })
      .populate('category', 'name slug')
      .populate('service', 'title slug');
    if (!item) return res.status(404).json({ success: false, message: 'Project not found' });
    res.json({ success: true, message: 'Project updated', data: item });
  } catch (err) {
    next(err);
  }
};

export const deleteProject = async (req, res, next) => {
  try {
    const item = await Project.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Project not found' });
    res.json({ success: true, message: 'Project deleted' });
  } catch (err) {
    next(err);
  }
};

// ---- Gallery ----
export const listGallery = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.category) filter.category = req.query.category;
    const items = await Gallery.find(filter)
      .populate('category', 'name slug')
      .sort({ order: 1, createdAt: -1 })
      .lean();
    res.json({ success: true, data: items });
  } catch (err) {
    next(err);
  }
};

export const createGalleryItem = async (req, res, next) => {
  try {
    const payload = sanitizeStructuredContent(req.body);
    const maxItem = await Gallery.findOne().sort({ order: -1 }).lean();
    if (payload.order === undefined) payload.order = maxItem ? maxItem.order + 1 : 0;
    const item = await Gallery.create(payload);
    const populated = await Gallery.findById(item._id).populate('category', 'name slug');
    res.status(201).json({ success: true, message: 'Gallery item added', data: populated });
  } catch (err) {
    next(err);
  }
};

export const createGalleryBulk = async (req, res, next) => {
  try {
    const { items } = req.body;
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ success: false, message: 'Gallery items array is required' });
    }
    const maxItem = await Gallery.findOne().sort({ order: -1 }).lean();
    let baseOrder = maxItem ? maxItem.order + 1 : 0;
    const docs = items.map((entry) => ({
      ...sanitizeStructuredContent(entry),
      order: entry.order !== undefined ? entry.order : baseOrder++,
    }));
    const created = await Gallery.insertMany(docs);
    const populated = await Gallery.find({ _id: { $in: created.map((d) => d._id) } })
      .populate('category', 'name slug')
      .sort({ order: 1 });
    res.status(201).json({ success: true, message: `${created.length} gallery images added`, data: populated });
  } catch (err) {
    next(err);
  }
};

export const updateGalleryItem = async (req, res, next) => {
  try {
    const payload = sanitizeStructuredContent(req.body);
    const item = await Gallery.findByIdAndUpdate(req.params.id, payload, {
      new: true,
      runValidators: true,
    }).populate('category', 'name slug');
    if (!item) return res.status(404).json({ success: false, message: 'Gallery item not found' });
    res.json({ success: true, message: 'Gallery item updated', data: item });
  } catch (err) {
    next(err);
  }
};

export const deleteGalleryItem = async (req, res, next) => {
  try {
    const item = await Gallery.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Gallery item not found' });
    res.json({ success: true, message: 'Gallery item deleted' });
  } catch (err) {
    next(err);
  }
};

export const reorderGallery = async (req, res, next) => {
  try {
    const { orderedIds } = req.body;
    if (!Array.isArray(orderedIds)) {
      return res.status(400).json({ success: false, message: 'orderedIds array is required' });
    }
    const bulkOps = orderedIds.map((id, idx) => ({
      updateOne: { filter: { _id: id }, update: { $set: { order: idx } } },
    }));
    if (bulkOps.length > 0) await Gallery.bulkWrite(bulkOps);
    const items = await Gallery.find().populate('category', 'name slug').sort({ order: 1 }).lean();
    res.json({ success: true, message: 'Gallery order updated', data: items });
  } catch (err) {
    next(err);
  }
};

// ---- Testimonials ----
export const listTestimonials = async (_req, res, next) => {
  try {
    const items = await Testimonial.find().populate('project', 'title slug').sort({ order: 1, createdAt: -1 }).lean();
    res.json({ success: true, data: items });
  } catch (err) {
    next(err);
  }
};

export const createTestimonial = async (req, res, next) => {
  try {
    const item = await Testimonial.create(sanitizeStructuredContent(req.body));
    res.status(201).json({ success: true, message: 'Testimonial created', data: item });
  } catch (err) {
    next(err);
  }
};

export const updateTestimonial = async (req, res, next) => {
  try {
    const item = await Testimonial.findByIdAndUpdate(
      req.params.id,
      sanitizeStructuredContent(req.body),
      { new: true, runValidators: true }
    );
    if (!item) return res.status(404).json({ success: false, message: 'Testimonial not found' });
    res.json({ success: true, message: 'Testimonial updated', data: item });
  } catch (err) {
    next(err);
  }
};

export const deleteTestimonial = async (req, res, next) => {
  try {
    const item = await Testimonial.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Testimonial not found' });
    res.json({ success: true, message: 'Testimonial deleted' });
  } catch (err) {
    next(err);
  }
};

// ---- Team Members ----
export const listTeam = async (_req, res, next) => {
  try {
    const items = await TeamMember.find().sort({ order: 1, createdAt: 1 }).lean();
    res.json({ success: true, data: items });
  } catch (err) {
    next(err);
  }
};

export const createTeamMember = async (req, res, next) => {
  try {
    const item = await TeamMember.create(sanitizeStructuredContent(req.body));
    res.status(201).json({ success: true, message: 'Team member added', data: item });
  } catch (err) {
    next(err);
  }
};

export const updateTeamMember = async (req, res, next) => {
  try {
    const item = await TeamMember.findByIdAndUpdate(
      req.params.id,
      sanitizeStructuredContent(req.body),
      { new: true, runValidators: true }
    );
    if (!item) return res.status(404).json({ success: false, message: 'Team member not found' });
    res.json({ success: true, message: 'Team member updated', data: item });
  } catch (err) {
    next(err);
  }
};

export const deleteTeamMember = async (req, res, next) => {
  try {
    const item = await TeamMember.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Team member not found' });
    res.json({ success: true, message: 'Team member removed' });
  } catch (err) {
    next(err);
  }
};
