import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Star,
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  X,
  CheckCircle2,
} from 'lucide-react';
import api from '../../services/api';
import { useSite } from '../../context/SiteContext';
import EditorialHeading from '../common/EditorialHeading';
import { EmptyState } from '../common/LoadingState';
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

  useEffect(() => {
    if (!lightbox) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [lightbox]);

  const filtered =
    activeCat === 'all' ? items : items.filter((item) => item.category?.slug === activeCat);

  return (
    <section className="py-14 sm:py-20 lg:py-28 bg-[var(--color-bg)] border-t border-black/10">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 space-y-8 sm:space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3 sm:space-y-4">
          {c.eyebrow && (
            <p className="text-[11px] uppercase tracking-[0.24em] opacity-55">{c.eyebrow}</p>
          )}
          <EditorialHeading
            text={c.heading}
            italicWord={c.italicWord}
            className="text-[2rem] sm:text-5xl lg:text-6xl uppercase"
          />
          {c.subtitle && <p className="text-sm opacity-70">{c.subtitle}</p>}
        </div>

        {showFilters && categories.length > 0 && (
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setActiveCat('all')}
              className={`px-3.5 sm:px-5 py-2 min-h-[40px] text-[10px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.18em] border transition-colors cursor-pointer ${
                activeCat === 'all'
                  ? 'bg-[#1E1B18] text-white border-[#1E1B18]'
                  : 'border-black/15 hover:border-black/40'
              }`}
            >
              ALL SPACES
            </button>
            {categories.map((cat) => (
              <button
                key={cat._id}
                type="button"
                onClick={() => setActiveCat(cat.slug)}
                className={`px-3.5 sm:px-5 py-2 min-h-[40px] text-[10px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.18em] border transition-colors cursor-pointer ${
                  activeCat === cat.slug
                    ? 'bg-[#1E1B18] text-white border-[#1E1B18]'
                    : 'border-black/15 hover:border-black/40'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        )}

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="aspect-[4/5] bg-black/5 animate-pulse" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <EmptyState title="No gallery items in this category yet" />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {filtered.map((item) => (
              <button
                key={item._id}
                type="button"
                onClick={() => setLightbox(item)}
                className="group text-left cursor-pointer space-y-3"
              >
                <div className="aspect-[4/5] overflow-hidden bg-black/5">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="text-xs uppercase tracking-[0.16em] font-medium group-hover:text-[var(--color-secondary)] transition-colors">
                      {item.title}
                    </h3>
                    {item.description && (
                      <p className="text-xs opacity-60 line-clamp-1 mt-0.5">{item.description}</p>
                    )}
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.14em] text-[var(--color-secondary)] shrink-0">
                    {item.category?.name}
                  </span>
                </div>
              </button>
            ))}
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

      {/* Lightbox Modal */}
      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-xs flex items-center justify-center p-3 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-[#1E1B18] text-white overflow-hidden shadow-2xl"
          >
            <button
              type="button"
              aria-label="Close lightbox"
              onClick={() => setLightbox(null)}
              className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 w-10 h-10 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-black cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={lightbox.imageUrl}
              alt={lightbox.title}
              className="w-full max-h-[68vh] sm:max-h-[75vh] object-contain bg-black"
            />
            <div className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#C9A45C]">
                  {lightbox.category?.name}
                </p>
                <h4 className="font-heading text-xl sm:text-2xl">{lightbox.title}</h4>
                {lightbox.description && <p className="text-xs opacity-75 mt-1">{lightbox.description}</p>}
              </div>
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

export function ContactCtaSection({ section, pageSlug = 'contact' }) {
  const c = resolveHomeSectionContent(section, pageSlug);
  const cfg = section.config || {};
  const { settings, categories } = useSite();
  const contact = settings?.contactInfo || {};

  const [form, setForm] = useState({ name: '', phone: '', email: '', subject: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please enter your name, email, and project message.');
      return;
    }
    setSubmitting(true);
    try {
      await api.post('/public/contact', {
        ...form,
        subject: form.subject || 'Website Consultation',
        sourcePage: pageSlug,
      });
      setSubmitted(true);
      setForm({ name: '', phone: '', email: '', subject: '', message: '' });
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

  return (
    <section
      className={`relative py-14 sm:py-20 lg:py-28 border-t border-black/15 overflow-hidden ${
        cfg.backgroundTheme === 'warm' ? 'bg-[var(--color-surface)]' : 'bg-[var(--color-bg)]'
      }`}
    >
      {/* Subtle Architectural Accent Panel */}
      <div className="hidden lg:block absolute top-0 right-0 w-[42%] h-full bg-[var(--color-surface)]/55 border-l border-black/5 pointer-events-none" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 space-y-10 sm:space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-14 items-center">
          {/* Left Editorial Pitch & Dynamic Studio Concierge Card */}
          <div className="lg:col-span-5 space-y-6 sm:space-y-8">
            <div className="space-y-4 sm:space-y-5">
              {c.eyebrow && (
                <div className="flex items-center gap-3">
                  <span className="w-8 h-px bg-[var(--color-secondary)]" />
                  <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--color-secondary)] font-medium">
                    {c.eyebrow}
                  </p>
                </div>
              )}
              <EditorialHeading
                text={c.heading}
                italicWord={c.italicWord}
                className="text-[2rem] sm:text-5xl lg:text-[3.5rem] uppercase"
              />
              {c.subtitle && (
                <p className="text-sm leading-relaxed opacity-75 max-w-md">{c.subtitle}</p>
              )}
            </div>

            {/* Dynamic Studio Details Card (Strictly Using Existing Brand Palette) */}
            {(addressesToShow.length > 0 || phonesToShow.length > 0 || emailsToShow.length > 0) && (
              <div className="p-5 sm:p-7 bg-[var(--color-surface)]/80 border border-[var(--color-secondary)]/25 space-y-4">
                {contact.companyName && (
                  <p className="font-heading text-xl sm:text-2xl tracking-wide border-b border-black/10 pb-3">
                    {contact.companyName}
                  </p>
                )}

                <div className="space-y-3.5 text-xs">
                  {addressesToShow.map((addr, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-[var(--color-secondary)] mt-0.5 shrink-0" />
                      <div className="min-w-0">
                        {addr.label && (
                          <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--color-secondary)] font-medium">
                            {addr.label}
                          </p>
                        )}
                        <p className="opacity-80 leading-relaxed">
                          {[addr.line1, addr.line2, addr.city].filter(Boolean).join(', ')}
                        </p>
                      </div>
                    </div>
                  ))}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    {phonesToShow.map((ph, idx) => (
                      <div key={idx} className="flex items-center gap-2.5 min-w-0">
                        <Phone className="w-3.5 h-3.5 text-[var(--color-secondary)] shrink-0" />
                        <a href={`tel:${ph.number}`} className="hover:text-[var(--color-secondary)] transition-colors truncate">
                          {ph.number}
                        </a>
                      </div>
                    ))}
                    {emailsToShow.map((em, idx) => (
                      <div key={idx} className="flex items-center gap-2.5 min-w-0">
                        <Mail className="w-3.5 h-3.5 text-[var(--color-secondary)] shrink-0" />
                        <a href={`mailto:${em.email}`} className="hover:text-[var(--color-secondary)] transition-colors break-all sm:truncate">
                          {em.email}
                        </a>
                      </div>
                    ))}
                  </div>

                  {contact.businessHours && (
                    <div className="flex items-start gap-2.5 pt-1 opacity-75">
                      <Clock className="w-3.5 h-3.5 text-[var(--color-secondary)] mt-0.5 shrink-0" />
                      <span>{contact.businessHours}</span>
                    </div>
                  )}
                </div>

                {contact.whatsappNumber && (
                  <div className="pt-2">
                    <a
                      href={`https://wa.me/${contact.whatsappNumber.replace(/[^0-9]/g, '')}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 bg-[var(--color-primary)] text-[var(--color-bg)] text-[10px] uppercase tracking-[0.2em] font-medium hover:bg-[var(--color-secondary)] hover:text-[#1E1B18] transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp Studio</span>
                    </a>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Elevated Architectural Inquiry Form */}
          {cfg.showForm !== false && (
            <div className="lg:col-span-7">
              <div className="relative bg-[var(--color-bg)] border border-black/10 shadow-[0_24px_60px_-25px_rgba(30,27,24,0.16)] p-5 sm:p-10 lg:p-12">
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[var(--color-secondary)] via-[var(--color-accent)] to-transparent" />

                {submitted ? (
                  <div className="py-10 text-center space-y-4">
                    <CheckCircle2 className="w-10 h-10 text-[var(--color-secondary)] mx-auto" />
                    <h3 className="font-heading text-3xl uppercase">Request Received</h3>
                    <p className="text-sm opacity-75 max-w-md mx-auto">
                      Thank you for reaching out. Our studio team will review your project details and respond shortly.
                    </p>
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="editorial-link cursor-pointer"
                      >
                        SEND ANOTHER MESSAGE
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-7">
                    {/* Dynamic Practice Selector Pills from MongoDB Categories */}
                    {categories?.length > 0 && (
                      <div className="space-y-2.5">
                        <span className="block text-[10px] uppercase tracking-[0.22em] text-[var(--color-secondary)] font-medium">
                          Select Space Type
                        </span>
                        <div className="flex flex-wrap gap-2 sm:gap-2.5">
                          {categories.map((cat) => {
                            const active = form.subject === cat.name;
                            return (
                              <button
                                key={cat._id}
                                type="button"
                                onClick={() =>
                                  setForm((prev) => ({
                                    ...prev,
                                    subject: active ? '' : cat.name,
                                  }))
                                }
                                className={`px-3.5 sm:px-4 py-2 min-h-[38px] text-[10px] uppercase tracking-[0.16em] sm:tracking-[0.18em] border transition-colors cursor-pointer ${
                                  active
                                    ? 'bg-[var(--color-primary)] text-[var(--color-bg)] border-[var(--color-primary)]'
                                    : 'bg-[var(--color-surface)]/50 border-black/15 hover:border-[var(--color-secondary)]'
                                }`}
                              >
                                {cat.name}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    <div className="space-y-1.5">
                      <label className="block text-[10px] uppercase tracking-[0.2em] opacity-60">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        placeholder="Full name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full bg-transparent border-b border-black/20 py-2.5 text-base sm:text-sm focus:outline-none focus:border-[var(--color-secondary)] transition-colors rounded-none"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-7">
                      <div className="space-y-1.5">
                        <label className="block text-[10px] uppercase tracking-[0.2em] opacity-60">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          placeholder="+91 ..."
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          className="w-full bg-transparent border-b border-black/20 py-2.5 text-base sm:text-sm focus:outline-none focus:border-[var(--color-secondary)] transition-colors rounded-none"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="block text-[10px] uppercase tracking-[0.2em] opacity-60">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          placeholder="name@company.com"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          className="w-full bg-transparent border-b border-black/20 py-2.5 text-base sm:text-sm focus:outline-none focus:border-[var(--color-secondary)] transition-colors rounded-none"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-[10px] uppercase tracking-[0.2em] opacity-60">
                        Project Brief & Dimensions *
                      </label>
                      <textarea
                        rows={4}
                        placeholder="Share your location, approximate sq.ft, and timeline..."
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className="w-full bg-transparent border-b border-black/20 py-2.5 text-base sm:text-sm focus:outline-none focus:border-[var(--color-secondary)] transition-colors resize-none rounded-none"
                        required
                      />
                    </div>

                    {error && <p className="text-xs text-red-600">{error}</p>}

                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="w-full sm:w-auto justify-center px-7 sm:px-8 py-4 bg-[var(--color-primary)] text-[var(--color-bg)] hover:bg-[var(--color-secondary)] hover:text-[#1E1B18] text-[11px] uppercase tracking-[0.22em] font-semibold inline-flex items-center gap-3 transition-all duration-300 shadow-sm cursor-pointer disabled:opacity-50"
                      >
                        <span>{submitting ? 'SENDING...' : c.ctaLabel || 'SEND REQUEST'}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-[11px] opacity-55 text-center sm:text-left">
                        Direct studio response within 24 hours
                      </span>
                    </div>
                  </form>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Google Map Embed when enabled on Contact Page */}
        {cfg.showMap && contact.googleMapsEmbedUrl && (
          <div className="border border-black/10 overflow-hidden h-64 sm:h-80 lg:h-96 bg-black/5 shadow-sm">
            <iframe
              title="Studio Location Map"
              src={contact.googleMapsEmbedUrl}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        )}
      </div>
    </section>
  );
}
