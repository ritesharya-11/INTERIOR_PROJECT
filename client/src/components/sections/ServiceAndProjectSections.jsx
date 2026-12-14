import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, MapPin } from 'lucide-react';
import api from '../../services/api';
import EditorialHeading from '../common/EditorialHeading';
import { EmptyState } from '../common/LoadingState';
import { resolveHomeSectionContent } from '../../utils/landingContentDefaults';

export function ServicesOverviewSection({ section, pageSlug }) {
  const c = resolveHomeSectionContent(section, pageSlug);
  const cfg = section.config || {};
  const featureImage = section.images?.[0]?.url || '';
  const cards = Array.isArray(c.cards) ? c.cards : [];
  const isLight = cfg.backgroundTheme === 'light';

  return (
    <section
      className={`py-14 sm:py-20 lg:py-28 border-t border-[#1E1B18]/10 ${isLight ? 'bg-[var(--color-bg)]' : 'bg-[var(--color-surface)]'
        } text-[var(--color-text)]`}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-14 items-start">
          {/* Left Sticky Editorial Intro + Showcase Image Column */}
          <div className="lg:col-span-5 space-y-4 sm:space-y-5 lg:sticky lg:top-24 lg:self-start">
            <div className="space-y-2.5 sm:space-y-3">
              {c.eyebrow && (
                <p className="text-[11px] font-medium uppercase tracking-[0.22em] sm:tracking-[0.26em] text-[#B8924A]">
                  {c.eyebrow}
                </p>
              )}
              <EditorialHeading
                text={c.heading}
                italicWord={c.italicWord}
                className="text-[2rem] sm:text-5xl lg:text-[3.4rem] uppercase text-[#1E1B18]"
              />
            </div>

            {c.subtitle && (
              <p className="text-sm leading-relaxed text-[#5C534A] max-w-md">
                {c.subtitle}
              </p>
            )}

            {c.ctaLabel && (
              <div className="pt-1">
                <Link
                  to={c.ctaLink || '/contact'}
                  className="w-full sm:w-auto justify-center inline-flex items-center gap-3 px-6 sm:px-7 py-3.5 bg-[#1E1B18] text-[#FAF8F5] hover:bg-[#B8924A] hover:text-[#171411] text-xs font-medium uppercase tracking-[0.2em] transition-colors"
                >
                  <span>{c.ctaLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            )}

            {featureImage && (
              <div className="hidden lg:block aspect-[16/9] max-h-52 w-full overflow-hidden border border-[#1E1B18]/15 bg-[#FAF8F5] mt-2">
                <img
                  src={featureImage}
                  alt={c.heading || 'Architectural Studio'}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {c.footerNote && (
              <div className="pt-4 border-t border-[#1E1B18]/15 max-w-sm">
                <p className="text-xs leading-relaxed text-[#7A6F64]">
                  {c.footerNote}
                </p>
              </div>
            )}
          </div>

          {/* Right 2x2 Framed Architectural Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
            {cards.map((card, idx) => (
              <Link
                key={idx}
                to={card.link || '/services'}
                className="group bg-[#FAF8F5] border border-[#1E1B18]/15 hover:border-[#B8924A] flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_45px_-20px_rgba(30,27,24,0.22)]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EFE9E1] border-b border-[#1E1B18]/10">
                  {card.image && (
                    <img
                      src={card.image}
                      alt={card.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  )}
                  <span className="absolute top-3 left-3 w-9 h-9 bg-[#171411]/90 border border-[#C9A45C]/40 text-[#C9A45C] font-heading italic text-base flex items-center justify-center">
                    {card.number || `0${idx + 1}`}
                  </span>
                  <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#B8924A] group-hover:w-full transition-all duration-500" />
                </div>

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4 sm:space-y-5">
                  <div className="space-y-2">
                    {card.meta && (
                      <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B8924A]">
                        {card.meta}
                      </p>
                    )}
                    <h3 className="font-heading text-2xl sm:text-[1.6rem] uppercase tracking-wide text-[#1E1B18] group-hover:text-[#B8924A] transition-colors leading-snug">
                      {card.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#5C534A]">
                      {card.description}
                    </p>
                  </div>

                  <div className="pt-3.5 border-t border-[#1E1B18]/10 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] font-medium text-[#1E1B18]">
                    <span>Explore Services</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#B8924A] group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServiceCategoryShowcaseSection({ section, pageSlug }) {
  const c = resolveHomeSectionContent(section, pageSlug);
  const cfg = section.config || {};
  const categorySlug = cfg.categorySlug || '';
  const limit = cfg.limit || 6;
  const isWarm = cfg.backgroundTheme === 'warm';
  const banner = section.images?.[0]?.url || '';

  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const url = categorySlug
          ? `/public/services?categorySlug=${encodeURIComponent(categorySlug)}`
          : '/public/services';
        const { data } = await api.get(url);
        if (active && data.success) {
          setServices((data.data || []).slice(0, limit));
        }
      } catch {
        // handled via empty state
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, [categorySlug, limit]);

  return (
    <section
      className={`py-14 sm:py-20 lg:py-24 border-t border-black/10 ${isWarm ? 'bg-[var(--color-surface)]' : 'bg-[var(--color-bg)]'
        }`}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 space-y-8 sm:space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-end">
          <div className="lg:col-span-7 space-y-3 sm:space-y-4">
            {c.eyebrow && (
              <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-secondary)]">
                {c.eyebrow}
              </p>
            )}
            <EditorialHeading
              text={c.heading}
              italicWord={c.italicWord}
              className="text-[2rem] sm:text-5xl uppercase"
            />
            {c.subtitle && (
              <p className="text-sm leading-relaxed opacity-75 max-w-2xl">{c.subtitle}</p>
            )}
          </div>
          <div className="lg:col-span-5 lg:text-right">
            {c.ctaLabel && (
              <Link
                to={c.ctaLink || (categorySlug ? `/services/${categorySlug}` : '/services')}
                className="editorial-link"
              >
                <span>{c.ctaLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        </div>

        {banner && (
          <div className="aspect-[16/9] sm:aspect-[21/9] lg:aspect-[21/7] overflow-hidden bg-black/5">
            <img src={banner} alt={c.heading} className="w-full h-full object-cover" />
          </div>
        )}

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-80 bg-black/5 animate-pulse" />
            ))}
          </div>
        ) : services.length === 0 ? (
          <EmptyState
            title="No services published in this category yet"
            description="Services created and published in the Admin CMS will appear here automatically."
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {services.map((svc) => {
              const catSlug = svc.category?.slug || categorySlug || 'all';
              return (
                <Link
                  key={svc._id}
                  to={`/services/${catSlug}/${svc.slug}`}
                  className="group flex flex-col bg-white/70 border border-black/10 hover:border-[var(--color-secondary)]/60 transition-all duration-300"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-black/5 relative">
                    {svc.mainImage ? (
                      <img
                        src={svc.mainImage}
                        alt={svc.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    ) : (
                      <div className="w-full h-full bg-[var(--color-surface)]" />
                    )}
                    {svc.isFeatured && (
                      <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#B8924A] text-[#171411] text-[10px] font-semibold uppercase tracking-[0.16em]">
                        Featured
                      </span>
                    )}
                  </div>
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--color-secondary)] mb-1.5 sm:mb-2">
                        {svc.category?.name}
                      </p>
                      <h3 className="font-heading text-2xl mb-2 group-hover:text-[var(--color-secondary)] transition-colors">
                        {svc.title}
                      </h3>
                      <p className="text-xs leading-relaxed opacity-70 line-clamp-3">
                        {svc.shortDescription || svc.description}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-black/10 flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.18em]">
                      <span className="opacity-60 truncate">{svc.timeline || 'Turnkey Execution'}</span>
                      <span className="inline-flex items-center gap-1.5 font-medium group-hover:gap-2.5 transition-all shrink-0">
                        EXPLORE <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

export function FeaturedProjectsSection({ section, pageSlug }) {
  const c = resolveHomeSectionContent(section, pageSlug);
  const cfg = section.config || {};
  const layout = cfg.layout || 'carousel';
  const showFilters = Boolean(cfg.showFilters);
  const [searchParams] = useSearchParams();
  const urlCategory = showFilters ? searchParams.get('category') : '';

  const [projects, setProjects] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCat, setActiveCat] = useState(urlCategory || cfg.categorySlug || 'all');
  const [activeIndex, setActiveIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!showFilters) return;
    setActiveCat(urlCategory || cfg.categorySlug || 'all');
    setActiveIndex(0);
  }, [urlCategory, cfg.categorySlug, showFilters]);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const params = new URLSearchParams();
        if (cfg.featuredOnly) params.set('featured', 'true');
        if (cfg.categorySlug) params.set('categorySlug', cfg.categorySlug);
        if (cfg.limit) params.set('limit', String(cfg.limit));

        const [projRes, catRes] = await Promise.all([
          api.get(`/public/projects?${params.toString()}`),
          showFilters ? api.get('/public/service-categories') : Promise.resolve({ data: { data: [] } }),
        ]);

        if (active) {
          setProjects(projRes.data?.data || []);
          setCategories(catRes.data?.data || []);
        }
      } catch {
        // empty state
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, [cfg.featuredOnly, cfg.categorySlug, cfg.limit, showFilters]);

  const filtered =
    activeCat === 'all'
      ? projects
      : projects.filter((p) => p.category?.slug === activeCat);

  const currentProject = filtered[activeIndex] || filtered[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? filtered.length - 1 : prev - 1));
  };
  const handleNext = () => {
    setActiveIndex((prev) => (prev === filtered.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-14 sm:py-20 lg:py-28 bg-[var(--color-bg)] border-t border-black/10">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 space-y-8 sm:space-y-12">
        <div className="text-center space-y-3 sm:space-y-4 max-w-3xl mx-auto">
          {c.eyebrow && (
            <p className="text-[11px] uppercase tracking-[0.24em] opacity-55">{c.eyebrow}</p>
          )}
          <EditorialHeading
            text={c.heading}
            italicWord={c.italicWord}
            className="text-[2rem] sm:text-5xl lg:text-6xl uppercase"
          />
          {c.subtitle && <p className="text-sm opacity-70">{c.subtitle}</p>}
        </div>

        {showFilters && categories.length > 0 && (
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => {
                setActiveCat('all');
                setActiveIndex(0);
              }}
              className={`px-3.5 sm:px-5 py-2 min-h-[40px] text-[10px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.18em] border transition-colors cursor-pointer ${activeCat === 'all'
                ? 'bg-[#1E1B18] text-white border-[#1E1B18]'
                : 'border-black/15 hover:border-black/40'
                }`}
            >
              ALL WORKS
            </button>
            {categories.map((cat) => (
              <button
                key={cat._id}
                type="button"
                onClick={() => {
                  setActiveCat(cat.slug);
                  setActiveIndex(0);
                }}
                className={`px-3.5 sm:px-5 py-2 min-h-[40px] text-[10px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.18em] border transition-colors cursor-pointer ${activeCat === cat.slug
                  ? 'bg-[#1E1B18] text-white border-[#1E1B18]'
                  : 'border-black/15 hover:border-black/40'
                  }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        )}

        {loading ? (
          <div className="h-80 sm:h-96 bg-black/5 animate-pulse" />
        ) : filtered.length === 0 ? (
          <EmptyState
            title="No projects available yet"
            description="Projects added and published from the Admin Dashboard will display here."
          />
        ) : layout === 'carousel' && currentProject ? (
          /* Editorial Split Carousel matching "IMPRESSIONS THAT ENDURE" in the video */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 items-stretch pt-2 sm:pt-4">
            <div className="lg:col-span-6 aspect-[4/3] overflow-hidden bg-black/5">
              <img
                src={currentProject.mainImage}
                alt={currentProject.title}
                className="w-full h-full object-cover transition-all duration-700"
              />
            </div>

            <div className="lg:col-span-6 flex flex-col justify-between space-y-6 sm:space-y-8 py-1 sm:py-2">
              <div className="flex items-center justify-between gap-2 text-[10px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.18em] opacity-60 border-b border-black/10 pb-3 sm:pb-4">
                <span className="truncate">
                  {currentProject.location || currentProject.category?.name}
                  {currentProject.completionDate ? `, ${currentProject.completionDate}` : ''}
                </span>
                <span className="shrink-0">
                  {String(activeIndex + 1).padStart(2, '0')}/
                  {String(filtered.length).padStart(2, '0')}
                </span>
              </div>

              <div className="space-y-3 sm:space-y-4">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--color-secondary)]">
                  {currentProject.category?.name}
                </p>
                <Link to={`/projects/${currentProject.slug}`}>
                  <h3 className="font-heading text-2xl sm:text-4xl uppercase hover:text-[var(--color-secondary)] transition-colors">
                    {currentProject.title}
                  </h3>
                </Link>
                <p className="text-sm leading-relaxed opacity-75 max-w-md">
                  {currentProject.shortDescription || currentProject.description}
                </p>
              </div>

              <div className="space-y-5 pt-4 border-t border-black/10">
                {currentProject.materialsUsed?.length > 0 && (
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] opacity-50 mb-1">
                      Key Materials
                    </p>
                    <p className="text-xs opacity-80">
                      {currentProject.materialsUsed.join(', ')}
                    </p>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <Link to={`/projects/${currentProject.slug}`} className="editorial-link">
                    <span>View Project</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous project"
                      className="w-11 h-11 rounded-full border border-black/20 flex items-center justify-center hover:bg-[#1E1B18] hover:text-white transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next project"
                      className="w-11 h-11 rounded-full border border-black/20 flex items-center justify-center hover:bg-[#1E1B18] hover:text-white transition-colors cursor-pointer"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Editorial Grid Layout */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filtered.map((proj) => (
              <Link
                key={proj._id}
                to={`/projects/${proj.slug}`}
                className="group bg-white/70 border border-black/10 hover:border-[var(--color-secondary)]/60 transition-all"
              >
                <div className="aspect-[4/3] overflow-hidden bg-black/5 relative">
                  {proj.mainImage && (
                    <img
                      src={proj.mainImage}
                      alt={proj.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  )}
                </div>
                <div className="p-5 sm:p-6 space-y-2.5 sm:space-y-3">
                  <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.18em] text-[var(--color-secondary)]">
                    <span className="truncate">{proj.category?.name}</span>
                    {proj.completionDate && <span className="opacity-70 shrink-0">{proj.completionDate}</span>}
                  </div>
                  <h3 className="font-heading text-2xl group-hover:text-[var(--color-secondary)] transition-colors">
                    {proj.title}
                  </h3>
                  <p className="text-xs leading-relaxed opacity-70 line-clamp-2">
                    {proj.shortDescription || proj.description}
                  </p>
                  {proj.location && (
                    <p className="text-[11px] opacity-60 flex items-center gap-1.5 pt-1.5 sm:pt-2">
                      <MapPin className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{proj.location}</span>
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}

        {c.ctaLabel && layout === 'carousel' && (
          <div className="text-center pt-2 sm:pt-4">
            <Link to={c.ctaLink || '/projects'} className="editorial-link">
              <span>{c.ctaLabel}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
