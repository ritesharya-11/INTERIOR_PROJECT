import { useState, useCallback } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { SiteProvider, useSite } from './context/SiteContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import { LoadingState } from './components/common/LoadingState';
import StudioLoader from './components/common/StudioLoader';
import WhatsAppSupport from './components/common/WhatsAppSupport';

// Public Pages (100% Dynamic CMS-Driven)
import DynamicPage from './pages/public/DynamicPage';
import ServiceCategoryPage from './pages/public/ServiceCategoryPage';
import ServiceDetailPage from './pages/public/ServiceDetailPage';
import ProjectsStatusPage from './pages/public/ProjectsStatusPage';
import ProjectDetailPage from './pages/public/ProjectDetailPage';

// Admin CMS Pages
import AdminLogin from './pages/admin/AdminLogin';
import AdminLayout from './pages/admin/AdminLayout';
import DashboardOverview from './pages/admin/DashboardOverview';
import PageManager from './pages/admin/PageManager';
import PageEditor from './pages/admin/PageEditor';
import ServiceManager from './pages/admin/ServiceManager';
import ProjectManager from './pages/admin/ProjectManager';
import GalleryManager from './pages/admin/GalleryManager';
import TestimonialManager from './pages/admin/TestimonialManager';
import TeamManager from './pages/admin/TeamManager';
import EnquiryManager from './pages/admin/EnquiryManager';
import NavigationManager from './pages/admin/NavigationManager';
import WebsiteSettingsManager from './pages/admin/WebsiteSettingsManager';
import SeoManager from './pages/admin/SeoManager';
import AdminUsersManager from './pages/admin/AdminUsersManager';

function ProtectedAdminRoute({ children }) {
  const { admin, loading } = useAuth();
  if (loading) return <LoadingState message="Verifying CMS session..." />;
  if (!admin) return <Navigate to="/admin/login" replace />;
  return children;
}

function InitialLoaderGate() {
  const { loading, error } = useSite();
  const [showInitialLoader, setShowInitialLoader] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.location.pathname.startsWith('/admin');
  });

  const handleComplete = useCallback(() => {
    setShowInitialLoader(false);
  }, []);

  if (!showInitialLoader) return null;

  return (
    <StudioLoader
      isReady={!loading}
      hasError={Boolean(error)}
      onComplete={handleComplete}
    />
  );
}

export default function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <SiteProvider>
          <InitialLoaderGate />
          <BrowserRouter>
            <Routes>
              {/* Public Dynamic Routes */}
              <Route path="/" element={<DynamicPage forcedSlug="home" />} />
              <Route path="/services/corporates" element={<Navigate to="/services/commercial-interior" replace />} />
              <Route path="/services/corporate-interior" element={<Navigate to="/services/commercial-interior" replace />} />
              <Route path="/services/industrial" element={<Navigate to="/services/industrial-interior" replace />} />
              <Route path="/services/residential" element={<Navigate to="/services/home-interior" replace />} />
              <Route path="/services/residential-interior" element={<Navigate to="/services/home-interior" replace />} />
              <Route path="/services/:categorySlug" element={<ServiceCategoryPage />} />
              <Route path="/services/:categorySlug/:serviceSlug" element={<ServiceDetailPage />} />
              <Route path="/projects/ongoing" element={<ProjectsStatusPage status="ongoing" />} />
              <Route path="/projects/completed" element={<ProjectsStatusPage status="completed" />} />
              <Route path="/projects/:slug" element={<ProjectDetailPage />} />

              {/* Admin Live Preview Route (renders draft & hidden-protected preview with admin auth) */}
              <Route
                path="/preview/:slug"
                element={
                  <ProtectedAdminRoute>
                    <DynamicPage isPreview />
                  </ProtectedAdminRoute>
                }
              />

              {/* Admin Portal */}
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route
                path="/admin"
                element={
                  <ProtectedAdminRoute>
                    <AdminLayout />
                  </ProtectedAdminRoute>
                }
              >
                <Route index element={<DashboardOverview />} />
                <Route path="pages" element={<PageManager />} />
                <Route path="pages/:id" element={<PageEditor />} />
                <Route path="services" element={<ServiceManager />} />
                <Route path="projects" element={<ProjectManager />} />
                <Route path="gallery" element={<GalleryManager />} />
                <Route path="testimonials" element={<TestimonialManager />} />
                <Route path="team" element={<TeamManager />} />
                <Route path="enquiries" element={<EnquiryManager />} />
                <Route path="navigation" element={<NavigationManager />} />
                <Route path="settings" element={<WebsiteSettingsManager />} />
                <Route path="seo" element={<SeoManager />} />
                <Route path="users" element={<AdminUsersManager />} />
              </Route>

              {/* Any Dynamic CMS Page by Slug (/about, /services, /projects, /gallery, /contact, /journal, or custom pages!) */}
              <Route path="/:slug" element={<DynamicPage />} />
            </Routes>
            <WhatsAppSupport />
          </BrowserRouter>
        </SiteProvider>
      </AuthProvider>
    </ToastProvider>
  );
}
