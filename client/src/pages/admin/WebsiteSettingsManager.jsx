import { useEffect, useState, useCallback } from 'react';
import { Save, Loader2, Trash2 } from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useSite } from '../../context/SiteContext';
import { useToast } from '../../context/ToastContext';
import ImagePicker from '../../components/common/ImagePicker';
import AdminPageHeader from '../../components/admin/AdminPageHeader';

export default function WebsiteSettingsManager() {
  const { canEdit } = useAuth();
  const { refreshSite } = useSite();
  const { showToast } = useToast();

  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/admin/settings');
      setForm(data.data);
    } catch {
      showToast('Failed to load settings', 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    load();
  }, [load]);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const { data } = await api.put('/admin/settings', form);
      setForm(data.data);
      await refreshSite();
      showToast('Global website settings updated');
    } catch (err) {
      showToast(err.response?.data?.message || 'Save failed', 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading || !form) {
    return <div className="h-64 bg-white border border-[#1E1B18]/10 animate-pulse" />;
  }

  const contact = form.contactInfo || {};
  const socials = form.socialLinks || {};
  const headerCta = form.headerCta || {};
  const defaultSeo = form.defaultSeo || {};

  const setContact = (key, val) =>
    setForm({ ...form, contactInfo: { ...contact, [key]: val } });

  return (
    <form onSubmit={handleSave} className="space-y-7">
      <AdminPageHeader
        eyebrow="System Identity"
        title="Global Website Settings"
        description="Control brand wordmarks, favicons, design tokens, typography pairings, contact details & fallback SEO."
        actions={
          canEdit && (
            <button type="submit" disabled={saving} className="admin-btn-primary">
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              <span>Save Global Settings</span>
            </button>
          )
        }
      />

      {/* Brand Identity & Logos */}
      <div className="admin-card border-t-2 border-t-[#B8924A] p-6 space-y-5">
        <div className="border-b border-[#1E1B18]/10 pb-3">
          <p className="text-[10px] uppercase tracking-[0.22em] text-[#B8924A]">01 · Identity</p>
          <h2 className="font-heading text-2xl font-normal text-[#1E1B18]">Brand Identity & Marks</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <label className="admin-label">Brand Name *</label>
            <input
              required
              value={form.brandName || ''}
              onChange={(e) => setForm({ ...form, brandName: e.target.value })}
              className="admin-input"
            />
          </div>
          <div>
            <label className="admin-label">Tagline</label>
            <input
              value={form.tagline || ''}
              onChange={(e) => setForm({ ...form, tagline: e.target.value })}
              className="admin-input"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          <ImagePicker
            label="Header / Footer Logo Lockup"
            value={form.logo || ''}
            onChange={(url) => setForm({ ...form, logo: url })}
            folder="brand"
          />
          <ImagePicker
            label="Full Brand Card Logo"
            value={form.logoFull || ''}
            onChange={(url) => setForm({ ...form, logoFull: url })}
            folder="brand"
          />
          <ImagePicker
            label="Browser Favicon"
            value={form.favicon || ''}
            onChange={(url) => setForm({ ...form, favicon: url })}
            folder="brand"
          />
        </div>
      </div>

      {/* Theme Colors & Typography */}
      <div className="admin-card border-t-2 border-t-[#B8924A] p-6 space-y-5">
        <div className="border-b border-[#1E1B18]/10 pb-3">
          <p className="text-[10px] uppercase tracking-[0.22em] text-[#B8924A]">02 · Visual Tokens</p>
          <h2 className="font-heading text-2xl font-normal text-[#1E1B18]">Theme Palette & Typography</h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-xs">
          {[
            ['primaryColor', 'Primary Color'],
            ['secondaryColor', 'Secondary Gold'],
            ['accentColor', 'Accent Color'],
            ['backgroundColor', 'Page Background'],
            ['surfaceColor', 'Warm Surface'],
            ['textColor', 'Text Color'],
          ].map(([key, label]) => (
            <div key={key} className="space-y-1.5">
              <label className="admin-label mb-1">{label}</label>
              <div className="flex items-center gap-2 border border-[#1E1B18]/20 bg-[#FAF8F5] p-1.5">
                <input
                  type="color"
                  value={form[key] || '#1E1B18'}
                  onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                  className="w-8 h-8 cursor-pointer border-0 bg-transparent"
                />
                <input
                  type="text"
                  value={form[key] || ''}
                  onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                  className="w-full font-mono text-[11px] bg-transparent border-0 focus:outline-none"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm pt-2">
          <div>
            <label className="admin-label">Heading Font</label>
            <select
              value={form.headingFont || 'Cormorant Garamond'}
              onChange={(e) => setForm({ ...form, headingFont: e.target.value })}
              className="admin-input"
            >
              <option value="Cormorant Garamond">Cormorant Garamond (Luxury Editorial)</option>
              <option value="Playfair Display">Playfair Display (Classic Serif)</option>
              <option value="Plus Jakarta Sans">Plus Jakarta Sans (Modern)</option>
            </select>
          </div>
          <div>
            <label className="admin-label">Italic Accent Font</label>
            <select
              value={form.accentFont || 'Playfair Display'}
              onChange={(e) => setForm({ ...form, accentFont: e.target.value })}
              className="admin-input"
            >
              <option value="Playfair Display">Playfair Display Italic</option>
              <option value="Cormorant Garamond">Cormorant Garamond Italic</option>
            </select>
          </div>
          <div>
            <label className="admin-label">Body Font</label>
            <select
              value={form.bodyFont || 'Plus Jakarta Sans'}
              onChange={(e) => setForm({ ...form, bodyFont: e.target.value })}
              className="admin-input"
            >
              <option value="Plus Jakarta Sans">Plus Jakarta Sans</option>
              <option value="Inter">Inter</option>
              <option value="DM Sans">DM Sans</option>
            </select>
          </div>
        </div>
      </div>

      {/* Header CTA & Footer Settings */}
      <div className="admin-card border-t-2 border-t-[#B8924A] p-6 space-y-5 text-sm">
        <div className="border-b border-[#1E1B18]/10 pb-3">
          <p className="text-[10px] uppercase tracking-[0.22em] text-[#B8924A]">03 · Frame & Footer</p>
          <h2 className="font-heading text-2xl font-normal text-[#1E1B18]">Header CTA & Footer</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
          <div>
            <label className="admin-label">Header CTA Label</label>
            <input
              value={headerCta.label || ''}
              onChange={(e) => setForm({ ...form, headerCta: { ...headerCta, label: e.target.value } })}
              className="admin-input"
            />
          </div>
          <div>
            <label className="admin-label">Header CTA Link</label>
            <input
              value={headerCta.url || ''}
              onChange={(e) => setForm({ ...form, headerCta: { ...headerCta, url: e.target.value } })}
              className="admin-input font-mono"
            />
          </div>
          <label className="flex items-center gap-2 pb-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={headerCta.isVisible !== false}
              onChange={(e) => setForm({ ...form, headerCta: { ...headerCta, isVisible: e.target.checked } })}
              className="accent-[#B8924A]"
            />
            <span className="text-xs font-medium">Show Header CTA</span>
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="admin-label">Footer Description</label>
            <textarea
              rows={3}
              value={form.footerDescription || ''}
              onChange={(e) => setForm({ ...form, footerDescription: e.target.value })}
              className="admin-input"
            />
          </div>
          <div className="space-y-3">
            <div>
              <label className="admin-label">Copyright Text</label>
              <input
                value={form.copyrightText || ''}
                onChange={(e) => setForm({ ...form, copyrightText: e.target.value })}
                className="admin-input"
              />
            </div>
            <div>
              <label className="admin-label">Footer Marquee Text</label>
              <input
                value={form.marqueeText || ''}
                onChange={(e) => setForm({ ...form, marqueeText: e.target.value })}
                className="admin-input"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Contact Information */}
      <div className="admin-card border-t-2 border-t-[#B8924A] p-6 space-y-5 text-sm">
        <div className="border-b border-[#1E1B18]/10 pb-3">
          <p className="text-[10px] uppercase tracking-[0.22em] text-[#B8924A]">04 · Studio Desk</p>
          <h2 className="font-heading text-2xl font-normal text-[#1E1B18]">Contact Information & Map</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="admin-label">Legal / Company Name</label>
            <input
              value={contact.companyName || ''}
              onChange={(e) => setContact('companyName', e.target.value)}
              className="admin-input"
            />
          </div>
          <div>
            <label className="admin-label">WhatsApp Number</label>
            <input
              value={contact.whatsappNumber || ''}
              onChange={(e) => setContact('whatsappNumber', e.target.value)}
              className="admin-input"
            />
          </div>
          <div>
            <label className="admin-label">Business Hours</label>
            <input
              value={contact.businessHours || ''}
              onChange={(e) => setContact('businessHours', e.target.value)}
              className="admin-input"
            />
          </div>
        </div>

        <div className="space-y-2.5 pt-2">
          <div className="flex justify-between items-center">
            <span className="admin-label mb-0">Office Addresses</span>
            <button
              type="button"
              onClick={() =>
                setContact('addresses', [...(contact.addresses || []), { label: '', line1: '', line2: '', city: '' }])
              }
              className="text-xs text-[#B8924A] font-semibold uppercase tracking-[0.14em]"
            >
              + Add Address
            </button>
          </div>
          {(contact.addresses || []).map((a, i) => (
            <div key={i} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
              <input
                value={a.label || ''}
                onChange={(e) => {
                  const next = [...contact.addresses];
                  next[i] = { ...next[i], label: e.target.value };
                  setContact('addresses', next);
                }}
                placeholder="Label"
                className="sm:col-span-2 px-3 py-2 border text-xs"
              />
              <input
                value={a.line1 || ''}
                onChange={(e) => {
                  const next = [...contact.addresses];
                  next[i] = { ...next[i], line1: e.target.value };
                  setContact('addresses', next);
                }}
                placeholder="Address Line 1"
                className="sm:col-span-4 px-3 py-2 border text-xs"
              />
              <input
                value={a.line2 || ''}
                onChange={(e) => {
                  const next = [...contact.addresses];
                  next[i] = { ...next[i], line2: e.target.value };
                  setContact('addresses', next);
                }}
                placeholder="Line 2"
                className="sm:col-span-2 px-3 py-2 border text-xs"
              />
              <input
                value={a.city || ''}
                onChange={(e) => {
                  const next = [...contact.addresses];
                  next[i] = { ...next[i], city: e.target.value };
                  setContact('addresses', next);
                }}
                placeholder="City & PIN"
                className="sm:col-span-3 px-3 py-2 border text-xs"
              />
              <button
                type="button"
                onClick={() => setContact('addresses', contact.addresses.filter((_, idx) => idx !== i))}
                className="admin-btn-danger justify-self-end"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          <div className="space-y-2.5">
            <div className="flex justify-between items-center">
              <span className="admin-label mb-0">Phone Numbers</span>
              <button
                type="button"
                onClick={() => setContact('phones', [...(contact.phones || []), { label: '', number: '' }])}
                className="text-xs text-[#B8924A] font-semibold uppercase tracking-[0.14em]"
              >
                + Add Phone
              </button>
            </div>
            {(contact.phones || []).map((p, i) => (
              <div key={i} className="flex gap-2">
                <input
                  value={p.label || ''}
                  onChange={(e) => {
                    const next = [...contact.phones];
                    next[i] = { ...next[i], label: e.target.value };
                    setContact('phones', next);
                  }}
                  placeholder="Label"
                  className="w-1/3 px-3 py-2 border text-xs"
                />
                <input
                  value={p.number || ''}
                  onChange={(e) => {
                    const next = [...contact.phones];
                    next[i] = { ...next[i], number: e.target.value };
                    setContact('phones', next);
                  }}
                  placeholder="+91 ..."
                  className="flex-1 px-3 py-2 border text-xs"
                />
                <button
                  type="button"
                  onClick={() => setContact('phones', contact.phones.filter((_, idx) => idx !== i))}
                  className="admin-btn-danger"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>

          <div className="space-y-2.5">
            <div className="flex justify-between items-center">
              <span className="admin-label mb-0">Email Addresses</span>
              <button
                type="button"
                onClick={() => setContact('emails', [...(contact.emails || []), { label: '', email: '' }])}
                className="text-xs text-[#B8924A] font-semibold uppercase tracking-[0.14em]"
              >
                + Add Email
              </button>
            </div>
            {(contact.emails || []).map((em, i) => (
              <div key={i} className="flex gap-2">
                <input
                  value={em.label || ''}
                  onChange={(e) => {
                    const next = [...contact.emails];
                    next[i] = { ...next[i], label: e.target.value };
                    setContact('emails', next);
                  }}
                  placeholder="Label"
                  className="w-1/3 px-3 py-2 border text-xs"
                />
                <input
                  value={em.email || ''}
                  onChange={(e) => {
                    const next = [...contact.emails];
                    next[i] = { ...next[i], email: e.target.value };
                    setContact('emails', next);
                  }}
                  placeholder="hello@..."
                  className="flex-1 px-3 py-2 border text-xs"
                />
                <button
                  type="button"
                  onClick={() => setContact('emails', contact.emails.filter((_, idx) => idx !== i))}
                  className="admin-btn-danger"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div>
          <label className="admin-label">Google Maps Embed URL</label>
          <input
            value={contact.googleMapsEmbedUrl || ''}
            onChange={(e) => setContact('googleMapsEmbedUrl', e.target.value)}
            className="admin-input font-mono text-xs"
          />
        </div>
      </div>

      {/* Social Links & Default SEO */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="admin-card border-t-2 border-t-[#B8924A] p-6 space-y-3.5 text-sm">
          <div className="border-b border-[#1E1B18]/10 pb-3">
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#B8924A]">05 · Channels</p>
            <h2 className="font-heading text-2xl font-normal text-[#1E1B18]">Social Media Links</h2>
          </div>
          {['instagram', 'facebook', 'linkedin', 'pinterest', 'youtube', 'behance'].map((net) => (
            <div key={net} className="grid grid-cols-12 items-center gap-2">
              <label className="col-span-3 text-xs capitalize text-[#5C534A] font-medium">{net}</label>
              <input
                value={socials[net] || ''}
                onChange={(e) => setForm({ ...form, socialLinks: { ...socials, [net]: e.target.value } })}
                className="col-span-9 px-3 py-2 border text-xs"
              />
            </div>
          ))}
        </div>

        <div className="admin-card border-t-2 border-t-[#B8924A] p-6 space-y-3.5 text-sm">
          <div className="border-b border-[#1E1B18]/10 pb-3">
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#B8924A]">06 · Discoverability</p>
            <h2 className="font-heading text-2xl font-normal text-[#1E1B18]">Default Fallback SEO</h2>
          </div>
          <div>
            <label className="admin-label">Default Meta Title</label>
            <input
              value={defaultSeo.metaTitle || ''}
              onChange={(e) => setForm({ ...form, defaultSeo: { ...defaultSeo, metaTitle: e.target.value } })}
              className="admin-input text-xs"
            />
          </div>
          <div>
            <label className="admin-label">Default Meta Description</label>
            <textarea
              rows={3}
              value={defaultSeo.metaDescription || ''}
              onChange={(e) =>
                setForm({ ...form, defaultSeo: { ...defaultSeo, metaDescription: e.target.value } })
              }
              className="admin-input text-xs"
            />
          </div>
          <div>
            <label className="admin-label">Default Meta Keywords</label>
            <input
              value={defaultSeo.metaKeywords || ''}
              onChange={(e) =>
                setForm({ ...form, defaultSeo: { ...defaultSeo, metaKeywords: e.target.value } })
              }
              className="admin-input text-xs"
            />
          </div>
        </div>
      </div>
    </form>
  );
}
