import { useEffect, useState, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, CheckCircle2, MapPin } from 'lucide-react';
import api from '../../services/api';
import Header from '../../components/common/Header';
import Footer from '../../components/common/Footer';
import DynamicMeta from '../../components/common/DynamicMeta';
import { LoadingState, ErrorState } from '../../components/common/LoadingState';

export default function ServiceDetailPage() {
  const { categorySlug, serviceSlug } = useParams();
  const [service, setService] = useState(null);
  const [projects, setProjects] = useState([]);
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

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await api.get(`/public/services/${encodeURIComponent(serviceSlug)}`);
      setService(data.data.service);
      const explicit = data.data.service.relatedProjects || [];
      const catProjects = data.data.categoryProjects || [];
      const merged = [...explicit];
      for (const cp of catProjects) {
        if (!merged.some((m) => m._id === cp._id)) merged.push(cp);
      }
      setProjects(merged);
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

  const handleEnquiry = async (e) => {
    e.preventDefault();
    if (!service) return;
    setSending(true);
    try {
      await api.post('/public/enquiries', {
        ...enquiry,
        serviceCategory: service.category?._id,
        service: service._id,
        projectType: service.category?.name,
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
    } catch {
      // handled cleanly
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-bg)] text-[var(--color-text)]">
      {service && (
        <DynamicMeta
          seo={service.seo}
          fallbackTitle={service.title}
        />
      )}
      <Header />

      <main className="flex-1 pt-24">
        {loading ? (
          <LoadingState />
        ) : error ? (
          <ErrorState message={error} onRetry={load} />
        ) : service ? (
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-12 space-y-20">
            <div>
              <Link
                to={`/services/${service.category?.slug || categorySlug}`}
                className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] opacity-65 hover:opacity-100 mb-8"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to {service.category?.name || 'Services'}</span>
              </Link>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                <div className="lg:col-span-6 space-y-5">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-secondary)]">
                    {service.category?.name}
                  </p>
                  <h1 className="font-heading text-4xl sm:text-6xl uppercase leading-tight">
                    {service.title}
                  </h1>
                  <p className="text-base leading-relaxed opacity-80">{service.description}</p>

                  {(service.timeline || service.priceIndicator) && (
                    <div className="flex flex-wrap gap-8 pt-4 border-t border-black/10 text-xs uppercase tracking-[0.16em]">
                      {service.timeline && (
                        <div>
                          <span className="block text-[10px] opacity-50 mb-1">Timeline</span>
                          <span>{service.timeline}</span>
                        </div>
                      )}
                      {service.priceIndicator && (
                        <div>
                          <span className="block text-[10px] opacity-50 mb-1">Engagement</span>
                          <span>{service.priceIndicator}</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="lg:col-span-6 aspect-[4/3] overflow-hidden bg-black/5">
                  {service.mainImage && (
                    <img
                      src={service.mainImage}
                      alt={service.title}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Features, Materials & Specifications */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 border-t border-black/10 pt-14">
              {service.features?.length > 0 && (
                <div className="lg:col-span-5 space-y-5">
                  <h2 className="font-heading text-3xl uppercase">Key Capabilities</h2>
                  <div className="space-y-4">
                    {service.features.map((f, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <Check className="w-4 h-4 text-[var(--color-secondary)] mt-1 shrink-0" />
                        <div>
                          <p className="text-sm font-medium">{f.title}</p>
                          {f.description && <p className="text-xs opacity-70 mt-0.5">{f.description}</p>}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {service.specifications?.length > 0 && (
                <div className="lg:col-span-4 space-y-5">
                  <h2 className="font-heading text-3xl uppercase">Specifications</h2>
                  <dl className="divide-y divide-black/10 border-y border-black/10">
                    {service.specifications.map((sp, i) => (
                      <div key={i} className="py-3 flex justify-between gap-4 text-xs">
                        <dt className="uppercase tracking-[0.14em] opacity-60">{sp.label}</dt>
                        <dd className="font-medium text-right">{sp.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              {service.materials?.length > 0 && (
                <div className="lg:col-span-3 space-y-5">
                  <h2 className="font-heading text-3xl uppercase">Materials</h2>
                  <div className="space-y-3">
                    {service.materials.map((m, i) => (
                      <div key={i} className="p-4 bg-[var(--color-surface)] border border-black/10">
                        <p className="text-xs font-semibold uppercase tracking-[0.14em]">{m.name}</p>
                        {m.description && <p className="text-xs opacity-70 mt-1">{m.description}</p>}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Service Gallery */}
            {service.imageGallery?.length > 0 && (
              <div className="space-y-6 border-t border-black/10 pt-14">
                <h2 className="font-heading text-3xl uppercase">Visual Studies</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {service.imageGallery.map((img, i) => (
                    <div key={i} className="space-y-2">
                      <div className="aspect-[4/3] overflow-hidden bg-black/5">
                        <img src={img.url} alt={img.caption || service.title} className="w-full h-full object-cover" />
                      </div>
                      {img.caption && <p className="text-xs opacity-65">{img.caption}</p>}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Related Projects */}
            {projects.length > 0 && (
              <div className="space-y-8 border-t border-black/10 pt-14">
                <h2 className="font-heading text-3xl uppercase">Related Projects</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {projects.map((p) => (
                    <Link
                      key={p._id}
                      to={`/projects/${p.slug}`}
                      className="group border border-black/10 bg-white/80"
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
                        <h3 className="font-heading text-2xl">{p.title}</h3>
                        {p.location && (
                          <p className="text-xs opacity-60 flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5" />
                            {p.location}
                          </p>
                        )}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Service Specific Enquiry Form */}
            <div className="border-t border-black/15 pt-14 grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-5 space-y-4">
                <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-secondary)]">
                  COMMISSION ENQUIRY
                </p>
                <h2 className="font-heading text-4xl uppercase">
                  INQUIRE ABOUT {service.title}
                </h2>
                <p className="text-sm opacity-75">
                  Share your approximate area, location, and timeline to schedule a tailored consultation.
                </p>
              </div>
              <div className="lg:col-span-7">
                {sent ? (
                  <div className="p-8 border border-[var(--color-secondary)]/40 bg-white/80 space-y-3">
                    <CheckCircle2 className="w-7 h-7 text-[var(--color-secondary)]" />
                    <h3 className="font-heading text-2xl">Enquiry Submitted</h3>
                    <p className="text-sm opacity-75">
                      Our specialist team has received your {service.title} enquiry.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleEnquiry} className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <input
                      type="text"
                      required
                      placeholder="Full Name *"
                      value={enquiry.name}
                      onChange={(e) => setEnquiry({ ...enquiry, name: e.target.value })}
                      className="bg-transparent border-b border-black/25 py-3 text-sm focus:outline-none focus:border-[var(--color-secondary)]"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Email *"
                      value={enquiry.email}
                      onChange={(e) => setEnquiry({ ...enquiry, email: e.target.value })}
                      className="bg-transparent border-b border-black/25 py-3 text-sm focus:outline-none focus:border-[var(--color-secondary)]"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="Phone *"
                      value={enquiry.phone}
                      onChange={(e) => setEnquiry({ ...enquiry, phone: e.target.value })}
                      className="bg-transparent border-b border-black/25 py-3 text-sm focus:outline-none focus:border-[var(--color-secondary)]"
                    />
                    <input
                      type="text"
                      placeholder="Project Location"
                      value={enquiry.location}
                      onChange={(e) => setEnquiry({ ...enquiry, location: e.target.value })}
                      className="bg-transparent border-b border-black/25 py-3 text-sm focus:outline-none focus:border-[var(--color-secondary)]"
                    />
                    <input
                      type="text"
                      placeholder="Area (sq.ft)"
                      value={enquiry.propertySize}
                      onChange={(e) => setEnquiry({ ...enquiry, propertySize: e.target.value })}
                      className="bg-transparent border-b border-black/25 py-3 text-sm focus:outline-none focus:border-[var(--color-secondary)]"
                    />
                    <input
                      type="text"
                      placeholder="Target Budget"
                      value={enquiry.budgetRange}
                      onChange={(e) => setEnquiry({ ...enquiry, budgetRange: e.target.value })}
                      className="bg-transparent border-b border-black/25 py-3 text-sm focus:outline-none focus:border-[var(--color-secondary)]"
                    />
                    <textarea
                      rows={3}
                      placeholder="Project brief or specific requirements"
                      value={enquiry.message}
                      onChange={(e) => setEnquiry({ ...enquiry, message: e.target.value })}
                      className="sm:col-span-2 bg-transparent border-b border-black/25 py-3 text-sm focus:outline-none focus:border-[var(--color-secondary)] resize-none"
                    />
                    <div className="sm:col-span-2">
                      <button
                        type="submit"
                        disabled={sending}
                        className="editorial-link cursor-pointer"
                      >
                        <span>{sending ? 'SUBMITTING...' : 'SUBMIT ENQUIRY'}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        ) : null}
      </main>

      <Footer />
    </div>
  );
}
