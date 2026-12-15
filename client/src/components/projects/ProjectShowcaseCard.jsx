import { ArrowRight, Eye, Layers, MapPin, Images } from 'lucide-react';
import { Link } from 'react-router-dom';

function formatIndex(index) {
  return String(index + 1).padStart(2, '0');
}

function getGalleryCount(project) {
  const urls = new Set();
  if (project.mainImage) urls.add(project.mainImage);
  (project.gallery || []).forEach((item) => {
    if (item?.url) urls.add(item.url);
  });
  return urls.size;
}

/**
 * Computes responsive grid span classes so any project count avoids awkward orphan rows.
 * Used with a 6-column CSS grid on desktop (`lg:grid-cols-6`).
 */
export function getProjectGridSpanClass(idx, total) {
  if (total <= 1) return 'md:col-span-2 lg:col-span-6';
  if (total === 2) return 'lg:col-span-3';
  const remainder = total % 3;
  if (remainder === 2 && idx >= total - 2) {
    return 'lg:col-span-3';
  }
  if (remainder === 1 && idx >= total - 4) {
    return 'lg:col-span-3';
  }
  return 'lg:col-span-2';
}

/**
 * Full-width editorial feature card for leading or single portfolio commissions.
 */
export function ProjectSpotlightCard({
  project,
  index = 0,
  onQuickView,
  linkState,
}) {
  const photoCount = getGalleryCount(project);
  const materials = (project.materialsUsed || []).filter(Boolean);

  return (
    <article className="group relative bg-white border border-[#1E1B18]/12 hover:border-[#B8924A] transition-all duration-500 shadow-[0_18px_50px_-32px_rgba(30,27,24,0.28)] hover:shadow-[0_28px_65px_-28px_rgba(30,27,24,0.34)] overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Widescreen Architectural Visual */}
        <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[420px] overflow-hidden bg-[#EFE9E1]">
          <Link
            to={`/projects/${project.slug}`}
            state={linkState}
            className="block w-full h-full"
          >
            {project.mainImage ? (
              <img
                src={project.mainImage}
                alt={project.title}
                loading="eager"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
              />
            ) : (
              <div className="w-full h-full bg-[var(--color-surface)]" />
            )}
          </Link>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171411]/70 via-[#171411]/10 to-transparent"
          />

          {/* Top-left dossier index + featured badge */}
          <div className="absolute top-4 left-4 flex items-center gap-2">
            <span className="inline-flex items-center justify-center h-9 px-3 bg-[#171411]/88 backdrop-blur-sm border border-[#DFB968]/45 text-[#DFB968] font-heading italic text-sm tracking-wider">
              {formatIndex(index)}
            </span>
            <span className="px-3 py-1.5 bg-[#FAF8F5]/95 backdrop-blur-sm text-[#1E1B18] text-[10px] font-semibold uppercase tracking-[0.18em] border border-[#1E1B18]/10">
              Featured Commission
            </span>
          </div>

          {/* Bottom-left gallery indicator + Quick View */}
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
            {photoCount > 1 ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#171411]/80 backdrop-blur-sm text-[#FAF8F5] text-[10px] uppercase tracking-[0.16em] border border-white/15">
                <Images className="w-3 h-3 text-[#DFB968]" />
                {photoCount} Views
              </span>
            ) : (
              <span />
            )}

            {onQuickView && (
              <button
                type="button"
                onClick={() => onQuickView(project)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#FAF8F5]/95 hover:bg-[#DFB968] text-[#1E1B18] text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer shadow-sm"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Quick Dossier</span>
              </button>
            )}
          </div>
        </div>

        {/* Architectural Summary & Specification Panel */}
        <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-[#FAF8F5]/65 space-y-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#1E1B18]/10 text-[10px] uppercase tracking-[0.2em]">
              <span className="font-semibold text-[#9E7834]">
                {project.category?.name || 'Interior Commission'}
              </span>
              {project.completionDate && (
                <span className="text-[#7A6F64] font-medium">{project.completionDate}</span>
              )}
            </div>

            <Link to={`/projects/${project.slug}`} state={linkState} className="block">
              <h3 className="font-heading text-3xl sm:text-[2.35rem] text-[#1E1B18] group-hover:text-[#9E7834] transition-colors leading-[1.08]">
                {project.title}
              </h3>
            </Link>

            <p className="text-sm leading-relaxed text-[#5C534A] line-clamp-3">
              {project.shortDescription || project.description}
            </p>

            {/* Key Architectural Metadata Strip */}
            {(project.location || project.areaSize || project.clientName) && (
              <dl className="grid grid-cols-2 gap-3 pt-2">
                {project.location && (
                  <div className="p-3 bg-white border border-[#1E1B18]/10">
                    <dt className="text-[9px] uppercase tracking-[0.18em] text-[#7A6F64] mb-0.5">
                      Location
                    </dt>
                    <dd className="text-xs font-medium text-[#1E1B18] flex items-center gap-1.5 truncate">
                      <MapPin className="w-3 h-3 text-[#B8924A] shrink-0" />
                      <span className="truncate">{project.location}</span>
                    </dd>
                  </div>
                )}
                {project.areaSize && (
                  <div className="p-3 bg-white border border-[#1E1B18]/10">
                    <dt className="text-[9px] uppercase tracking-[0.18em] text-[#7A6F64] mb-0.5">
                      Built Area
                    </dt>
                    <dd className="text-xs font-medium text-[#1E1B18] flex items-center gap-1.5 truncate">
                      <Layers className="w-3 h-3 text-[#B8924A] shrink-0" />
                      <span className="truncate">{project.areaSize}</span>
                    </dd>
                  </div>
                )}
              </dl>
            )}

            {/* Material Palette Chips */}
            {materials.length > 0 && (
              <div className="space-y-2 pt-1">
                <p className="text-[9px] uppercase tracking-[0.2em] text-[#7A6F64] font-semibold">
                  Signature Materiality
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {materials.slice(0, 3).map((mat) => (
                    <span
                      key={mat}
                      className="px-2.5 py-1 bg-[#EFE9E1]/80 border border-[#1E1B18]/10 text-[11px] text-[#3E3730]"
                    >
                      {mat}
                    </span>
                  ))}
                  {materials.length > 3 && (
                    <span className="px-2.5 py-1 bg-white border border-[#1E1B18]/10 text-[11px] text-[#7A6F64]">
                      +{materials.length - 3} more
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-[#1E1B18]/10 flex flex-wrap items-center justify-between gap-3">
            <Link
              to={`/projects/${project.slug}`}
              state={linkState}
              className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#1E1B18] text-[#FAF8F5] hover:bg-[#B8924A] hover:text-[#171411] text-[11px] font-medium uppercase tracking-[0.18em] transition-colors"
            >
              <span>Inspect Case Study</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            {project.clientName && (
              <span className="text-[11px] text-[#7A6F64] truncate max-w-[180px]">
                {project.clientName}
              </span>
            )}
          </div>
        </div>
      </div>

      <span
        aria-hidden="true"
        className="block h-[2px] w-0 bg-[#B8924A] group-hover:w-full transition-all duration-500"
      />
    </article>
  );
}

/**
 * Refined architectural grid card for project commissions.
 */
export function ProjectCard({
  project,
  index = 0,
  onQuickView,
  linkState,
  spanClass = '',
  showBadge = false,
}) {
  const photoCount = getGalleryCount(project);
  const materials = (project.materialsUsed || []).filter(Boolean);

  return (
    <article
      className={`group flex flex-col bg-white border border-[#1E1B18]/12 hover:border-[#B8924A] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-24px_rgba(30,27,24,0.28)] ${spanClass}`}
    >
      {/* Photograph Frame */}
      <div className="aspect-[16/10] overflow-hidden bg-[#EFE9E1] relative border-b border-[#1E1B18]/10">
        <Link to={`/projects/${project.slug}`} state={linkState} className="block w-full h-full">
          {project.mainImage ? (
            <img
              src={project.mainImage}
              alt={project.title}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            />
          ) : (
            <div className="w-full h-full bg-[var(--color-surface)]" />
          )}
        </Link>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171411]/60 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity"
        />

        {/* Index & Optional Delivered Pill */}
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <span className="inline-flex items-center justify-center w-8 h-8 bg-[#171411]/88 backdrop-blur-sm border border-[#DFB968]/40 text-[#DFB968] font-heading italic text-sm">
            {formatIndex(index)}
          </span>
          {showBadge && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#FAF8F5]/95 text-[#1E1B18] text-[9px] font-semibold uppercase tracking-[0.18em] border border-[#1E1B18]/10">
              <span className="w-1.5 h-1.5 rounded-full bg-[#B8924A]" />
              Completed
            </span>
          )}
        </div>

        {/* Bottom Overlay Actions */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
          {photoCount > 1 ? (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#171411]/80 backdrop-blur-sm text-[#FAF8F5] text-[10px] uppercase tracking-[0.14em] border border-white/15">
              <Images className="w-3 h-3 text-[#DFB968]" />
              {photoCount} Photos
            </span>
          ) : (
            <span />
          )}

          {onQuickView && (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onQuickView(project);
              }}
              aria-label={`Quick preview ${project.title}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#FAF8F5]/95 hover:bg-[#DFB968] text-[#1E1B18] text-[10px] font-semibold uppercase tracking-[0.15em] opacity-100 sm:opacity-0 sm:translate-y-1 sm:group-hover:opacity-100 sm:group-hover:translate-y-0 transition-all duration-300 cursor-pointer shadow-sm"
            >
              <Eye className="w-3 h-3" />
              <span>Quick View</span>
            </button>
          )}
        </div>

        <span
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#B8924A] group-hover:w-full transition-all duration-500"
        />
      </div>

      {/* Editorial Body */}
      <Link
        to={`/projects/${project.slug}`}
        state={linkState}
        className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-5"
      >
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.2em]">
            <span className="font-semibold text-[#9E7834] truncate">
              {project.category?.name || 'Interior Commission'}
            </span>
            {project.completionDate && (
              <span className="text-[#7A6F64] font-medium shrink-0">
                {project.completionDate}
              </span>
            )}
          </div>

          <h3 className="font-heading text-[1.6rem] sm:text-[1.75rem] text-[#1E1B18] group-hover:text-[#9E7834] transition-colors leading-[1.15]">
            {project.title}
          </h3>

          <p className="text-xs leading-relaxed text-[#5C534A] line-clamp-2">
            {project.shortDescription || project.description}
          </p>

          {materials.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {materials.slice(0, 2).map((mat) => (
                <span
                  key={mat}
                  className="px-2 py-0.5 bg-[#FAF8F5] border border-[#1E1B18]/10 text-[10px] text-[#5C534A] truncate max-w-[165px]"
                >
                  {mat}
                </span>
              ))}
              {materials.length > 2 && (
                <span className="px-2 py-0.5 bg-[#EFE9E1]/70 text-[10px] text-[#7A6F64]">
                  +{materials.length - 2}
                </span>
              )}
            </div>
          )}
        </div>

        <div className="pt-3.5 border-t border-[#1E1B18]/10 flex items-center justify-between gap-3 text-[11px] text-[#5C534A]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 min-w-0">
            {project.location && (
              <span className="inline-flex items-center gap-1 truncate">
                <MapPin className="w-3 h-3 text-[#B8924A] shrink-0" />
                <span className="truncate">{project.location}</span>
              </span>
            )}
            {project.areaSize && (
              <span className="inline-flex items-center gap-1 shrink-0 text-[#7A6F64]">
                <Layers className="w-3 h-3 text-[#B8924A]" />
                <span>{project.areaSize}</span>
              </span>
            )}
          </div>

          <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.18em] font-semibold text-[#1E1B18] group-hover:text-[#9E7834] shrink-0">
            <span>Explore</span>
            <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
          </span>
        </div>
      </Link>
    </article>
  );
}
