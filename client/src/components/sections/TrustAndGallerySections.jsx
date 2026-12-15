import { useEffect, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Star,
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Maximize2,
  Search,
  X,
  Check,
  CheckCircle2,
} from 'lucide-react';
import api from '../../services/api';
import { useSite } from '../../context/SiteContext';
import EditorialHeading from '../common/EditorialHeading';
import { EmptyState } from '../common/LoadingState';
import { getProjectGridSpanClass } from '../projects/ProjectShowcaseCard';
import { resolveHomeSectionContent } from '../../utils/landingContentDefaults';

export function WhyChooseUsSection({ section, pageSlug }) {
  const c = resolveHomeSectionContent(section, pageSlug);
  const items = Array.isArray(c.items) ? c.items : [];
  const accentImg = section.images?.[0]?.url || '';
  const isWarm = section.config?.backgroundTheme === 'warm';

  return (
    <section
      className={`py-14 sm:py-20 lg:py-24 border-t border-black/10 ${
        isWarm ? 'bg-[var(--color-surface)]' : 'bg-[var(--color-bg)]'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-start">
        <div className="lg:col-span-5 space-y-5 sm:space-y-6 lg:sticky lg:top-24 lg:self-start">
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
          {c.subtitle && <p className="text-sm leading-relaxed opacity-75">{c.subtitle}</p>}
          {accentImg && (
            <div className="aspect-[4/3] overflow-hidden mt-4 sm:mt-6">
              <img src={accentImg} alt={c.heading} className="w-full h-full object-cover" />
            </div>
          )}
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-8">
          {items.map((item, idx) => (
            <div
              key={idx}
              className="p-5 sm:p-7 bg-white/70 border border-black/10 space-y-2.5 sm:space-y-3 hover:border-[var(--color-secondary)] transition-colors"
            >
              <span className="font-heading text-2xl text-[var(--color-secondary)]">
                {item.number || `0${idx + 1}`}
              </span>
              <h3 className="font-heading text-2xl">{item.title}</h3>
              <p className="text-xs leading-relaxed opacity-75">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WorkingProcessSection({ section, pageSlug }) {
  const c = resolveHomeSectionContent(section, pageSlug);
  const steps = Array.isArray(c.steps) ? c.steps : [];
  const isWarm = section.config?.backgroundTheme === 'warm';

  return (
    <section
      className={`py-14 sm:py-20 lg:py-24 border-t border-black/10 ${
        isWarm ? 'bg-[var(--color-surface)]' : 'bg-[var(--color-bg)]'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 space-y-10 sm:space-y-14">
        <div className="max-w-2xl space-y-3 sm:space-y-4">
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
          {c.subtitle && <p className="text-sm opacity-75">{c.subtitle}</p>}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="relative pt-5 sm:pt-6 border-t border-black/20 space-y-2.5 sm:space-y-3"
            >
              <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.2em]">
                <span className="text-[var(--color-secondary)] font-semibold">
                  STEP {step.stepNumber || `0${idx + 1}`}
                </span>
                {step.duration && <span className="opacity-55">{step.duration}</span>}
              </div>
              <h3 className="font-heading text-2xl">{step.title}</h3>
              <p className="text-xs leading-relaxed opacity-75">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function StatsSection({ section }) {
  const c = section.content || {};
  const items = Array.isArray(c.items) ? c.items : [];
  const isDark = section.config?.backgroundTheme !== 'light';

  return (
    <section
      className={`py-14 sm:py-20 lg:py-24 ${
        isDark ? 'bg-[#1E1B18] text-white' : 'bg-[var(--color-surface)] text-[var(--color-text)]'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 space-y-8 sm:space-y-12">
        {(c.eyebrow || c.heading) && (
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-current/15 pb-6 sm:pb-8">
            <div className="space-y-3">
              {c.eyebrow && (
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#C9A45C]">
                  {c.eyebrow}
                </p>
              )}
              <EditorialHeading
                text={c.heading}
                italicWord={c.italicWord}
                className="text-[1.85rem] sm:text-5xl uppercase"
              />
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {items.map((stat, idx) => (
            <div key={idx} className="space-y-1.5 sm:space-y-2 min-w-0">
              <p className="font-heading text-[2.25rem] sm:text-5xl lg:text-6xl text-[#C9A45C] leading-none">
                {stat.value}
                <span className="text-2xl sm:text-3xl">{stat.suffix}</span>
              </p>
              <p className="text-[11px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.18em] font-medium">
                {stat.label}
              </p>
              {stat.sublabel && <p className="text-[11px] sm:text-xs opacity-60">{stat.sublabel}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TestimonialsSection({ section, pageSlug }) {
  const c = resolveHomeSectionContent(section, pageSlug);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    api
      .get('/public/testimonials')
      .then((res) => {
        if (active && res.data.success) setItems(res.data.data || []);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="py-14 sm:py-20 lg:py-24 bg-[var(--color-bg)] border-t border-black/10">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 space-y-8 sm:space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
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
          {c.subtitle && <p className="text-sm opacity-70">{c.subtitle}</p>}
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-56 bg-black/5 animate-pulse" />
            ))}
          </div>
        ) : items.length === 0 ? (
          <EmptyState title="No testimonials published yet" />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {items.map((t) => (
              <div
                key={t._id}
                className="p-6 sm:p-8 bg-white/80 border border-black/10 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-1 text-[#B8924A]">
                    {Array.from({ length: t.rating || 5 }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="font-heading text-lg sm:text-xl leading-relaxed italic opacity-90">
                    “{t.quote}”
                  </p>
                </div>
                <div className="pt-4 border-t border-black/10 flex items-center gap-3">
                  {t.avatar && (
                    <img
                      src={t.avatar}
                      alt={t.clientName}
                      className="w-10 h-10 rounded-full object-cover shrink-0"
                    />
                  )}
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] truncate">
                      {t.clientName}
                    </p>
                    <p className="text-[11px] opacity-60 truncate">
                      {[t.roleOrCompany, t.projectType].filter(Boolean).join(' · ')}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export function ClientLogosSection({ section, pageSlug }) {
  const c = resolveHomeSectionContent(section, pageSlug);
  const logos = Array.isArray(c.logos) ? c.logos : [];
  const isWarm = section.config?.backgroundTheme !== 'light';

  return (
    <section
      className={`py-12 sm:py-16 border-t border-black/10 ${
        isWarm ? 'bg-[var(--color-surface)]' : 'bg-[var(--color-bg)]'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 space-y-6 sm:space-y-8">
        <div className="text-center space-y-2">
          {c.eyebrow && (
            <p className="text-[10px] uppercase tracking-[0.24em] opacity-55">{c.eyebrow}</p>
          )}
          {c.heading && <p className="font-heading text-xl sm:text-2xl uppercase">{c.heading}</p>}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-6 items-center">
          {logos.map((logo, idx) => (
            <div
              key={idx}
              className="py-4 px-3 sm:py-5 sm:px-4 border border-black/10 bg-white/50 text-center flex flex-col items-center justify-center min-h-[76px] sm:min-h-[84px]"
            >
              {logo.imageUrl ? (
                <img src={logo.imageUrl} alt={logo.name} className="max-h-9 sm:max-h-10 object-contain" />
              ) : (
                <>
                  <span className="font-heading text-sm sm:text-lg tracking-wider uppercase">{logo.name}</span>
                  {logo.sector && (
                    <span className="text-[9px] uppercase tracking-[0.16em] sm:tracking-[0.2em] opacity-50 mt-1">
                      {logo.sector}
                    </span>
                  )}
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function GallerySection({ section, pageSlug }) {
  const c = resolveHomeSectionContent(section, pageSlug);
  const cfg = section.config || {};
  const limit = cfg.limit || 12;
  const showFilters = cfg.showFilters !== false;

  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCat, setActiveCat] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [lightbox, setLightbox] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    Promise.all([
      api.get(`/public/gallery?limit=${limit}`),
      showFilters ? api.get('/public/service-categories') : Promise.resolve({ data: { data: [] } }),
    ])
      .then(([gRes, cRes]) => {
        if (active) {
          setItems(gRes.data?.data || []);
          setCategories(cRes.data?.data || []);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [limit, showFilters]);

  const categoryCounts = useMemo(() => {
    const counts = {};
    items.forEach((item) => {
      const slug = item.category?.slug;
      if (slug) counts[slug] = (counts[slug] || 0) + 1;
    });
    return counts;
  }, [items]);

  const filtered = useMemo(() => {
    const byCat =
      activeCat === 'all' ? items : items.filter((item) => item.category?.slug === activeCat);
    const q = searchQuery.trim().toLowerCase();
    if (!q) return byCat;
    return byCat.filter((item) =>
      [item.title, item.description, item.category?.name]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
        .includes(q)
    );
  }, [items, activeCat, searchQuery]);

  const lightboxIdx = lightbox ? filtered.findIndex((i) => i._id === lightbox._id) : -1;

  useEffect(() => {
    if (!lightbox) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setLightbox(null);
      } else if (e.key === 'ArrowLeft' && filtered.length > 1) {
        setLightbox(filtered[lightboxIdx <= 0 ? filtered.length - 1 : lightboxIdx - 1]);
      } else if (e.key === 'ArrowRight' && filtered.length > 1) {
        setLightbox(filtered[lightboxIdx >= filtered.length - 1 ? 0 : lightboxIdx + 1]);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [lightbox, filtered, lightboxIdx]);

  const subtitle =
    !c.subtitle ||
    c.subtitle === 'Filter seamlessly across Home, Industrial, and Commercial interiors.'
      ? 'Explore completed photography across residential sanctuaries, corporate workplaces, and industrial environments.'
      : c.subtitle;

  const hasActiveFilter = activeCat !== 'all' || searchQuery.trim().length > 0;

  return (
    <section className="py-14 sm:py-20 lg:py-24 bg-[var(--color-bg)] border-t border-black/10">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 space-y-8 sm:space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3 sm:space-y-4">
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
          {subtitle && (
            <p className="text-sm leading-relaxed text-[#5C534A] max-w-2xl mx-auto">{subtitle}</p>
          )}
        </div>

        {/* Discipline Filter & Search Bar */}
        {showFilters && !loading && items.length > 0 && (
          <div className="border-y border-[#1E1B18]/12 py-4 sm:py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {categories.length > 0 && (
              <div
                role="tablist"
                aria-label="Filter gallery by interior discipline"
                className="flex flex-wrap items-center gap-2"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeCat === 'all'}
                  onClick={() => setActiveCat('all')}
                  className={`inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-[10px] sm:text-[11px] uppercase tracking-[0.16em] border transition-all cursor-pointer ${
                    activeCat === 'all'
                      ? 'bg-[#1E1B18] text-[#FAF8F5] border-[#1E1B18] shadow-sm'
                      : 'bg-white/80 text-[#1E1B18] border-[#1E1B18]/15 hover:border-[#B8924A]'
                  }`}
                >
                  <span>All Spaces</span>
                  <span className={activeCat === 'all' ? 'text-[#DFB968]' : 'text-[#7A6F64]'}>
                    {String(items.length).padStart(2, '0')}
                  </span>
                </button>
                {categories.map((cat) => {
                  const isActive = activeCat === cat.slug;
                  return (
                    <button
                      key={cat._id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCat(cat.slug)}
                      className={`inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-[10px] sm:text-[11px] uppercase tracking-[0.16em] border transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#1E1B18] text-[#FAF8F5] border-[#1E1B18] shadow-sm'
                          : 'bg-white/80 text-[#1E1B18] border-[#1E1B18]/15 hover:border-[#B8924A]'
                      }`}
                    >
                      <span>{cat.name}</span>
                      <span className={isActive ? 'text-[#DFB968]' : 'text-[#7A6F64]'}>
                        {String(categoryCounts[cat.slug] || 0).padStart(2, '0')}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3 sm:gap-4">
              <div className="relative w-full sm:w-64">
                <Search className="w-3.5 h-3.5 text-[#7A6F64] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search space, material, style..."
                  aria-label="Search gallery"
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
                Showing {filtered.length} of {items.length}{' '}
                {items.length === 1 ? 'Plate' : 'Plates'}
              </p>
            </div>
          </div>
        )}

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="h-[390px] bg-[#EFE9E1]/60 animate-pulse border border-black/5" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          hasActiveFilter && items.length > 0 ? (
            <div className="py-16 px-6 text-center bg-white/75 border border-[#1E1B18]/12 space-y-4">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#9E7834] font-semibold">
                No Matching Plates
              </p>
              <h3 className="font-heading text-2xl sm:text-3xl text-[#1E1B18]">
                No gallery images match the selected discipline or search term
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
            <EmptyState title="No gallery items in this category yet" />
          )
        ) : (
          <div className="space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 lg:gap-7">
              {filtered.map((item, idx) => (
                <button
                  key={item._id}
                  type="button"
                  onClick={() => setLightbox(item)}
                  className={`group text-left flex flex-col bg-white border border-[#1E1B18]/12 hover:border-[#B8924A] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-24px_rgba(30,27,24,0.28)] cursor-pointer ${getProjectGridSpanClass(
                    idx,
                    filtered.length
                  )}`}
                >
                  <div className="aspect-[5/4] w-full overflow-hidden bg-[#EFE9E1] relative border-b border-[#1E1B18]/10">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      loading={idx < 3 ? 'eager' : 'lazy'}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171411]/60 via-transparent to-transparent opacity-75 group-hover:opacity-95 transition-opacity"
                    />
                    <span className="absolute top-3 left-3 inline-flex items-center justify-center w-8 h-8 bg-[#171411]/88 backdrop-blur-sm border border-[#DFB968]/40 text-[#DFB968] font-heading italic text-sm">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#FAF8F5]/95 text-[#1E1B18] text-[10px] font-semibold uppercase tracking-[0.15em] opacity-100 sm:opacity-0 sm:translate-y-1 sm:group-hover:opacity-100 sm:group-hover:translate-y-0 transition-all duration-300 shadow-sm">
                      <Maximize2 className="w-3 h-3" />
                      <span>Inspect Plate</span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#B8924A] group-hover:w-full transition-all duration-500"
                    />
                  </div>

                  <div className="p-5 sm:p-6 flex-1 w-full flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      {item.category?.name && (
                        <p className="text-[10px] uppercase tracking-[0.2em] text-[#9E7834] font-semibold">
                          {item.category.name}
                        </p>
                      )}
                      <h3 className="font-heading text-2xl sm:text-[1.6rem] text-[#1E1B18] group-hover:text-[#9E7834] transition-colors leading-snug">
                        {item.title}
                      </h3>
                      {item.description && (
                        <p className="text-xs leading-relaxed text-[#5C534A] line-clamp-2">
                          {item.description}
                        </p>
                      )}
                    </div>

                    <div className="pt-3 border-t border-[#1E1B18]/10 flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-[#7A6F64]">
                      <span>Architectural Study</span>
                      <span className="inline-flex items-center gap-1 font-semibold text-[#1E1B18] group-hover:text-[#9E7834]">
                        <span>View</span>
                        <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {showFilters && (
              <div className="bg-[#171411] text-[#FAF8F5] border border-[#C9A45C]/30 p-6 sm:p-10 lg:px-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="space-y-2 max-w-2xl">
                  <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#DFB968] font-medium">
                    Bespoke Materiality &amp; Execution
                  </p>
                  <h3 className="font-heading text-2xl sm:text-4xl leading-tight">
                    Inspired by Our Spatial Studies &amp; Material Finishes?
                  </h3>
                  <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                    Explore complete project dossiers with specifications and built areas, or speak with our studio about crafting your residential, corporate, or industrial environment.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <Link
                    to="/projects"
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#DFB968] text-[#171411] hover:bg-[#FAF8F5] text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
                  >
                    <span>Explore Projects</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 px-5 py-3.5 border border-white/25 hover:border-[#DFB968] text-[#FAF8F5] text-xs font-medium uppercase tracking-[0.18em] transition-colors"
                  >
                    <span>Book Consultation</span>
                  </Link>
                </div>
              </div>
            )}
          </div>
        )}

        {c.ctaLabel && (
          <div className="text-center pt-2">
            <Link to={c.ctaLink || '/gallery'} className="editorial-link">
              <span>{c.ctaLabel}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}
      </div>

      {/* Architectural Lightbox Modal */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-[100] bg-[#14110F]/90 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full bg-[#171411] text-[#FAF8F5] border border-[#C9A45C]/35 overflow-hidden shadow-[0_35px_90px_-20px_rgba(0,0,0,0.75)] my-auto"
          >
            {/* Top Navigation Bar */}
            <div className="px-4 sm:px-6 py-3 border-b border-white/10 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#DFB968] font-medium truncate">
                  {lightbox.category?.name || 'Studio Archive'}
                </span>
                {filtered.length > 1 && lightboxIdx !== -1 && (
                  <span className="text-[10px] uppercase tracking-[0.2em] text-white/50">
                    {String(lightboxIdx + 1).padStart(2, '0')} / {String(filtered.length).padStart(2, '0')}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {filtered.length > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label="Previous image"
                      onClick={() =>
                        setLightbox(filtered[lightboxIdx <= 0 ? filtered.length - 1 : lightboxIdx - 1])
                      }
                      className="w-8 h-8 border border-white/20 flex items-center justify-center hover:bg-[#DFB968] hover:text-[#171411] hover:border-[#DFB968] transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next image"
                      onClick={() =>
                        setLightbox(filtered[lightboxIdx >= filtered.length - 1 ? 0 : lightboxIdx + 1])
                      }
                      className="w-8 h-8 border border-white/20 flex items-center justify-center hover:bg-[#DFB968] hover:text-[#171411] hover:border-[#DFB968] transition-colors cursor-pointer"
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  aria-label="Close lightbox"
                  onClick={() => setLightbox(null)}
                  className="w-8 h-8 border border-white/20 flex items-center justify-center hover:bg-white hover:text-[#171411] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="bg-black flex items-center justify-center">
              <img
                src={lightbox.imageUrl}
                alt={lightbox.title}
                className="w-full max-h-[62vh] sm:max-h-[68vh] object-contain"
              />
            </div>

            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10">
              <div className="space-y-1 max-w-2xl">
                <h4 className="font-heading text-2xl sm:text-3xl text-[#FAF8F5]">
                  {lightbox.title}
                </h4>
                {lightbox.description && (
                  <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                    {lightbox.description}
                  </p>
                )}
              </div>

              <Link
                to="/contact"
                onClick={() => setLightbox(null)}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#DFB968] text-[#171411] hover:bg-[#FAF8F5] text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors shrink-0"
              >
                <span>Enquire Similar Look</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export function JournalNotesSection({ section }) {
  const c = section.content || {};
  const notes = Array.isArray(c.notes) ? c.notes : [];

  return (
    <section className="py-14 sm:py-20 lg:py-28 bg-[var(--color-bg)] border-t border-black/10">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 space-y-8 sm:space-y-12">
        <div className="text-center space-y-3">
          {c.eyebrow && (
            <p className="text-[11px] uppercase tracking-[0.24em] opacity-55">{c.eyebrow}</p>
          )}
          <EditorialHeading
            text={c.heading}
            italicWord={c.italicWord}
            className="text-[2rem] sm:text-5xl uppercase"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {notes.map((note, idx) => (
            <div
              key={idx}
              className={`group border border-black/10 bg-white/80 overflow-hidden flex flex-col justify-between ${
                idx % 2 === 1 ? 'lg:mt-8' : ''
              }`}
            >
              {note.image && (
                <div className="aspect-[4/5] overflow-hidden bg-black/5">
                  <img
                    src={note.image}
                    alt={note.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
              )}
              <div className="p-5 sm:p-6 space-y-2.5 sm:space-y-3">
                {note.tag && (
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--color-secondary)]">
                    {note.tag}
                  </p>
                )}
                <h3 className="font-heading text-2xl uppercase">{note.title}</h3>
                <p className="text-xs leading-relaxed opacity-75">{note.excerpt}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TeamSection({ section }) {
  const c = section.content || {};
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    api
      .get('/public/team')
      .then((res) => {
        if (active && res.data.success) setMembers(res.data.data || []);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="py-14 sm:py-20 lg:py-24 bg-[var(--color-bg)] border-t border-black/10">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 space-y-8 sm:space-y-12">
        <div className="max-w-2xl space-y-3">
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
          {c.subtitle && <p className="text-sm opacity-75">{c.subtitle}</p>}
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-96 bg-black/5 animate-pulse" />
            ))}
          </div>
        ) : members.length === 0 ? (
          <EmptyState title="No team members published yet" />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {members.map((m) => (
              <div key={m._id} className="space-y-4 border border-black/10 bg-white/70 p-4 sm:p-5">
                <div className="aspect-[4/4] overflow-hidden bg-black/5">
                  {m.photo && (
                    <img
                      src={m.photo}
                      alt={m.name}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-heading text-2xl">{m.name}</h3>
                    {m.experienceYears && (
                      <span className="text-[10px] uppercase tracking-[0.16em] text-[var(--color-secondary)] shrink-0">
                        {m.experienceYears}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] uppercase tracking-[0.16em] opacity-65">
                    {m.designation}
                  </p>
                  {m.bio && <p className="text-xs leading-relaxed opacity-75 pt-1">{m.bio}</p>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

const CONSULTATION_STEPS = [
  { num: '01', label: 'Brief Review Within 24h' },
  { num: '02', label: 'Site & Concept Discovery' },
  { num: '03', label: 'Turnkey Scope Proposal' },
];

export function ContactCtaSection({ section, pageSlug = 'contact' }) {
  const c = resolveHomeSectionContent(section, pageSlug);
  const cfg = section.config || {};
  const { settings, categories } = useSite();
  const contact = settings?.contactInfo || {};

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    subject: '',
    locationArea: '',
    message: '',
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => ({ ...prev, [key]: '' }));
    }
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your full name.';
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim()) nextErrors.message = 'Please share a brief overview of your project.';

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      return;
    }

    const composedMessage = form.locationArea.trim()
      ? `Location / Area: ${form.locationArea.trim()}\n\n${form.message.trim()}`
      : form.message.trim();

    setSubmitting(true);
    try {
      await api.post('/public/contact', {
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        subject: form.subject || 'Website Consultation',
        message: composedMessage,
        sourcePage: pageSlug,
      });
      setSubmitted(true);
      setFieldErrors({});
      setForm({ name: '', phone: '', email: '', subject: '', locationArea: '', message: '' });
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to send message right now.');
    } finally {
      setSubmitting(false);
    }
  };

  const addressesToShow = cfg.showFullContactDetails
    ? contact.addresses || []
    : (contact.addresses || []).slice(0, 1);
  const phonesToShow = cfg.showFullContactDetails
    ? contact.phones || []
    : (contact.phones || []).slice(0, 1);
  const emailsToShow = cfg.showFullContactDetails
    ? contact.emails || []
    : (contact.emails || []).slice(0, 1);
  const primaryAddress = addressesToShow[0];

  return (
    <section
      className={`relative py-14 sm:py-20 lg:py-24 border-t border-black/15 overflow-hidden ${
        cfg.backgroundTheme === 'warm' ? 'bg-[var(--color-surface)]' : 'bg-[var(--color-bg)]'
      }`}
    >
      <div
        aria-hidden="true"
        className="hidden lg:block absolute top-0 right-0 w-[44%] h-full bg-[#EFE9E1]/55 border-l border-[#1E1B18]/8 pointer-events-none"
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 space-y-12 sm:space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-12 items-start">
          {/* Left Editorial Pitch & Studio Contact Card */}
          <div className="lg:col-span-5 space-y-6 sm:space-y-7">
            <div className="space-y-4">
              {c.eyebrow && (
                <div className="flex items-center gap-3">
                  <span className="w-8 h-px bg-[#B8924A]" />
                  <p className="text-[11px] uppercase tracking-[0.24em] text-[#9E7834] font-semibold">
                    {c.eyebrow}
                  </p>
                </div>
              )}
              <EditorialHeading
                text={c.heading}
                italicWord={c.italicWord}
                className="text-[2rem] sm:text-5xl lg:text-[3.35rem] uppercase text-[#1E1B18]"
              />
              {c.subtitle && (
                <p className="text-sm leading-relaxed text-[#5C534A] max-w-md">{c.subtitle}</p>
              )}
            </div>

            {(addressesToShow.length > 0 || phonesToShow.length > 0 || emailsToShow.length > 0) && (
              <div className="bg-white border border-[#1E1B18]/12 shadow-[0_18px_50px_-32px_rgba(30,27,24,0.22)]">
                <div className="h-[2px] bg-gradient-to-r from-[#B8924A] via-[#DFB968] to-transparent" />
                <div className="p-5 sm:p-7 space-y-5">
                  {contact.companyName && (
                    <div className="flex items-center justify-between gap-3 border-b border-[#1E1B18]/10 pb-3.5">
                      <p className="font-heading text-xl sm:text-2xl text-[#1E1B18]">
                        {contact.companyName}
                      </p>
                      <span className="text-[9px] uppercase tracking-[0.2em] text-[#9E7834] font-semibold px-2.5 py-1 bg-[#FAF8F5] border border-[#1E1B18]/10 shrink-0">
                        Studio
                      </span>
                    </div>
                  )}

                  <div className="space-y-4 text-xs">
                    {addressesToShow.map((addr, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <span className="w-8 h-8 shrink-0 bg-[#FAF8F5] border border-[#1E1B18]/10 flex items-center justify-center text-[#9E7834]">
                          <MapPin className="w-3.5 h-3.5" />
                        </span>
                        <div className="min-w-0">
                          {addr.label && (
                            <p className="text-[10px] uppercase tracking-[0.18em] text-[#9E7834] font-semibold mb-0.5">
                              {addr.label}
                            </p>
                          )}
                          <p className="text-[#4B433B] leading-relaxed">
                            {[addr.line1, addr.line2, addr.city].filter(Boolean).join(', ')}
                          </p>
                        </div>
                      </div>
                    ))}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                      {phonesToShow.map((ph, idx) => (
                        <div key={idx} className="flex items-center gap-2.5 min-w-0">
                          <span className="w-8 h-8 shrink-0 bg-[#FAF8F5] border border-[#1E1B18]/10 flex items-center justify-center text-[#9E7834]">
                            <Phone className="w-3.5 h-3.5" />
                          </span>
                          <div className="min-w-0">
                            {ph.label && (
                              <span className="block text-[9px] uppercase tracking-[0.16em] text-[#7A6F64]">
                                {ph.label}
                              </span>
                            )}
                            <a
                              href={`tel:${ph.number}`}
                              className="font-medium text-[#1E1B18] hover:text-[#9E7834] transition-colors truncate block"
                            >
                              {ph.number}
                            </a>
                          </div>
                        </div>
                      ))}

                      {emailsToShow.map((em, idx) => (
                        <div key={idx} className="flex items-center gap-2.5 min-w-0">
                          <span className="w-8 h-8 shrink-0 bg-[#FAF8F5] border border-[#1E1B18]/10 flex items-center justify-center text-[#9E7834]">
                            <Mail className="w-3.5 h-3.5" />
                          </span>
                          <div className="min-w-0">
                            {em.label && (
                              <span className="block text-[9px] uppercase tracking-[0.16em] text-[#7A6F64]">
                                {em.label}
                              </span>
                            )}
                            <a
                              href={`mailto:${em.email}`}
                              className="font-medium text-[#1E1B18] hover:text-[#9E7834] transition-colors break-all sm:truncate block"
                            >
                              {em.email}
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>

                    {contact.businessHours && (
                      <div className="flex items-center gap-3 pt-1">
                        <span className="w-8 h-8 shrink-0 bg-[#FAF8F5] border border-[#1E1B18]/10 flex items-center justify-center text-[#9E7834]">
                          <Clock className="w-3.5 h-3.5" />
                        </span>
                        <span className="text-[#5C534A]">{contact.businessHours}</span>
                      </div>
                    )}
                  </div>

                  {contact.whatsappNumber && (
                    <div className="pt-2 border-t border-[#1E1B18]/10 flex flex-wrap items-center justify-between gap-3">
                      <a
                        href={`https://wa.me/${contact.whatsappNumber.replace(/[^0-9]/g, '')}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1E1B18] text-[#FAF8F5] text-[10px] uppercase tracking-[0.2em] font-semibold hover:bg-[#DFB968] hover:text-[#171411] transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>WhatsApp Studio</span>
                      </a>
                      {primaryAddress?.mapUrl && (
                        <a
                          href={primaryAddress.mapUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] font-medium text-[#5C534A] hover:text-[#9E7834] transition-colors"
                        >
                          <span>Get Directions</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Studio Response Promise Strip */}
            <div className="grid grid-cols-3 gap-2.5">
              {CONSULTATION_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="p-3 bg-white/85 border border-[#1E1B18]/10 space-y-1"
                >
                  <span className="block font-heading italic text-base text-[#9E7834]">
                    {step.num}
                  </span>
                  <span className="block text-[10px] uppercase tracking-[0.12em] text-[#3E3730] leading-snug">
                    {step.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Framed Architectural Inquiry Form */}
          {cfg.showForm !== false && (
            <div className="lg:col-span-7">
              <div className="relative bg-white border border-[#1E1B18]/12 shadow-[0_28px_70px_-28px_rgba(30,27,24,0.22)] p-6 sm:p-9 lg:p-11">
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#B8924A] via-[#DFB968] to-transparent" />

                {submitted ? (
                  <div className="py-12 text-center space-y-4">
                    <CheckCircle2 className="w-11 h-11 text-[#B8924A] mx-auto" />
                    <h3 className="font-heading text-3xl sm:text-4xl text-[#1E1B18]">
                      Consultation Request Received
                    </h3>
                    <p className="text-sm text-[#5C534A] max-w-md mx-auto leading-relaxed">
                      Thank you for contacting Prikshita Interiors. Our studio leadership will review your project brief and respond within 24 business hours.
                    </p>
                    <div className="pt-3">
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="inline-flex items-center gap-2 px-6 py-3 bg-[#1E1B18] text-[#FAF8F5] hover:bg-[#B8924A] hover:text-[#171411] text-[11px] uppercase tracking-[0.18em] transition-colors cursor-pointer"
                      >
                        Send Another Inquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#1E1B18]/10">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.22em] text-[#9E7834] font-semibold">
                          Project Consultation Brief
                        </p>
                        <h3 className="font-heading text-2xl sm:text-3xl text-[#1E1B18] mt-0.5">
                          Tell Us About Your Space
                        </h3>
                      </div>
                      <span className="text-[10px] uppercase tracking-[0.18em] text-[#7A6F64] px-3 py-1 bg-[#FAF8F5] border border-[#1E1B18]/10">
                        NDA Friendly
                      </span>
                    </div>

                    {/* Dynamic Discipline Selector Pills */}
                    {categories?.length > 0 && (
                      <div className="space-y-2.5">
                        <span className="block text-[10px] uppercase tracking-[0.2em] text-[#5C534A] font-semibold">
                          Select Interior Discipline
                        </span>
                        <div
                          className={`grid gap-2.5 ${
                            categories.length >= 4 || categories.length === 2
                              ? 'grid-cols-1 sm:grid-cols-2'
                              : 'grid-cols-1 sm:grid-cols-3'
                          }`}
                        >
                          {categories.map((cat) => {
                            const active = form.subject === cat.name;
                            return (
                              <button
                                key={cat._id}
                                type="button"
                                onClick={() =>
                                  updateField('subject', active ? '' : cat.name)
                                }
                                className={`flex items-center justify-between gap-2 px-3.5 py-2.5 min-h-[42px] text-[10px] uppercase tracking-[0.15em] font-medium border transition-all cursor-pointer ${
                                  active
                                    ? 'bg-[#1E1B18] text-[#FAF8F5] border-[#1E1B18] shadow-sm'
                                    : 'bg-[#FAF8F5]/80 text-[#3E3730] border-[#1E1B18]/15 hover:border-[#B8924A] hover:bg-white'
                                }`}
                              >
                                <span className="truncate">{cat.name}</span>
                                <span
                                  className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 border ${
                                    active
                                      ? 'bg-[#DFB968] border-[#DFB968] text-[#171411]'
                                      : 'border-[#1E1B18]/20 text-transparent'
                                  }`}
                                >
                                  <Check className="w-2.5 h-2.5" />
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-name"
                          className="block text-[10px] uppercase tracking-[0.18em] text-[#5C534A] font-semibold"
                        >
                          Full Name <span className="text-[#9E7834]">*</span>
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          placeholder="e.g. Aarav Sharma"
                          value={form.name}
                          onChange={(e) => updateField('name', e.target.value)}
                          aria-invalid={Boolean(fieldErrors.name)}
                          className={`w-full px-3.5 py-3 bg-[#FAF8F5]/75 border focus:bg-white focus:outline-none text-sm text-[#1E1B18] placeholder:text-[#8C8278] transition-colors ${
                            fieldErrors.name
                              ? 'border-red-500 focus:border-red-600'
                              : 'border-[#1E1B18]/15 focus:border-[#B8924A]'
                          }`}
                        />
                        {fieldErrors.name && (
                          <p className="text-[11px] text-red-600">{fieldErrors.name}</p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-location"
                          className="block text-[10px] uppercase tracking-[0.18em] text-[#5C534A] font-semibold"
                        >
                          City &amp; Approx. Area (Optional)
                        </label>
                        <input
                          id="contact-location"
                          type="text"
                          placeholder="e.g. Gurugram · 4,500 sq.ft"
                          value={form.locationArea}
                          onChange={(e) => updateField('locationArea', e.target.value)}
                          className="w-full px-3.5 py-3 bg-[#FAF8F5]/75 border border-[#1E1B18]/15 focus:bg-white focus:border-[#B8924A] focus:outline-none text-sm text-[#1E1B18] placeholder:text-[#8C8278] transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-phone"
                          className="block text-[10px] uppercase tracking-[0.18em] text-[#5C534A] font-semibold"
                        >
                          Phone Number
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          placeholder="+91 98XXX XXXXX"
                          value={form.phone}
                          onChange={(e) => updateField('phone', e.target.value)}
                          className="w-full px-3.5 py-3 bg-[#FAF8F5]/75 border border-[#1E1B18]/15 focus:bg-white focus:border-[#B8924A] focus:outline-none text-sm text-[#1E1B18] placeholder:text-[#8C8278] transition-colors"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-email"
                          className="block text-[10px] uppercase tracking-[0.18em] text-[#5C534A] font-semibold"
                        >
                          Email Address <span className="text-[#9E7834]">*</span>
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          placeholder="name@company.com"
                          value={form.email}
                          onChange={(e) => updateField('email', e.target.value)}
                          aria-invalid={Boolean(fieldErrors.email)}
                          className={`w-full px-3.5 py-3 bg-[#FAF8F5]/75 border focus:bg-white focus:outline-none text-sm text-[#1E1B18] placeholder:text-[#8C8278] transition-colors ${
                            fieldErrors.email
                              ? 'border-red-500 focus:border-red-600'
                              : 'border-[#1E1B18]/15 focus:border-[#B8924A]'
                          }`}
                        />
                        {fieldErrors.email && (
                          <p className="text-[11px] text-red-600">{fieldErrors.email}</p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-message"
                        className="block text-[10px] uppercase tracking-[0.18em] text-[#5C534A] font-semibold"
                      >
                        Project Scope &amp; Timeline <span className="text-[#9E7834]">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        placeholder="Share your requirements, target handover timeline, or architectural goals..."
                        value={form.message}
                        onChange={(e) => updateField('message', e.target.value)}
                        aria-invalid={Boolean(fieldErrors.message)}
                        className={`w-full px-3.5 py-3 bg-[#FAF8F5]/75 border focus:bg-white focus:outline-none text-sm text-[#1E1B18] placeholder:text-[#8C8278] transition-colors resize-none ${
                          fieldErrors.message
                            ? 'border-red-500 focus:border-red-600'
                            : 'border-[#1E1B18]/15 focus:border-[#B8924A]'
                        }`}
                      />
                      {fieldErrors.message && (
                        <p className="text-[11px] text-red-600">{fieldErrors.message}</p>
                      )}
                    </div>

                    {error && (
                      <div className="px-3.5 py-2.5 bg-red-50 border border-red-200 text-xs text-red-700">
                        {error}
                      </div>
                    )}

                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 border-t border-[#1E1B18]/10">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="w-full sm:w-auto justify-center px-8 py-3.5 bg-[#1E1B18] text-[#FAF8F5] hover:bg-[#B8924A] hover:text-[#171411] text-[11px] uppercase tracking-[0.2em] font-semibold inline-flex items-center gap-3 transition-all duration-300 shadow-sm cursor-pointer disabled:opacity-50"
                      >
                        <span>{submitting ? 'SENDING REQUEST...' : c.ctaLabel || 'SEND REQUEST'}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-[11px] text-[#7A6F64] text-center sm:text-left">
                        Direct studio response within 24 hours
                      </span>
                    </div>
                  </form>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Framed Architectural Studio Map */}
        {cfg.showMap && contact.googleMapsEmbedUrl && (
          <div className="bg-white border border-[#1E1B18]/12 shadow-[0_18px_45px_-30px_rgba(30,27,24,0.2)] overflow-hidden">
            <div className="px-5 sm:px-7 py-4 border-b border-[#1E1B18]/10 flex flex-wrap items-center justify-between gap-3 bg-[#FAF8F5]">
              <div className="flex items-center gap-3 min-w-0">
                <MapPin className="w-4 h-4 text-[#9E7834] shrink-0" />
                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#9E7834] font-semibold">
                    Visit Our Design Studio
                  </p>
                  {primaryAddress && (
                    <p className="text-xs text-[#4B433B] truncate">
                      {[primaryAddress.line1, primaryAddress.line2, primaryAddress.city]
                        .filter(Boolean)
                        .join(', ')}
                    </p>
                  )}
                </div>
              </div>
              {primaryAddress?.mapUrl && (
                <a
                  href={primaryAddress.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#1E1B18]/15 hover:border-[#B8924A] bg-white text-[10px] uppercase tracking-[0.18em] font-semibold text-[#1E1B18] hover:text-[#9E7834] transition-colors"
                >
                  <span>Open in Google Maps</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
            <div className="h-64 sm:h-80 lg:h-[360px] bg-[#EFE9E1]">
              <iframe
                title="Studio Location Map"
                src={contact.googleMapsEmbedUrl}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
