import slugify from 'slugify';
import Page from '../models/Page.js';
import PageSection from '../models/PageSection.js';
import { sanitizeStructuredContent } from '../utils/sanitize.js';

const normalizeSlug = (raw) =>
  slugify(String(raw || ''), { lower: true, strict: true, trim: true });

export const listPages = async (_req, res, next) => {
  try {
    const pages = await Page.find().sort({ isSystemPage: -1, createdAt: 1 }).lean();
    const counts = await PageSection.aggregate([
      { $group: { _id: '$page', total: { $sum: 1 }, visible: { $sum: { $cond: ['$isVisible', 1, 0] } } } },
    ]);
    const countMap = new Map(counts.map((c) => [String(c._id), c]));

    const enriched = pages.map((p) => ({
      ...p,
      sectionCount: countMap.get(String(p._id))?.total || 0,
      visibleSectionCount: countMap.get(String(p._id))?.visible || 0,
    }));

    res.json({ success: true, data: enriched });
  } catch (error) {
    next(error);
  }
};

export const getPageDetails = async (req, res, next) => {
  try {
    const page = await Page.findById(req.params.id).lean();
    if (!page) return res.status(404).json({ success: false, message: 'Page not found' });

    const sections = await PageSection.find({ page: page._id })
      .sort({ order: 1, createdAt: 1 })
      .lean();

    res.json({ success: true, data: { page, sections } });
  } catch (error) {
    next(error);
  }
};

export const createPage = async (req, res, next) => {
  try {
    const { title, slug, description, status, pageType, seo } = req.body;
    const cleanSlug = normalizeSlug(slug || title);
    if (!cleanSlug) {
      return res.status(400).json({ success: false, message: 'A valid slug is required' });
    }

    const page = await Page.create({
      title,
      slug: cleanSlug,
      description: description || '',
      status: status || 'draft',
      pageType: pageType || 'custom',
      seo: sanitizeStructuredContent(seo || {}),
      updatedBy: req.admin._id,
    });

    res.status(201).json({ success: true, message: 'Page created', data: page });
  } catch (error) {
    next(error);
  }
};

export const updatePage = async (req, res, next) => {
  try {
    const page = await Page.findById(req.params.id);
    if (!page) return res.status(404).json({ success: false, message: 'Page not found' });

    const { title, slug, description, status, pageType, seo } = req.body;
    if (title !== undefined) page.title = title;
    if (slug !== undefined && slug !== page.slug) {
      if (page.slug === 'home') {
        return res.status(400).json({ success: false, message: 'Home page slug cannot be changed' });
      }
      page.slug = normalizeSlug(slug);
    }
    if (description !== undefined) page.description = description;
    if (status !== undefined) {
      page.status = status;
      if (status === 'published' && !page.publishedAt) {
        page.publishedAt = new Date();
      }
    }
    if (pageType !== undefined) page.pageType = pageType;
    if (seo !== undefined) page.seo = sanitizeStructuredContent(seo);
    page.updatedBy = req.admin._id;

    await page.save();
    res.json({ success: true, message: 'Page updated', data: page });
  } catch (error) {
    next(error);
  }
};

export const togglePagePublish = async (req, res, next) => {
  try {
    const page = await Page.findById(req.params.id);
    if (!page) return res.status(404).json({ success: false, message: 'Page not found' });

    if (page.slug === 'home' && page.status === 'published' && req.body.force !== true) {
      return res.status(400).json({
        success: false,
        message: 'Home page is a core route. Confirm explicitly to unpublish.',
      });
    }

    page.status = page.status === 'published' ? 'draft' : 'published';
    if (page.status === 'published') page.publishedAt = new Date();
    page.updatedBy = req.admin._id;
    await page.save();

    res.json({
      success: true,
      message: `Page ${page.status === 'published' ? 'published' : 'unpublished'}`,
      data: page,
    });
  } catch (error) {
    next(error);
  }
};

export const deletePage = async (req, res, next) => {
  try {
    const page = await Page.findById(req.params.id);
    if (!page) return res.status(404).json({ success: false, message: 'Page not found' });

    if (page.isSystemPage || page.slug === 'home') {
      return res.status(400).json({
        success: false,
        message: 'Protected system pages cannot be deleted. You can unpublish or edit its sections instead.',
      });
    }

    await PageSection.deleteMany({ page: page._id });
    await page.deleteOne();

    res.json({ success: true, message: 'Page and its sections deleted' });
  } catch (error) {
    next(error);
  }
};

export const addSection = async (req, res, next) => {
  try {
    const page = await Page.findById(req.params.pageId);
    if (!page) return res.status(404).json({ success: false, message: 'Page not found' });

    const { sectionType, adminLabel, isVisible, content, images, config, order } = req.body;
    const maxSection = await PageSection.findOne({ page: page._id }).sort({ order: -1 }).lean();
    const nextOrder = order !== undefined ? Number(order) : maxSection ? maxSection.order + 1 : 0;

    const section = await PageSection.create({
      page: page._id,
      sectionType,
      adminLabel: adminLabel || sectionType,
      order: nextOrder,
      isVisible: isVisible !== undefined ? isVisible : true,
      content: sanitizeStructuredContent(content || {}),
      images: sanitizeStructuredContent(images || []),
      config: sanitizeStructuredContent(config || {}),
    });

    res.status(201).json({ success: true, message: 'Section added', data: section });
  } catch (error) {
    next(error);
  }
};

export const updateSection = async (req, res, next) => {
  try {
    const section = await PageSection.findById(req.params.sectionId);
    if (!section) return res.status(404).json({ success: false, message: 'Section not found' });

    const { sectionType, adminLabel, isVisible, content, images, config, order } = req.body;
    if (sectionType !== undefined) section.sectionType = sectionType;
    if (adminLabel !== undefined) section.adminLabel = adminLabel;
    if (isVisible !== undefined) section.isVisible = isVisible;
    if (order !== undefined) section.order = Number(order);
    if (content !== undefined) {
      section.content = sanitizeStructuredContent(content);
      section.markModified('content');
    }
    if (images !== undefined) section.images = sanitizeStructuredContent(images);
    if (config !== undefined) {
      section.config = sanitizeStructuredContent(config);
      section.markModified('config');
    }

    await section.save();
    res.json({ success: true, message: 'Section updated', data: section });
  } catch (error) {
    next(error);
  }
};

export const deleteSection = async (req, res, next) => {
  try {
    const section = await PageSection.findByIdAndDelete(req.params.sectionId);
    if (!section) return res.status(404).json({ success: false, message: 'Section not found' });
    res.json({ success: true, message: 'Section removed' });
  } catch (error) {
    next(error);
  }
};

export const reorderSections = async (req, res, next) => {
  try {
    const { orderedIds } = req.body;
    if (!Array.isArray(orderedIds)) {
      return res.status(400).json({ success: false, message: 'orderedIds array is required' });
    }

    const bulkOps = orderedIds.map((id, idx) => ({
      updateOne: {
        filter: { _id: id, page: req.params.pageId },
        update: { $set: { order: idx } },
      },
    }));

    if (bulkOps.length > 0) {
      await PageSection.bulkWrite(bulkOps);
    }

    const sections = await PageSection.find({ page: req.params.pageId })
      .sort({ order: 1, createdAt: 1 })
      .lean();

    res.json({ success: true, message: 'Section order updated', data: sections });
  } catch (error) {
    next(error);
  }
};
