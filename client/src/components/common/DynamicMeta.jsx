import { useEffect } from 'react';
import { useSite } from '../../context/SiteContext';

function setMetaTag(attrName, attrValue, content) {
  if (!content) return;
  let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export default function DynamicMeta({ seo = {}, routeKey = '', fallbackTitle = '' }) {
  const { settings, seoByRoute } = useSite();

  useEffect(() => {
    const routeSeo = routeKey && seoByRoute?.[routeKey]?.seo ? seoByRoute[routeKey].seo : {};
    const defaultSeo = settings?.defaultSeo || {};
    const brandName = settings?.brandName || '';

    const title =
      seo.metaTitle ||
      routeSeo.metaTitle ||
      (fallbackTitle && brandName ? `${fallbackTitle} | ${brandName}` : fallbackTitle) ||
      defaultSeo.metaTitle ||
      brandName ||
      'Interior Design Studio';

    const description =
      seo.metaDescription || routeSeo.metaDescription || defaultSeo.metaDescription || '';
    const keywords = seo.metaKeywords || routeSeo.metaKeywords || defaultSeo.metaKeywords || '';
    const ogTitle = seo.ogTitle || routeSeo.ogTitle || title;
    const ogDescription = seo.ogDescription || routeSeo.ogDescription || description;
    const ogImage = seo.ogImage || routeSeo.ogImage || defaultSeo.ogImage || settings?.logoFull || '';

    document.title = title;
    setMetaTag('name', 'description', description);
    if (keywords) setMetaTag('name', 'keywords', keywords);
    setMetaTag('property', 'og:title', ogTitle);
    setMetaTag('property', 'og:description', ogDescription);
    if (ogImage) setMetaTag('property', 'og:image', ogImage);
    setMetaTag('name', 'robots', seo.noIndex ? 'noindex, nofollow' : 'index, follow');

    if (seo.canonicalUrl) {
      let link = document.querySelector('link[rel="canonical"]');
      if (!link) {
        link = document.createElement('link');
        link.rel = 'canonical';
        document.head.appendChild(link);
      }
      link.href = seo.canonicalUrl;
    }
  }, [seo, routeKey, fallbackTitle, settings, seoByRoute]);

  return null;
}
