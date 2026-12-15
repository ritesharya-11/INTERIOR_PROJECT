import { useEffect, useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Eye, Layers, MapPin, Search, X } from 'lucide-react';
import api from '../../services/api';
import EditorialHeading from '../common/EditorialHeading';
import { EmptyState } from '../common/LoadingState';
import {
  ProjectCard,
  ProjectSpotlightCard,
  getProjectGridSpanClass,
} from '../projects/ProjectShowcaseCard';
import ProjectQuickViewModal from '../projects/ProjectQuickViewModal';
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
            {pageSlug !== 'home' && c.eyebrow && (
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

        {(() => {
          const extraCardImages = (section.images || [])
            .slice(1)
            .filter((img) => Boolean(img?.url));
          const categoryDisplayName =
            services[0]?.category?.name || c.heading || 'Renovation';
          const combinedCards = [
            ...services.map((svc) => ({
              key: svc._id,
              to: `/services/${svc.category?.slug || categorySlug || 'all'}/${svc.slug}`,
              image: svc.mainImage,
              isFeatured: svc.isFeatured,
              categoryLabel: svc.category?.name,
              title: svc.title,
              description: svc.shortDescription || svc.description,
              metaLabel: svc.timeline || 'Turnkey Execution',
            })),
            ...extraCardImages.map((img, idx) => ({
              key: `banner-card-${idx}-${img.url}`,
              to: categorySlug ? `/services/${categorySlug}` : '/services',
              image: img.url,
              isFeatured: false,
              categoryLabel: categoryDisplayName,
              title: img.caption || c.heading,
              description: img.alt || c.subtitle || '',
              metaLabel: 'Turnkey Upgrade',
            })),
          ];

          if (loading) {
            return (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3].map((n) => (
                  <div key={n} className="h-80 bg-black/5 animate-pulse" />
                ))}
              </div>
            );
          }

          if (combinedCards.length === 0) {
            return (
              <EmptyState
                title="No services published in this category yet"
                description="Services created and published in the Admin CMS will appear here automatically."
              />
            );
          }

          return (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {combinedCards.map((card) => (
                <Link
                  key={card.key}
                  to={card.to}
                  className="group flex flex-col bg-white/70 border border-black/10 hover:border-[var(--color-secondary)]/60 transition-all duration-300"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-black/5 relative">
                    {card.image ? (
                      <img
                        src={card.image}
                        alt={card.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    ) : (
                      <div className="w-full h-full bg-[var(--color-surface)]" />
                    )}
                    {card.isFeatured && (
                      <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#B8924A] text-[#171411] text-[10px] font-semibold uppercase tracking-[0.16em]">
                        Featured
                      </span>
                    )}
                  </div>
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--color-secondary)] mb-1.5 sm:mb-2">
                        {card.categoryLabel}
                      </p>
                      <h3 className="font-heading text-2xl mb-2 group-hover:text-[var(--color-secondary)] transition-colors">
                        {card.title}
                      </h3>
                      <p className="text-xs leading-relaxed opacity-70 line-clamp-3">
                        {card.description}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-black/10 flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.18em]">
                      <span className="opacity-60 truncate">{card.metaLabel}</span>
                      <span className="inline-flex items-center gap-1.5 font-medium group-hover:gap-2.5 transition-all shrink-0">
                        EXPLORE <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          );
        })()}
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
  const [searchQuery, setSearchQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [quickViewProject, setQuickViewProject] = useState(null);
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

  const categoryCounts = useMemo(() => {
    const counts = {};
    projects.forEach((p) => {
      const slug = p.category?.slug;
      if (slug) counts[slug] = (counts[slug] || 0) + 1;
    });
    return counts;
  }, [projects]);

  const filtered = useMemo(() => {
    const byCat =
      activeCat === 'all'
        ? projects
        : projects.filter((p) => p.category?.slug === activeCat);
    const q = searchQuery.trim().toLowerCase();
    if (!q) return byCat;
    return byCat.filter((p) => {
      const haystack = [
        p.title,
        p.location,
        p.clientName,
        p.areaSize,
        p.shortDescription,
        p.category?.name,
        ...(p.materialsUsed || []),
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [projects, activeCat, searchQuery]);

  const currentProject = filtered[activeIndex] || filtered[0];
  const hasActiveFilter = activeCat !== 'all' || searchQuery.trim().length > 0;
  const useSpotlight = layout === 'grid' && (filtered.length === 1 || filtered.length >= 4);
  const spotlightProject = useSpotlight ? filtered[0] : null;
  const gridProjects = useSpotlight ? filtered.slice(1) : filtered;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? filtered.length - 1 : prev - 1));
  };
  const handleNext = () => {
    setActiveIndex((prev) => (prev === filtered.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-14 sm:py-20 lg:py-24 bg-[var(--color-bg)] border-t border-black/10">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 space-y-8 sm:space-y-12">
        <div className="text-center space-y-3 sm:space-y-4 max-w-3xl mx-auto">
          {c.eyebrow && (
            <div className="inline-flex items-center justify-center gap-3">
              <span className="h-px w-6 bg-[#B8924A]/65" />
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#9E7834] font-semibold">
                {c.eyebrow}
              </p>
              <span className="h-px w-6 bg-[#B8924A]/65" />
            </div>
          )}
          <EditorialHeading
            text={c.heading}
            italicWord={c.italicWord}
            className="text-[2rem] sm:text-5xl lg:text-6xl uppercase text-[#1E1B18]"
          />
          {c.subtitle && (
            <p className="text-sm leading-relaxed text-[#5C534A] max-w-2xl mx-auto">{c.subtitle}</p>
          )}
        </div>

        {/* Architectural Discipline Filter & Search Toolbar */}
        {showFilters && !loading && projects.length > 0 && (
          <div className="border-y border-[#1E1B18]/12 py-4 sm:py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {categories.length > 0 && (
              <div
                role="tablist"
                aria-label="Filter projects by interior discipline"
                className="flex flex-wrap items-center gap-2"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeCat === 'all'}
                  onClick={() => {
                    setActiveCat('all');
                    setActiveIndex(0);
                  }}
                  className={`inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-[10px] sm:text-[11px] uppercase tracking-[0.16em] border transition-all cursor-pointer ${activeCat === 'all'
                    ? 'bg-[#1E1B18] text-[#FAF8F5] border-[#1E1B18] shadow-sm'
                    : 'bg-white/80 text-[#1E1B18] border-[#1E1B18]/15 hover:border-[#B8924A]'
                    }`}
                >
                  <span>All Works</span>
                  <span
                    className={`text-[10px] ${activeCat === 'all' ? 'text-[#DFB968]' : 'text-[#7A6F64]'}`}
                  >
                    {String(projects.length).padStart(2, '0')}
                  </span>
                </button>
                {categories.map((cat) => {
                  const count = categoryCounts[cat.slug] || 0;
                  const isActive = activeCat === cat.slug;
                  return (
                    <button
                      key={cat._id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        setActiveCat(cat.slug);
                        setActiveIndex(0);
                      }}
                      className={`inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-[10px] sm:text-[11px] uppercase tracking-[0.16em] border transition-all cursor-pointer ${isActive
                        ? 'bg-[#1E1B18] text-[#FAF8F5] border-[#1E1B18] shadow-sm'
                        : 'bg-white/80 text-[#1E1B18] border-[#1E1B18]/15 hover:border-[#B8924A]'
                        }`}
                    >
                      <span>{cat.name}</span>
                      <span className={`text-[10px] ${isActive ? 'text-[#DFB968]' : 'text-[#7A6F64]'}`}>
                        {String(count).padStart(2, '0')}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {layout === 'grid' && (
              <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3 sm:gap-4">
                <div className="relative w-full sm:w-64">
                  <Search className="w-3.5 h-3.5 text-[#7A6F64] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search project, city, material..."
                    aria-label="Search projects"
                    className="w-full h-10 pl-9 pr-8 bg-white border border-[#1E1B18]/15 focus:border-[#B8924A] focus:outline-none text-xs text-[#1E1B18] placeholder:text-[#8C8278] transition-colors"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#7A6F64] hover:text-[#1E1B18] cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#7A6F64] whitespace-nowrap">
                  Showing {filtered.length} of {projects.length}{' '}
                  {projects.length === 1 ? 'Commission' : 'Commissions'}
                </p>
              </div>
            )}
          </div>
        )}

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-[420px] bg-[#EFE9E1]/60 animate-pulse border border-black/5" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          hasActiveFilter && projects.length > 0 ? (
            <div className="py-16 px-6 text-center bg-white/75 border border-[#1E1B18]/12 space-y-4">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#9E7834] font-semibold">
                No Matching Commissions
              </p>
              <h3 className="font-heading text-2xl sm:text-3xl text-[#1E1B18]">
                No projects match the current discipline or search term
              </h3>
              <button
                type="button"
                onClick={() => {
                  setActiveCat('all');
                  setSearchQuery('');
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1E1B18] text-[#FAF8F5] hover:bg-[#B8924A] hover:text-[#171411] text-[11px] uppercase tracking-[0.18em] transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <EmptyState
              title="No projects available yet"
              description="Projects added and published from the Admin Dashboard will display here."
            />
          )
        ) : layout === 'carousel' && currentProject ? (
          /* Editorial Split Carousel */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 items-stretch pt-2 sm:pt-4">
            <div className="lg:col-span-6 aspect-[4/3] overflow-hidden bg-[#EFE9E1] relative group border border-[#1E1B18]/12">
              <Link to={`/projects/${currentProject.slug}`} className="block w-full h-full">
                {currentProject.mainImage ? (
                  <img
                    src={currentProject.mainImage}
                    alt={currentProject.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                  />
                ) : (
                  <div className="w-full h-full bg-[var(--color-surface)]" />
                )}
              </Link>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171411]/55 via-transparent to-transparent"
              />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                <span className="px-3 py-1 bg-[#171411]/85 backdrop-blur-sm text-[#DFB968] text-[10px] uppercase tracking-[0.18em] border border-[#DFB968]/35">
                  {String(activeIndex + 1).padStart(2, '0')} / {String(filtered.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={() => setQuickViewProject(currentProject)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#FAF8F5]/95 hover:bg-[#DFB968] text-[#1E1B18] text-[10px] font-semibold uppercase tracking-[0.15em] transition-colors cursor-pointer"
                >
                  <Eye className="w-3 h-3" />
                  <span>Quick Dossier</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-between space-y-6 sm:space-y-8 py-1 sm:py-2">
              <div className="flex items-center justify-between gap-2 text-[10px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.18em] text-[#7A6F64] border-b border-black/10 pb-3 sm:pb-4">
                <span className="truncate flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#B8924A] shrink-0" />
                  <span>
                    {currentProject.location || currentProject.category?.name}
                    {currentProject.completionDate ? ` · ${currentProject.completionDate}` : ''}
                  </span>
                </span>
                {currentProject.areaSize && (
                  <span className="inline-flex items-center gap-1.5 shrink-0 font-medium text-[#1E1B18]">
                    <Layers className="w-3.5 h-3.5 text-[#B8924A]" />
                    {currentProject.areaSize}
                  </span>
                )}
              </div>

              <div className="space-y-3 sm:space-y-4">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#9E7834] font-semibold">
                  {currentProject.category?.name}
                </p>
                <Link to={`/projects/${currentProject.slug}`} className="block">
                  <h3 className="font-heading text-2xl sm:text-4xl uppercase text-[#1E1B18] hover:text-[#9E7834] transition-colors">
                    {currentProject.title}
                  </h3>
                </Link>
                <p className="text-sm leading-relaxed text-[#5C534A] max-w-lg">
                  {currentProject.shortDescription || currentProject.description}
                </p>
              </div>

              <div className="space-y-5 pt-4 border-t border-black/10">
                {currentProject.materialsUsed?.length > 0 && (
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#7A6F64] mb-2 font-semibold">
                      Key Materials
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {currentProject.materialsUsed.slice(0, 4).map((mat) => (
                        <span
                          key={mat}
                          className="px-2.5 py-1 bg-[#EFE9E1]/80 border border-[#1E1B18]/10 text-[11px] text-[#3E3730]"
                        >
                          {mat}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <Link
                    to={`/projects/${currentProject.slug}`}
                    className="inline-flex items-center gap-2.5 px-5 py-2.5 bg-[#1E1B18] text-[#FAF8F5] hover:bg-[#B8924A] hover:text-[#171411] text-[11px] font-medium uppercase tracking-[0.18em] transition-colors"
                  >
                    <span>View Case Study</span>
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
          /* Senior Architectural Showcase Layout (Lead Spotlight + Adaptive Balanced Grid) */
          <div className="space-y-7 sm:space-y-9">
            {spotlightProject && (
              <ProjectSpotlightCard
                project={spotlightProject}
                index={0}
                onQuickView={setQuickViewProject}
              />
            )}

            {gridProjects.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 lg:gap-7">
                {gridProjects.map((proj, idx) => (
                  <ProjectCard
                    key={proj._id}
                    project={proj}
                    index={spotlightProject ? idx + 1 : idx}
                    onQuickView={setQuickViewProject}
                    spanClass={getProjectGridSpanClass(idx, gridProjects.length)}
                  />
                ))}
              </div>
            )}

            {/* Studio Consultation Closing Banner on Projects Archive */}
            <div className="mt-10 bg-[#171411] text-[#FAF8F5] border border-[#C9A45C]/30 p-6 sm:p-10 lg:px-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#DFB968] font-medium">
                  Commission With Prikshita Interiors
                </p>
                <h3 className="font-heading text-2xl sm:text-4xl leading-tight">
                  Have a Corporate, Industrial, or Residential Space in Mind?
                </h3>
                <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                  From concept masterplanning and material specification to complete turnkey delivery, our studio transforms architectural visions into enduring reality.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#DFB968] text-[#171411] hover:bg-[#FAF8F5] text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
                >
                  <span>Schedule Consultation</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 px-5 py-3.5 border border-white/25 hover:border-[#DFB968] text-[#FAF8F5] text-xs font-medium uppercase tracking-[0.18em] transition-colors"
                >
                  <span>Our Services</span>
                </Link>
              </div>
            </div>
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

      <ProjectQuickViewModal
        project={quickViewProject}
        projects={filtered}
        onClose={() => setQuickViewProject(null)}
        onSelectProject={setQuickViewProject}
      />
    </section>
  );
}
