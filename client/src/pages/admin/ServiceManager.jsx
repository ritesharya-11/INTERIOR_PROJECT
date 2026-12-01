import { useEffect, useState, useCallback } from 'react';
import { Plus, Edit3, Trash2, X, Loader2, FolderPlus } from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import ImagePicker from '../../components/common/ImagePicker';

const EMPTY_SERVICE = {
  title: '',
  slug: '',
  category: '',
  shortDescription: '',
  description: '',
  mainImage: '',
  imageGallery: [],
  features: [],
  specifications: [],
  materials: [],
  relatedProjects: [],
  priceIndicator: '',
  timeline: '',
  isFeatured: false,
  isPublished: true,
  seo: { metaTitle: '', metaDescription: '', metaKeywords: '', ogImage: '' },
};

const EMPTY_CATEGORY = {
  name: '',
  slug: '',
  tagline: '',
  description: '',
  bannerImage: '',
  order: 0,
  isPublished: true,
  seo: { metaTitle: '', metaDescription: '' },
};

export default function ServiceManager() {
  const { canEdit } = useAuth();
  const { showToast } = useToast();

  const [tab, setTab] = useState('services');
  const [services, setServices] = useState([]);
  const [categories, setCategories] = useState([]);
  const [projects, setProjects] = useState([]);
  const [filterCat, setFilterCat] = useState('all');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [svcModal, setSvcModal] = useState(null);
  const [catModal, setCatModal] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [sRes, cRes, pRes] = await Promise.all([
        api.get('/admin/services'),
        api.get('/admin/categories'),
        api.get('/admin/projects'),
      ]);
      setServices(sRes.data.data || []);
      setCategories(cRes.data.data || []);
      setProjects(pRes.data.data || []);
    } catch {
      showToast('Failed to load services', 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const openNewService = () => {
    setSvcModal({ ...EMPTY_SERVICE, category: categories[0]?._id || '' });
  };

  const openEditService = (svc) => {
    setSvcModal({
      ...EMPTY_SERVICE,
      ...svc,
      category: svc.category?._id || svc.category || '',
      relatedProjects: (svc.relatedProjects || []).map((p) => p._id || p),
      seo: svc.seo || { metaTitle: '', metaDescription: '', metaKeywords: '', ogImage: '' },
    });
  };

  const saveService = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (svcModal._id) {
        await api.put(`/admin/services/${svcModal._id}`, svcModal);
        showToast('Service updated');
      } else {
        await api.post('/admin/services', svcModal);
        showToast('Service created');
      }
      setSvcModal(null);
      loadAll();
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to save service', 'error');
    } finally {
      setSaving(false);
    }
  };

  const saveCategory = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (catModal._id) {
        await api.put(`/admin/categories/${catModal._id}`, catModal);
        showToast('Category updated');
      } else {
        await api.post('/admin/categories', catModal);
        showToast('Category created');
      }
      setCatModal(null);
      loadAll();
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to save category', 'error');
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setSaving(true);
    try {
      if (deleteTarget.kind === 'service') {
        await api.delete(`/admin/services/${deleteTarget.item._id}`);
        showToast('Service deleted');
      } else {
        await api.delete(`/admin/categories/${deleteTarget.item._id}`);
        showToast('Category deleted');
      }
      setDeleteTarget(null);
      loadAll();
    } catch (err) {
      showToast(err.response?.data?.message || 'Delete failed', 'error');
    } finally {
      setSaving(false);
    }
  };

  const filteredServices =
    filterCat === 'all' ? services : services.filter((s) => (s.category?._id || s.category) === filterCat);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-stone-900">Service & Category Management</h1>
          <p className="text-sm text-stone-500">
            Control Home Interior, Industrial Interior, Commercial Interior services, features, materials & SEO.
          </p>
        </div>
        {canEdit && (
          <div className="flex gap-2">
            <button
              onClick={() => setCatModal({ ...EMPTY_CATEGORY })}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-stone-300 bg-white text-xs font-medium hover:bg-stone-50 cursor-pointer"
            >
              <FolderPlus className="w-4 h-4" />
              <span>New Category</span>
            </button>
            <button
              onClick={openNewService}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1E1B18] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#B8924A] cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Service</span>
            </button>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="flex items-center justify-between flex-wrap gap-3 border-b border-stone-200 pb-3">
        <div className="flex gap-2">
          <button
            onClick={() => setTab('services')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider cursor-pointer ${
              tab === 'services' ? 'bg-[#1E1B18] text-white' : 'bg-white text-stone-600 border border-stone-200'
            }`}
          >
            Services ({services.length})
          </button>
          <button
            onClick={() => setTab('categories')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider cursor-pointer ${
              tab === 'categories' ? 'bg-[#1E1B18] text-white' : 'bg-white text-stone-600 border border-stone-200'
            }`}
          >
            Categories ({categories.length})
          </button>
        </div>

        {tab === 'services' && (
          <select
            value={filterCat}
            onChange={(e) => setFilterCat(e.target.value)}
            className="px-3 py-1.5 rounded-lg border border-stone-300 bg-white text-xs"
          >
            <option value="all">All Categories</option>
            {categories.map((c) => (
              <option key={c._id} value={c._id}>{c.name}</option>
            ))}
          </select>
        )}
      </div>

      {loading ? (
        <div className="h-64 bg-white rounded-xl animate-pulse border border-stone-200" />
      ) : tab === 'services' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredServices.map((svc) => (
            <div key={svc._id} className="bg-white rounded-xl border border-stone-200 overflow-hidden flex flex-col">
              <div className="aspect-[16/10] bg-stone-100 relative">
                {svc.mainImage && (
                  <img src={svc.mainImage} alt={svc.title} className="w-full h-full object-cover" />
                )}
                <span
                  className={`absolute top-3 right-3 px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase ${
                    svc.isPublished ? 'bg-emerald-600 text-white' : 'bg-amber-500 text-white'
                  }`}
                >
                  {svc.isPublished ? 'Published' : 'Draft'}
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-[#B8924A] font-semibold">
                    {svc.category?.name}
                  </p>
                  <h3 className="font-semibold text-stone-900 mt-1">{svc.title}</h3>
                  <p className="text-xs text-stone-500 line-clamp-2 mt-1">{svc.shortDescription}</p>
                </div>
                {canEdit && (
                  <div className="flex justify-end gap-2 pt-3 border-t border-stone-100">
                    <button
                      onClick={() => openEditService(svc)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-stone-200 text-xs hover:bg-stone-50 cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" /> Edit
                    </button>
                    <button
                      onClick={() => setDeleteTarget({ kind: 'service', item: svc })}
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
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {categories.map((cat) => (
            <div key={cat._id} className="bg-white rounded-xl border border-stone-200 overflow-hidden">
              <div className="aspect-[16/9] bg-stone-100">
                {cat.bannerImage && <img src={cat.bannerImage} alt={cat.name} className="w-full h-full object-cover" />}
              </div>
              <div className="p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-lg">{cat.name}</h3>
                  <span className="text-xs font-mono text-stone-400">/{cat.slug}</span>
                </div>
                <p className="text-xs text-stone-500 line-clamp-2">{cat.description}</p>
                {canEdit && (
                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      onClick={() => setCatModal({ ...EMPTY_CATEGORY, ...cat })}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-stone-200 text-xs hover:bg-stone-50 cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" /> Edit
                    </button>
                    <button
                      onClick={() => setDeleteTarget({ kind: 'category', item: cat })}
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

      {/* Service Modal */}
      {svcModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl">
            <div className="px-6 py-4 border-b border-stone-200 flex items-center justify-between">
              <h2 className="text-lg font-semibold">{svcModal._id ? 'Edit Service' : 'Create Service'}</h2>
              <button onClick={() => setSvcModal(null)}><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={saveService} className="flex-1 overflow-y-auto p-6 space-y-4 text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-stone-600 mb-1">Service Title *</label>
                  <input
                    required
                    value={svcModal.title}
                    onChange={(e) => {
                      const title = e.target.value;
                      const autoSlug = svcModal._id
                        ? svcModal.slug
                        : title.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-');
                      setSvcModal({ ...svcModal, title, slug: autoSlug });
                    }}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-600 mb-1">Unique Slug *</label>
                  <input
                    required
                    value={svcModal.slug}
                    onChange={(e) => setSvcModal({ ...svcModal, slug: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-600 mb-1">Category *</label>
                  <select
                    required
                    value={svcModal.category}
                    onChange={(e) => setSvcModal({ ...svcModal, category: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg"
                  >
                    {categories.map((c) => (
                      <option key={c._id} value={c._id}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-600 mb-1">Timeline</label>
                  <input
                    value={svcModal.timeline || ''}
                    onChange={(e) => setSvcModal({ ...svcModal, timeline: e.target.value })}
                    placeholder="e.g. 8 – 12 Weeks"
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-600 mb-1">Short Description</label>
                <input
                  value={svcModal.shortDescription || ''}
                  onChange={(e) => setSvcModal({ ...svcModal, shortDescription: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-600 mb-1">Full Description</label>
                <textarea
                  rows={3}
                  value={svcModal.description || ''}
                  onChange={(e) => setSvcModal({ ...svcModal, description: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg"
                />
              </div>

              <ImagePicker
                label="Main Service Image"
                value={svcModal.mainImage || ''}
                onChange={(url, pub) => setSvcModal({ ...svcModal, mainImage: url, mainImagePublicId: pub })}
                folder="services"
              />

              {/* Features List */}
              <div className="space-y-2 border-t pt-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-semibold uppercase text-stone-600">Features</span>
                  <button
                    type="button"
                    onClick={() => setSvcModal({ ...svcModal, features: [...(svcModal.features || []), { title: '', description: '' }] })}
                    className="text-xs text-[#B8924A] font-medium"
                  >
                    + Add Feature
                  </button>
                </div>
                {(svcModal.features || []).map((f, i) => (
                  <div key={i} className="flex gap-2">
                    <input
                      value={f.title}
                      onChange={(e) => {
                        const next = [...svcModal.features];
                        next[i] = { ...next[i], title: e.target.value };
                        setSvcModal({ ...svcModal, features: next });
                      }}
                      placeholder="Feature title"
                      className="w-1/3 px-2 py-1.5 border rounded text-xs"
                    />
                    <input
                      value={f.description}
                      onChange={(e) => {
                        const next = [...svcModal.features];
                        next[i] = { ...next[i], description: e.target.value };
                        setSvcModal({ ...svcModal, features: next });
                      }}
                      placeholder="Description"
                      className="flex-1 px-2 py-1.5 border rounded text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => setSvcModal({ ...svcModal, features: svcModal.features.filter((_, idx) => idx !== i) })}
                      className="text-red-500"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Specifications List */}
              <div className="space-y-2 border-t pt-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-semibold uppercase text-stone-600">Specifications</span>
                  <button
                    type="button"
                    onClick={() => setSvcModal({ ...svcModal, specifications: [...(svcModal.specifications || []), { label: '', value: '' }] })}
                    className="text-xs text-[#B8924A] font-medium"
                  >
                    + Add Spec
                  </button>
                </div>
                {(svcModal.specifications || []).map((sp, i) => (
                  <div key={i} className="flex gap-2">
                    <input
                      value={sp.label}
                      onChange={(e) => {
                        const next = [...svcModal.specifications];
                        next[i] = { ...next[i], label: e.target.value };
                        setSvcModal({ ...svcModal, specifications: next });
                      }}
                      placeholder="Label (e.g. Load Rating)"
                      className="w-1/3 px-2 py-1.5 border rounded text-xs"
                    />
                    <input
                      value={sp.value}
                      onChange={(e) => {
                        const next = [...svcModal.specifications];
                        next[i] = { ...next[i], value: e.target.value };
                        setSvcModal({ ...svcModal, specifications: next });
                      }}
                      placeholder="Value"
                      className="flex-1 px-2 py-1.5 border rounded text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => setSvcModal({ ...svcModal, specifications: svcModal.specifications.filter((_, idx) => idx !== i) })}
                      className="text-red-500"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Related Projects */}
              {projects.length > 0 && (
                <div className="space-y-2 border-t pt-3">
                  <span className="text-xs font-semibold uppercase text-stone-600">Related Projects</span>
                  <div className="flex flex-wrap gap-2">
                    {projects.map((p) => {
                      const selected = (svcModal.relatedProjects || []).includes(p._id);
                      return (
                        <button
                          key={p._id}
                          type="button"
                          onClick={() => {
                            const next = selected
                              ? svcModal.relatedProjects.filter((id) => id !== p._id)
                              : [...(svcModal.relatedProjects || []), p._id];
                            setSvcModal({ ...svcModal, relatedProjects: next });
                          }}
                          className={`px-3 py-1 rounded-full text-xs border cursor-pointer ${
                            selected ? 'bg-[#1E1B18] text-white border-[#1E1B18]' : 'border-stone-300 text-stone-700'
                          }`}
                        >
                          {p.title}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* SEO & Publish */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 border-t pt-3">
                <input
                  value={svcModal.seo?.metaTitle || ''}
                  onChange={(e) => setSvcModal({ ...svcModal, seo: { ...svcModal.seo, metaTitle: e.target.value } })}
                  placeholder="SEO Meta Title"
                  className="px-3 py-2 border border-stone-300 rounded-lg text-xs"
                />
                <input
                  value={svcModal.seo?.metaDescription || ''}
                  onChange={(e) => setSvcModal({ ...svcModal, seo: { ...svcModal.seo, metaDescription: e.target.value } })}
                  placeholder="SEO Meta Description"
                  className="px-3 py-2 border border-stone-300 rounded-lg text-xs"
                />
              </div>

              <div className="flex items-center gap-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={svcModal.isPublished}
                    onChange={(e) => setSvcModal({ ...svcModal, isPublished: e.target.checked })}
                    className="accent-[#B8924A]"
                  />
                  <span className="text-xs font-medium">Published</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={svcModal.isFeatured}
                    onChange={(e) => setSvcModal({ ...svcModal, isFeatured: e.target.checked })}
                    className="accent-[#B8924A]"
                  />
                  <span className="text-xs font-medium">Featured</span>
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t">
                <button type="button" onClick={() => setSvcModal(null)} className="px-4 py-2 border rounded-lg">Cancel</button>
                <button type="submit" disabled={saving} className="px-5 py-2 bg-[#1E1B18] text-white rounded-lg flex items-center gap-2">
                  {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>Save Service</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Category Modal */}
      {catModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-lg w-full p-6 space-y-4 shadow-2xl">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold">{catModal._id ? 'Edit Category' : 'New Service Category'}</h2>
              <button onClick={() => setCatModal(null)}><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={saveCategory} className="space-y-4 text-sm">
              <input
                required
                placeholder="Category Name *"
                value={catModal.name}
                onChange={(e) => setCatModal({ ...catModal, name: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />
              <input
                required
                placeholder="Slug (e.g. home-interior) *"
                value={catModal.slug}
                onChange={(e) => setCatModal({ ...catModal, slug: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg font-mono"
              />
              <input
                placeholder="Tagline"
                value={catModal.tagline || ''}
                onChange={(e) => setCatModal({ ...catModal, tagline: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />
              <textarea
                rows={2}
                placeholder="Description"
                value={catModal.description || ''}
                onChange={(e) => setCatModal({ ...catModal, description: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />
              <ImagePicker
                label="Category Banner"
                value={catModal.bannerImage || ''}
                onChange={(url, pub) => setCatModal({ ...catModal, bannerImage: url, bannerPublicId: pub })}
                folder="categories"
              />
              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => setCatModal(null)} className="px-4 py-2 border rounded-lg">Cancel</button>
                <button type="submit" disabled={saving} className="px-4 py-2 bg-[#1E1B18] text-white rounded-lg">Save Category</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Confirm Delete"
        message={`Delete "${deleteTarget?.item?.title || deleteTarget?.item?.name}"?`}
        confirmLabel="Delete"
        loading={saving}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
