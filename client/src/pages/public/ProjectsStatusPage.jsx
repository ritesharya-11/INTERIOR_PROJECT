import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, MapPin, Layers, Calendar } from 'lucide-react';
import api from '../../services/api';
import { useSite } from '../../context/SiteContext';
import Header from '../../components/common/Header';
import Footer from '../../components/common/Footer';
import DynamicMeta from '../../components/common/DynamicMeta';
import EditorialHeading from '../../components/common/EditorialHeading';
import { LoadingState, ErrorState, EmptyState } from '../../components/common/LoadingState';

const STATUS_META = {
  ongoing: {
    eyebrow: 'ACTIVE COMMISSIONS',
    heading: 'ONGOING PROJECTS',
    italicWord: 'ONGOING',
    breadcrumbLabel: 'Ongoing Projects',
    subtitle:
      'Spaces currently in design development, bespoke millwork fabrication, and turnkey site execution across India.',
    emptyTitle: 'No ongoing projects published right now',
    emptyDescription:
      'Projects marked as Ongoing in the Admin CMS will appear here automatically.',
    seoTitle: 'Ongoing Projects | Active Interior Commissions | Prikshita Interiors',
    seoDescription:
      'Explore Prikshita Interiors active commissions currently in execution across residential, commercial, and industrial spaces.',
  },
  completed: {
    eyebrow: 'DELIVERED PORTFOLIO',
    heading: 'COMPLETED PROJECTS',
    italicWord: 'COMPLETED',
    breadcrumbLabel: 'Completed Projects',
    subtitle:
      'Finished architectural interiors and turnkey environments delivered with enduring material craft and precision.',
    emptyTitle: 'No completed projects published right now',
    emptyDescription:
      'Projects marked as Completed in the Admin CMS will appear here automatically.',
    seoTitle: 'Completed Projects | Delivered Interior Portfolio | Prikshita Interiors',
    seoDescription:
      'Browse completed residential, corporate, and industrial interior architecture case studies by Prikshita Interiors.',
  },
};

