export const HERO_SLIDE_PRESETS = {
  corporate: {
    category: 'corporate',
    indicatorLabel: 'Corporates',
    headingLine1: 'Architecture for',
    headingLine2: 'Modern Workplaces',
    heading: 'Architecture for Modern Workplaces',
    subtitle: 'Executive offices, boardrooms, and refined commercial environments.',
    description: 'Designed with purpose to inspire focus, collaboration, and lasting brand presence.',
    primaryCtaLabel: 'Explore Corporate Work',
    primaryCtaLink: '/projects?category=commercial-interior',
  },
  industrial: {
    category: 'industrial',
    indicatorLabel: 'Industrial',
    headingLine1: 'Precision Built for',
    headingLine2: 'Industrial Scale',
    heading: 'Precision Built for Industrial Scale',
    subtitle: 'Manufacturing bays, warehouses, and functional plant workspaces.',
    description: 'Thoughtful space planning and durable materials engineered for seamless daily operations.',
    primaryCtaLabel: 'Explore Industrial Work',
    primaryCtaLink: '/projects?category=industrial-interior',
  },
  residential: {
    category: 'residential',
    indicatorLabel: 'Residential',
    headingLine1: 'Timeless Living,',
    headingLine2: 'Tailored to You',
    heading: 'Timeless Living, Tailored to You',
    subtitle: 'Private residences, bespoke kitchens, and restorative living spaces.',
    description: 'Where natural materials, calm light, and everyday comfort come together.',
    primaryCtaLabel: 'Explore Residential Work',
    primaryCtaLink: '/projects?category=home-interior',
  },
  renovation: {
    category: 'renovation',
    indicatorLabel: 'Renovation',
    headingLine1: 'Spaces Transformed,',
    headingLine2: 'Craft Reimagined',
    heading: 'Spaces Transformed, Craft Reimagined',
    subtitle: 'Architectural remodeling, electrical upgrades, and complete interior renewal.',
    description: 'Revitalizing existing environments with modern style, function, and lasting value.',
    primaryCtaLabel: 'Explore Renovation',
    primaryCtaLink: '/services/renovation',
  },
};

/**
 * Infers one of the core Prikshita interior categories from slide metadata/image path.
 */
export function detectHeroCategory(slide = {}, slideMeta = {}) {
  const explicit = String(slideMeta?.category || '').toLowerCase().trim();
  if (explicit && HERO_SLIDE_PRESETS[explicit]) return explicit;

  const haystack = [slide?.caption, slide?.alt, slide?.url, slideMeta?.heading, slideMeta?.headingLine1]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

  if (/(corporat|commercial|office|workplace|boardroom)/.test(haystack)) {
    return 'corporate';
  }
  if (/(resident|home|living|villa|bedroom|kitchen)/.test(haystack)) {
    return 'residential';
  }
  if (/(industr|factory|warehouse|manufactur|plant)/.test(haystack)) {
    return 'industrial';
  }
  if (/(renovat|remodel|electrical|refurb)/.test(haystack)) {
    return 'renovation';
  }
  return '';
}

/**
 * Resolves the synchronized hero content for a specific slide index.
 * Preserves backward compatibility for static single-image heroes and legacy DB seeds.
 */
