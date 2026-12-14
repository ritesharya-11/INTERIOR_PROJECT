import { useState, useEffect } from 'react';
import { X, Plus, Trash2, Loader2 } from 'lucide-react';
import ImagePicker from '../../components/common/ImagePicker';
import { HERO_SLIDE_PRESETS, resolveHeroSlideContent } from '../../utils/heroSlideContent';

export const SECTION_CATALOG = [
  { type: 'hero', label: 'Hero Banner', desc: 'Full-bleed architectural banner, 3-line display heading & CTA' },
  { type: 'about_intro', label: 'About Introduction', desc: 'Editorial intro split with dual overlapping imagery' },
  { type: 'service_category_showcase', label: 'Service Category Showcase', desc: 'Dynamic Home, Industrial or Commercial services block' },
  { type: 'services_overview', label: 'Services Overview (2x2 Grid)', desc: 'Moody backdrop with 4 numbered discipline cards' },
  { type: 'featured_projects', label: 'Featured Projects', desc: 'Interactive project carousel or filterable grid' },
  { type: 'why_choose_us', label: 'Why Choose Us', desc: 'Numbered studio differentiators & material image' },
  { type: 'working_process', label: 'Working Process', desc: '4-step methodology timeline' },
  { type: 'stats', label: 'Statistics & Achievements', desc: 'Key studio metrics & milestones' },
  { type: 'testimonials', label: 'Testimonials', desc: 'Published client reviews from Testimonial Manager' },
  { type: 'client_logos', label: 'Client Logos', desc: 'Partner & patron logo strip' },
  { type: 'gallery', label: 'Gallery Showcase', desc: 'Filterable photography grid from Gallery Manager' },
  { type: 'journal_notes', label: 'Journal / Studio Notes', desc: '4-column editorial essays & material studies' },
  { type: 'company_story', label: 'Company Story, Mission & Values', desc: 'History, Mission, Vision & Core Values' },
  { type: 'team', label: 'Team Members', desc: 'Studio leadership from Team Manager' },
  { type: 'rich_content', label: 'Editorial Content Block', desc: 'Structured text, bullet list & image block' },
  { type: 'contact_cta', label: 'Contact CTA & Form', desc: 'Lead form saving directly to MongoDB + studio map' },
  { type: 'marquee_banner', label: 'Marquee Banner', desc: 'Scrolling editorial text divider' },
];

