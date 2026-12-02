import express from 'express';
import rateLimit from 'express-rate-limit';
import { protect, authorizeRoles } from '../middleware/auth.js';
import { uploadMiddleware } from '../middleware/upload.js';
import {
  login,
  logout,
  getMe,
  updateProfile,
  listAdmins,
  createAdmin,
  updateAdmin,
  deleteAdmin,
} from '../controllers/authController.js';
import {
  listPages,
  getPageDetails,
  createPage,
  updatePage,
  togglePagePublish,
  deletePage,
  addSection,
  updateSection,
  deleteSection,
  reorderSections,
} from '../controllers/pageController.js';
import {
  listCategories,
  createCategory,
  updateCategory,
  deleteCategory,
  listServices,
  createService,
  updateService,
  deleteService,
  listProjects,
  createProject,
  updateProject,
  deleteProject,
  listGallery,
  createGalleryItem,
  createGalleryBulk,
  updateGalleryItem,
  deleteGalleryItem,
  reorderGallery,
  listTestimonials,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial,
  listTeam,
  createTeamMember,
  updateTeamMember,
  deleteTeamMember,
} from '../controllers/catalogController.js';
import {
  getDashboardStats,
  getWebsiteSettings,
  updateWebsiteSettings,
  listNavigationMenus,
  updateNavigationMenu,
  listSeoSettings,
  upsertSeoSetting,
  deleteSeoSetting,
  listEnquiries,
  updateEnquiry,
  deleteEnquiry,
  listContactMessages,
  updateContactMessage,
  deleteContactMessage,
  uploadSingleMedia,
  uploadMultipleMedia,
  deleteMediaAsset,
} from '../controllers/settingsController.js';

const router = express.Router();

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  validate: { xForwardedForHeader: false },
  message: { success: false, message: 'Too many login attempts. Please wait 15 minutes.' },
});

// Public Auth Routes
router.post('/auth/login', authLimiter, login);
router.post('/auth/logout', logout);

// Protected Admin Routes
router.use(protect);

router.get('/auth/me', getMe);
router.put('/auth/profile', updateProfile);

// Dashboard
router.get('/dashboard', getDashboardStats);

// Super Admin User Management
router.get('/users', authorizeRoles('super_admin'), listAdmins);
router.post('/users', authorizeRoles('super_admin'), createAdmin);
router.put('/users/:id', authorizeRoles('super_admin'), updateAdmin);
router.delete('/users/:id', authorizeRoles('super_admin'), deleteAdmin);

const canEdit = authorizeRoles('super_admin', 'editor');

// Pages & Sections
router.get('/pages', listPages);
router.get('/pages/:id', getPageDetails);
router.post('/pages', canEdit, createPage);
router.put('/pages/:id', canEdit, updatePage);
router.patch('/pages/:id/toggle-publish', canEdit, togglePagePublish);
router.delete('/pages/:id', canEdit, deletePage);

router.post('/pages/:pageId/sections', canEdit, addSection);
router.put('/pages/:pageId/sections/reorder', canEdit, reorderSections);
router.put('/sections/:sectionId', canEdit, updateSection);
router.delete('/sections/:sectionId', canEdit, deleteSection);

// Service Categories
router.get('/categories', listCategories);
router.post('/categories', canEdit, createCategory);
router.put('/categories/:id', canEdit, updateCategory);
router.delete('/categories/:id', canEdit, deleteCategory);

// Services
router.get('/services', listServices);
router.post('/services', canEdit, createService);
router.put('/services/:id', canEdit, updateService);
router.delete('/services/:id', canEdit, deleteService);

// Projects
router.get('/projects', listProjects);
router.post('/projects', canEdit, createProject);
router.put('/projects/:id', canEdit, updateProject);
router.delete('/projects/:id', canEdit, deleteProject);

// Gallery
router.get('/gallery', listGallery);
router.post('/gallery', canEdit, createGalleryItem);
router.post('/gallery/bulk', canEdit, createGalleryBulk);
router.put('/gallery/reorder', canEdit, reorderGallery);
router.put('/gallery/:id', canEdit, updateGalleryItem);
router.delete('/gallery/:id', canEdit, deleteGalleryItem);

// Testimonials
router.get('/testimonials', listTestimonials);
router.post('/testimonials', canEdit, createTestimonial);
router.put('/testimonials/:id', canEdit, updateTestimonial);
router.delete('/testimonials/:id', canEdit, deleteTestimonial);

// Team Members
router.get('/team', listTeam);
router.post('/team', canEdit, createTeamMember);
router.put('/team/:id', canEdit, updateTeamMember);
router.delete('/team/:id', canEdit, deleteTeamMember);

// Enquiries & Contact Messages
router.get('/enquiries', listEnquiries);
router.put('/enquiries/:id', canEdit, updateEnquiry);
router.delete('/enquiries/:id', canEdit, deleteEnquiry);

router.get('/contact-messages', listContactMessages);
router.put('/contact-messages/:id', canEdit, updateContactMessage);
router.delete('/contact-messages/:id', canEdit, deleteContactMessage);

// Navigation Menus
router.get('/navigation', listNavigationMenus);
router.put('/navigation/:location', canEdit, updateNavigationMenu);

// Global Website Settings
router.get('/settings', getWebsiteSettings);
router.put('/settings', canEdit, updateWebsiteSettings);

// SEO Settings
router.get('/seo', listSeoSettings);
router.post('/seo', canEdit, upsertSeoSetting);
router.delete('/seo/:id', canEdit, deleteSeoSetting);

// Media Uploads (Cloudinary / Local fallback)
router.post('/uploads/single', canEdit, uploadMiddleware.single('image'), uploadSingleMedia);
router.post('/uploads/multiple', canEdit, uploadMiddleware.array('images', 15), uploadMultipleMedia);
router.delete('/uploads', canEdit, deleteMediaAsset);

export default router;
