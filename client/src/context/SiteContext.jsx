import { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react';
import api from '../services/api';

const SiteContext = createContext(null);

export function SiteProvider({ children }) {
  const [settings, setSettings] = useState(null);
  const [navigation, setNavigation] = useState({});
  const [categories, setCategories] = useState([]);
  const [services, setServices] = useState([]);
  const [seoByRoute, setSeoByRoute] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchBootstrap = useCallback(async () => {
    try {
      setError('');
      const { data } = await api.get('/public/bootstrap');
      if (data.success) {
        const {
          settings: s,
          navigation: n,
          categories: c,
          services: svc,
          seoByRoute: seo,
        } = data.data;
        setSettings(s || null);
        setNavigation(n || {});
        setCategories(c || []);
        setSeoByRoute(seo || {});

        if (Array.isArray(svc) && svc.length > 0) {
          setServices(svc);
        } else {
          try {
            const svcRes = await api.get('/public/services');
            setServices(svcRes.data?.data || []);
          } catch {
            setServices([]);
          }
        }
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load website configuration');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBootstrap();
  }, [fetchBootstrap]);

  const servicesByCategory = useMemo(() => {
    const grouped = {};
    for (const svc of services) {
      const catSlug = svc.category?.slug;
      if (!catSlug) continue;
      if (!grouped[catSlug]) grouped[catSlug] = [];
      grouped[catSlug].push(svc);
    }
    return grouped;
  }, [services]);

  // Apply dynamic CSS custom properties & favicon from MongoDB WebsiteSettings
  useEffect(() => {
    if (!settings) return;
    const root = document.documentElement;
    if (settings.primaryColor) root.style.setProperty('--color-primary', settings.primaryColor);
    if (settings.secondaryColor) root.style.setProperty('--color-secondary', settings.secondaryColor);
    if (settings.accentColor) root.style.setProperty('--color-accent', settings.accentColor);
    if (settings.backgroundColor) root.style.setProperty('--color-bg', settings.backgroundColor);
    if (settings.surfaceColor) root.style.setProperty('--color-surface', settings.surfaceColor);
    if (settings.textColor) root.style.setProperty('--color-text', settings.textColor);
    if (settings.headingFont) {
      root.style.setProperty('--font-heading', `'${settings.headingFont}', Georgia, serif`);
    }
    if (settings.accentFont) {
      root.style.setProperty('--font-accent', `'${settings.accentFont}', Georgia, serif`);
    }
    if (settings.bodyFont) {
      root.style.setProperty('--font-body', `'${settings.bodyFont}', system-ui, sans-serif`);
    }

    if (settings.favicon) {
      let link = document.querySelector("link[rel~='icon']");
      if (!link) {
        link = document.createElement('link');
        link.rel = 'icon';
        document.head.appendChild(link);
      }
      link.href = settings.favicon;
    }
  }, [settings]);

  return (
    <SiteContext.Provider
      value={{
        settings,
        navigation,
        categories,
        services,
        servicesByCategory,
        seoByRoute,
        loading,
        error,
        refreshSite: fetchBootstrap,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export const useSite = () => useContext(SiteContext);
