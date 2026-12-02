import express from 'express';
import rateLimit from 'express-rate-limit';
import {
  getBootstrapData,
  getPageBySlug,
  getServiceCategories,
  getServiceCategoryDetail,
  getServices,
  getServiceBySlug,
  getProjects,
  getProjectBySlug,
  getGallery,
  getTestimonials,
  getTeamMembers,
  submitContactMessage,
  submitEnquiry,
} from '../controllers/publicController.js';
import { optionalAdminAuth } from '../middleware/auth.js';

const router = express.Router();

const formLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  validate: { xForwardedForHeader: false },
  message: { success: false, message: 'Too many submissions. Please try again shortly.' },
});

router.get('/bootstrap', getBootstrapData);
router.get('/pages/:slug', optionalAdminAuth, getPageBySlug);
router.get('/service-categories', getServiceCategories);
router.get('/service-categories/:slug', getServiceCategoryDetail);
router.get('/services', getServices);
router.get('/services/:slug', getServiceBySlug);
router.get('/projects', getProjects);
router.get('/projects/:slug', getProjectBySlug);
router.get('/gallery', getGallery);
router.get('/testimonials', getTestimonials);
router.get('/team', getTeamMembers);
router.post('/contact', formLimiter, submitContactMessage);
router.post('/enquiries', formLimiter, submitEnquiry);

export default router;
