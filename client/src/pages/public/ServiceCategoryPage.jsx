import { useEffect, useState, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import api from '../../services/api';
import Header from '../../components/common/Header';
import Footer from '../../components/common/Footer';
import DynamicMeta from '../../components/common/DynamicMeta';
import SectionRenderer from '../../components/sections/SectionRenderer';
import { LoadingState, ErrorState, EmptyState } from '../../components/common/LoadingState';

export default function ServiceCategoryPage() {
  const { categorySlug } = useParams();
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
  const startsWithHero =
    hasCustomSections ? sections[0]?.sectionType === 'hero' : Boolean(data?.category?.bannerImage);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-bg)] text-[var(--color-text)]">
      {data?.category && (
        <DynamicMeta
          seo={data.page?.seo?.metaTitle ? data.page.seo : data.category.seo}
          routeKey={categorySlug}
          fallbackTitle={data.category.name}
        />
      )}

      <Header transparentOverHero={startsWithHero} />

      <main className={`flex-1 ${startsWithHero ? '' : 'pt-20'}`}>
        {loading ? (
          <LoadingState />
        ) : error ? (
          <ErrorState message={error} onRetry={loadCategory} />
        ) : hasCustomSections ? (
          sections.map((section) => (
            <SectionRenderer key={section._id} section={section} pageSlug={categorySlug} />
          ))
        ) : (
          <>
            {/* Fallback dynamic rendering purely from ServiceCategory + Service + Project MongoDB docs */}
            <section className="relative min-h-[54vh] flex items-center justify-center text-white bg-[#1E1B18] pt-24 pb-16">
              {data.category.bannerImage && (
                <img
                  src={data.category.bannerImage}
                  alt={data.category.name}
                  className="absolute inset-0 w-full h-full object-cover opacity-50"
                />
              )}
              <div className="relative z-10 max-w-4xl mx-auto px-6 text-center space-y-4">
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#C9A45C]">
                  {data.category.tagline}
                </p>
                <h1 className="font-heading text-5xl sm:text-7xl uppercase">
                  {data.category.name}
                </h1>
                <p className="text-sm text-white/80 max-w-2xl mx-auto">
                  {data.category.description}
                </p>
              </div>
            </section>

            <section className="py-20 max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
              <h2 className="font-heading text-4xl uppercase">Services</h2>
              {data.services?.length === 0 ? (
                <EmptyState title="No services published in this category yet" />
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {data.services.map((svc) => (
                    <Link
                      key={svc._id}
                      to={`/services/${categorySlug}/${svc.slug}`}
                      className="group border border-black/10 bg-white/80"
                    >
                      <div className="aspect-[4/3] overflow-hidden bg-black/5">
                        {svc.mainImage && (
                          <img
                            src={svc.mainImage}
                            alt={svc.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        )}
                      </div>
                      <div className="p-6 space-y-3">
                        <h3 className="font-heading text-2xl">{svc.title}</h3>
                        <p className="text-xs opacity-70 line-clamp-3">
                          {svc.shortDescription || svc.description}
                        </p>
                        <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[var(--color-secondary)]">
                          View Details <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              )}

              {data.projects?.length > 0 && (
                <div className="pt-12 border-t border-black/10 space-y-8">
                  <h2 className="font-heading text-4xl uppercase">Related Projects</h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {data.projects.map((proj) => (
                      <Link
                        key={proj._id}
                        to={`/projects/${proj.slug}`}
                        className="group border border-black/10 bg-white/80"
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
