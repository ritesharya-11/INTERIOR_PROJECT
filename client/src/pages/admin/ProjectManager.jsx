import { useEffect, useState, useCallback } from 'react';
import { Plus, Edit3, Trash2, X, Loader2, MapPin, Star } from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import ImagePicker from '../../components/common/ImagePicker';

const EMPTY_PROJECT = {
  title: '',
  slug: '',
  category: '',
  shortDescription: '',
  description: '',
  location: '',
  completionDate: '',
  clientName: '',
  areaSize: '',
  mainImage: '',
  gallery: [],
  materialsUsed: [],
  specifications: [],
  isFeatured: false,
  isPublished: true,
  seo: { metaTitle: '', metaDescription: '', ogImage: '' },
};

export default function ProjectManager() {
  const { canEdit } = useAuth();
  const { showToast } = useToast();

  const [projects, setProjects] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [modal, setModal] = useState(null);
  const [materialsText, setMaterialsText] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [pRes, cRes] = await Promise.all([
        api.get('/admin/projects'),
        api.get('/admin/categories'),
      ]);
      setProjects(pRes.data.data || []);
      setCategories(cRes.data.data || []);
    } catch {
      showToast('Failed to load projects', 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const openNew = () => {
    setMaterialsText('');
    setModal({ ...EMPTY_PROJECT, category: categories[0]?._id || '' });
  };

  const openEdit = (p) => {
    setMaterialsText((p.materialsUsed || []).join(', '));
    setModal({
      ...EMPTY_PROJECT,
      ...p,
      category: p.category?._id || p.category || '',
      seo: p.seo || { metaTitle: '', metaDescription: '', ogImage: '' },
    });
  };

  const saveProject = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...modal,
        materialsUsed: materialsText
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
      };
      if (modal._id) {
        await api.put(`/admin/projects/${modal._id}`, payload);
        showToast('Project updated');
      } else {
        await api.post('/admin/projects', payload);
        showToast('Project created');
      }
      setModal(null);
      loadAll();
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to save project', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setSaving(true);
    try {
      await api.delete(`/admin/projects/${deleteTarget._id}`);
      showToast('Project deleted');
      setDeleteTarget(null);
      loadAll();
    } catch {
      showToast('Failed to delete project', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-stone-900">Project Management</h1>
          <p className="text-sm text-stone-500">
            Projects automatically sync to their assigned Service Category (Home, Industrial, Commercial).
          </p>
        </div>
        {canEdit && (
          <button
            onClick={openNew}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1E1B18] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#B8924A] cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Project</span>
          </button>
        )}
      </div>

      {loading ? (
        <div className="h-64 bg-white rounded-xl animate-pulse border border-stone-200" />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p) => (
            <div key={p._id} className="bg-white rounded-xl border border-stone-200 overflow-hidden flex flex-col">
              <div className="aspect-[16/10] bg-stone-100 relative">
                {p.mainImage && <img src={p.mainImage} alt={p.title} className="w-full h-full object-cover" />}
                <div className="absolute top-3 left-3 flex gap-1.5">
                  {p.isFeatured && (
                    <span className="px-2 py-0.5 rounded-full bg-[#B8924A] text-white text-[10px] font-semibold flex items-center gap-1">
                      <Star className="w-2.5 h-2.5 fill-current" /> Featured
                    </span>
                  )}
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${p.isPublished ? 'bg-emerald-600 text-white' : 'bg-amber-500 text-white'}`}>
                    {p.isPublished ? 'Published' : 'Draft'}
                  </span>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-[#B8924A] font-semibold">
                    {p.category?.name}
                  </p>
                  <h3 className="font-semibold text-stone-900 mt-1">{p.title}</h3>
                  {p.location && (
                    <p className="text-xs text-stone-500 flex items-center gap-1 mt-1">
                      <MapPin className="w-3.5 h-3.5" /> {p.location}
                    </p>
                  )}
                </div>
                {canEdit && (
                  <div className="flex justify-end gap-2 pt-3 border-t border-stone-100">
                    <button
                      onClick={() => openEdit(p)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-stone-200 text-xs hover:bg-stone-50 cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" /> Edit
                    </button>
                    <button
                      onClick={() => setDeleteTarget(p)}
                      className="p-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {modal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl">
            <div className="px-6 py-4 border-b border-stone-200 flex items-center justify-between">
              <h2 className="text-lg font-semibold">{modal._id ? 'Edit Project' : 'New Project'}</h2>
              <button onClick={() => setModal(null)}><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={saveProject} className="flex-1 overflow-y-auto p-6 space-y-4 text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-stone-600 mb-1">Project Title *</label>
                  <input
                    required
                    value={modal.title}
                    onChange={(e) => {
                      const title = e.target.value;
                      const slug = modal._id
                        ? modal.slug
                        : title.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-');
                      setModal({ ...modal, title, slug });
                    }}
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-600 mb-1">Slug *</label>
                  <input
                    required
                    value={modal.slug}
                    onChange={(e) => setModal({ ...modal, slug: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-600 mb-1">Category *</label>
                  <select
                    required
                    value={modal.category}
                    onChange={(e) => setModal({ ...modal, category: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg"
                  >
                    {categories.map((c) => (
                      <option key={c._id} value={c._id}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-600 mb-1">Location</label>
                  <input
                    value={modal.location || ''}
                    onChange={(e) => setModal({ ...modal, location: e.target.value })}
                    placeholder="Gurugram, India"
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-600 mb-1">Completion Date</label>
                  <input
                    value={modal.completionDate || ''}
                    onChange={(e) => setModal({ ...modal, completionDate: e.target.value })}
                    placeholder="January 2026"
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-600 mb-1">Area Size</label>
                  <input
                    value={modal.areaSize || ''}
                    onChange={(e) => setModal({ ...modal, areaSize: e.target.value })}
                    placeholder="4,500 sq.ft"
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                </div>
              </div>

              <input
                placeholder="Short Summary"
                value={modal.shortDescription || ''}
                onChange={(e) => setModal({ ...modal, shortDescription: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />

              <textarea
                rows={3}
                placeholder="Full Case Study Description"
                value={modal.description || ''}
                onChange={(e) => setModal({ ...modal, description: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />

              <div>
                <label className="block text-xs font-medium text-stone-600 mb-1">Materials Used (comma-separated)</label>
                <input
                  value={materialsText}
                  onChange={(e) => setMaterialsText(e.target.value)}
                  placeholder="Honed Travertine, White Oak, PVD Champagne Brass"
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>

              <ImagePicker
                label="Main Project Image"
                value={modal.mainImage || ''}
                onChange={(url, pub) => setModal({ ...modal, mainImage: url, mainImagePublicId: pub })}
                folder="projects"
              />

              {/* Gallery images */}
              <div className="space-y-2 border-t pt-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-semibold uppercase text-stone-600">Project Gallery</span>
                  <button
                    type="button"
                    onClick={() => setModal({ ...modal, gallery: [...(modal.gallery || []), { url: '', caption: '' }] })}
                    className="text-xs text-[#B8924A] font-medium"
                  >
                    + Add Gallery Image
                  </button>
                </div>
                {(modal.gallery || []).map((g, i) => (
                  <div key={i} className="p-3 border rounded-lg bg-stone-50 space-y-2">
                    <div className="flex gap-2">
                      <input
                        value={g.caption || ''}
                        onChange={(e) => {
                          const next = [...modal.gallery];
                          next[i] = { ...next[i], caption: e.target.value };
                          setModal({ ...modal, gallery: next });
                        }}
                        placeholder="Caption"
                        className="flex-1 px-2 py-1 border rounded bg-white text-xs"
                      />
                      <button
                        type="button"
                        onClick={() => setModal({ ...modal, gallery: modal.gallery.filter((_, idx) => idx !== i) })}
                        className="text-red-500"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <ImagePicker
                      label=""
                      value={g.url || ''}
                      onChange={(url, pub) => {
                        const next = [...modal.gallery];
                        next[i] = { ...next[i], url, publicId: pub };
                        setModal({ ...modal, gallery: next });
                      }}
                      folder="projects"
                    />
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 border-t pt-3">
                <input
                  value={modal.seo?.metaTitle || ''}
                  onChange={(e) => setModal({ ...modal, seo: { ...modal.seo, metaTitle: e.target.value } })}
                  placeholder="SEO Meta Title"
                  className="px-3 py-2 border rounded-lg text-xs"
                />
                <input
                  value={modal.seo?.metaDescription || ''}
                  onChange={(e) => setModal({ ...modal, seo: { ...modal.seo, metaDescription: e.target.value } })}
                  placeholder="SEO Meta Description"
                  className="px-3 py-2 border rounded-lg text-xs"
                />
              </div>

              <div className="flex gap-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={modal.isPublished}
                    onChange={(e) => setModal({ ...modal, isPublished: e.target.checked })}
                    className="accent-[#B8924A]"
                  />
                  <span className="text-xs font-medium">Published</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={modal.isFeatured}
                    onChange={(e) => setModal({ ...modal, isFeatured: e.target.checked })}
                    className="accent-[#B8924A]"
                  />
                  <span className="text-xs font-medium">Featured Project</span>
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t">
                <button type="button" onClick={() => setModal(null)} className="px-4 py-2 border rounded-lg">Cancel</button>
                <button type="submit" disabled={saving} className="px-5 py-2 bg-[#1E1B18] text-white rounded-lg flex items-center gap-2">
                  {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>Save Project</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Project"
        message={`Delete "${deleteTarget?.title}"?`}
        confirmLabel="Delete"
        loading={saving}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