export function resolveHeroSlideContent(sectionContent = {}, slides = [], slideIndex = 0) {
  const c = sectionContent || {};
  const hasMultipleSlides = slides.length > 1;

  if (!hasMultipleSlides) {
    return {
      isDynamicSlide: false,
      eyebrow: c.eyebrow || '',
      heading: c.heading || '',
      italicWord: c.italicWord || '',
      headingLine1: c.headingLine1 || '',
      headingLine2: c.headingLine2 || '',
      headingLine2ItalicPrefix: c.headingLine2ItalicPrefix || '',
      headingLine3: c.headingLine3 || '',
      subtitle: c.subtitle || '',
      description: c.description || '',
      highlights: Array.isArray(c.highlights) ? c.highlights : [],
      primaryCtaLabel: c.primaryCtaLabel || '',
      primaryCtaLink: c.primaryCtaLink || '/contact',
      secondaryCtaLabel: c.secondaryCtaLabel || '',
      secondaryCtaLink: c.secondaryCtaLink || '/projects',
    };
  }

  const activeSlide = slides[slideIndex] || {};
  const configuredSlides = Array.isArray(c.slides) ? c.slides : [];
  const indexedMeta = configuredSlides[slideIndex] || null;
  const detectedCategory = detectHeroCategory(activeSlide, indexedMeta);
  const preset = detectedCategory ? HERO_SLIDE_PRESETS[detectedCategory] : null;

  // Guard against misaligned index-based CMS entries if image order was changed without updating content.slides
  const indexedCategory = indexedMeta ? detectHeroCategory({}, indexedMeta) : '';
  const alignedMeta =
    indexedMeta && (!detectedCategory || !indexedCategory || indexedCategory === detectedCategory)
      ? indexedMeta
      : configuredSlides.find((item) => detectHeroCategory({}, item) === detectedCategory) || null;

  const meta = alignedMeta || {};
  const base = preset || {};
  const LEGACY_HERO_STRINGS = new Set([
    'PRIKSHITA INTERIORS',
    'PRIKSHITA INTERIORS · WORKPLACE & CORPORATE ARCHITECTURE',
    'PRIKSHITA INTERIORS · LUXURY LIVING & BESPOKE HOMES',
    'PRIKSHITA INTERIORS · ENGINEERED FACILITIES & WORKFLOW',
    'CORPORATE INTERIORS',
    'INDUSTRIAL INTERIORS',
    'RESIDENTIAL INTERIORS',
    'corporate interiors',
    'industrial interiors',
    'residential interiors',
    'Corporate interiors',
    'Industrial interiors',
    'Residential interiors',
    'Modern Corporate',
    'Smart Industrial',
    'Luxury Residential',
    'modern corporate',
    'smart industrial',
    'bespoke residential',
    'Modern corporate',
    'Smart industrial',
    'Bespoke residential',
    'Spaces',
    'workplaces',
    'spaces',
    'living',
    'Modern Corporate Spaces',
    'Smart Industrial Spaces',
    'Luxury Residential Spaces',
    'modern corporate workplaces',
    'smart industrial spaces',
    'bespoke residential living',
    'Modern corporate workplaces',
    'Bespoke residential living',
    'Corporate Interiors',
    'Industrial Interiors',
    'Residential Interiors',
    'Professional office spaces, modern workstations, meeting rooms & reception areas',
    'Luxury homes, modern living rooms, bedrooms, modular kitchens & elegant spaces',
    'Industrial facilities, warehouses, manufacturing spaces & functional layouts',
    'Modern Workplaces & Executive Offices',
    'Factories, Warehouses & Production Facilities',
    'Luxury Homes & Personalized Living Spaces',
    'Transform your workplace with innovative, functional, and sophisticated interior designs that inspire productivity.',
    'Experience beautifully designed living spaces where comfort, elegance, and functionality come together.',
    'Designing efficient, durable, and innovative industrial spaces that combine functionality with modern aesthetics.',
    'Thoughtfully planned offices, workstations, and meeting spaces designed for productivity, comfort, and a refined brand presence.',
    'Efficient, durable, and safety-conscious industrial workspaces engineered for smooth operations and daily functionality.',
    'Warm, inviting residences, living rooms, bedrooms, and modular kitchens tailored to your lifestyle and everyday comfort.',
    'Designed for Productivity,\nCrafted for Modern Teams.',
    'Designed for Productivity,\nBuilt for the Future.',
    'Designed for Comfort,\nCrafted for Modern Living.',
    'planned for seamless collaboration,\ndefined by quiet sophistication.',
    'engineered for daily efficiency,\nbuilt for lasting performance.',
    'warm, personalized interiors,\nshaped around everyday comfort.',
    'Planned for seamless collaboration,\ndefined by quiet sophistication.',
    'Engineered for daily efficiency,\nbuilt for lasting performance.',
    'Warm, personalized interiors,\nshaped around everyday comfort.',
    'Explore Corporate Projects',
    'Explore Residential Projects',
    'Explore Industrial Projects',
    'Explore Projects',
    'Explore Our Work',
    'explore our work',
    'Explore our work',
    'Corporate Services',
    'Residential Services',
    'Industrial Services',
    'Our Services',
  ]);
  const cleanMeta = (val) => (typeof val === 'string' && LEGACY_HERO_STRINGS.has(val) ? '' : val);
  const pick = (...vals) => vals.find((v) => typeof v === 'string' && v.trim().length > 0) || '';

  return {
    isDynamicSlide: true,
    category: detectedCategory || meta.category || '',
    indicatorLabel: pick(base.indicatorLabel, activeSlide.caption, meta.indicatorLabel, `Slide ${slideIndex + 1}`),
    heading: pick(cleanMeta(meta.heading), base.heading, c.heading),
    headingLine1: pick(cleanMeta(meta.headingLine1), base.headingLine1),
    headingLine2: pick(cleanMeta(meta.headingLine2), base.headingLine2),
    subtitle: pick(cleanMeta(meta.subtitle), base.subtitle),
    description: pick(cleanMeta(meta.description), base.description, c.subtitle),
    primaryCtaLabel: pick(cleanMeta(meta.primaryCtaLabel), base.primaryCtaLabel, c.primaryCtaLabel),
    primaryCtaLink: pick(meta.primaryCtaLink, base.primaryCtaLink, c.primaryCtaLink, '/projects'),
  };
}
