import { useEffect, useState, useCallback } from 'react';
import { Plus, Edit3, Trash2, X, Loader2, MapPin, Star } from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import ImagePicker from '../../components/common/ImagePicker';
import AdminPageHeader from '../../components/admin/AdminPageHeader';

const EMPTY_PROJECT = {
  title: '',
  slug: '',
  category: '',
  shortDescription: '',
  description: '',
  location: '',
  completionDate: '',
  status: 'completed',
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
  const [statusFilter, setStatusFilter] = useState('all');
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
      status: p.status || 'completed',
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
    <div className="space-y-7">
      <AdminPageHeader
        eyebrow="Portfolio Case Studies"
        title="Projects"
        description="Commissioned spaces synchronized directly with Home, Industrial, and Commercial service showcases."
        actions={
          canEdit && (
            <button onClick={openNew} className="admin-btn-primary">
              <Plus className="w-4 h-4" />
              <span>Add Project</span>
            </button>
          )
        }
      />

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="aspect-square bg-white border border-[#1E1B18]/10 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: `All (${projects.length})` },
              {
                id: 'ongoing',
                label: `Ongoing (${projects.filter((p) => p.status === 'ongoing').length})`,
              },
              {
                id: 'completed',
                label: `Completed (${projects.filter((p) => p.status !== 'ongoing').length})`,
              },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStatusFilter(tab.id)}
                className={`px-3.5 py-1.5 text-[11px] uppercase tracking-[0.16em] border transition-colors ${
                  statusFilter === tab.id
                    ? 'bg-[#1E1B18] text-[#FAF8F5] border-[#1E1B18]'
                    : 'bg-white text-[#1E1B18] border-[#1E1B18]/15 hover:border-[#B8924A]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects
              .filter((p) => {
                if (statusFilter === 'ongoing') return p.status === 'ongoing';
                if (statusFilter === 'completed') return p.status !== 'ongoing';
                return true;
              })
              .map((p) => (
                <div key={p._id} className="admin-card admin-card-hover flex flex-col">
                  <div className="aspect-square bg-[#EFE9E1] relative overflow-hidden border-b border-[#1E1B18]/10">
                    {p.mainImage && <img src={p.mainImage} alt={p.title} className="w-full h-full object-cover" />}
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      {p.isFeatured && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#B8924A] text-[#171411] text-[10px] font-semibold uppercase tracking-[0.16em]">
                          <Star className="w-2.5 h-2.5 fill-current" /> Featured
                        </span>
                      )}
                      <span
                        className={`px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] ${
                          p.status === 'ongoing'
                            ? 'bg-amber-950/90 text-[#E7C882] border border-[#C9A45C]/40'
                            : 'bg-[#1E1B18]/85 text-[#FAF8F5]'
                        }`}
                      >
                        {p.status === 'ongoing' ? 'Ongoing' : 'Completed'}
                      </span>
                      <span className={p.isPublished ? 'admin-badge-live' : 'admin-badge-draft'}>
                        {p.isPublished ? 'Published' : 'Draft'}
                      </span>
                    </div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.22em] text-[#B8924A] font-semibold">
                        {p.category?.name}
                      </p>
                      <h3 className="font-heading text-2xl font-normal text-[#1E1B18] mt-1 leading-snug">
                        {p.title}
                      </h3>
                      {p.location && (
                        <p className="text-xs text-[#7A6F64] flex items-center gap-1.5 mt-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#B8924A]" /> {p.location}
                        </p>
                      )}
                    </div>
                    {canEdit && (
                      <div className="flex justify-end gap-2 pt-3 border-t border-[#1E1B18]/10">
                        <button onClick={() => openEdit(p)} className="admin-btn-outline py-1.5 px-3">
                          <Edit3 className="w-3.5 h-3.5 text-[#B8924A]" /> Edit
                        </button>
                        <button onClick={() => setDeleteTarget(p)} className="admin-btn-danger">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {modal && (
        <div className="admin-modal-backdrop">
          <div className="admin-modal-box max-w-3xl max-h-[90vh]">
            <div className="admin-modal-header">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#B8924A]">Case Study</p>
                <h2 className="font-heading text-2xl font-normal text-[#1E1B18]">
                  {modal._id ? 'Edit Project' : 'New Project'}
                </h2>
              </div>
              <button onClick={() => setModal(null)} className="p-1.5 text-[#5C534A] hover:text-[#1E1B18]">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={saveProject} className="flex-1 overflow-y-auto p-6 space-y-4 text-sm bg-white">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="admin-label">Project Title *</label>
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
                    className="admin-input"
                  />
                </div>
                <div>
                  <label className="admin-label">Slug *</label>
                  <input
                    required
                    value={modal.slug}
                    onChange={(e) => setModal({ ...modal, slug: e.target.value })}
                    className="admin-input font-mono"
                  />
                </div>
                <div>
                  <label className="admin-label">Category *</label>
                  <select
                    required
                    value={modal.category}
                    onChange={(e) => setModal({ ...modal, category: e.target.value })}
                    className="admin-input"
                  >
                    {categories.map((c) => (
                      <option key={c._id} value={c._id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="admin-label">Location</label>
                  <input
                    value={modal.location || ''}
                    onChange={(e) => setModal({ ...modal, location: e.target.value })}
                    placeholder="Gurugram, India"
                    className="admin-input"
                  />
                </div>
                <div>
                  <label className="admin-label">Project Status *</label>
                  <select
                    required
                    value={modal.status || 'completed'}
                    onChange={(e) => setModal({ ...modal, status: e.target.value })}
                    className="admin-input"
                  >
                    <option value="completed">Completed Project</option>
                    <option value="ongoing">Ongoing Project</option>
                  </select>
                </div>
                <div>
                  <label className="admin-label">
                    {modal.status === 'ongoing' ? 'Expected Completion' : 'Completion Date'}
                  </label>
                  <input
                    value={modal.completionDate || ''}
                    onChange={(e) => setModal({ ...modal, completionDate: e.target.value })}
                    placeholder={modal.status === 'ongoing' ? 'Q2 2027 (In Execution)' : 'January 2026'}
                    className="admin-input"
                  />
                </div>
                <div>
                  <label className="admin-label">Area Size</label>
                  <input
                    value={modal.areaSize || ''}
                    onChange={(e) => setModal({ ...modal, areaSize: e.target.value })}
                    placeholder="4,500 sq.ft"
                    className="admin-input"
                  />
                </div>
              </div>

              <input
                placeholder="Short Summary"
                value={modal.shortDescription || ''}
                onChange={(e) => setModal({ ...modal, shortDescription: e.target.value })}
                className="admin-input"
              />

              <textarea
                rows={3}
                placeholder="Full Case Study Description"
                value={modal.description || ''}
                onChange={(e) => setModal({ ...modal, description: e.target.value })}
                className="admin-input"
              />

              <div>
                <label className="admin-label">Materials Used (comma-separated)</label>
                <input
                  value={materialsText}
                  onChange={(e) => setMaterialsText(e.target.value)}
                  placeholder="Honed Travertine, White Oak, PVD Champagne Brass"
                  className="admin-input"
                />
              </div>

              <ImagePicker
                label="Main Project Image"
                value={modal.mainImage || ''}
                onChange={(url, pub) => setModal({ ...modal, mainImage: url, mainImagePublicId: pub })}
                folder="projects"
              />

              <div className="space-y-3 border-t border-[#1E1B18]/10 pt-4">
                <div className="flex justify-between items-center">
                  <span className="admin-label mb-0">Project Gallery</span>
                  <button
                    type="button"
                    onClick={() =>
                      setModal({ ...modal, gallery: [...(modal.gallery || []), { url: '', caption: '' }] })
                    }
                    className="text-xs text-[#B8924A] font-semibold uppercase tracking-[0.14em]"
                  >
                    + Add Gallery Image
                  </button>
                </div>
                {(modal.gallery || []).map((g, i) => (
                  <div key={i} className="p-3.5 border border-[#1E1B18]/15 bg-[#FAF8F5] space-y-2.5">
                    <div className="flex gap-2">
                      <input
                        value={g.caption || ''}
                        onChange={(e) => {
                          const next = [...modal.gallery];
                          next[i] = { ...next[i], caption: e.target.value };
                          setModal({ ...modal, gallery: next });
                        }}
                        placeholder="Caption"
                        className="flex-1 px-3 py-1.5 border bg-white text-xs"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setModal({ ...modal, gallery: modal.gallery.filter((_, idx) => idx !== i) })
                        }
                        className="admin-btn-danger"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-[#1E1B18]/10 pt-4">
                <input
                  value={modal.seo?.metaTitle || ''}
                  onChange={(e) => setModal({ ...modal, seo: { ...modal.seo, metaTitle: e.target.value } })}
                  placeholder="SEO Meta Title"
                  className="admin-input text-xs"
                />
                <input
                  value={modal.seo?.metaDescription || ''}
                  onChange={(e) =>
                    setModal({ ...modal, seo: { ...modal.seo, metaDescription: e.target.value } })
                  }
                  placeholder="SEO Meta Description"
                  className="admin-input text-xs"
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

              <div className="flex justify-end gap-3 pt-4 border-t border-[#1E1B18]/10">
                <button type="button" onClick={() => setModal(null)} className="admin-btn-outline">
                  Cancel
                </button>
                <button type="submit" disabled={saving} className="admin-btn-primary">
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
