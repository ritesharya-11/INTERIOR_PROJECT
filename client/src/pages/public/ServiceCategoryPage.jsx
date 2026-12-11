import { useEffect, useState, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowRight, MapPin, ChevronRight } from 'lucide-react';
import api from '../../services/api';
import { useSite } from '../../context/SiteContext';
import Header from '../../components/common/Header';
import Footer from '../../components/common/Footer';
import DynamicMeta from '../../components/common/DynamicMeta';
import SectionRenderer from '../../components/sections/SectionRenderer';
import { LoadingState, ErrorState, EmptyState } from '../../components/common/LoadingState';

export default function ServiceCategoryPage() {
  const { categorySlug } = useParams();
  const { categories } = useSite();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadCategory = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.get(`/public/service-categories/${encodeURIComponent(categorySlug)}`);
      setData(res.data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Service category not found.');
    } finally {
      setLoading(false);
    }
  }, [categorySlug]);

  useEffect(() => {
    window.scrollTo(0, 0);
    loadCategory();
  }, [loadCategory]);

  const sections = data?.sections || [];
  const hasCustomSections = sections.length > 0;
  const activeSlug = data?.category?.slug || categorySlug;

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-bg)] text-[var(--color-text)]">
      {data?.category && (
        <DynamicMeta
          seo={data.page?.seo?.metaTitle ? data.page.seo : data.category.seo}
          routeKey={activeSlug}
          fallbackTitle={data.category.name}
        />
      )}

      <Header />

      <main className="flex-1 pt-[72px] sm:pt-20">
        {/* Breadcrumbs & Practice Switcher */}
        {!loading && !error && data?.category && (
          <div className="bg-[var(--color-surface)]/75 border-b border-black/10">
            <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 py-3 sm:py-3.5 flex flex-wrap items-center justify-between gap-3 sm:gap-4">
              <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-[10px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.18em]">
                <Link to="/" className="opacity-60 hover:opacity-100 hover:text-[var(--color-secondary)]">
                  Home
                </Link>
                <ChevronRight className="w-3 h-3 opacity-40" />
                <Link to="/services" className="opacity-60 hover:opacity-100 hover:text-[var(--color-secondary)]">
                  Services
                </Link>
                <ChevronRight className="w-3 h-3 opacity-40" />
                <span className="text-[var(--color-secondary)] font-semibold">{data.category.name}</span>
              </nav>

              {categories.length > 0 && (
                <div className="flex flex-wrap items-center gap-2">
                  {categories.map((cat) => {
                    const isCurrent = cat.slug === activeSlug;
                    return (
                      <Link
                        key={cat._id}
                        to={`/services/${cat.slug}`}
                        className={`px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] sm:tracking-[0.18em] border transition-colors ${
                          isCurrent
                            ? 'bg-[#1E1B18] text-[#FAF8F5] border-[#1E1B18]'
                            : 'bg-white/80 text-[#1E1B18] border-black/15 hover:border-[#B8924A]'
                        }`}
                      >
                        {cat.name}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {loading ? (
          <LoadingState />
        ) : error ? (
          <ErrorState message={error} onRetry={loadCategory} />
        ) : hasCustomSections ? (
          <>
            {sections.map((section) => (
              <SectionRenderer key={section._id} section={section} pageSlug={activeSlug} />
            ))}
          </>
        ) : (
          <>
            {/* Dynamic Category Hero */}
            <section className="relative min-h-[40vh] sm:min-h-[54vh] flex items-center justify-center text-white bg-[#1E1B18] py-12 sm:py-16 overflow-hidden">
              {data.category.bannerImage && (
                <img
                  src={data.category.bannerImage}
                  alt={data.category.name}
                  className="absolute inset-0 w-full h-full object-cover opacity-50"
                />
              )}
              <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-3 sm:space-y-4">
                <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.22em] sm:tracking-[0.24em] text-[#C9A45C]">
                  {data.category.tagline}
                </p>
                <h1 className="font-heading text-[2.15rem] sm:text-6xl lg:text-7xl uppercase">
                  {data.category.name}
                </h1>
                <p className="text-xs sm:text-sm text-white/80 max-w-2xl mx-auto">
                  {data.category.description}
                </p>
              </div>
            </section>

            {/* Subcategories Grid */}
            <section className="py-12 sm:py-20 max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 space-y-8 sm:space-y-12">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-black/10 pb-5 sm:pb-6">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-secondary)]">
                    Specializations
                  </p>
                  <h2 className="font-heading text-[1.85rem] sm:text-4xl uppercase mt-1">
                    {data.category.name} Services ({data.services?.length || 0})
                  </h2>
                </div>
                <Link to="/contact" className="editorial-link">
                  <span>Request Custom Consultation</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {data.services?.length === 0 ? (
                <EmptyState title="No services published in this category yet" />
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                  {data.services.map((svc) => (
                    <Link
                      key={svc._id}
                      to={`/services/${activeSlug}/${svc.slug}`}
                      className="group border border-black/10 bg-white/80 hover:border-[#B8924A] transition-all duration-300 flex flex-col"
                    >
                      <div className="aspect-[4/3] overflow-hidden bg-black/5 relative">
                        {svc.mainImage && (
                          <img
                            src={svc.mainImage}
                            alt={svc.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        )}
                        {svc.isFeatured && (
                          <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#B8924A] text-[#171411] text-[10px] font-semibold uppercase tracking-[0.16em]">
                            Featured
                          </span>
                        )}
                      </div>
                      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                        <div className="space-y-2">
                          <h3 className="font-heading text-2xl group-hover:text-[var(--color-secondary)] transition-colors">
                            {svc.title}
                          </h3>
                          <p className="text-xs opacity-70 line-clamp-3 leading-relaxed">
                            {svc.shortDescription || svc.description}
                          </p>
                        </div>
                        <div className="pt-3 border-t border-black/10 flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.18em]">
                          <span className="opacity-60 truncate">{svc.timeline || 'Turnkey Delivery'}</span>
                          <span className="inline-flex items-center gap-1.5 font-medium text-[var(--color-secondary)] group-hover:gap-2.5 transition-all shrink-0">
                            View Details <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}

              {data.projects?.length > 0 && (
                <div className="pt-10 sm:pt-12 border-t border-black/10 space-y-6 sm:space-y-8">
                  <h2 className="font-heading text-[1.85rem] sm:text-4xl uppercase">Related Projects</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {data.projects.map((proj) => (
                      <Link
                        key={proj._id}
                        to={`/projects/${proj.slug}`}
                        className="group border border-black/10 bg-white/80 hover:border-[#B8924A] transition-colors"
                      >
                        <div className="aspect-[4/3] overflow-hidden">
                          {proj.mainImage && (
                            <img
                              src={proj.mainImage}
                              alt={proj.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          )}
                        </div>
                        <div className="p-6 space-y-2">
                          <h3 className="font-heading text-2xl">{proj.title}</h3>
                          {proj.location && (
                            <p className="text-xs opacity-60 flex items-center gap-1.5">
                              <MapPin className="w-3.5 h-3.5" />
                              {proj.location}
                            </p>
                          )}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </section>
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}
