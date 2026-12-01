import { useEffect, useState, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../../services/api';
import Header from '../../components/common/Header';
import Footer from '../../components/common/Footer';
import DynamicMeta from '../../components/common/DynamicMeta';
import SectionRenderer from '../../components/sections/SectionRenderer';
import { LoadingState, ErrorState, EmptyState } from '../../components/common/LoadingState';

export default function DynamicPage({ forcedSlug = '', isPreview = false }) {
  const { slug: paramSlug } = useParams();
  const slug = (forcedSlug || paramSlug || 'home').toLowerCase();

  const [page, setPage] = useState(null);
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadPage = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const url = isPreview
        ? `/public/pages/${encodeURIComponent(slug)}?preview=true`
        : `/public/pages/${encodeURIComponent(slug)}`;
      const { data } = await api.get(url);
      if (data.success) {
        setPage(data.data.page);
        setSections(data.data.sections || []);
      }
    } catch (err) {
      setPage(null);
      setSections([]);
      setError(
        err.response?.status === 404
          ? 'This page does not exist or is currently unpublished.'
          : err.response?.data?.message || 'Unable to load page.'
      );
    } finally {
      setLoading(false);
    }
  }, [slug, isPreview]);

  useEffect(() => {
    window.scrollTo(0, 0);
    loadPage();
  }, [loadPage]);

  const visibleSections = isPreview
    ? sections.filter((s) => s.isVisible !== false)
    : sections;
  const startsWithHero = visibleSections[0]?.sectionType === 'hero';

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-bg)] text-[var(--color-text)]">
      {page && (
        <DynamicMeta
          seo={page.seo}
          routeKey={slug}
          fallbackTitle={page.title}
        />
      )}

      {isPreview && (
        <div className="fixed bottom-4 left-4 z-[90] bg-[#1E1B18] text-[#FAF8F5] px-4 py-2 rounded-full shadow-lg border border-[#C9A45C]/60 text-xs flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          <span>Admin Live Preview ({page?.status || 'draft'})</span>
          <Link to="/admin/pages" className="underline text-[#C9A45C]">
            Back to CMS
          </Link>
        </div>
      )}

      <Header transparentOverHero={startsWithHero} />

      <main className={`flex-1 ${startsWithHero ? '' : 'pt-20'}`}>
        {loading ? (
          <LoadingState />
        ) : error ? (
          <ErrorState message={error} onRetry={loadPage} />
        ) : visibleSections.length === 0 ? (
          <div className="max-w-3xl mx-auto px-6 py-24">
            <EmptyState
              title={page?.title || 'Empty Page'}
              description="No visible sections are configured for this page yet. Add or enable sections in the Admin Page Manager."
            />
          </div>
        ) : (
          visibleSections.map((section) => (
            <SectionRenderer key={section._id} section={section} pageSlug={slug} />
          ))
        )}
      </main>

      <Footer />
    </div>
  );
}
