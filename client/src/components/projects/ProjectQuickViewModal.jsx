import { useEffect, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  X,
  ArrowLeft,
  ArrowRight,
  MapPin,
  Layers,
  Calendar,
  Building2,
} from 'lucide-react';

export default function ProjectQuickViewModal({
  project,
  projects = [],
  onClose,
  onSelectProject,
}) {
  const photos = useMemo(() => {
    if (!project) return [];
    const seen = new Set();
    const list = [];
    if (project.mainImage) {
      seen.add(project.mainImage);
      list.push({ url: project.mainImage, caption: project.title });
    }
    (project.gallery || []).forEach((g) => {
      if (g?.url && !seen.has(g.url)) {
        seen.add(g.url);
        list.push(g);
      }
    });
    return list;
  }, [project]);

  const [photoIdx, setPhotoIdx] = useState(0);

  useEffect(() => {
    setPhotoIdx(0);
  }, [project?._id]);

  useEffect(() => {
    if (!project) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const currentIdx = projects.findIndex((p) => p._id === project._id);
  const hasSiblings = projects.length > 1 && currentIdx !== -1 && onSelectProject;
  const activePhoto = photos[photoIdx] || photos[0];

  const handlePrevProject = () => {
    if (!hasSiblings) return;
    const prevIdx = currentIdx === 0 ? projects.length - 1 : currentIdx - 1;
    onSelectProject(projects[prevIdx]);
  };

  const handleNextProject = () => {
    if (!hasSiblings) return;
    const nextIdx = currentIdx === projects.length - 1 ? 0 : currentIdx + 1;
    onSelectProject(projects[nextIdx]);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} dossier preview`}
      onClick={onClose}
      className="fixed inset-0 z-[100] bg-[#14110F]/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl bg-[#FAF8F5] text-[#1E1B18] border border-[#C9A45C]/35 shadow-[0_35px_90px_-20px_rgba(0,0,0,0.65)] overflow-hidden my-auto max-h-[92vh] flex flex-col"
      >
        {/* Top Bar */}
        <div className="px-5 sm:px-7 py-3.5 bg-[#171411] text-[#FAF8F5] flex items-center justify-between gap-4 shrink-0 border-b border-[#C9A45C]/25">
          <div className="flex items-center gap-3 min-w-0">
            <span className="text-[10px] uppercase tracking-[0.24em] text-[#DFB968] font-medium truncate">
              {project.category?.name || 'Selected Work'}
            </span>
            {hasSiblings && (
              <span className="hidden sm:inline text-[10px] uppercase tracking-[0.2em] text-white/50">
                {String(currentIdx + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {hasSiblings && (
              <>
                <button
                  type="button"
                  onClick={handlePrevProject}
                  aria-label="Previous project"
                  className="w-8 h-8 border border-white/20 flex items-center justify-center hover:bg-[#DFB968] hover:text-[#171411] hover:border-[#DFB968] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={handleNextProject}
                  aria-label="Next project"
                  className="w-8 h-8 border border-white/20 flex items-center justify-center hover:bg-[#DFB968] hover:text-[#171411] hover:border-[#DFB968] transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project preview"
              className="w-8 h-8 border border-white/20 flex items-center justify-center hover:bg-white hover:text-[#171411] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Dossier Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 overflow-y-auto">
          {/* Left Photography Switcher */}
          <div className="lg:col-span-7 bg-[#EFE9E1] flex flex-col justify-between">
            <div className="aspect-[16/11] w-full overflow-hidden bg-[#1E1B18] relative">
              {activePhoto?.url ? (
                <img
                  src={activePhoto.url}
                  alt={activePhoto.caption || project.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-[#EFE9E1]" />
              )}
              {activePhoto?.caption && (
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#14110F]/85 via-[#14110F]/35 to-transparent p-4 pt-10">
                  <p className="text-xs text-[#FAF8F5]/90">{activePhoto.caption}</p>
                </div>
              )}
            </div>

            {photos.length > 1 && (
              <div className="p-3 sm:p-4 bg-[#EAE2D7] border-t border-[#1E1B18]/10 flex gap-2.5 overflow-x-auto">
                {photos.map((photo, idx) => (
                  <button
                    key={`${photo.url}-${idx}`}
                    type="button"
                    onClick={() => setPhotoIdx(idx)}
                    className={`relative w-20 h-14 shrink-0 overflow-hidden border-2 transition-all cursor-pointer ${idx === photoIdx
                      ? 'border-[#B8924A] opacity-100'
                      : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                  >
                    <img
                      src={photo.url}
                      alt={photo.caption || `${project.title} view ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Specifications & Brief */}
          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <h2 className="font-heading text-3xl sm:text-4xl text-[#1E1B18] leading-tight">
                {project.title}
              </h2>

              <p className="text-xs sm:text-sm leading-relaxed text-[#5C534A]">
                {project.description || project.shortDescription}
              </p>

              {/* Key Facts Grid */}
              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[#1E1B18]/10 text-xs">
                {project.location && (
                  <div className="flex items-start gap-2">
                    <MapPin className="w-3.5 h-3.5 text-[#B8924A] shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <span className="block text-[9px] uppercase tracking-[0.16em] text-[#7A6F64]">
                        Location
                      </span>
                      <span className="font-medium break-words">{project.location}</span>
                    </div>
                  </div>
                )}
                {project.areaSize && (
                  <div className="flex items-start gap-2">
                    <Layers className="w-3.5 h-3.5 text-[#B8924A] shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-[9px] uppercase tracking-[0.16em] text-[#7A6F64]">
                        Area
                      </span>
                      <span className="font-medium">{project.areaSize}</span>
                    </div>
                  </div>
                )}
                {project.completionDate && (
                  <div className="flex items-start gap-2">
                    <Calendar className="w-3.5 h-3.5 text-[#B8924A] shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-[9px] uppercase tracking-[0.16em] text-[#7A6F64]">
                        Delivered
                      </span>
                      <span className="font-medium">{project.completionDate}</span>
                    </div>
                  </div>
                )}
                {project.clientName && (
                  <div className="flex items-start gap-2">
                    <Building2 className="w-3.5 h-3.5 text-[#B8924A] shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <span className="block text-[9px] uppercase tracking-[0.16em] text-[#7A6F64]">
                        Client
                      </span>
                      <span className="font-medium break-words">{project.clientName}</span>
                    </div>
                  </div>
                )}
              </div>

              {project.materialsUsed?.length > 0 && (
                <div className="pt-3 border-t border-[#1E1B18]/10 space-y-2">
                  <p className="text-[9px] uppercase tracking-[0.2em] text-[#7A6F64] font-semibold">
                    Materials & Finishes
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.materialsUsed.map((mat) => (
                      <span
                        key={mat}
                        className="px-2.5 py-1 bg-[#EFE9E1] border border-[#1E1B18]/10 text-[11px] text-[#3E3730]"
                      >
                        {mat}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {project.specifications?.length > 0 && (
                <dl className="divide-y divide-[#1E1B18]/10 border-y border-[#1E1B18]/10">
                  {project.specifications.slice(0, 3).map((spec, idx) => (
                    <div
                      key={`${spec.label}-${idx}`}
                      className="py-2 flex items-center justify-between gap-3 text-xs"
                    >
                      <dt className="text-[10px] uppercase tracking-[0.14em] text-[#7A6F64]">
                        {spec.label}
                      </dt>
                      <dd className="font-medium text-right">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>

            <div className="pt-4 border-t border-[#1E1B18]/10 flex flex-wrap gap-3">
              <Link
                to={`/projects/${project.slug}`}
                onClick={onClose}
                className="flex-1 min-w-[160px] inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#1E1B18] text-[#FAF8F5] hover:bg-[#B8924A] hover:text-[#171411] text-[11px] font-medium uppercase tracking-[0.18em] transition-colors"
              >
                <span>Open Case Study</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/contact"
                onClick={onClose}
                className="inline-flex items-center justify-center px-5 py-3 border border-[#1E1B18]/25 hover:border-[#B8924A] text-[11px] font-medium uppercase tracking-[0.18em] transition-colors"
              >
                Enquire
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
