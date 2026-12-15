import { useEffect, useState, useRef, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import EditorialHeading from '../common/EditorialHeading';
import { resolveHeroSlideContent } from '../../utils/heroSlideContent';
import { resolveHomeSectionContent } from '../../utils/landingContentDefaults';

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

const SHOWCASE_HERO_PRESETS = {
  projects: {
    defaultTrigger: 'IMPRESSIONS',
    prefix: 'Impressions ',
    accent: 'That',
    suffix: ' Endure.',
    pillars: ['Corporate Workplaces', 'Industrial Facilities', 'Luxury Residences'],
  },
  gallery: {
    defaultTrigger: 'LIGHT.',
    prefix: 'Light, ',
    accent: 'Texture',
    suffix: ' & Form.',
    pillars: ['Architectural Photography', 'Material Studies', 'Realized Spaces'],
  },
  contact: {
    defaultTrigger: 'START',
    prefix: 'Start ',
    accent: 'Your',
    suffix: ' Project.',
    pillars: ['24-Hour Studio Response', 'Noida NCR Design Studio', 'Turnkey Delivery'],
  },
};

export function HeroSection({ section, pageSlug }) {
  const c = section.content || {};
  const cfg = section.config || {};
  const slides = useMemo(
    () => (section.images || []).filter((img) => Boolean(img?.url)),
    [section.images]
  );
  const hasSwiper = slides.length > 1;
  const showcasePreset = !hasSwiper ? SHOWCASE_HERO_PRESETS[pageSlug] || null : null;
  const isShowcaseHero = Boolean(showcasePreset);
  const overlayOpacity = cfg.overlayOpacity ?? 0.45;
  const fullHeight = cfg.fullHeight !== false;
  const intervalMs = cfg.autoPlayInterval || 4500;

  // Seamless right-to-left infinite track: append a clone of slide 0 at the end
  const trackSlides = hasSwiper ? [...slides, slides[0]] : slides;
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [manualTick, setManualTick] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [userTriggered, setUserTriggered] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  const indexRef = useRef(0);
  indexRef.current = index;
  const dragStartX = useRef(null);
  const dragStartY = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const goNext = useCallback(() => {
    if (!hasSwiper) return;
    if (indexRef.current >= slides.length) {
      setAnimate(false);
      setIndex(0);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setAnimate(!prefersReducedMotion);
          setIndex(1);
        });
      });
      return;
    }
    setAnimate(!prefersReducedMotion);
    setIndex((prev) => prev + 1);
  }, [hasSwiper, slides.length, prefersReducedMotion]);

  const goPrev = useCallback(() => {
    if (!hasSwiper) return;
    setAnimate(!prefersReducedMotion);
    setIndex((prev) => (prev <= 0 ? slides.length - 1 : prev - 1));
  }, [hasSwiper, slides.length, prefersReducedMotion]);

  const goToSlide = useCallback(
    (targetIdx) => {
      if (!hasSwiper) return;
      if (indexRef.current >= slides.length) {
        setAnimate(false);
        setIndex(0);
        if (targetIdx === 0) return;
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setAnimate(!prefersReducedMotion);
            setIndex(targetIdx);
          });
        });
        return;
      }
      setAnimate(!prefersReducedMotion);
      setIndex(targetIdx);
    },
    [hasSwiper, slides.length, prefersReducedMotion]
  );

  const triggerManualNav = useCallback((action) => {
    setUserTriggered(true);
    action();
    setManualTick((t) => t + 1);
  }, []);

  useEffect(() => {
    setIndex(0);
  }, [slides.length]);

  useEffect(() => {
    if (!hasSwiper || isPaused) return undefined;
    const timer = setInterval(() => {
      if (typeof document !== 'undefined' && document.hidden) return;
      setUserTriggered(false);
      goNext();
    }, intervalMs);
    return () => clearInterval(timer);
  }, [hasSwiper, isPaused, intervalMs, goNext, manualTick]);

  // Safety fallback if transitionend is skipped (reduced motion or backgrounded tab)
  useEffect(() => {
    if (!hasSwiper || index < slides.length) return undefined;
    const timeout = setTimeout(() => {
      setAnimate(false);
      setIndex(0);
    }, prefersReducedMotion ? 0 : 1100);
    return () => clearTimeout(timeout);
  }, [hasSwiper, index, slides.length, prefersReducedMotion]);

  // Snap silently back to slide 0 after sliding right-to-left onto the cloned slide
  const handleTransitionEnd = (e) => {
    if (e.target !== e.currentTarget) return;
    if (hasSwiper && index >= slides.length) {
      setAnimate(false);
      setIndex(0);
    }
  };

  const handlePointerDown = (e) => {
    if (!hasSwiper) return;
    if (e.target?.closest?.('button, a')) return;
    dragStartX.current = e.clientX;
    dragStartY.current = e.clientY;
  };

  const handlePointerUp = (e) => {
    if (!hasSwiper || dragStartX.current === null) return;
    const deltaX = e.clientX - dragStartX.current;
    const deltaY = dragStartY.current !== null ? e.clientY - dragStartY.current : 0;
    dragStartX.current = null;
    dragStartY.current = null;
    if (Math.abs(deltaX) < 40 || Math.abs(deltaX) <= Math.abs(deltaY)) return;
    if (deltaX < -40) {
      triggerManualNav(goNext);
    } else if (deltaX > 40) {
      triggerManualNav(goPrev);
    }
  };

  const handlePointerCancel = () => {
    dragStartX.current = null;
    dragStartY.current = null;
  };

  const handleKeyDown = (e) => {
    if (!hasSwiper) return;
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target?.tagName)) return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      triggerManualNav(goPrev);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      triggerManualNav(goNext);
    }
  };

  const activeDot = hasSwiper ? index % slides.length : 0;

  const slideContents = useMemo(
    () => slides.map((_, idx) => resolveHeroSlideContent(c, slides, idx)),
    [c, slides]
  );

  const activeContent = hasSwiper
    ? slideContents[activeDot] || resolveHeroSlideContent(c, slides, 0)
    : resolveHeroSlideContent(c, slides, 0);

  return (
    <section
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      onKeyDown={handleKeyDown}
      aria-roledescription={hasSwiper ? 'carousel' : undefined}
      aria-label={hasSwiper ? 'Prikshita Interiors Hero Showcase' : undefined}
      className={`relative w-full overflow-hidden flex items-center justify-center text-white select-none touch-pan-y bg-[#171411] ${hasSwiper
        ? fullHeight
          ? 'h-[calc(100svh-4.5rem)] sm:h-[calc(100svh-5rem)] min-h-[460px]'
          : 'min-h-[44vh] sm:min-h-[54vh] py-12 sm:py-16'
        : isShowcaseHero
          ? 'min-h-[38vh] sm:min-h-[46vh] py-12 sm:py-16 border-b border-[#DFB968]/25'
          : fullHeight
            ? 'min-h-[calc(100svh-4.5rem)] sm:min-h-[calc(100svh-5rem)] py-12 sm:py-16'
            : 'min-h-[44vh] sm:min-h-[54vh] py-12 sm:py-16'
        }`}
    >
      {/* Background Image / Right-to-Left Swiper Track */}
      {trackSlides.length > 0 ? (
        <div className="absolute inset-0 overflow-hidden">
          <div
            onTransitionEnd={handleTransitionEnd}
            className={`flex h-full w-full ${animate && !prefersReducedMotion ? 'transition-transform duration-1000 ease-out' : ''
              }`}
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {trackSlides.map((img, i) => {
              const isClone = hasSwiper && i === slides.length;
              const slideMeta = slideContents[i % slides.length];
              return (
                <div
                  key={`${img.url}-${i}`}
                  aria-hidden={isClone || undefined}
                  className="w-full h-full shrink-0 relative bg-[#1E1B18]"
                >
                  <img
                    src={img.url}
                    alt={
                      isClone
                        ? ''
                        : img.alt || slideMeta?.heading || img.caption || c.headingLine1 || 'Hero Banner'
                    }
                    loading="eager"
                    fetchPriority={i === 0 ? 'high' : 'low'}
                    decoding="async"
                    className="w-full h-full object-cover object-center scale-[1.01]"
                    draggable={false}
                  />
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="absolute inset-0 bg-[#231F1B]" />
      )}

      <div
        className="absolute inset-0 bg-[#14110F] pointer-events-none"
        style={{ opacity: overlayOpacity }}
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#14110F]/75 via-[#14110F]/20 to-[#14110F]/45 pointer-events-none"
        aria-hidden="true"
      />

      {hasSwiper && (
        <div
          className="sr-only"
          aria-live={userTriggered || isPaused ? 'polite' : 'off'}
          aria-atomic="true"
        >
          {`Slide ${activeDot + 1} of ${slides.length}: ${activeContent.heading || activeContent.indicatorLabel
            }. ${activeContent.description || activeContent.subtitle || ''}`}
        </div>
      )}

      <div
        key={hasSwiper ? `hero-slide-${activeDot}` : 'hero-static'}
        className={`relative z-10 max-w-[1340px] mx-auto px-4 sm:px-8 lg:px-12 w-full ${hasSwiper ? 'py-6 pb-20 sm:py-10 sm:pb-24' : isShowcaseHero ? 'py-4 sm:py-6' : 'py-6 sm:py-16'
          }`}
      >
        {hasSwiper ? (
          <div className="max-w-xl text-left">
            <h1 className="font-heading font-normal tracking-tight leading-[0.98] text-[clamp(2.35rem,8.5vw,3.5rem)] sm:text-6xl lg:text-[4.75rem] hero-content-enter-delay-1 break-words">
              {activeContent.headingLine1 ? (
                <>
                  <span className="block text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)]">
                    {activeContent.headingLine1}
                  </span>
                  {activeContent.headingLine2 && (
                    <span className="block text-[#DFB968] drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)]">
                      {activeContent.headingLine2}
                    </span>
                  )}
                </>
              ) : (
                <span className="block text-white">{activeContent.heading}</span>
              )}
            </h1>

            {activeContent.subtitle && (
              <p className="mt-3 sm:mt-3.5 text-xs sm:text-sm font-medium tracking-[0.12em] text-[#E6CFA0] hero-content-enter-delay-1">
                {activeContent.subtitle}
              </p>
            )}

            {activeContent.description && (
              <p className="mt-2 sm:mt-2.5 text-sm sm:text-base leading-relaxed text-white/90 font-light max-w-lg hero-content-enter-delay-2">
                {activeContent.description}
              </p>
            )}

            {activeContent.primaryCtaLabel && (
              <div className="mt-6 sm:mt-7 hero-content-enter-delay-3">
                <Link
                  to={activeContent.primaryCtaLink || '/projects'}
                  className="inline-flex items-center gap-3 px-6 sm:px-7 py-2.5 sm:py-3 rounded-full border border-[#DFB968]/85 bg-black/40 backdrop-blur-sm text-white text-xs sm:text-sm font-medium tracking-wide hover:bg-[#DFB968] hover:text-[#171411] transition-all duration-300"
                >
                  <span>{activeContent.primaryCtaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}
          </div>
        ) : isShowcaseHero ? (
          <div className="max-w-4xl mx-auto text-center space-y-4 sm:space-y-5">
            <h1 className="font-heading font-normal tracking-tight leading-[1.03] text-[2.45rem] sm:text-6xl lg:text-[4.5rem] text-[#FAF8F5]">
              {!activeContent.headingLine1 ||
              activeContent.headingLine1.trim().toUpperCase() === showcasePreset.defaultTrigger ? (
                <>
                  <span>{showcasePreset.prefix}</span>
                  <span className="font-accent italic font-normal text-[#DFB968]">
                    {showcasePreset.accent}
                  </span>
                  <span>{showcasePreset.suffix}</span>
                </>
              ) : (
                <>
                  <span>{activeContent.headingLine1} </span>
                  {activeContent.headingLine2 && (
                    <span className="font-accent italic font-normal text-[#DFB968]">
                      {activeContent.headingLine2}{' '}
                    </span>
                  )}
                  {activeContent.headingLine3 && <span>{activeContent.headingLine3}</span>}
                </>
              )}
            </h1>

            {activeContent.subtitle && (
              <p className="text-xs sm:text-sm md:text-[15px] leading-relaxed text-[#FAF8F5]/85 font-light max-w-2xl mx-auto">
                {activeContent.subtitle}
              </p>
            )}

            <div className="pt-2 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#E6CFA0]/85">
              {showcasePreset.pillars.map((pillar, idx) => (
                <span key={pillar} className="inline-flex items-center gap-5">
                  {idx > 0 && <span className="w-1 h-1 rounded-full bg-[#DFB968]" />}
                  <span>{pillar}</span>
                </span>
              ))}
            </div>
          </div>
        ) : (
          <>
            {activeContent.eyebrow && (
              <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.22em] sm:tracking-[0.28em] text-[#E6CFA0] mb-4 sm:mb-6 text-center">
                {activeContent.eyebrow}
              </p>
            )}

            {/* Monumental Editorial 3-Line Composition (static / subpage hero) */}
            <h1 className="font-heading font-normal tracking-tight leading-[0.95] text-[clamp(2.1rem,9.5vw,3.4rem)] sm:text-7xl md:text-8xl lg:text-[6.8rem] uppercase break-words">
              {activeContent.headingLine1 && (
                <span className="block text-center md:text-left md:pl-8">
                  {activeContent.headingLine1}
                </span>
              )}
              {activeContent.headingLine2 && (
                <span className="block text-center md:pl-24 my-1">
                  {renderLineWithItalicPrefix(
                    activeContent.headingLine2,
                    activeContent.headingLine2ItalicPrefix
                  )}
                </span>
              )}
              {activeContent.headingLine3 && (
                <span className="block text-center md:pr-12">{activeContent.headingLine3}</span>
              )}
            </h1>

            <div className="mt-5 sm:mt-8 max-w-2xl mx-auto text-center space-y-4">
              {activeContent.subtitle && (
                <p className="text-xs sm:text-sm leading-relaxed text-white/85 font-light max-w-md mx-auto">
                  {activeContent.subtitle}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-8 pt-1">
                {activeContent.primaryCtaLabel && (
                  <Link
                    to={activeContent.primaryCtaLink || '/contact'}
                    className="editorial-link text-white border-white/85"
                  >
                    <span>{activeContent.primaryCtaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                )}
                {activeContent.secondaryCtaLabel && (
                  <Link
                    to={activeContent.secondaryCtaLink || '/projects'}
                    className="editorial-link text-white/85 border-white/50"
                  >
                    <span>{activeContent.secondaryCtaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Inline Minimal Category Indicators & Slider Controls */}
      {hasSwiper && (
        <div className="absolute bottom-4 sm:bottom-6 left-0 right-0 z-20 max-w-[1340px] mx-auto px-4 sm:px-8 lg:px-12 pr-16 sm:pr-24 lg:pr-28 flex items-center justify-between gap-3 sm:gap-4">
          <div
            role="tablist"
            aria-label="Interior design categories"
            className="flex items-center flex-wrap sm:flex-nowrap gap-x-5 gap-y-2 sm:gap-8 min-w-0 flex-1"
          >
            {slides.map((slide, sIdx) => {
              const isActive = activeDot === sIdx;
              const slideMeta = slideContents[sIdx];
              const rawLabel =
                slideMeta?.indicatorLabel || slide.caption || slide.alt || `Slide ${sIdx + 1}`;
              const label = rawLabel.charAt(0).toUpperCase() + rawLabel.slice(1).toLowerCase();
              const numberPrefix = String(sIdx + 1).padStart(2, '0');
              return (
                <button
                  key={`${slide.url}-${sIdx}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show ${slideMeta?.heading || rawLabel}`}
                  onClick={() => triggerManualNav(() => goToSlide(sIdx))}
                  className={`group text-left cursor-pointer transition-opacity py-1 min-w-0 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A45C] ${isActive ? 'opacity-100 text-white' : 'opacity-60 text-white hover:opacity-90'
                    }`}
                >
                  <span className="block text-[11px] sm:text-xs tracking-[0.16em] sm:tracking-[0.2em] mb-1.5 whitespace-nowrap">
                    {numberPrefix} · {label}
                  </span>
                  <span
                    className={`block h-[2px] transition-all duration-300 ${isActive ? 'w-14 sm:w-20 bg-[#C9A45C]' : 'w-8 sm:w-12 bg-white/40'
                      }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="hidden sm:flex items-center gap-2">
            <button
              type="button"
              onClick={() => triggerManualNav(goPrev)}
              aria-label="Previous slide"
              className="w-9 h-9 rounded-full border border-white/30 bg-black/25 backdrop-blur-sm flex items-center justify-center hover:bg-white hover:text-[#1E1B18] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? 'Resume slideshow autoplay' : 'Pause slideshow autoplay'}
              aria-pressed={isPaused}
              className="w-9 h-9 rounded-full border border-white/30 bg-black/25 backdrop-blur-sm flex items-center justify-center hover:bg-white hover:text-[#1E1B18] transition-colors cursor-pointer"
            >
              {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              onClick={() => triggerManualNav(goNext)}
              aria-label="Next slide"
              className="w-9 h-9 rounded-full border border-white/30 bg-black/25 backdrop-blur-sm flex items-center justify-center hover:bg-white hover:text-[#1E1B18] transition-colors cursor-pointer"
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export function AboutIntroSection({ section, pageSlug }) {
  const c = resolveHomeSectionContent(section, pageSlug);
  const primaryImg = section.images?.[0];
  const secondaryImg = section.images?.[1];
  const isWarm = section.config?.backgroundTheme === 'warm';

  return (
    <section
      className={`py-14 sm:py-20 lg:py-28 ${isWarm ? 'bg-[var(--color-surface)]' : 'bg-[var(--color-bg)]'
        }`}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 sm:gap-12 lg:gap-14 items-start">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5 space-y-6 sm:space-y-8 lg:pt-4">
            {c.eyebrow && (
              <p className="text-[11px] uppercase tracking-[0.22em] opacity-55">
                {c.eyebrow}
              </p>
            )}
            <EditorialHeading
              text={c.heading}
              italicWord={c.italicWord}
              className="text-[2rem] sm:text-5xl lg:text-[3.6rem] uppercase"
            />
            {c.body && (
              <p className="text-sm sm:text-base leading-relaxed opacity-75 max-w-md">
                {c.body}
              </p>
            )}
            {c.ctaLabel && (
              <div className="pt-1 sm:pt-2">
                <Link to={c.ctaLink || '/about'} className="editorial-link">
                  <span>{c.ctaLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            )}
          </div>

          {/* Right Dual Editorial Photography */}
          <div className="lg:col-span-7 grid grid-cols-12 gap-3.5 sm:gap-6 items-start">
            {primaryImg?.url && (
              <div
                className={`${secondaryImg?.url
                  ? 'col-span-7 aspect-[4/5]'
                  : 'col-span-12 sm:col-span-8 aspect-[4/3] sm:aspect-[4/5]'
                  } overflow-hidden bg-black/5`}
              >
                <img
                  src={primaryImg.url}
                  alt={primaryImg.alt || c.heading || 'Studio Interior'}
                  className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
                />
              </div>
            )}
            {secondaryImg?.url && (
              <div className="col-span-5 aspect-[4/5] sm:aspect-[4/3] mt-6 sm:mt-8 overflow-hidden bg-black/5">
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
      className={`py-14 sm:py-20 lg:py-24 border-t border-black/10 ${isWarm ? 'bg-[var(--color-surface)]' : 'bg-[var(--color-bg)]'
        }`}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 space-y-12 sm:space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-center">
          <div className="lg:col-span-6 space-y-4 sm:space-y-5">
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 border-t border-b border-black/10 py-8 sm:py-10">
            {c.missionText && (
              <div className="space-y-2.5 sm:space-y-3">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--color-secondary)]">
                  {c.missionTitle || 'OUR MISSION'}
                </p>
                <p className="font-heading text-xl sm:text-3xl leading-snug">{c.missionText}</p>
              </div>
            )}
            {c.visionText && (
              <div className="space-y-2.5 sm:space-y-3">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--color-secondary)]">
                  {c.visionTitle || 'OUR VISION'}
                </p>
                <p className="font-heading text-xl sm:text-3xl leading-snug">{c.visionText}</p>
              </div>
            )}
          </div>
        )}

        {Array.isArray(c.values) && c.values.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {c.values.map((val, idx) => (
              <div key={idx} className="space-y-2 border-l border-[var(--color-secondary)]/40 pl-4 sm:pl-5">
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
    <section className={`py-12 sm:py-16 lg:py-24 ${isWarm ? 'bg-[var(--color-surface)]' : 'bg-[var(--color-bg)]'}`}>
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className={`${img?.url ? 'lg:col-span-6' : 'lg:col-span-10'} space-y-4 sm:space-y-5`}>
          {c.eyebrow && (
            <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-secondary)]">
              {c.eyebrow}
            </p>
          )}
          <EditorialHeading
            text={c.heading}
            italicWord={c.italicWord}
            className="text-[1.85rem] sm:text-5xl uppercase"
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
    <div className="bg-[var(--color-surface)] border-y border-black/10 py-4 sm:py-5 overflow-hidden">
      <div className="animate-marquee flex items-center whitespace-nowrap">
        {Array.from({ length: 8 }).map((_, i) => (
          <span
            key={i}
            className="font-heading text-2xl sm:text-4xl lg:text-5xl uppercase tracking-[0.06em] text-[var(--color-secondary)]/55 px-4 sm:px-6 flex items-center gap-4 sm:gap-6"
          >
            <span>{text}</span>
            <span className="text-base">•</span>
          </span>
        ))}
      </div>
    </div>
  );
}
