import { useEffect, useState, useCallback } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Calendar, Layers } from 'lucide-react';
import api from '../../services/api';
import Header from '../../components/common/Header';
import Footer from '../../components/common/Footer';
import DynamicMeta from '../../components/common/DynamicMeta';
import { LoadingState, ErrorState } from '../../components/common/LoadingState';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const location = useLocation();
  const [project, setProject] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await api.get(`/public/projects/${encodeURIComponent(slug)}`);
      setProject(data.data.project);
      setRelated(data.data.related || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Project not found.');
    } finally {
      setLoading(false);
    }
  }, [slug]);

  useEffect(() => {
    window.scrollTo(0, 0);
    load();
  }, [load]);

  const effectiveStatus =
    location.state?.fromStatus ||
    (project?.status === 'ongoing' ? 'ongoing' : project ? 'completed' : '');
  const backPath =
    effectiveStatus === 'ongoing'
      ? '/projects/ongoing'
      : effectiveStatus === 'completed'
        ? '/projects/completed'
        : '/projects';
  const backLabel =
    effectiveStatus === 'ongoing'
      ? 'Back to Ongoing Projects'
      : effectiveStatus === 'completed'
        ? 'Back to Completed Projects'
        : 'Back to Projects';
  const isOngoing = project?.status === 'ongoing';

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-bg)] text-[var(--color-text)]">
      {project && <DynamicMeta seo={project.seo} fallbackTitle={project.title} />}
      <Header />

      <main className="flex-1 pt-[72px] sm:pt-24">
        {loading ? (
          <LoadingState />
        ) : error ? (
          <ErrorState message={error} onRetry={load} />
        ) : project ? (
          <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-12 space-y-10 sm:space-y-16">
            <Link
              to={backPath}
              className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] opacity-65 hover:opacity-100 py-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{backLabel}</span>
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-start">
              <div className="lg:col-span-5 space-y-5 sm:space-y-6">
                <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-secondary)]">
                    {project.category?.name}
                  </p>
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.18em] border ${
                      isOngoing
                        ? 'bg-[#1E1B18] text-[#C9A45C] border-[#C9A45C]/50'
                        : 'bg-[var(--color-surface)] text-[#1E1B18] border-black/15'
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${isOngoing ? 'bg-[#C9A45C]' : 'bg-[#B8924A]'}`} />
                    {isOngoing ? 'Ongoing Project' : 'Completed'}
                  </span>
                </div>
                <h1 className="font-heading text-[2.15rem] sm:text-5xl lg:text-6xl uppercase leading-tight">
                  {project.title}
                </h1>
                <p className="text-sm sm:text-base leading-relaxed opacity-80">{project.description}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 sm:pt-6 border-t border-black/10 text-xs">
                  {project.location && (
                    <div className="flex items-start gap-2 min-w-0">
                      <MapPin className="w-4 h-4 text-[var(--color-secondary)] shrink-0 mt-0.5" />
                      <div className="min-w-0">
                        <span className="block text-[10px] uppercase opacity-50">Location</span>
                        <span className="break-words">{project.location}</span>
                      </div>
                    </div>
                  )}
                  {project.completionDate && (
                    <div className="flex items-start gap-2 min-w-0">
                      <Calendar className="w-4 h-4 text-[var(--color-secondary)] shrink-0 mt-0.5" />
                      <div className="min-w-0">
                        <span className="block text-[10px] uppercase opacity-50">
                          {project.status === 'ongoing' ? 'Expected Completion' : 'Completed'}
                        </span>
                        <span>{project.completionDate}</span>
                      </div>
                    </div>
                  )}
                  {project.areaSize && (
                    <div className="flex items-start gap-2 min-w-0">
                      <Layers className="w-4 h-4 text-[var(--color-secondary)] shrink-0 mt-0.5" />
                      <div className="min-w-0">
                        <span className="block text-[10px] uppercase opacity-50">Area</span>
                        <span>{project.areaSize}</span>
                      </div>
                    </div>
                  )}
                  {project.clientName && (
                    <div className="min-w-0">
                      <span className="block text-[10px] uppercase opacity-50">Client</span>
                      <span className="break-words">{project.clientName}</span>
                    </div>
                  )}
                </div>

                {project.materialsUsed?.length > 0 && (
                  <div className="pt-4 border-t border-black/10 space-y-2">
                    <p className="text-[10px] uppercase tracking-[0.18em] opacity-55">
                      Materials Used
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.materialsUsed.map((m, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-[var(--color-surface)] text-xs border border-black/10"
                        >
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {project.specifications?.length > 0 && (
                  <dl className="divide-y divide-black/10 border-y border-black/10 pt-2">
                    {project.specifications.map((sp, i) => (
                      <div key={i} className="py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4 text-xs">
                        <dt className="uppercase tracking-[0.14em] opacity-60">{sp.label}</dt>
                        <dd className="font-medium sm:text-right">{sp.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>

              <div className="lg:col-span-7 space-y-4 sm:space-y-6">
                {project.mainImage && (
                  <div className="aspect-[16/10] overflow-hidden bg-black/5">
                    <img
                      src={project.mainImage}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                {project.gallery?.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    {project.gallery.map((g, i) => (
                      <div key={i} className="space-y-2">
                        <div className="aspect-[4/3] overflow-hidden bg-black/5">
                          <img src={g.url} alt={g.caption || project.title} className="w-full h-full object-cover" />
                        </div>
                        {g.caption && <p className="text-xs opacity-65">{g.caption}</p>}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {related.length > 0 && (
              <div className="pt-10 sm:pt-12 border-t border-black/10 space-y-6 sm:space-y-8">
                <h2 className="font-heading text-2xl sm:text-3xl uppercase">More in {project.category?.name}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                  {related.map((r) => (
                    <Link
                      key={r._id}
                      to={`/projects/${r.slug}`}
                      className="group border border-black/10 bg-white/80"
                    >
                      <div className="aspect-[4/3] overflow-hidden">
                        {r.mainImage && (
                          <img
                            src={r.mainImage}
                            alt={r.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        )}
                      </div>
                      <div className="p-5">
                        <h3 className="font-heading text-2xl">{r.title}</h3>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : null}
      </main>

      <Footer />
    </div>
  );
}