export default function SectionEditorModal({ section, categories = [], saving, onClose, onSave }) {
  const [adminLabel, setAdminLabel] = useState(section.adminLabel || '');
  const [isVisible, setIsVisible] = useState(section.isVisible !== false);
  const [content, setContent] = useState(section.content || {});
  const [images, setImages] = useState(section.images || []);
  const [config, setConfig] = useState(section.config || {});

  useEffect(() => {
    setAdminLabel(section.adminLabel || '');
    setIsVisible(section.isVisible !== false);
    setContent(section.content || {});
    setImages(section.images || []);
    setConfig(section.config || {});
  }, [section]);

  const setC = (key, val) => setContent((prev) => ({ ...prev, [key]: val }));
  const setCfg = (key, val) => setConfig((prev) => ({ ...prev, [key]: val }));

  const setImgAt = (idx, url, publicId = '', role = 'primary') => {
    setImages((prev) => {
      const next = [...prev];
      if (!url) {
        next.splice(idx, 1);
      } else {
        next[idx] = { ...(next[idx] || {}), url, publicId, role };
      }
      return next;
    });
  };

  const updateArrayItem = (field, idx, key, val) => {
    setContent((prev) => {
      const arr = [...(prev[field] || [])];
      arr[idx] = typeof arr[idx] === 'object' ? { ...arr[idx], [key]: val } : val;
      return { ...prev, [field]: arr };
    });
  };

  const addArrayItem = (field, template) => {
    setContent((prev) => ({
      ...prev,
      [field]: [...(prev[field] || []), template],
    }));
  };

  const removeArrayItem = (field, idx) => {
    setContent((prev) => ({
      ...prev,
      [field]: (prev[field] || []).filter((_, i) => i !== idx),
    }));
  };

  const addHeroSlide = () => {
    setImages((prev) => [...prev, { url: '', publicId: '', alt: '', caption: '', role: 'slide' }]);
    setContent((prev) => ({
      ...prev,
      slides: [
        ...(Array.isArray(prev.slides) ? prev.slides : []),
        { ...HERO_SLIDE_PRESETS.corporate },
      ],
    }));
  };

  const removeHeroSlide = (idx) => {
    setImages((prev) => prev.filter((_, i) => i !== idx));
    setContent((prev) => ({
      ...prev,
      slides: Array.isArray(prev.slides) ? prev.slides.filter((_, i) => i !== idx) : [],
    }));
  };

  const setHeroSlideField = (idx, key, val) => {
    setContent((prev) => {
      const current = Array.isArray(prev.slides) ? [...prev.slides] : [];
      const fallback = resolveHeroSlideContent(prev, images.length > 1 ? images : [{}, {}], idx);
      while (current.length <= idx) {
        current.push({});
      }
      current[idx] = {
        ...fallback,
        ...(current[idx] || {}),
        [key]: val,
      };
      return { ...prev, slides: current };
    });
  };

  const applyHeroSlidePreset = (idx, categoryKey) => {
    const preset = HERO_SLIDE_PRESETS[categoryKey];
    if (!preset) return;
    setContent((prev) => {
      const current = Array.isArray(prev.slides) ? [...prev.slides] : [];
      while (current.length <= idx) {
        current.push({});
      }
      current[idx] = { ...preset };
      return { ...prev, slides: current };
    });
    setImages((prev) => {
      const next = [...prev];
      if (next[idx]) {
        next[idx] = {
          ...next[idx],
          caption: next[idx].caption || preset.indicatorLabel,
        };
      }
      return next;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(section._id, {
      adminLabel,
      isVisible,
      content,
      images,
      config,
    });
  };

  const t = section.sectionType;

  return (
    <div className="admin-modal-backdrop">
      <div className="admin-modal-box max-w-3xl max-h-[90vh]">
        <div className="admin-modal-header">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#B8924A] font-medium">
              {t.replace(/_/g, ' ')}
            </p>
            <h2 className="font-heading text-2xl font-normal text-[#1E1B18]">Edit Section Content</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#5C534A] hover:text-[#1E1B18] border border-transparent hover:border-[#1E1B18]/15"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5 text-sm bg-white">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4 border-b border-stone-100">
            <div>
              <label className="block text-xs font-medium text-stone-600 mb-1">Admin Label</label>
              <input
                type="text"
                value={adminLabel}
                onChange={(e) => setAdminLabel(e.target.value)}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg"
              />
            </div>
            <div className="flex items-end pb-2">
              <label className="inline-flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isVisible}
                  onChange={(e) => setIsVisible(e.target.checked)}
                  className="w-4 h-4 accent-[#B8924A]"
                />
                <span className="text-sm font-medium text-stone-700">Visible on Public Website</span>
              </label>
            </div>
          </div>

          {/* Common Eyebrow & Heading (for non-hero, non-marquee) */}
          {t !== 'hero' && t !== 'marquee_banner' && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-stone-600 mb-1">Eyebrow Label</label>
                <input
                  type="text"
                  value={content.eyebrow || ''}
                  onChange={(e) => setC('eyebrow', e.target.value)}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-stone-600 mb-1">Heading</label>
                <input
                  type="text"
                  value={content.heading || ''}
                  onChange={(e) => setC('heading', e.target.value)}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-stone-600 mb-1">Italic Accent Word</label>
                <input
                  type="text"
                  value={content.italicWord || ''}
                  onChange={(e) => setC('italicWord', e.target.value)}
                  placeholder="Optional word from heading"
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg"
                />
              </div>
            </div>
          )}

          {/* HERO FIELDS */}
          {t === 'hero' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-stone-600 mb-1">Eyebrow / Brand Tagline</label>
                <input
                  type="text"
                  value={content.eyebrow || ''}
                  onChange={(e) => setC('eyebrow', e.target.value)}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block text-xs font-medium text-stone-600 mb-1">Heading Line 1</label>
                  <input
                    type="text"
                    value={content.headingLine1 || ''}
                    onChange={(e) => setC('headingLine1', e.target.value)}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-600 mb-1">Heading Line 2</label>
                  <input
                    type="text"
                    value={content.headingLine2 || ''}
                    onChange={(e) => setC('headingLine2', e.target.value)}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-600 mb-1">Line 2 Italic Prefix</label>
                  <input
                    type="text"
                    value={content.headingLine2ItalicPrefix || ''}
                    onChange={(e) => setC('headingLine2ItalicPrefix', e.target.value)}
                    placeholder="e.g. M"
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-600 mb-1">Heading Line 3</label>
                  <input
                    type="text"
                    value={content.headingLine3 || ''}
                    onChange={(e) => setC('headingLine3', e.target.value)}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-stone-600 mb-1">Subtitle</label>
                <textarea
                  rows={2}
                  value={content.subtitle || ''}
                  onChange={(e) => setC('subtitle', e.target.value)}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-stone-600 mb-1">Primary CTA Text</label>
                  <input
                    type="text"
                    value={content.primaryCtaLabel || ''}
                    onChange={(e) => setC('primaryCtaLabel', e.target.value)}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-600 mb-1">Primary CTA Link</label>
                  <input
                    type="text"
                    value={content.primaryCtaLink || ''}
                    onChange={(e) => setC('primaryCtaLink', e.target.value)}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-600 mb-1">Secondary CTA Text</label>
                  <input
                    type="text"
                    value={content.secondaryCtaLabel || ''}
                    onChange={(e) => setC('secondaryCtaLabel', e.target.value)}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-600 mb-1">Secondary CTA Link</label>
                  <input
                    type="text"
                    value={content.secondaryCtaLink || ''}
                    onChange={(e) => setC('secondaryCtaLink', e.target.value)}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg"
                  />
                </div>
              </div>
              <div className="space-y-3 pt-2 border-t border-stone-100">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase text-stone-600">
                    Hero Slide / Banner Images &amp; Synchronized Content ({images.length})
                  </span>
                  <button
                    type="button"
                    onClick={addHeroSlide}
                    className="inline-flex items-center gap-1 text-xs text-[#B8924A] font-medium cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Slide
                  </button>
                </div>
                {(images.length ? images : [{ url: '', alt: '', caption: '', role: 'slide' }]).map((img, idx) => {
                  const slideContent =
                    images.length > 1
                      ? resolveHeroSlideContent(content, images, idx)
                      : (content.slides && content.slides[idx]) || {};
                  return (
                    <div key={idx} className="p-3 border border-stone-200 rounded-lg bg-stone-50 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-stone-700">Slide #{idx + 1}</span>
                        <div className="flex items-center gap-2">
                          {images.length > 1 && (
                            <select
                              value={slideContent.category || ''}
                              onChange={(e) => applyHeroSlidePreset(idx, e.target.value)}
                              aria-label={`Slide ${idx + 1} category preset`}
                              className="px-2 py-1 border rounded bg-white text-[11px]"
                            >
                              <option value="">Apply Category Preset...</option>
                              <option value="corporate">Corporate Interiors</option>
                              <option value="residential">Residential Interiors</option>
                              <option value="industrial">Industrial Interiors</option>
                            </select>
                          )}
                          {images.length > 1 && (
                            <button
                              type="button"
                              onClick={() => removeHeroSlide(idx)}
                              className="text-red-500"
                              aria-label={`Remove slide ${idx + 1}`}
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          value={img.caption || ''}
                          onChange={(e) => {
                            const next = [...images];
                            next[idx] = { ...(next[idx] || {}), caption: e.target.value, role: 'slide' };
                            setImages(next);
                          }}
                          placeholder="Category Label (e.g. Corporate)"
                          className="px-2.5 py-1.5 border rounded bg-white text-xs"
                        />
                        <input
                          value={img.alt || ''}
                          onChange={(e) => {
                            const next = [...images];
                            next[idx] = { ...(next[idx] || {}), alt: e.target.value, role: 'slide' };
                            setImages(next);
                          }}
                          placeholder="Image Alt Text"
                          className="px-2.5 py-1.5 border rounded bg-white text-xs"
                        />
                      </div>
                      <ImagePicker
                        label=""
                        value={img.url || ''}
                        onChange={(url, pub) => setImgAt(idx, url, pub, 'slide')}
                        folder="sections"
                      />
                      {images.length > 1 && (
                        <div className="pt-2 border-t border-stone-200/80 space-y-2">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            <input
                              value={slideContent.heading || ''}
                              onChange={(e) => setHeroSlideField(idx, 'heading', e.target.value)}
                              placeholder="Slide Heading (e.g. Corporate Interiors)"
                              className="px-2.5 py-1.5 border rounded bg-white text-xs"
                            />
                            <input
                              value={slideContent.eyebrow || ''}
                              onChange={(e) => setHeroSlideField(idx, 'eyebrow', e.target.value)}
                              placeholder="Slide Eyebrow Tag"
                              className="px-2.5 py-1.5 border rounded bg-white text-xs"
                            />
                          </div>
                          <input
                            value={slideContent.subtitle || ''}
                            onChange={(e) => setHeroSlideField(idx, 'subtitle', e.target.value)}
                            placeholder="Slide Subtitle / Scope Summary"
                            className="w-full px-2.5 py-1.5 border rounded bg-white text-xs"
                          />
                          <textarea
                            rows={2}
                            value={slideContent.description || ''}
                            onChange={(e) => setHeroSlideField(idx, 'description', e.target.value)}
                            placeholder="Slide Description"
                            className="w-full px-2.5 py-1.5 border rounded bg-white text-xs"
                          />
                          <input
                            value={Array.isArray(slideContent.highlights) ? slideContent.highlights.join(', ') : ''}
                            onChange={(e) =>
                              setHeroSlideField(
                                idx,
                                'highlights',
                                e.target.value
                                  .split(',')
                                  .map((item) => item.trim())
                                  .filter(Boolean)
                              )
                            }
                            placeholder="Relevant Highlights (comma-separated)"
                            className="w-full px-2.5 py-1.5 border rounded bg-white text-xs"
                          />
                          <div className="grid grid-cols-2 gap-2">
                            <input
                              value={slideContent.primaryCtaLabel || ''}
                              onChange={(e) => setHeroSlideField(idx, 'primaryCtaLabel', e.target.value)}
                              placeholder="Slide CTA Label"
                              className="px-2.5 py-1.5 border rounded bg-white text-xs"
                            />
                            <input
                              value={slideContent.primaryCtaLink || ''}
                              onChange={(e) => setHeroSlideField(idx, 'primaryCtaLink', e.target.value)}
                              placeholder="Slide CTA Link"
                              className="px-2.5 py-1.5 border rounded bg-white text-xs"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium text-stone-600 mb-1">
                    Overlay Opacity ({config.overlayOpacity ?? 0.45})
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="0.85"
                    step="0.05"
                    value={config.overlayOpacity ?? 0.45}
                    onChange={(e) => setCfg('overlayOpacity', Number(e.target.value))}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-600 mb-1">
                    Auto-Slide Interval (ms)
                  </label>
                  <input
                    type="number"
                    min="2000"
                    max="15000"
                    step="500"
                    value={config.autoPlayInterval || 4500}
                    onChange={(e) => setCfg('autoPlayInterval', Number(e.target.value))}
                    className="w-full px-3 py-1.5 border border-stone-300 rounded-lg text-xs"
                  />
                </div>
                <div className="flex items-center">
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={config.fullHeight !== false}
                      onChange={(e) => setCfg('fullHeight', e.target.checked)}
                      className="w-4 h-4 accent-[#B8924A]"
                    />
                    <span className="text-xs font-medium">Full Screen Hero Height</span>
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* SUBTITLE / BODY */}
          {['service_category_showcase', 'services_overview', 'featured_projects', 'why_choose_us', 'working_process', 'testimonials', 'gallery', 'team', 'contact_cta'].includes(t) && (
            <div>
              <label className="block text-xs font-medium text-stone-600 mb-1">Subtitle / Description</label>
              <textarea
                rows={2}
                value={content.subtitle || ''}
                onChange={(e) => setC('subtitle', e.target.value)}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg"
              />
            </div>
          )}

          {['about_intro', 'rich_content'].includes(t) && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-stone-600 mb-1">Body Copy</label>
                <textarea
                  rows={4}
                  value={content.body || ''}
                  onChange={(e) => setC('body', e.target.value)}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg"
                />
              </div>
              <ImagePicker
                label="Primary Image"
                value={images[0]?.url || ''}
                onChange={(url, pub) => setImgAt(0, url, pub, 'primary')}
                folder="sections"
              />
              {t === 'about_intro' && (
                <ImagePicker
                  label="Secondary Accent Image"
                  value={images[1]?.url || ''}
                  onChange={(url, pub) => setImgAt(1, url, pub, 'secondary')}
                  folder="sections"
                />
              )}
            </div>
          )}

          {/* CTA LINK FIELDS */}
          {['about_intro', 'service_category_showcase', 'services_overview', 'featured_projects', 'gallery', 'rich_content', 'contact_cta'].includes(t) && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-stone-600 mb-1">CTA Button Text</label>
                <input
                  type="text"
                  value={content.ctaLabel || ''}
                  onChange={(e) => setC('ctaLabel', e.target.value)}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg"
                />
              </div>
              {t !== 'contact_cta' && (
                <div>
                  <label className="block text-xs font-medium text-stone-600 mb-1">CTA Link</label>
                  <input
                    type="text"
                    value={content.ctaLink || ''}
                    onChange={(e) => setC('ctaLink', e.target.value)}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg"
                  />
                </div>
              )}
            </div>
          )}

          {/* SERVICE CATEGORY SHOWCASE CONFIG */}
          {t === 'service_category_showcase' && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-stone-600 mb-1">Service Category</label>
                  <select
                    value={config.categorySlug || ''}
                    onChange={(e) => setCfg('categorySlug', e.target.value)}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg"
                  >
                    <option value="">All Categories</option>
                    {categories.map((cat) => (
                      <option key={cat._id} value={cat.slug}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-600 mb-1">Max Items</label>
                  <input
                    type="number"
                    min="1"
                    max="24"
                    value={config.limit || 6}
                    onChange={(e) => setCfg('limit', Number(e.target.value))}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg"
                  />
                </div>
              </div>
              <ImagePicker
                label="Section Banner Image (Optional)"
                value={images[0]?.url || ''}
                onChange={(url, pub) => setImgAt(0, url, pub, 'banner')}
                folder="sections"
              />
            </div>
          )}

          {/* FEATURED PROJECTS CONFIG */}
          {t === 'featured_projects' && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div>
                <label className="block text-xs font-medium text-stone-600 mb-1">Layout</label>
                <select
                  value={config.layout || 'carousel'}
                  onChange={(e) => setCfg('layout', e.target.value)}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg"
                >
                  <option value="carousel">Editorial Carousel</option>
                  <option value="grid">Grid</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-stone-600 mb-1">Category Filter</label>
                <select
                  value={config.categorySlug || ''}
                  onChange={(e) => setCfg('categorySlug', e.target.value)}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg"
                >
                  <option value="">All Categories</option>
                  {categories.map((cat) => (
                    <option key={cat._id} value={cat.slug}>{cat.name}</option>
                  ))}
                </select>
              </div>
              <label className="flex items-center gap-2 pt-5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(config.featuredOnly)}
                  onChange={(e) => setCfg('featuredOnly', e.target.checked)}
                  className="accent-[#B8924A]"
                />
                <span className="text-xs">Featured Only</span>
              </label>
              <label className="flex items-center gap-2 pt-5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(config.showFilters)}
                  onChange={(e) => setCfg('showFilters', e.target.checked)}
                  className="accent-[#B8924A]"
                />
                <span className="text-xs">Show Category Tabs</span>
              </label>
            </div>
          )}

          {/* CONTACT CTA CONFIG */}
          {t === 'contact_cta' && (
            <div className="flex flex-wrap gap-6 pt-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.showForm !== false}
                  onChange={(e) => setCfg('showForm', e.target.checked)}
                  className="accent-[#B8924A]"
                />
                <span className="text-xs">Show Contact Form</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(config.showFullContactDetails)}
                  onChange={(e) => setCfg('showFullContactDetails', e.target.checked)}
                  className="accent-[#B8924A]"
                />
                <span className="text-xs">Show Addresses, Phones & WhatsApp</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(config.showMap)}
                  onChange={(e) => setCfg('showMap', e.target.checked)}
                  className="accent-[#B8924A]"
                />
                <span className="text-xs">Show Google Map Embed</span>
              </label>
            </div>
          )}

          {/* MARQUEE BANNER */}
          {t === 'marquee_banner' && (
            <div>
              <label className="block text-xs font-medium text-stone-600 mb-1">Scrolling Marquee Text</label>
              <input
                type="text"
                value={content.text || ''}
                onChange={(e) => setC('text', e.target.value)}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg"
              />
            </div>
          )}

          {/* ARRAY EDITORS FOR STRUCTURED LISTS */}
          {t === 'services_overview' && (
            <div className="space-y-3 pt-2">
              <ImagePicker
                label="Section Dark Backdrop Image"
                value={images[0]?.url || ''}
                onChange={(url, pub) => setImgAt(0, url, pub, 'background')}
                folder="sections"
              />
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase text-stone-600">Discipline Cards</span>
                <button
                  type="button"
                  onClick={() => addArrayItem('cards', { number: '05', title: 'NEW CARD', description: '', image: '', link: '/services', meta: '' })}
                  className="inline-flex items-center gap-1 text-xs text-[#B8924A] font-medium cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Card
                </button>
              </div>
              {(content.cards || []).map((card, idx) => (
                <div key={idx} className="p-3 border border-stone-200 rounded-lg space-y-2 bg-stone-50">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-semibold">Card #{idx + 1}</span>
                    <button type="button" onClick={() => removeArrayItem('cards', idx)} className="text-red-500">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <input value={card.number || ''} onChange={(e) => updateArrayItem('cards', idx, 'number', e.target.value)} placeholder="01" className="px-2 py-1.5 border rounded bg-white text-xs" />
                    <input value={card.title || ''} onChange={(e) => updateArrayItem('cards', idx, 'title', e.target.value)} placeholder="Title" className="px-2 py-1.5 border rounded bg-white text-xs" />
                    <input value={card.link || ''} onChange={(e) => updateArrayItem('cards', idx, 'link', e.target.value)} placeholder="/services" className="px-2 py-1.5 border rounded bg-white text-xs" />
                  </div>
                  <input value={card.description || ''} onChange={(e) => updateArrayItem('cards', idx, 'description', e.target.value)} placeholder="Description" className="w-full px-2 py-1.5 border rounded bg-white text-xs" />
                  <ImagePicker label="Card Thumbnail" value={card.image || ''} onChange={(url) => updateArrayItem('cards', idx, 'image', url)} folder="sections" />
                </div>
              ))}
            </div>
          )}

          {t === 'why_choose_us' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase text-stone-600">Pillars / Reasons</span>
                <button
                  type="button"
                  onClick={() => addArrayItem('items', { number: '05', title: '', description: '' })}
                  className="inline-flex items-center gap-1 text-xs text-[#B8924A] font-medium cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Pillar
                </button>
              </div>
              {(content.items || []).map((it, idx) => (
                <div key={idx} className="p-3 border border-stone-200 rounded-lg space-y-2 bg-stone-50">
                  <div className="flex gap-2">
                    <input value={it.number || ''} onChange={(e) => updateArrayItem('items', idx, 'number', e.target.value)} placeholder="01" className="w-16 px-2 py-1.5 border rounded bg-white text-xs" />
                    <input value={it.title || ''} onChange={(e) => updateArrayItem('items', idx, 'title', e.target.value)} placeholder="Title" className="flex-1 px-2 py-1.5 border rounded bg-white text-xs" />
                    <button type="button" onClick={() => removeArrayItem('items', idx)} className="text-red-500"><Trash2 className="w-4 h-4" /></button>
                  </div>
                  <input value={it.description || ''} onChange={(e) => updateArrayItem('items', idx, 'description', e.target.value)} placeholder="Description" className="w-full px-2 py-1.5 border rounded bg-white text-xs" />
                </div>
              ))}
            </div>
          )}

          {t === 'working_process' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase text-stone-600">Process Steps</span>
                <button
                  type="button"
                  onClick={() => addArrayItem('steps', { stepNumber: '05', title: '', duration: '', description: '' })}
                  className="inline-flex items-center gap-1 text-xs text-[#B8924A] font-medium cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Step
                </button>
              </div>
              {(content.steps || []).map((st, idx) => (
                <div key={idx} className="p-3 border border-stone-200 rounded-lg space-y-2 bg-stone-50">
                  <div className="flex gap-2">
                    <input value={st.stepNumber || ''} onChange={(e) => updateArrayItem('steps', idx, 'stepNumber', e.target.value)} placeholder="01" className="w-16 px-2 py-1.5 border rounded bg-white text-xs" />
                    <input value={st.title || ''} onChange={(e) => updateArrayItem('steps', idx, 'title', e.target.value)} placeholder="Step Title" className="flex-1 px-2 py-1.5 border rounded bg-white text-xs" />
                    <input value={st.duration || ''} onChange={(e) => updateArrayItem('steps', idx, 'duration', e.target.value)} placeholder="Week 1-2" className="w-28 px-2 py-1.5 border rounded bg-white text-xs" />
                    <button type="button" onClick={() => removeArrayItem('steps', idx)} className="text-red-500"><Trash2 className="w-4 h-4" /></button>
                  </div>
                  <input value={st.description || ''} onChange={(e) => updateArrayItem('steps', idx, 'description', e.target.value)} placeholder="Description" className="w-full px-2 py-1.5 border rounded bg-white text-xs" />
                </div>
              ))}
            </div>
          )}

          {t === 'stats' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase text-stone-600">Metrics</span>
                <button
                  type="button"
                  onClick={() => addArrayItem('items', { value: '100', suffix: '+', label: 'Projects', sublabel: '' })}
                  className="inline-flex items-center gap-1 text-xs text-[#B8924A] font-medium cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Metric
                </button>
              </div>
              {(content.items || []).map((it, idx) => (
                <div key={idx} className="p-3 border border-stone-200 rounded-lg grid grid-cols-12 gap-2 bg-stone-50 items-center">
                  <input value={it.value || ''} onChange={(e) => updateArrayItem('items', idx, 'value', e.target.value)} placeholder="185" className="col-span-2 px-2 py-1.5 border rounded bg-white text-xs" />
                  <input value={it.suffix || ''} onChange={(e) => updateArrayItem('items', idx, 'suffix', e.target.value)} placeholder="+" className="col-span-2 px-2 py-1.5 border rounded bg-white text-xs" />
                  <input value={it.label || ''} onChange={(e) => updateArrayItem('items', idx, 'label', e.target.value)} placeholder="Label" className="col-span-4 px-2 py-1.5 border rounded bg-white text-xs" />
                  <input value={it.sublabel || ''} onChange={(e) => updateArrayItem('items', idx, 'sublabel', e.target.value)} placeholder="Sublabel" className="col-span-3 px-2 py-1.5 border rounded bg-white text-xs" />
                  <button type="button" onClick={() => removeArrayItem('items', idx)} className="col-span-1 text-red-500 justify-self-end"><Trash2 className="w-4 h-4" /></button>
                </div>
              ))}
            </div>
          )}

          {t === 'client_logos' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase text-stone-600">Client Logos</span>
                <button
                  type="button"
                  onClick={() => addArrayItem('logos', { name: '', sector: '', imageUrl: '' })}
                  className="inline-flex items-center gap-1 text-xs text-[#B8924A] font-medium cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Logo
                </button>
              </div>
              {(content.logos || []).map((lg, idx) => (
                <div key={idx} className="p-3 border border-stone-200 rounded-lg grid grid-cols-12 gap-2 bg-stone-50 items-center">
                  <input value={lg.name || ''} onChange={(e) => updateArrayItem('logos', idx, 'name', e.target.value)} placeholder="Client Name" className="col-span-4 px-2 py-1.5 border rounded bg-white text-xs" />
                  <input value={lg.sector || ''} onChange={(e) => updateArrayItem('logos', idx, 'sector', e.target.value)} placeholder="Sector" className="col-span-3 px-2 py-1.5 border rounded bg-white text-xs" />
                  <input value={lg.imageUrl || ''} onChange={(e) => updateArrayItem('logos', idx, 'imageUrl', e.target.value)} placeholder="Optional Logo URL" className="col-span-4 px-2 py-1.5 border rounded bg-white text-xs" />
                  <button type="button" onClick={() => removeArrayItem('logos', idx)} className="col-span-1 text-red-500 justify-self-end"><Trash2 className="w-4 h-4" /></button>
                </div>
              ))}
            </div>
          )}

          {t === 'journal_notes' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase text-stone-600">Journal / Studio Notes</span>
                <button
                  type="button"
                  onClick={() => addArrayItem('notes', { title: '', tag: '', excerpt: '', image: '' })}
                  className="inline-flex items-center gap-1 text-xs text-[#B8924A] font-medium cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Note
                </button>
              </div>
              {(content.notes || []).map((nt, idx) => (
                <div key={idx} className="p-3 border border-stone-200 rounded-lg space-y-2 bg-stone-50">
                  <div className="flex gap-2">
                    <input value={nt.title || ''} onChange={(e) => updateArrayItem('notes', idx, 'title', e.target.value)} placeholder="Title" className="flex-1 px-2 py-1.5 border rounded bg-white text-xs" />
                    <input value={nt.tag || ''} onChange={(e) => updateArrayItem('notes', idx, 'tag', e.target.value)} placeholder="Tag" className="w-36 px-2 py-1.5 border rounded bg-white text-xs" />
                    <button type="button" onClick={() => removeArrayItem('notes', idx)} className="text-red-500"><Trash2 className="w-4 h-4" /></button>
                  </div>
                  <textarea rows={2} value={nt.excerpt || ''} onChange={(e) => updateArrayItem('notes', idx, 'excerpt', e.target.value)} placeholder="Excerpt" className="w-full px-2 py-1.5 border rounded bg-white text-xs" />
                  <ImagePicker label="Note Image" value={nt.image || ''} onChange={(url) => updateArrayItem('notes', idx, 'image', url)} folder="journal" />
                </div>
              ))}
            </div>
          )}

          {t === 'company_story' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-stone-600 mb-1">History Title</label>
                  <input value={content.historyTitle || ''} onChange={(e) => setC('historyTitle', e.target.value)} className="w-full px-3 py-2 border rounded-lg" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-600 mb-1">History Text</label>
                  <textarea rows={2} value={content.historyText || ''} onChange={(e) => setC('historyText', e.target.value)} className="w-full px-3 py-2 border rounded-lg" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-600 mb-1">Mission Statement</label>
                  <textarea rows={2} value={content.missionText || ''} onChange={(e) => setC('missionText', e.target.value)} className="w-full px-3 py-2 border rounded-lg" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-600 mb-1">Vision Statement</label>
                  <textarea rows={2} value={content.visionText || ''} onChange={(e) => setC('visionText', e.target.value)} className="w-full px-3 py-2 border rounded-lg" />
                </div>
              </div>
              <ImagePicker label="Story Feature Image" value={images[0]?.url || ''} onChange={(url, pub) => setImgAt(0, url, pub, 'feature')} folder="sections" />
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase text-stone-600">Company Values</span>
                  <button type="button" onClick={() => addArrayItem('values', { title: '', description: '' })} className="text-xs text-[#B8924A] font-medium">+ Add Value</button>
                </div>
                {(content.values || []).map((v, idx) => (
                  <div key={idx} className="flex gap-2 items-center">
                    <input value={v.title || ''} onChange={(e) => updateArrayItem('values', idx, 'title', e.target.value)} placeholder="Value Title" className="w-40 px-2 py-1.5 border rounded text-xs" />
                    <input value={v.description || ''} onChange={(e) => updateArrayItem('values', idx, 'description', e.target.value)} placeholder="Description" className="flex-1 px-2 py-1.5 border rounded text-xs" />
                    <button type="button" onClick={() => removeArrayItem('values', idx)} className="text-red-500"><Trash2 className="w-4 h-4" /></button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Background Theme */}
          {t !== 'hero' && t !== 'services_overview' && t !== 'marquee_banner' && (
            <div>
              <label className="block text-xs font-medium text-stone-600 mb-1">Section Surface Theme</label>
              <select
                value={config.backgroundTheme || 'light'}
                onChange={(e) => setCfg('backgroundTheme', e.target.value)}
                className="w-48 px-3 py-2 border border-stone-300 rounded-lg"
              >
                <option value="light">Light Ivory</option>
                <option value="warm">Warm Linen / Sand</option>
                <option value="dark">Espresso Dark</option>
              </select>
            </div>
          )}

          <div className="flex justify-end gap-3 pt-4 border-t border-[#1E1B18]/10">
            <button type="button" onClick={onClose} className="admin-btn-outline">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="admin-btn-primary">
              {saving && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>Save Section Changes</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
