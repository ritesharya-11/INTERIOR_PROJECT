import Page from '../models/Page.js';
import PageSection from '../models/PageSection.js';
import ServiceCategory from '../models/ServiceCategory.js';
import Service from '../models/Service.js';
import Project from '../models/Project.js';
import Gallery from '../models/Gallery.js';
import Testimonial from '../models/Testimonial.js';
import TeamMember from '../models/TeamMember.js';
import NavigationMenu from '../models/NavigationMenu.js';
import WebsiteSettings from '../models/WebsiteSettings.js';
import SEOSettings from '../models/SEOSettings.js';
import ContactMessage from '../models/ContactMessage.js';
import Enquiry from '../models/Enquiry.js';
import { sanitizeText } from '../utils/sanitize.js';

const CATEGORY_SLUG_ALIASES = {
  'corporate-interior': 'commercial-interior',
  corporates: 'commercial-interior',
  corporate: 'commercial-interior',
  industrial: 'industrial-interior',
  'residential-interior': 'home-interior',
  residential: 'home-interior',
};

const normalizeCategorySlug = (slug = '') => {
  const clean = String(slug || '').toLowerCase().trim();
  return CATEGORY_SLUG_ALIASES[clean] || clean;
};

export const getBootstrapData = async (_req, res, next) => {
  try {
    const [settings, menus, categories, services, seoList] = await Promise.all([
      WebsiteSettings.findOne({ key: 'global' }).lean(),
      NavigationMenu.find().lean(),
      ServiceCategory.find({ isPublished: true }).sort({ order: 1, createdAt: 1 }).lean(),
      Service.find({ isPublished: true })
        .select('title slug shortDescription mainImage timeline category isFeatured order')
        .populate('category', 'name slug')
        .sort({ order: 1, createdAt: 1 })
        .lean(),
      SEOSettings.find().lean(),
    ]);

    const navigation = {};
    for (const menu of menus) {
      navigation[menu.location] = {
        ...menu,
        items: (menu.items || [])
          .filter((item) => item.isVisible !== false)
          .sort((a, b) => (a.order || 0) - (b.order || 0))
          .map((item) => ({
            ...item,
            children: (item.children || [])
              .filter((child) => child.isVisible !== false)
              .sort((a, b) => (a.order || 0) - (b.order || 0)),
          })),
      };
    }

    const seoByRoute = {};
    for (const item of seoList) {
      seoByRoute[item.routeKey] = item;
    }

    res.json({
      success: true,
      data: {
        settings,
        navigation,
        categories,
        services,
        seoByRoute,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getPageBySlug = async (req, res, next) => {
  try {
    const slug = (req.params.slug || 'home').toLowerCase().trim();
    const isPreview = req.query.preview === 'true' && Boolean(req.admin);

    const query = isPreview ? { slug } : { slug, status: 'published' };
    const page = await Page.findOne(query).lean();

    if (!page) {
      return res.status(404).json({
        success: false,
        message: 'Page not found or currently unpublished',
      });
    }

    const sectionQuery = isPreview ? { page: page._id } : { page: page._id, isVisible: true };
    const sections = await PageSection.find(sectionQuery).sort({ order: 1, createdAt: 1 }).lean();

    res.json({
      success: true,
      data: {
        page,
        sections,
        isPreview,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getServiceCategories = async (_req, res, next) => {
  try {
    const categories = await ServiceCategory.find({ isPublished: true }).sort({ order: 1 }).lean();
    res.json({ success: true, data: categories });
  } catch (error) {
    next(error);
  }
};

export const getServiceCategoryDetail = async (req, res, next) => {
  try {
    const slug = normalizeCategorySlug(req.params.slug);
    const category = await ServiceCategory.findOne({ slug, isPublished: true }).lean();
    if (!category) {
      return res.status(404).json({ success: false, message: 'Service category not found' });
    }

    const [services, projects, gallery, page] = await Promise.all([
      Service.find({ category: category._id, isPublished: true })
        .populate('category', 'name slug')
        .populate('relatedProjects', 'title slug mainImage location completionDate')
        .sort({ order: 1, createdAt: 1 })
        .lean(),
      Project.find({ category: category._id, isPublished: true })
        .populate('category', 'name slug')
        .sort({ isFeatured: -1, order: 1, createdAt: -1 })
        .lean(),
      Gallery.find({ category: category._id, isPublished: true })
        .populate('category', 'name slug')
        .sort({ order: 1, createdAt: -1 })
        .lean(),
      Page.findOne({ slug, status: 'published' }).lean(),
    ]);

    let sections = [];
    if (page) {
      sections = await PageSection.find({ page: page._id, isVisible: true })
        .sort({ order: 1, createdAt: 1 })
        .lean();
    }

    res.json({
      success: true,
      data: {
        category,
        services,
        projects,
        gallery,
        page,
        sections,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getServices = async (req, res, next) => {
  try {
    const filter = { isPublished: true };
    if (req.query.categorySlug) {
      const cat = await ServiceCategory.findOne({
        slug: normalizeCategorySlug(req.query.categorySlug),
        isPublished: true,
      }).lean();
      if (!cat) return res.json({ success: true, data: [] });
      filter.category = cat._id;
    }
    if (req.query.featured === 'true') {
      filter.isFeatured = true;
    }

    const services = await Service.find(filter)
      .populate('category', 'name slug')
      .populate('relatedProjects', 'title slug mainImage location')
      .sort({ order: 1, createdAt: 1 })
      .lean();

    res.json({ success: true, data: services });
  } catch (error) {
    next(error);
  }
};

export const getServiceBySlug = async (req, res, next) => {
  try {
    const service = await Service.findOne({
      slug: req.params.slug.toLowerCase().trim(),
      isPublished: true,
    })
      .populate('category', 'name slug description tagline bannerImage')
      .populate({
        path: 'relatedProjects',
        match: { isPublished: true },
        select: 'title slug shortDescription mainImage location completionDate areaSize',
      })
      .lean();

    if (!service) {
      return res.status(404).json({ success: false, message: 'Service not found' });
    }

    // Include matching category projects, gallery photography, and sibling related services
    const [categoryProjects, categoryGallery, relatedServices] = await Promise.all([
      Project.find({
        category: service.category?._id,
        isPublished: true,
      })
        .populate('category', 'name slug')
        .sort({ isFeatured: -1, order: 1 })
        .limit(6)
        .lean(),
      Gallery.find({
        category: service.category?._id,
        isPublished: true,
      })
        .populate('category', 'name slug')
        .sort({ isFeatured: -1, order: 1 })
        .limit(9)
        .lean(),
      Service.find({
        category: service.category?._id,
        _id: { $ne: service._id },
        isPublished: true,
      })
        .populate('category', 'name slug')
        .select('title slug shortDescription mainImage timeline category isFeatured')
        .sort({ isFeatured: -1, order: 1, createdAt: 1 })
        .limit(6)
        .lean(),
    ]);

    res.json({
      success: true,
      data: {
        service,
        categoryProjects,
        categoryGallery,
        relatedServices,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getProjects = async (req, res, next) => {
  try {
    const filter = { isPublished: true };
    if (req.query.featured === 'true') filter.isFeatured = true;
    if (req.query.status === 'ongoing') {
      filter.status = 'ongoing';
    } else if (req.query.status === 'completed') {
      filter.status = { $ne: 'ongoing' };
    }
    if (req.query.categorySlug) {
      const cat = await ServiceCategory.findOne({
        slug: req.query.categorySlug.toLowerCase().trim(),
      }).lean();
      if (!cat) return res.json({ success: true, data: [] });
      filter.category = cat._id;
    }

    let query = Project.find(filter)
      .populate('category', 'name slug')
      .populate('service', 'title slug')
      .sort({ isFeatured: -1, order: 1, createdAt: -1 });

    if (req.query.limit) {
      query = query.limit(Number(req.query.limit));
    }

    const projects = await query.lean();
    res.json({ success: true, data: projects });
  } catch (error) {
    next(error);
  }
};

export const getProjectBySlug = async (req, res, next) => {
  try {
    const project = await Project.findOne({
      slug: req.params.slug.toLowerCase().trim(),
      isPublished: true,
    })
      .populate('category', 'name slug')
      .populate('service', 'title slug')
      .lean();

    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    const related = await Project.find({
      category: project.category?._id,
      _id: { $ne: project._id },
      isPublished: true,
    })
      .populate('category', 'name slug')
      .limit(3)
      .lean();

    res.json({ success: true, data: { project, related } });
  } catch (error) {
    next(error);
  }
};

export const getGallery = async (req, res, next) => {
  try {
    const filter = { isPublished: true };
    if (req.query.featured === 'true') filter.isFeatured = true;
    if (req.query.categorySlug) {
      const cat = await ServiceCategory.findOne({
        slug: req.query.categorySlug.toLowerCase().trim(),
      }).lean();
      if (!cat) return res.json({ success: true, data: [] });
      filter.category = cat._id;
    }

    let query = Gallery.find(filter)
      .populate('category', 'name slug')
      .sort({ order: 1, createdAt: -1 });

    if (req.query.limit) {
      query = query.limit(Number(req.query.limit));
    }

    const items = await query.lean();
    res.json({ success: true, data: items });
  } catch (error) {
    next(error);
  }
};

export const getTestimonials = async (req, res, next) => {
  try {
    const filter = { isPublished: true };
    if (req.query.featured === 'true') filter.isFeatured = true;
    const items = await Testimonial.find(filter)
      .populate('project', 'title slug')
      .sort({ order: 1, createdAt: -1 })
      .lean();
    res.json({ success: true, data: items });
  } catch (error) {
    next(error);
  }
};

export const getTeamMembers = async (_req, res, next) => {
  try {
    const members = await TeamMember.find({ isPublished: true })
      .sort({ order: 1, createdAt: 1 })
      .lean();
    res.json({ success: true, data: members });
  } catch (error) {
    next(error);
  }
};

export const submitContactMessage = async (req, res, next) => {
  try {
    const { name, email, phone, subject, message, sourcePage } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, and message are required',
      });
    }

    const doc = await ContactMessage.create({
      name: sanitizeText(name),
      email: sanitizeText(email),
      phone: sanitizeText(phone || ''),
      subject: sanitizeText(subject || 'Website Inquiry'),
      message: sanitizeText(message),
      sourcePage: sanitizeText(sourcePage || 'contact'),
    });

    res.status(201).json({
      success: true,
      message: 'Thank you. Your message has been received by our studio.',
      data: { _id: doc._id },
    });
  } catch (error) {
    next(error);
  }
};

export const submitEnquiry = async (req, res, next) => {
  try {
    const {
      name,
      email,
      phone,
      serviceCategory,
      service,
      projectType,
      propertySize,
      budgetRange,
      location,
      message,
    } = req.body;

    if (!name || !email || !phone) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, and phone are required',
      });
    }

    const doc = await Enquiry.create({
      name: sanitizeText(name),
      email: sanitizeText(email),
      phone: sanitizeText(phone),
      serviceCategory: serviceCategory || undefined,
      service: service || undefined,
      projectType: sanitizeText(projectType || ''),
      propertySize: sanitizeText(propertySize || ''),
      budgetRange: sanitizeText(budgetRange || ''),
      location: sanitizeText(location || ''),
      message: sanitizeText(message || ''),
    });

    res.status(201).json({
      success: true,
      message: 'Your consultation request has been submitted.',
      data: { _id: doc._id },
    });
  } catch (error) {
    next(error);
  }
};
