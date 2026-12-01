import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import EditorialHeading from '../common/EditorialHeading';

function renderLineWithItalicPrefix(line = '', italicPrefix = '') {
  if (!line) return null;
  if (italicPrefix && line.startsWith(italicPrefix)) {
    return (
      <>
        <span className="font-accent italic font-normal pr-0.5">{italicPrefix}</span>
        {line.slice(italicPrefix.length)}
      </>
    );
  }
  return line;
}

export function HeroSection({ section }) {
  const c = section.content || {};
  const cfg = section.config || {};
  const bgImage = section.images?.[0]?.url || '';
  const overlayOpacity = cfg.overlayOpacity ?? 0.45;
  const fullHeight = cfg.fullHeight !== false;

  return (
    <section
      className={`relative w-full overflow-hidden flex items-center justify-center text-white ${
        fullHeight ? 'min-h-[92vh] pt-20' : 'min-h-[58vh] pt-28 pb-16'
      }`}
    >
      {bgImage ? (
        <img
          src={bgImage}
          alt={section.images?.[0]?.alt || c.headingLine1 || 'Hero Banner'}
          className="absolute inset-0 w-full h-full object-cover scale-[1.01]"
        />
      ) : (
        <div className="absolute inset-0 bg-[#231F1B]" />
      )}
      <div
        className="absolute inset-0 bg-[#14110F]"
        style={{ opacity: overlayOpacity }}
      />

      <div className="relative z-10 max-w-[1340px] mx-auto px-5 sm:px-8 lg:px-12 py-16 w-full">
        {c.eyebrow && (
          <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-[#E6CFA0] mb-6 text-center">
            {c.eyebrow}
          </p>
        )}

        {/* Monumental Editorial 3-Line Composition (inspired by Sōl Haus reference) */}
        <h1 className="font-heading font-normal tracking-tight leading-[0.94] text-5xl sm:text-7xl md:text-8xl lg:text-[6.8rem] uppercase">
          {c.headingLine1 && (
            <span className="block text-left md:pl-8">{c.headingLine1}</span>
          )}
          {c.headingLine2 && (
            <span className="block text-center md:pl-24 my-1">
              {renderLineWithItalicPrefix(c.headingLine2, c.headingLine2ItalicPrefix)}
            </span>
          )}
          {c.headingLine3 && (
            <span className="block text-center md:pr-12">{c.headingLine3}</span>
          )}
        </h1>

        <div className="mt-10 max-w-md mx-auto text-center space-y-6">
          {c.subtitle && (
            <p className="text-xs sm:text-sm leading-relaxed text-white/85 font-light">
              {c.subtitle}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-center gap-8 pt-2">
            {c.primaryCtaLabel && (
              <Link
                to={c.primaryCtaLink || '/contact'}
                className="editorial-link text-white border-white/80"
              >
                <span>{c.primaryCtaLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
            {c.secondaryCtaLabel && (
              <Link
                to={c.secondaryCtaLink || '/projects'}
                className="editorial-link text-white/85 border-white/50"
              >
                <span>{c.secondaryCtaLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function AboutIntroSection({ section }) {
  const c = section.content || {};
  const primaryImg = section.images?.[0];
  const secondaryImg = section.images?.[1];
  const isWarm = section.config?.backgroundTheme === 'warm';

  return (
    <section
      className={`py-20 sm:py-28 ${
        isWarm ? 'bg-[var(--color-surface)]' : 'bg-[var(--color-bg)]'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5 space-y-8 lg:pt-4">
            {c.eyebrow && (
              <p className="text-[11px] uppercase tracking-[0.22em] opacity-55">
                {c.eyebrow}
              </p>
            )}
            <EditorialHeading
              text={c.heading}
              italicWord={c.italicWord}
              className="text-4xl sm:text-5xl lg:text-[3.6rem] uppercase"
            />
            {c.body && (
              <p className="text-sm sm:text-base leading-relaxed opacity-75 max-w-md">
                {c.body}
              </p>
            )}
            {c.ctaLabel && (
              <div className="pt-2">
                <Link to={c.ctaLink || '/about'} className="editorial-link">
                  <span>{c.ctaLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            )}
          </div>

          {/* Right Dual Editorial Photography */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
            {primaryImg?.url && (
              <div className="sm:col-span-7 aspect-[4/5] overflow-hidden bg-black/5">
                <img
                  src={primaryImg.url}
                  alt={primaryImg.alt || c.heading || 'Studio Interior'}
                  className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
                />
              </div>
            )}
            {secondaryImg?.url && (
              <div className="sm:col-span-5 aspect-[4/3] sm:mt-8 overflow-hidden bg-black/5">
                <img
                  src={secondaryImg.url}
                  alt={secondaryImg.alt || 'Interior Detail'}
                  className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function CompanyStorySection({ section }) {
  const c = section.content || {};
  const featureImg = section.images?.[0];
  const isWarm = section.config?.backgroundTheme === 'warm';

  return (
    <section
      className={`py-20 sm:py-24 border-t border-black/10 ${
        isWarm ? 'bg-[var(--color-surface)]' : 'bg-[var(--color-bg)]'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            {c.eyebrow && (
              <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-secondary)]">
                {c.eyebrow}
              </p>
            )}
            <EditorialHeading
              text={c.heading}
              italicWord={c.italicWord}
              className="text-4xl sm:text-5xl uppercase"
            />
            {c.historyTitle && (
              <h3 className="font-heading text-2xl pt-2">{c.historyTitle}</h3>
            )}
            {c.historyText && (
              <p className="text-sm leading-relaxed opacity-75">{c.historyText}</p>
            )}
          </div>
          {featureImg?.url && (
            <div className="lg:col-span-6 aspect-[16/10] overflow-hidden">
              <img
                src={featureImg.url}
                alt={featureImg.alt || c.heading}
                className="w-full h-full object-cover"
              />
            </div>
          )}
        </div>

        {(c.missionText || c.visionText) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-b border-black/10 py-10">
            {c.missionText && (
              <div className="space-y-3">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--color-secondary)]">
                  {c.missionTitle || 'OUR MISSION'}
                </p>
                <p className="font-heading text-2xl sm:text-3xl leading-snug">{c.missionText}</p>
              </div>
            )}
            {c.visionText && (
              <div className="space-y-3">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--color-secondary)]">
                  {c.visionTitle || 'OUR VISION'}
                </p>
                <p className="font-heading text-2xl sm:text-3xl leading-snug">{c.visionText}</p>
              </div>
            )}
          </div>
        )}

        {Array.isArray(c.values) && c.values.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {c.values.map((val, idx) => (
              <div key={idx} className="space-y-2 border-l border-[var(--color-secondary)]/40 pl-5">
                <span className="text-[10px] uppercase tracking-[0.2em] opacity-45">
                  0{idx + 1}
                </span>
                <h4 className="font-heading text-2xl">{val.title}</h4>
                <p className="text-xs leading-relaxed opacity-75">{val.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export function RichContentSection({ section }) {
  const c = section.content || {};
  const img = section.images?.[0];
  const isWarm = section.config?.backgroundTheme === 'warm';

  return (
    <section className={`py-16 sm:py-24 ${isWarm ? 'bg-[var(--color-surface)]' : 'bg-[var(--color-bg)]'}`}>
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className={`${img?.url ? 'lg:col-span-6' : 'lg:col-span-10'} space-y-5`}>
          {c.eyebrow && (
            <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-secondary)]">
              {c.eyebrow}
            </p>
          )}
          <EditorialHeading
            text={c.heading}
            italicWord={c.italicWord}
            className="text-3xl sm:text-5xl uppercase"
          />
          {c.body && <p className="text-sm sm:text-base leading-relaxed opacity-80 whitespace-pre-line">{c.body}</p>}
          {Array.isArray(c.bullets) && c.bullets.length > 0 && (
            <ul className="space-y-2 pt-2">
              {c.bullets.map((b, i) => (
                <li key={i} className="flex items-start gap-3 text-sm opacity-80">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-secondary)] mt-2 shrink-0" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          )}
          {c.ctaLabel && (
            <div className="pt-3">
              <Link to={c.ctaLink || '/contact'} className="editorial-link">
                <span>{c.ctaLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}
        </div>
        {img?.url && (
          <div className="lg:col-span-6 aspect-[4/3] overflow-hidden">
            <img src={img.url} alt={img.alt || c.heading} className="w-full h-full object-cover" />
          </div>
        )}
      </div>
    </section>
  );
}

export function MarqueeBannerSection({ section }) {
  const text = section.content?.text || 'CURATING UNIQUE, LUXURY EXPERIENCES';
  return (
    <div className="bg-[var(--color-surface)] border-y border-black/10 py-5 overflow-hidden">
      <div className="animate-marquee flex items-center whitespace-nowrap">
        {Array.from({ length: 8 }).map((_, i) => (
          <span
            key={i}
            className="font-heading text-3xl sm:text-5xl uppercase tracking-[0.06em] text-[var(--color-secondary)]/55 px-6 flex items-center gap-6"
          >
            <span>{text}</span>
            <span className="text-base">•</span>
          </span>
        ))}
      </div>
    </div>
  );
}
