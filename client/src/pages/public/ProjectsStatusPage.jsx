import { useEffect, useState, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import api from '../../services/api';
import { useSite } from '../../context/SiteContext';
import Header from '../../components/common/Header';
import Footer from '../../components/common/Footer';
import DynamicMeta from '../../components/common/DynamicMeta';
import EditorialHeading from '../../components/common/EditorialHeading';
import { LoadingState, ErrorState, EmptyState } from '../../components/common/LoadingState';
import {
  ProjectCard,
  ProjectSpotlightCard,
  getProjectGridSpanClass,
} from '../../components/projects/ProjectShowcaseCard';
import ProjectQuickViewModal from '../../components/projects/ProjectQuickViewModal';

const COMPLETED_META = {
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
};

export default function ProjectsStatusPage() {
  const normalizedStatus = 'completed';
  const meta = COMPLETED_META;
  const { categories } = useSite();

  const [projects, setProjects] = useState([]);
  const [activeCat, setActiveCat] = useState('all');
  const [quickViewProject, setQuickViewProject] = useState(null);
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

  const categoryCounts = useMemo(() => {
    const counts = {};
    projects.forEach((p) => {
      const slug = p.category?.slug;
      if (slug) counts[slug] = (counts[slug] || 0) + 1;
    });
    return counts;
  }, [projects]);

  const filtered =
    activeCat === 'all'
      ? projects
      : projects.filter((proj) => proj.category?.slug === activeCat);

  const useSpotlight = filtered.length === 1 || filtered.length >= 4;
  const spotlightProject = useSpotlight ? filtered[0] : null;
  const gridProjects = useSpotlight ? filtered.slice(1) : filtered;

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
                to="/projects/completed"
                className="px-3 sm:px-3.5 py-1.5 text-[10px] uppercase tracking-[0.16em] sm:tracking-[0.18em] border bg-[#1E1B18] text-[#FAF8F5] border-[#1E1B18] transition-colors"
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
                  className={`inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 min-h-[40px] text-[10px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.18em] border transition-colors cursor-pointer ${activeCat === 'all'
                    ? 'bg-[#1E1B18] text-[#FAF8F5] border-[#1E1B18]'
                    : 'bg-white/80 border-black/15 hover:border-[#B8924A]'
                    }`}
                >
                  <span>All Disciplines</span>
                  <span className={activeCat === 'all' ? 'text-[#DFB968]' : 'text-[#7A6F64]'}>
                    {String(projects.length).padStart(2, '0')}
                  </span>
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat._id}
                    type="button"
                    onClick={() => setActiveCat(cat.slug)}
                    className={`inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 min-h-[40px] text-[10px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.18em] border transition-colors cursor-pointer ${activeCat === cat.slug
                      ? 'bg-[#1E1B18] text-[#FAF8F5] border-[#1E1B18]'
                      : 'bg-white/80 border-black/15 hover:border-[#B8924A]'
                      }`}
                  >
                    <span>{cat.name}</span>
                    <span className={activeCat === cat.slug ? 'text-[#DFB968]' : 'text-[#7A6F64]'}>
                      {String(categoryCounts[cat.slug] || 0).padStart(2, '0')}
                    </span>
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
            <div className="space-y-7 sm:space-y-9">
              {spotlightProject && (
                <ProjectSpotlightCard
                  project={spotlightProject}
                  index={0}
                  onQuickView={setQuickViewProject}
                  linkState={{ fromStatus: normalizedStatus }}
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
                      linkState={{ fromStatus: normalizedStatus }}
                      spanClass={getProjectGridSpanClass(idx, gridProjects.length)}
                      showBadge
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </section>
      </main>

      <ProjectQuickViewModal
        project={quickViewProject}
        projects={filtered}
        onClose={() => setQuickViewProject(null)}
        onSelectProject={setQuickViewProject}
      />

      <Footer />
    </div>
  );
}