export default function ProjectsStatusPage({ status = 'completed' }) {
  const normalizedStatus = status === 'ongoing' ? 'ongoing' : 'completed';
  const meta = STATUS_META[normalizedStatus];
  const { categories } = useSite();

  const [projects, setProjects] = useState([]);
  const [activeCat, setActiveCat] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadProjects = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await api.get(`/public/projects?status=${normalizedStatus}`);
      setProjects(data?.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load projects right now.');
    } finally {
      setLoading(false);
    }
  }, [normalizedStatus]);

  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveCat('all');
    loadProjects();
  }, [loadProjects]);

  const filtered =
    activeCat === 'all'
      ? projects
      : projects.filter((proj) => proj.category?.slug === activeCat);

  const heroImage = projects.find((p) => p.mainImage)?.mainImage || '';

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-bg)] text-[var(--color-text)]">
      <DynamicMeta
        seo={{
          metaTitle: meta.seoTitle,
          metaDescription: meta.seoDescription,
        }}
        routeKey={`projects-${normalizedStatus}`}
        fallbackTitle={meta.breadcrumbLabel}
      />

      <Header />

      <main className="flex-1 pt-[72px] sm:pt-20">
        {/* Breadcrumb & Status Switcher Bar */}
        <div className="bg-[var(--color-surface)]/75 border-b border-black/10">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 py-3 sm:py-3.5 flex flex-wrap items-center justify-between gap-3 sm:gap-4">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-[10px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.18em]"
            >
              <Link
                to="/"
                className="opacity-60 hover:opacity-100 hover:text-[var(--color-secondary)] transition-colors"
              >
                Home
              </Link>
              <ChevronRight className="w-3 h-3 opacity-40" />
              <Link
                to="/projects"
                className="opacity-60 hover:opacity-100 hover:text-[var(--color-secondary)] transition-colors"
              >
                Projects
              </Link>
              <ChevronRight className="w-3 h-3 opacity-40" />
              <span className="text-[var(--color-secondary)] font-semibold">
                {meta.breadcrumbLabel}
              </span>
            </nav>

            <div className="flex flex-wrap items-center gap-2">
              <Link
                to="/projects/ongoing"
                className={`px-3 sm:px-3.5 py-1.5 text-[10px] uppercase tracking-[0.16em] sm:tracking-[0.18em] border transition-colors ${
                  normalizedStatus === 'ongoing'
                    ? 'bg-[#1E1B18] text-[#FAF8F5] border-[#1E1B18]'
                    : 'bg-white/80 text-[#1E1B18] border-black/15 hover:border-[#B8924A]'
                }`}
              >
                Ongoing Projects
              </Link>
              <Link
                to="/projects/completed"
                className={`px-3 sm:px-3.5 py-1.5 text-[10px] uppercase tracking-[0.16em] sm:tracking-[0.18em] border transition-colors ${
                  normalizedStatus === 'completed'
                    ? 'bg-[#1E1B18] text-[#FAF8F5] border-[#1E1B18]'
                    : 'bg-white/80 text-[#1E1B18] border-black/15 hover:border-[#B8924A]'
                }`}
              >
                Completed Projects
              </Link>
              <Link
                to="/projects"
                className="px-3 sm:px-3.5 py-1.5 text-[10px] uppercase tracking-[0.16em] sm:tracking-[0.18em] border bg-white/80 text-[#1E1B18] border-black/15 hover:border-[#B8924A] transition-colors"
              >
                All Works
              </Link>
            </div>
          </div>
        </div>

        {/* Architectural Header Banner */}
        <section className="relative min-h-[34vh] sm:min-h-[42vh] flex items-center justify-center text-white bg-[#1E1B18] py-12 sm:py-16 overflow-hidden">
          {heroImage && (
            <img
              src={heroImage}
              alt={meta.breadcrumbLabel}
              className="absolute inset-0 w-full h-full object-cover opacity-35"
            />
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#171411]/65 via-[#1E1B18]/75 to-[#171411]/90"
          />
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-3 sm:space-y-4">
            <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.22em] sm:tracking-[0.26em] text-[#C9A45C] font-medium">
              {meta.eyebrow}
            </p>
            <EditorialHeading
              text={meta.heading}
              italicWord={meta.italicWord}
              className="text-[2.15rem] sm:text-6xl lg:text-7xl uppercase text-[#FAF8F5]"
            />
            <p className="text-xs sm:text-sm text-[#FAF8F5]/80 max-w-2xl mx-auto leading-relaxed">
              {meta.subtitle}
            </p>
          </div>
        </section>

        {/* Portfolio Grid & Category Filters */}
        <section className="py-12 sm:py-20 lg:py-24 max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 space-y-8 sm:space-y-12">
          {!loading && !error && categories.length > 0 && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-black/10 pb-5 sm:pb-6">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setActiveCat('all')}
                  className={`px-3.5 sm:px-4 py-2 min-h-[40px] text-[10px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.18em] border transition-colors cursor-pointer ${
                    activeCat === 'all'
                      ? 'bg-[#1E1B18] text-[#FAF8F5] border-[#1E1B18]'
                      : 'border-black/15 hover:border-[#B8924A]'
                  }`}
                >
                  All Disciplines
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat._id}
                    type="button"
                    onClick={() => setActiveCat(cat.slug)}
                    className={`px-3.5 sm:px-4 py-2 min-h-[40px] text-[10px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.18em] border transition-colors cursor-pointer ${
                      activeCat === cat.slug
                        ? 'bg-[#1E1B18] text-[#FAF8F5] border-[#1E1B18]'
                        : 'border-black/15 hover:border-[#B8924A]'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#7A6F64]">
                {filtered.length} {filtered.length === 1 ? 'Commission' : 'Commissions'}
              </p>
            </div>
          )}

          {loading ? (
            <LoadingState message={`Loading ${meta.breadcrumbLabel.toLowerCase()}...`} />
          ) : error ? (
            <ErrorState message={error} onRetry={loadProjects} />
          ) : filtered.length === 0 ? (
            <EmptyState title={meta.emptyTitle} description={meta.emptyDescription} />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {filtered.map((proj) => (
                <Link
                  key={proj._id}
                  to={`/projects/${proj.slug}`}
                  state={{ fromStatus: normalizedStatus }}
                  className="group flex flex-col bg-white/80 border border-[#1E1B18]/12 hover:border-[#B8924A] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_45px_-20px_rgba(30,27,24,0.2)]"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[#EFE9E1] relative border-b border-black/10">
                    {proj.mainImage ? (
                      <img
                        src={proj.mainImage}
                        alt={proj.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    ) : (
                      <div className="w-full h-full bg-[var(--color-surface)]" />
                    )}
                    <span
                      className={`absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] ${
                        normalizedStatus === 'ongoing'
                          ? 'bg-[#171411]/90 text-[#C9A45C] border border-[#C9A45C]/45'
                          : 'bg-[#FAF8F5]/95 text-[#1E1B18] border border-[#1E1B18]/15'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          normalizedStatus === 'ongoing' ? 'bg-[#C9A45C] animate-pulse' : 'bg-[#B8924A]'
                        }`}
                      />
                      {normalizedStatus === 'ongoing' ? 'Ongoing' : 'Completed'}
                    </span>
                    <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#B8924A] group-hover:w-full transition-all duration-500" />
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.2em] text-[#B8924A] font-medium">
                        <span>{proj.category?.name}</span>
                        {proj.completionDate && (
                          <span className="inline-flex items-center gap-1 text-[#7A6F64]">
                            <Calendar className="w-3 h-3 text-[#B8924A]" />
                            {proj.completionDate}
                          </span>
                        )}
                      </div>

                      <h2 className="font-heading text-2xl sm:text-[1.7rem] text-[#1E1B18] group-hover:text-[#B8924A] transition-colors leading-snug">
                        {proj.title}
                      </h2>

                      <p className="text-xs leading-relaxed text-[#5C534A] line-clamp-3">
                        {proj.shortDescription || proj.description}
                      </p>
                    </div>

                    <div className="pt-3.5 border-t border-black/10 flex items-center justify-between gap-3 text-[11px] text-[#5C534A]">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 min-w-0">
                        {proj.location && (
                          <span className="inline-flex items-center gap-1 truncate">
                            <MapPin className="w-3 h-3 text-[#B8924A] shrink-0" />
                            <span className="truncate">{proj.location}</span>
                          </span>
                        )}
                        {proj.areaSize && (
                          <span className="inline-flex items-center gap-1 shrink-0">
                            <Layers className="w-3 h-3 text-[#B8924A]" />
                            {proj.areaSize}
                          </span>
                        )}
                      </div>

                      <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.18em] font-semibold text-[#1E1B18] group-hover:text-[#B8924A] shrink-0">
                        <span>View</span>
                        <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
