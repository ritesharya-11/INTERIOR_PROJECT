import { useEffect, useState, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  MapPin,
  ChevronRight,
  Clock,
  Layers,
  Sparkles,
} from 'lucide-react';
import api from '../../services/api';
import Header from '../../components/common/Header';
import Footer from '../../components/common/Footer';
import DynamicMeta from '../../components/common/DynamicMeta';
import BeforeAfterSlider from '../../components/common/BeforeAfterSlider';
import { LoadingState, ErrorState } from '../../components/common/LoadingState';

const FALLBACK_PROCESS = [
  {
    step: '01',
    title: 'Discovery & Spatial Audit',
    description: 'On-site measurement, MEP feasibility review, and workflow brief alignment.',
  },
  {
    step: '02',
    title: 'Concept & 3D Visualization',
    description: 'Space planning, photorealistic 3D views, lighting studies, and transparent BOQ.',
  },
  {
    step: '03',
    title: 'Material Curation & Engineering',
    description: 'Hands-on finish selection, technical working drawings, and factory millwork.',
  },
  {
    step: '04',
    title: 'Turnkey Fit-Out & Handover',
    description: 'Dedicated site engineering supervision, QA inspection, and post-handover care.',
  },
];

export default function ServiceDetailPage() {
  const { categorySlug, serviceSlug } = useParams();
  const [service, setService] = useState(null);
  const [projects, setProjects] = useState([]);
  const [categoryGallery, setCategoryGallery] = useState([]);
  const [relatedServices, setRelatedServices] = useState([]);
  const [activeBeforeAfterIdx, setActiveBeforeAfterIdx] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [enquiry, setEnquiry] = useState({
    name: '',
    email: '',
    phone: '',
    propertySize: '',
    budgetRange: '',
    location: '',
    message: '',
  });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [enquiryError, setEnquiryError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    setSent(false);
    setEnquiryError('');
    setActiveBeforeAfterIdx(0);
    try {
      const { data } = await api.get(`/public/services/${encodeURIComponent(serviceSlug)}`);
      const svc = data.data.service;
      setService(svc);

      const explicit = svc.relatedProjects || [];
      const catProjects = data.data.categoryProjects || [];
      const merged = [...explicit];
      for (const cp of catProjects) {
        if (!merged.some((m) => m._id === cp._id)) merged.push(cp);
      }
      setProjects(merged);
      setCategoryGallery(data.data.categoryGallery || []);
      setRelatedServices(data.data.relatedServices || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Service not found.');
    } finally {
      setLoading(false);
    }
  }, [serviceSlug]);

  useEffect(() => {
    window.scrollTo(0, 0);
    load();
  }, [load]);

  const scrollToEnquiry = () => {
    const el = document.getElementById('enquiry-form');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleEnquiry = async (e) => {
    e.preventDefault();
    if (!service) return;
    setSending(true);
    setEnquiryError('');
    try {
      await api.post('/public/enquiries', {
        ...enquiry,
        serviceCategory: service.category?._id,
        service: service._id,
        projectType: `${service.category?.name || ''} — ${service.title}`,
      });
      setSent(true);
      setEnquiry({
        name: '',
        email: '',
        phone: '',
        propertySize: '',
        budgetRange: '',
        location: '',
        message: '',
      });
    } catch (err) {
      setEnquiryError(
        err.response?.data?.message || 'Unable to submit enquiry right now. Please check required fields.'
      );
    } finally {
      setSending(false);
    }
  };

  const activeCategorySlug = service?.category?.slug || categorySlug;
  const processSteps =
    service?.designProcess?.length > 0 ? service.designProcess : FALLBACK_PROCESS;
  const beforeAfterList = (service?.beforeAfter || []).filter(
    (b) => b?.beforeImage && b?.afterImage
  );
  const currentBeforeAfter = beforeAfterList[activeBeforeAfterIdx] || beforeAfterList[0];

  const galleryImages = [
    ...(service?.imageGallery || []),
    ...categoryGallery
      .filter((g) => !(service?.imageGallery || []).some((s) => s.url === g.imageUrl))
      .slice(0, Math.max(0, 6 - (service?.imageGallery?.length || 0)))
      .map((g) => ({ url: g.imageUrl, caption: g.title })),
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-bg)] text-[var(--color-text)]">
      {service && (
        <DynamicMeta seo={service.seo} fallbackTitle={service.title} />
      )}
      <Header />

      <main className="flex-1 pt-[72px] sm:pt-20">
        {loading ? (
          <LoadingState />
        ) : error ? (
          <ErrorState message={error} onRetry={load} />
        ) : service ? (
          <>
            {/* Breadcrumb Bar */}
            <div className="bg-[var(--color-surface)]/75 border-b border-black/10">
              <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 py-3 sm:py-3.5 flex flex-wrap items-center justify-between gap-3 sm:gap-4">
                <nav
                  aria-label="Breadcrumb"
                  className="flex items-center flex-wrap gap-1.5 sm:gap-2 text-[10px] sm:text-[11px] uppercase tracking-[0.15em] sm:tracking-[0.18em] min-w-0"
                >
                  <Link to="/" className="opacity-60 hover:opacity-100 hover:text-[var(--color-secondary)]">
                    Home
                  </Link>
                  <ChevronRight className="w-3 h-3 opacity-40 shrink-0" />
                  <Link to="/services" className="opacity-60 hover:opacity-100 hover:text-[var(--color-secondary)]">
                    Services
                  </Link>
                  <ChevronRight className="w-3 h-3 opacity-40 shrink-0" />
                  <Link
                    to={`/services/${activeCategorySlug}`}
                    className="opacity-70 hover:opacity-100 hover:text-[var(--color-secondary)]"
                  >
                    {service.category?.name}
                  </Link>
                  <ChevronRight className="w-3 h-3 opacity-40 shrink-0" />
                  <span className="text-[var(--color-secondary)] font-semibold break-words">{service.title}</span>
                </nav>

                <Link
                  to={`/services/${activeCategorySlug}`}
                  className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.18em] opacity-70 hover:opacity-100 hover:text-[var(--color-secondary)] shrink-0"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>All {service.category?.name}</span>
                </Link>
              </div>
            </div>

            {/* 1. Architectural Hero Banner */}
            <section className="relative min-h-[48vh] sm:min-h-[62vh] flex items-end bg-[#171411] text-white overflow-hidden">
              {service.mainImage && (
                <img
                  src={service.mainImage}
                  alt={service.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-55"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#171411] via-[#171411]/65 to-[#171411]/30" />

              <div className="relative z-10 max-w-[1400px] mx-auto w-full px-4 sm:px-8 lg:px-12 py-12 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 items-end">
                <div className="lg:col-span-8 space-y-4 sm:space-y-5">
                  <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.22em] sm:tracking-[0.26em] text-[#C9A45C]">
                    {service.category?.name} · Specialization
                  </p>
                  <h1 className="font-heading text-[2.15rem] sm:text-5xl lg:text-[4.25rem] uppercase leading-[0.98] tracking-tight">
                    {service.title}
                  </h1>
                  <p className="text-sm sm:text-base text-white/80 max-w-2xl leading-relaxed font-light">
                    {service.shortDescription || service.description}
                  </p>
                </div>

                <div className="lg:col-span-4 lg:text-right flex flex-col lg:items-end gap-4 sm:gap-5">
                  <div className="flex flex-wrap lg:justify-end gap-4 sm:gap-6 text-xs uppercase tracking-[0.16em]">
                    {service.timeline && (
                      <div className="flex items-center gap-2 text-white/85">
                        <Clock className="w-4 h-4 text-[#C9A45C] shrink-0" />
                        <span>{service.timeline}</span>
                      </div>
                    )}
                    {service.priceIndicator && (
                      <div className="flex items-center gap-2 text-white/85">
                        <Layers className="w-4 h-4 text-[#C9A45C] shrink-0" />
                        <span>{service.priceIndicator}</span>
                      </div>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={scrollToEnquiry}
                    className="w-full sm:w-auto justify-center inline-flex items-center gap-2.5 sm:gap-3 px-5 sm:px-7 py-3.5 bg-[#B8924A] hover:bg-[#C9A45C] text-[#171411] text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] sm:tracking-[0.2em] transition-colors cursor-pointer"
                  >
                    <span>Get a Quote / Request Consultation</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>
                </div>
              </div>
            </section>

            {/* 2. Description & Overview + Key Specifications */}
            <section className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 py-12 sm:py-20 space-y-12 sm:space-y-20">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-start">
                <div className="lg:col-span-6 space-y-4 sm:space-y-5">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-secondary)]">
                    Architectural Overview
                  </p>
                  <h2 className="font-heading text-[1.85rem] sm:text-5xl uppercase leading-tight">
                    Designed For Performance & Poise
                  </h2>
                  <p className="text-sm sm:text-base leading-relaxed text-[#1E1B18]/80 whitespace-pre-line">
                    {service.description}
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={scrollToEnquiry}
                      className="editorial-link cursor-pointer"
                    >
                      <span>Schedule a Site Assessment</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-6 bg-[var(--color-surface)] border border-black/10 p-5 sm:p-9 space-y-5 sm:space-y-6">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--color-secondary)]">
                      Technical Summary
                    </p>
                    <h3 className="font-heading text-2xl uppercase mt-1">
                      Specifications & Standards
                    </h3>
                  </div>
                  {service.specifications?.length > 0 ? (
                    <dl className="divide-y divide-black/10 border-y border-black/10">
                      {service.specifications.map((sp, i) => (
                        <div key={i} className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4 text-xs sm:text-sm">
                          <dt className="uppercase tracking-[0.14em] opacity-65">{sp.label}</dt>
                          <dd className="font-medium sm:text-right">{sp.value}</dd>
                        </div>
                      ))}
                    </dl>
                  ) : (
                    <dl className="divide-y divide-black/10 border-y border-black/10">
                      <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4 text-xs sm:text-sm">
                        <dt className="uppercase tracking-[0.14em] opacity-65">Delivery Model</dt>
                        <dd className="font-medium sm:text-right">End-to-End Turnkey Execution</dd>
                      </div>
                      <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4 text-xs sm:text-sm">
                        <dt className="uppercase tracking-[0.14em] opacity-65">Typical Timeline</dt>
                        <dd className="font-medium sm:text-right">{service.timeline || '6 – 12 Weeks'}</dd>
                      </div>
                      <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4 text-xs sm:text-sm">
                        <dt className="uppercase tracking-[0.14em] opacity-65">Quality Assurance</dt>
                        <dd className="font-medium sm:text-right">Material Certifications & Warranty</dd>
                      </div>
                    </dl>
                  )}
                </div>
              </div>

              {/* 3. Key Features & Benefits + 4. Materials & Finishing Options */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 border-t border-black/10 pt-12 sm:pt-16">
                {service.features?.length > 0 && (
                  <div className="lg:col-span-7 space-y-5 sm:space-y-6">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-secondary)]">
                        Scope & Benefits
                      </p>
                      <h2 className="font-heading text-[1.75rem] sm:text-4xl uppercase mt-1">
                        Key Features & Capabilities
                      </h2>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {service.features.map((f, i) => (
                        <div
                          key={i}
                          className="p-5 bg-white/80 border border-black/10 hover:border-[#B8924A] transition-colors space-y-2"
                        >
                          <div className="flex items-center justify-between">
                            <Check className="w-4 h-4 text-[var(--color-secondary)] shrink-0" />
                            <span className="font-heading text-lg italic text-[#B8924A]/70">
                              0{i + 1}
                            </span>
                          </div>
                          <p className="text-sm font-semibold text-[#1E1B18]">{f.title}</p>
                          {f.description && (
                            <p className="text-xs text-[#5C534A] leading-relaxed">{f.description}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {service.materials?.length > 0 && (
                  <div className={service.features?.length > 0 ? 'lg:col-span-5 space-y-5 sm:space-y-6' : 'lg:col-span-12 space-y-5 sm:space-y-6'}>
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-secondary)]">
                        Tactile Selection
                      </p>
                      <h2 className="font-heading text-[1.75rem] sm:text-4xl uppercase mt-1">
                        Materials & Finishes
                      </h2>
                    </div>
                    <div className="space-y-3.5">
                      {service.materials.map((m, i) => (
                        <div
                          key={i}
                          className="p-4 sm:p-5 bg-[var(--color-surface)] border border-black/10 hover:border-[#B8924A] transition-colors"
                        >
                          <div className="flex items-center gap-2">
                            <Sparkles className="w-3.5 h-3.5 text-[#B8924A] shrink-0" />
                            <p className="text-xs font-semibold uppercase tracking-[0.16em]">
                              {m.name}
                            </p>
                          </div>
                          {m.description && (
                            <p className="text-xs text-[#5C534A] mt-1.5 leading-relaxed">
                              {m.description}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* 5. Interactive Before & After Project Showcase */}
              {currentBeforeAfter && (
                <div className="border-t border-black/10 pt-12 sm:pt-16 space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-secondary)]">
                        Site Evolution
                      </p>
                      <h2 className="font-heading text-[1.75rem] sm:text-4xl uppercase mt-1">
                        Before & After Showcase
                      </h2>
                    </div>
                    {beforeAfterList.length > 1 && (
                      <div className="flex flex-wrap gap-2">
                        {beforeAfterList.map((ba, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setActiveBeforeAfterIdx(idx)}
                            className={`px-3 py-2 min-h-[38px] text-[10px] sm:text-[11px] uppercase tracking-[0.16em] border cursor-pointer ${
                              idx === activeBeforeAfterIdx
                                ? 'bg-[#1E1B18] text-white border-[#1E1B18]'
                                : 'bg-white border-black/15 hover:border-[#B8924A]'
                            }`}
                          >
                            {ba.title || `Case 0${idx + 1}`}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <BeforeAfterSlider
                    beforeImage={currentBeforeAfter.beforeImage}
                    afterImage={currentBeforeAfter.afterImage}
                    title={currentBeforeAfter.title}
                    description={currentBeforeAfter.description}
                  />
                </div>
              )}

              {/* 6. Design Approach & Execution Process */}
              <div className="border-t border-black/10 pt-12 sm:pt-16 space-y-8 sm:space-y-10">
                <div className="max-w-2xl">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-secondary)]">
                    Methodology
                  </p>
                  <h2 className="font-heading text-[1.75rem] sm:text-4xl uppercase mt-1">
                    Design Approach & Execution Process
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
                  {processSteps.map((stepItem, i) => (
                    <div
                      key={i}
                      className="p-5 sm:p-6 bg-white border border-black/10 border-t-2 border-t-[#B8924A] flex flex-col justify-between space-y-4"
                    >
                      <span className="font-heading text-3xl sm:text-4xl italic text-[#B8924A]/80">
                        {stepItem.step || `0${i + 1}`}
                      </span>
                      <div className="space-y-2">
                        <h3 className="font-heading text-2xl text-[#1E1B18]">{stepItem.title}</h3>
                        <p className="text-xs text-[#5C534A] leading-relaxed">
                          {stepItem.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 7. Relevant Project Images & Curated Gallery */}
              {galleryImages.length > 0 && (
                <div className="space-y-6 border-t border-black/10 pt-12 sm:pt-16">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-secondary)]">
                      Visual Studies
                    </p>
                    <h2 className="font-heading text-[1.75rem] sm:text-4xl uppercase mt-1">
                      Project Gallery & Material Studies
                    </h2>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                    {galleryImages.map((img, i) => (
                      <div key={i} className="group space-y-2.5">
                        <div className="aspect-[4/3] overflow-hidden bg-black/5 border border-black/10">
                          <img
                            src={img.url}
                            alt={img.caption || service.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          />
                        </div>
                        {img.caption && <p className="text-xs text-[#5C534A]">{img.caption}</p>}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Related Portfolio Case Studies */}
              {projects.length > 0 && (
                <div className="space-y-6 sm:space-y-8 border-t border-black/10 pt-12 sm:pt-16">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-secondary)]">
                      Executed Case Studies
                    </p>
                    <h2 className="font-heading text-[1.75rem] sm:text-4xl uppercase mt-1">
                      Related Projects
                    </h2>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {projects.map((p) => (
                      <Link
                        key={p._id}
                        to={`/projects/${p.slug}`}
                        className="group border border-black/10 bg-white/80 hover:border-[#B8924A] transition-colors"
                      >
                        <div className="aspect-[4/3] overflow-hidden">
                          {p.mainImage && (
                            <img
                              src={p.mainImage}
                              alt={p.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          )}
                        </div>
                        <div className="p-5 space-y-2">
                          <h3 className="font-heading text-2xl group-hover:text-[var(--color-secondary)] transition-colors">
                            {p.title}
                          </h3>
                          {p.location && (
                            <p className="text-xs opacity-60 flex items-center gap-1.5">
                              <MapPin className="w-3.5 h-3.5 shrink-0" />
                              <span className="truncate">{p.location}</span>
                            </p>
                          )}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* 8. Related Interior Services in Same Category */}
              {relatedServices.length > 0 && (
                <div className="space-y-6 sm:space-y-8 border-t border-black/10 pt-12 sm:pt-16">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-secondary)]">
                        Explore More in {service.category?.name}
                      </p>
                      <h2 className="font-heading text-[1.75rem] sm:text-4xl uppercase mt-1">
                        Related Interior Services
                      </h2>
                    </div>
                    <Link to={`/services/${activeCategorySlug}`} className="editorial-link">
                      <span>View All {service.category?.name}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {relatedServices.map((rel) => (
                      <Link
                        key={rel._id}
                        to={`/services/${rel.category?.slug || activeCategorySlug}/${rel.slug}`}
                        className="group bg-white/80 border border-black/10 hover:border-[#B8924A] transition-all flex flex-col"
                      >
                        <div className="aspect-[16/10] overflow-hidden bg-black/5">
                          {rel.mainImage && (
                            <img
                              src={rel.mainImage}
                              alt={rel.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          )}
                        </div>
                        <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                          <div>
                            <h3 className="font-heading text-2xl group-hover:text-[var(--color-secondary)] transition-colors">
                              {rel.title}
                            </h3>
                            <p className="text-xs text-[#5C534A] line-clamp-2 mt-1">
                              {rel.shortDescription}
                            </p>
                          </div>
                          <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-[#B8924A] font-medium">
                            Explore Service <ArrowRight className="w-3 h-3" />
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* 9. Get a Quote / Request Consultation Enquiry Section */}
              <div
                id="enquiry-form"
                className="scroll-mt-24 border border-[#B8924A]/35 bg-white/85 p-5 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12"
              >
                <div className="lg:col-span-5 space-y-3 sm:space-y-4">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-secondary)]">
                    GET A QUOTE · REQUEST CONSULTATION
                  </p>
                  <h2 className="font-heading text-[1.75rem] sm:text-4xl uppercase leading-tight break-words">
                    INQUIRE ABOUT {service.title}
                  </h2>
                  <p className="text-sm opacity-75 leading-relaxed">
                    Share your approximate space area, city, and project timeline to schedule a tailored design & cost consultation.
                  </p>
                </div>

                <div className="lg:col-span-7">
                  {sent ? (
                    <div className="p-6 sm:p-8 border border-[var(--color-secondary)]/40 bg-[var(--color-surface)]/50 space-y-3">
                      <CheckCircle2 className="w-8 h-8 text-[var(--color-secondary)]" />
                      <h3 className="font-heading text-2xl sm:text-3xl">Consultation Request Received</h3>
                      <p className="text-sm opacity-75">
                        Thank you. Our {service.category?.name} specialists have received your enquiry for{' '}
                        <strong>{service.title}</strong> and will reach out shortly.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleEnquiry} className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                      <input
                        type="text"
                        required
                        placeholder="Full Name *"
                        value={enquiry.name}
                        onChange={(e) => setEnquiry({ ...enquiry, name: e.target.value })}
                        className="bg-transparent border-b border-black/25 py-3 text-base sm:text-sm focus:outline-none focus:border-[var(--color-secondary)] rounded-none"
                      />
                      <input
                        type="email"
                        required
                        placeholder="Email Address *"
                        value={enquiry.email}
                        onChange={(e) => setEnquiry({ ...enquiry, email: e.target.value })}
                        className="bg-transparent border-b border-black/25 py-3 text-base sm:text-sm focus:outline-none focus:border-[var(--color-secondary)] rounded-none"
                      />
                      <input
                        type="tel"
                        required
                        placeholder="Phone / WhatsApp *"
                        value={enquiry.phone}
                        onChange={(e) => setEnquiry({ ...enquiry, phone: e.target.value })}
                        className="bg-transparent border-b border-black/25 py-3 text-base sm:text-sm focus:outline-none focus:border-[var(--color-secondary)] rounded-none"
                      />
                      <input
                        type="text"
                        placeholder="Project Location (City)"
                        value={enquiry.location}
                        onChange={(e) => setEnquiry({ ...enquiry, location: e.target.value })}
                        className="bg-transparent border-b border-black/25 py-3 text-base sm:text-sm focus:outline-none focus:border-[var(--color-secondary)] rounded-none"
                      />
                      <input
                        type="text"
                        placeholder="Approximate Area (sq.ft)"
                        value={enquiry.propertySize}
                        onChange={(e) => setEnquiry({ ...enquiry, propertySize: e.target.value })}
                        className="bg-transparent border-b border-black/25 py-3 text-base sm:text-sm focus:outline-none focus:border-[var(--color-secondary)] rounded-none"
                      />
                      <input
                        type="text"
                        placeholder="Target Budget Range"
                        value={enquiry.budgetRange}
                        onChange={(e) => setEnquiry({ ...enquiry, budgetRange: e.target.value })}
                        className="bg-transparent border-b border-black/25 py-3 text-base sm:text-sm focus:outline-none focus:border-[var(--color-secondary)] rounded-none"
                      />
                      <textarea
                        rows={3}
                        placeholder="Project brief, timeline, or specific requirements"
                        value={enquiry.message}
                        onChange={(e) => setEnquiry({ ...enquiry, message: e.target.value })}
                        className="sm:col-span-2 bg-transparent border-b border-black/25 py-3 text-base sm:text-sm focus:outline-none focus:border-[var(--color-secondary)] resize-none rounded-none"
                      />

                      {enquiryError && (
                        <div className="sm:col-span-2 p-3 border border-red-300 bg-red-50 text-xs text-red-700">
                          {enquiryError}
                        </div>
                      )}

                      <div className="sm:col-span-2">
                        <button
                          type="submit"
                          disabled={sending}
                          className="w-full sm:w-auto justify-center px-7 py-3.5 bg-[#1E1B18] hover:bg-[#B8924A] text-[#FAF8F5] hover:text-[#171411] text-xs font-semibold uppercase tracking-[0.2em] inline-flex items-center gap-2.5 transition-colors cursor-pointer disabled:opacity-50"
                        >
                          <span>{sending ? 'SUBMITTING ENQUIRY...' : 'REQUEST CONSULTATION'}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </section>
          </>
        ) : null}
      </main>

      <Footer />
    </div>
  );
}
