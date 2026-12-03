import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus,
  Edit3,
  Trash2,
  Eye,
  Globe,
  FileText,
  Lock,
  Loader2,
  X,
  Layers,
} from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import AdminPageHeader from '../../components/admin/AdminPageHeader';

export default function PageManager() {
  const { canEdit } = useAuth();
  const { showToast } = useToast();

  const [pages, setPages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [createOpen, setCreateOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const [form, setForm] = useState({
    title: '',
    slug: '',
    description: '',
    pageType: 'custom',
    status: 'draft',
    metaTitle: '',
    metaDescription: '',
  });

  const loadPages = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/admin/pages');
      setPages(data.data || []);
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to load pages', 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    loadPages();
  }, [loadPages]);

  const handleTitleChange = (val) => {
    const autoSlug = val
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-');
    setForm((prev) => ({ ...prev, title: val, slug: autoSlug }));
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.post('/admin/pages', {
        title: form.title,
        slug: form.slug,
        description: form.description,
        pageType: form.pageType,
        status: form.status,
        seo: {
          metaTitle: form.metaTitle || form.title,
          metaDescription: form.metaDescription || form.description,
        },
      });
      showToast('Page created successfully');
      setCreateOpen(false);
      setForm({
        title: '',
        slug: '',
        description: '',
        pageType: 'custom',
        status: 'draft',
        metaTitle: '',
        metaDescription: '',
      });
      loadPages();
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to create page', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublish = async (page) => {
    try {
      const { data } = await api.patch(`/admin/pages/${page._id}/toggle-publish`, { force: true });
      showToast(data.message);
      loadPages();
    } catch (err) {
      showToast(err.response?.data?.message || 'Unable to change status', 'error');
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setSaving(true);
    try {
      await api.delete(`/admin/pages/${deleteTarget._id}`);
      showToast('Page deleted');
      setDeleteTarget(null);
      loadPages();
    } catch (err) {
      showToast(err.response?.data?.message || 'Cannot delete page', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8">
      <AdminPageHeader
        eyebrow="Editorial Architecture"
        title="Pages & Section Layouts"
        description="Create pages, manage route slugs & SEO, toggle visibility, and arrange modular sections."
        actions={
          canEdit && (
            <button onClick={() => setCreateOpen(true)} className="admin-btn-primary">
              <Plus className="w-4 h-4" />
              <span>New Website Page</span>
            </button>
          )
        }
      />

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="aspect-[6/5] bg-white border border-[#1E1B18]/10 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {pages.map((p, idx) => {
            const publicUrl =
              p.slug === 'home'
                ? '/'
                : p.pageType === 'service_category'
                ? `/services/${p.slug}`
                : `/${p.slug}`;
            const pageNum = String(idx + 1).padStart(2, '0');
            return (
              <div
                key={p._id}
                className="admin-card admin-card-hover border-t-2 border-t-[#B8924A] p-6 flex flex-col justify-between min-h-[260px]"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 bg-[#EFE9E1] border border-[#B8924A]/35 flex items-center justify-center shrink-0">
                        <FileText className="w-4 h-4 text-[#B8924A]" />
                      </div>
                      <span className="font-heading text-base italic text-[#B8924A]">{pageNum}</span>
                      {p.isSystemPage && (
                        <span
                          title="Protected System Page"
                          className="admin-badge-neutral"
                        >
                          <Lock className="w-2.5 h-2.5" /> Core
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      disabled={!canEdit}
                      onClick={() => handleTogglePublish(p)}
                      className={`cursor-pointer ${
                        p.status === 'published' ? 'admin-badge-live' : 'admin-badge-draft'
                      }`}
                    >
                      {p.status}
                    </button>
                  </div>

                  <div className="space-y-2">
                    <h2 className="font-heading text-2xl font-normal text-[#1E1B18] leading-snug">
                      {p.title}
                    </h2>
                    <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-[#EFE9E1]/65 border border-[#1E1B18]/10 font-mono text-xs text-[#5C534A]">
                      {publicUrl}
                    </div>
                    {p.description && (
                      <p className="text-xs text-[#7A6F64] line-clamp-2 leading-relaxed pt-1">
                        {p.description}
                      </p>
                    )}
                  </div>
                </div>

                <div className="pt-4 mt-5 border-t border-[#1E1B18]/10 space-y-4">
                  <div className="flex items-center justify-between text-xs text-[#5C534A]">
                    <span className="inline-flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-[#B8924A]" />
                      <span>
                        <strong className="font-semibold text-[#1E1B18]">{p.visibleSectionCount}</strong> visible / {p.sectionCount} total sections
                      </span>
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <a
                        href={`/preview/${p.slug}`}
                        target="_blank"
                        rel="noreferrer"
                        title="Preview Page"
                        className="admin-btn-icon"
                      >
                        <Eye className="w-4 h-4" />
                      </a>
                      {p.status === 'published' && (
                        <a
                          href={publicUrl}
                          target="_blank"
                          rel="noreferrer"
                          title="Open Live URL"
                          className="admin-btn-icon"
                        >
                          <Globe className="w-4 h-4" />
                        </a>
                      )}
                      {canEdit && !p.isSystemPage && (
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(p)}
                          title="Delete Page"
                          className="admin-btn-danger"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>

                    <Link to={`/admin/pages/${p._id}`} className="admin-btn-primary py-2 px-3.5">
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit Sections</span>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Create Page Modal */}
      {createOpen && (
        <div className="admin-modal-backdrop">
          <div className="admin-modal-box max-w-lg">
            <div className="admin-modal-header">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#B8924A]">New Route</p>
                <h2 className="font-heading text-2xl font-normal text-[#1E1B18]">Create Website Page</h2>
              </div>
              <button
                onClick={() => setCreateOpen(false)}
                className="p-1.5 text-[#5C534A] hover:text-[#1E1B18] border border-transparent hover:border-[#1E1B18]/15"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleCreate} className="p-6 space-y-4">
              <div>
                <label className="admin-label">Page Title *</label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  placeholder="e.g. Sustainability & Craft"
                  className="admin-input"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="admin-label">URL Slug *</label>
                  <input
                    type="text"
                    required
                    value={form.slug}
                    onChange={(e) => setForm({ ...form, slug: e.target.value })}
                    placeholder="sustainability-craft"
                    className="admin-input font-mono"
                  />
                </div>
                <div>
                  <label className="admin-label">Initial Status</label>
                  <select
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                    className="admin-input"
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="admin-label">Description</label>
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="admin-input"
                />
              </div>
              <div>
                <label className="admin-label">SEO Meta Title</label>
                <input
                  type="text"
                  value={form.metaTitle}
                  onChange={(e) => setForm({ ...form, metaTitle: e.target.value })}
                  className="admin-input"
                />
              </div>
              <div>
                <label className="admin-label">SEO Meta Description</label>
                <textarea
                  rows={2}
                  value={form.metaDescription}
                  onChange={(e) => setForm({ ...form, metaDescription: e.target.value })}
                  className="admin-input"
                />
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-[#1E1B18]/10">
                <button type="button" onClick={() => setCreateOpen(false)} className="admin-btn-outline">
                  Cancel
                </button>
                <button type="submit" disabled={saving} className="admin-btn-primary">
                  {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>Create Page</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Page"
        message={`Are you sure you want to delete "${deleteTarget?.title}" and all of its sections? This action cannot be undone.`}
        confirmLabel="Delete Page"
        loading={saving}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
