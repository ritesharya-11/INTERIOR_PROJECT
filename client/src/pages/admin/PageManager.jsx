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
} from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import ConfirmDialog from '../../components/common/ConfirmDialog';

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
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-stone-900">Page Management</h1>
          <p className="text-sm text-stone-500">
            Create pages, manage URLs & SEO, publish/unpublish, and organize drag-and-drop sections.
          </p>
        </div>
        {canEdit && (
          <button
            onClick={() => setCreateOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1E1B18] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#B8924A] transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>New Website Page</span>
          </button>
        )}
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-20 bg-white rounded-xl animate-pulse border border-stone-200" />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-stone-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-stone-50 border-b border-stone-200 text-[11px] uppercase tracking-wider text-stone-500">
                <tr>
                  <th className="py-3.5 px-5">Page Title</th>
                  <th className="py-3.5 px-5">URL / Slug</th>
                  <th className="py-3.5 px-5">Sections</th>
                  <th className="py-3.5 px-5">Status</th>
                  <th className="py-3.5 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {pages.map((p) => {
                  const publicUrl = p.slug === 'home' ? '/' : p.pageType === 'service_category' ? `/services/${p.slug}` : `/${p.slug}`;
                  return (
                    <tr key={p._id} className="hover:bg-stone-50/70">
                      <td className="py-4 px-5">
                        <div className="flex items-center gap-2.5">
                          <FileText className="w-4 h-4 text-[#B8924A]" />
                          <div>
                            <p className="font-medium text-stone-900 flex items-center gap-2">
                              {p.title}
                              {p.isSystemPage && (
                                <span
                                  title="Protected System Page"
                                  className="inline-flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded bg-stone-100 text-stone-600"
                                >
                                  <Lock className="w-2.5 h-2.5" /> Core
                                </span>
                              )}
                            </p>
                            <p className="text-xs text-stone-500 line-clamp-1">{p.description}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-5 font-mono text-xs text-stone-600">{publicUrl}</td>
                      <td className="py-4 px-5 text-xs text-stone-600">
                        {p.visibleSectionCount} visible / {p.sectionCount} total
                      </td>
                      <td className="py-4 px-5">
                        <button
                          type="button"
                          disabled={!canEdit}
                          onClick={() => handleTogglePublish(p)}
                          className={`px-2.5 py-1 rounded-full text-[11px] font-medium uppercase tracking-wider cursor-pointer ${
                            p.status === 'published'
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : 'bg-amber-50 text-amber-700 border border-amber-200'
                          }`}
                        >
                          {p.status}
                        </button>
                      </td>
                      <td className="py-4 px-5">
                        <div className="flex items-center justify-end gap-2">
                          <a
                            href={`/preview/${p.slug}`}
                            target="_blank"
                            rel="noreferrer"
                            title="Preview Page"
                            className="p-2 rounded-lg border border-stone-200 text-stone-600 hover:bg-stone-100"
                          >
                            <Eye className="w-4 h-4" />
                          </a>
                          {p.status === 'published' && (
                            <a
                              href={publicUrl}
                              target="_blank"
                              rel="noreferrer"
                              title="Open Live URL"
                              className="p-2 rounded-lg border border-stone-200 text-stone-600 hover:bg-stone-100"
                            >
                              <Globe className="w-4 h-4" />
                            </a>
                          )}
                          <Link
                            to={`/admin/pages/${p._id}`}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1E1B18] text-white text-xs font-medium hover:bg-[#B8924A] transition-colors"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>Edit Sections</span>
                          </Link>
                          {canEdit && !p.isSystemPage && (
                            <button
                              type="button"
                              onClick={() => setDeleteTarget(p)}
                              className="p-2 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Create Page Modal */}
      {createOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-xl max-w-lg w-full p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Create New Website Page</h2>
              <button onClick={() => setCreateOpen(false)} className="text-stone-400 hover:text-stone-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-stone-600 mb-1">Page Title *</label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  placeholder="e.g. Sustainability & Craft"
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-stone-600 mb-1">URL Slug *</label>
                  <input
                    type="text"
                    required
                    value={form.slug}
                    onChange={(e) => setForm({ ...form, slug: e.target.value })}
                    placeholder="sustainability-craft"
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg text-sm font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-600 mb-1">Initial Status</label>
                  <select
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg text-sm"
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-stone-600 mb-1">Description</label>
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-stone-600 mb-1">SEO Meta Title</label>
                <input
                  type="text"
                  value={form.metaTitle}
                  onChange={(e) => setForm({ ...form, metaTitle: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-stone-600 mb-1">SEO Meta Description</label>
                <textarea
                  rows={2}
                  value={form.metaDescription}
                  onChange={(e) => setForm({ ...form, metaDescription: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg text-sm"
                />
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setCreateOpen(false)}
                  className="px-4 py-2 text-sm border border-stone-300 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-4 py-2 text-sm bg-[#1E1B18] text-white rounded-lg flex items-center gap-2"
                >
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
