import { useEffect, useState, useCallback } from 'react';
import { Plus, Edit3, Trash2, X, Loader2, FolderPlus, Star, Search } from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useSite } from '../../context/SiteContext';
import { useToast } from '../../context/ToastContext';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import ImagePicker from '../../components/common/ImagePicker';
import AdminPageHeader from '../../components/admin/AdminPageHeader';

const EMPTY_SERVICE = {
  title: '',
  slug: '',
  category: '',
  shortDescription: '',
  description: '',
  mainImage: '',
  mainImagePublicId: '',
  imageGallery: [],
  features: [],
  specifications: [],
  materials: [],
  designProcess: [
    { step: '01', title: 'Discovery & Spatial Audit', description: '' },
    { step: '02', title: 'Concept & 3D Visualization', description: '' },
    { step: '03', title: 'Material Curation & Engineering', description: '' },
    { step: '04', title: 'Turnkey Fit-Out & Handover', description: '' },
  ],
  beforeAfter: [],
  relatedProjects: [],
  priceIndicator: '',
  timeline: '',
  order: 0,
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
  bannerPublicId: '',
  order: 0,
  isPublished: true,
  seo: { metaTitle: '', metaDescription: '' },
};

const MODAL_TABS = [
  { key: 'details', label: 'Details & Hero' },
  { key: 'features', label: 'Features & Specs' },
  { key: 'process', label: 'Process & Materials' },
  { key: 'media', label: 'Gallery & Before/After' },
  { key: 'seo', label: 'Projects & SEO' },
];

export default function ServiceManager() {
  const { canEdit } = useAuth();
  const { refreshSite } = useSite();
  const { showToast } = useToast();

  const [tab, setTab] = useState('services');
  const [services, setServices] = useState([]);
  const [categories, setCategories] = useState([]);
  const [projects, setProjects] = useState([]);
  const [filterCat, setFilterCat] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [svcModal, setSvcModal] = useState(null);
  const [svcModalTab, setSvcModalTab] = useState('details');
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
    setSvcModalTab('details');
    setSvcModal({
      ...EMPTY_SERVICE,
      category: filterCat !== 'all' ? filterCat : categories[0]?._id || '',
      order: services.length,
    });
  };

  const openEditService = (svc) => {
    setSvcModalTab('details');
    setSvcModal({
      ...EMPTY_SERVICE,
      ...svc,
      category: svc.category?._id || svc.category || '',
      relatedProjects: (svc.relatedProjects || []).map((p) => p._id || p),
      imageGallery: svc.imageGallery || [],
      features: svc.features || [],
      specifications: svc.specifications || [],
      materials: svc.materials || [],
      designProcess: svc.designProcess?.length ? svc.designProcess : EMPTY_SERVICE.designProcess,
      beforeAfter: svc.beforeAfter || [],
      seo: svc.seo || { metaTitle: '', metaDescription: '', metaKeywords: '', ogImage: '' },
    });
  };

  const saveService = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const cleanPayload = {
        ...svcModal,
        features: (svcModal.features || []).filter((f) => f.title?.trim()),
        specifications: (svcModal.specifications || []).filter((s) => s.label?.trim() && s.value?.trim()),
        materials: (svcModal.materials || []).filter((m) => m.name?.trim()),
        designProcess: (svcModal.designProcess || []).filter((d) => d.title?.trim()),
        imageGallery: (svcModal.imageGallery || []).filter((g) => g.url?.trim()),
        beforeAfter: (svcModal.beforeAfter || []).filter((b) => b.beforeImage?.trim() && b.afterImage?.trim()),
      };
      if (svcModal._id) {
        await api.put(`/admin/services/${svcModal._id}`, cleanPayload);
        showToast('Subcategory updated');
      } else {
        await api.post('/admin/services', cleanPayload);
        showToast('Subcategory created');
      }
      setSvcModal(null);
      await Promise.all([loadAll(), refreshSite()]);
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to save subcategory', 'error');
    } finally {
      setSaving(false);
    }
  };

  const toggleServiceFlag = async (svc, field) => {
    if (!canEdit) return;
    try {
      const nextVal = !svc[field];
      await api.put(`/admin/services/${svc._id}`, { [field]: nextVal });
      showToast(
        field === 'isFeatured'
          ? nextVal
            ? 'Marked as featured service'
            : 'Removed from featured'
          : nextVal
          ? 'Subcategory activated'
          : 'Subcategory deactivated'
      );
      await Promise.all([loadAll(), refreshSite()]);
    } catch {
      showToast('Update failed', 'error');
    }
  };

  const toggleCategoryActive = async (cat) => {
    if (!canEdit) return;
    try {
      const nextVal = !cat.isPublished;
      await api.put(`/admin/categories/${cat._id}`, { isPublished: nextVal });
      showToast(nextVal ? `${cat.name} activated` : `${cat.name} deactivated`);
      await Promise.all([loadAll(), refreshSite()]);
    } catch {
      showToast('Failed to update category status', 'error');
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
      await Promise.all([loadAll(), refreshSite()]);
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
        showToast('Subcategory deleted');
      } else {
        await api.delete(`/admin/categories/${deleteTarget.item._id}`);
        showToast('Category deleted');
      }
      setDeleteTarget(null);
      await Promise.all([loadAll(), refreshSite()]);
    } catch (err) {
      showToast(err.response?.data?.message || 'Delete failed', 'error');
    } finally {
      setSaving(false);
    }
  };

  const filteredServices = services.filter((s) => {
    const matchesCat = filterCat === 'all' || (s.category?._id || s.category) === filterCat;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      s.title?.toLowerCase().includes(q) ||
      s.shortDescription?.toLowerCase().includes(q) ||
      s.category?.name?.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  const subCountByCategory = services.reduce((acc, s) => {
    const id = s.category?._id || s.category;
    if (id) acc[id] = (acc[id] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="space-y-7">
      <AdminPageHeader
        eyebrow="Practice Disciplines"
        title="Service Categories & Subcategories"
        description="Manage main categories (Corporate, Industrial, Residential, Renovation), subcategories, galleries, process steps, before/after showcases & featured flags."
        actions={
          canEdit && (
            <>
              <button onClick={() => setCatModal({ ...EMPTY_CATEGORY })} className="admin-btn-outline">
                <FolderPlus className="w-4 h-4 text-[#B8924A]" />
                <span>New Category</span>
              </button>
              <button onClick={openNewService} className="admin-btn-primary">
                <Plus className="w-4 h-4" />
                <span>Add Subcategory</span>
              </button>
            </>
          )
        }
      />

      {/* Tabs, Search & Category Filter */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex gap-2">
          <button
            onClick={() => setTab('services')}
            className={tab === 'services' ? 'admin-btn-primary' : 'admin-btn-outline'}
          >
            Subcategories ({services.length})
          </button>
          <button
            onClick={() => setTab('categories')}
            className={tab === 'categories' ? 'admin-btn-primary' : 'admin-btn-outline'}
          >
            Main Categories ({categories.length})
          </button>
        </div>

        {tab === 'services' && (
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[#7A6F64] absolute left-3 top-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search subcategories..."
                className="pl-8 pr-3 py-2 border border-[#1E1B18]/20 bg-white text-xs w-52"
              />
            </div>
            <select
              value={filterCat}
              onChange={(e) => setFilterCat(e.target.value)}
              className="px-3.5 py-2 border border-[#1E1B18]/20 bg-white text-xs font-medium uppercase tracking-[0.12em] text-[#1E1B18]"
            >
              <option value="all">All Categories ({services.length})</option>
              {categories.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.name} ({subCountByCategory[c._id] || 0})
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="aspect-square bg-white border border-[#1E1B18]/10 animate-pulse" />
          ))}
        </div>
      ) : tab === 'services' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((svc) => (
            <div key={svc._id} className="admin-card admin-card-hover flex flex-col">
              <div className="aspect-square bg-[#EFE9E1] relative overflow-hidden border-b border-[#1E1B18]/10">
                {svc.mainImage && (
                  <img src={svc.mainImage} alt={svc.title} className="w-full h-full object-cover" />
                )}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    disabled={!canEdit}
                    onClick={() => toggleServiceFlag(svc, 'isFeatured')}
                    title="Toggle Featured Service"
                    className={`p-1.5 border transition-colors cursor-pointer ${
                      svc.isFeatured
                        ? 'bg-[#B8924A] border-[#B8924A] text-[#171411]'
                        : 'bg-[#171411]/70 border-white/20 text-white/75 hover:text-white'
                    }`}
                  >
                    <Star className={`w-3.5 h-3.5 ${svc.isFeatured ? 'fill-current' : ''}`} />
                  </button>

                  <button
                    type="button"
                    disabled={!canEdit}
                    onClick={() => toggleServiceFlag(svc, 'isPublished')}
                    className={`cursor-pointer ${
                      svc.isPublished ? 'admin-badge-live' : 'admin-badge-draft'
                    }`}
                  >
                    {svc.isPublished ? 'Active' : 'Inactive'}
                  </button>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#B8924A] font-semibold">
                    {svc.category?.name}
                  </p>
                  <h3 className="font-heading text-2xl font-normal text-[#1E1B18] mt-1 leading-snug">
                    {svc.title}
                  </h3>
                  <p className="text-xs text-[#7A6F64] line-clamp-2 mt-1.5 leading-relaxed">
                    {svc.shortDescription}
                  </p>
                </div>
                {canEdit && (
                  <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#1E1B18]/10">
                    <span className="text-[11px] text-[#7A6F64] font-mono truncate">
                      /{svc.slug}
                    </span>
                    <div className="flex gap-1.5 shrink-0">
                      <button onClick={() => openEditService(svc)} className="admin-btn-outline py-1.5 px-3">
                        <Edit3 className="w-3.5 h-3.5 text-[#B8924A]" /> Edit
                      </button>
                      <button
                        onClick={() => setDeleteTarget({ kind: 'service', item: svc })}
                        className="admin-btn-danger"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <div key={cat._id} className="admin-card admin-card-hover border-t-2 border-t-[#B8924A] flex flex-col">
              <div className="aspect-square bg-[#EFE9E1] relative overflow-hidden border-b border-[#1E1B18]/10">
                {cat.bannerImage && (
                  <img src={cat.bannerImage} alt={cat.name} className="w-full h-full object-cover" />
                )}
                <button
                  type="button"
                  disabled={!canEdit}
                  onClick={() => toggleCategoryActive(cat)}
                  className={`absolute top-3 right-3 cursor-pointer ${
                    cat.isPublished ? 'admin-badge-live' : 'admin-badge-draft'
                  }`}
                >
                  {cat.isPublished ? 'Active' : 'Inactive'}
                </button>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-heading text-2xl font-normal text-[#1E1B18]">{cat.name}</h3>
                    <span className="admin-badge-neutral">
                      {subCountByCategory[cat._id] || 0} Subcategories
                    </span>
                  </div>
                  <p className="text-xs font-mono text-[#7A6F64]">/services/{cat.slug}</p>
                  <p className="text-xs text-[#7A6F64] line-clamp-2 leading-relaxed">{cat.description}</p>
                </div>
                {canEdit && (
                  <div className="flex justify-end gap-2 pt-3 border-t border-[#1E1B18]/10">
                    <button
                      onClick={() => setCatModal({ ...EMPTY_CATEGORY, ...cat })}
                      className="admin-btn-outline py-1.5 px-3"
                    >
                      <Edit3 className="w-3.5 h-3.5 text-[#B8924A]" /> Edit
                    </button>
                    <button
                      onClick={() => setDeleteTarget({ kind: 'category', item: cat })}
                      className="admin-btn-danger"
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

      {/* Subcategory Modal */}
      {svcModal && (
        <div className="admin-modal-backdrop">
          <div className="admin-modal-box max-w-4xl max-h-[90vh]">
            <div className="admin-modal-header">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#B8924A]">Subcategory Configuration</p>
                <h2 className="font-heading text-2xl font-normal text-[#1E1B18]">
                  {svcModal._id ? `Edit: ${svcModal.title}` : 'Create New Subcategory'}
                </h2>
              </div>
              <button
                onClick={() => setSvcModal(null)}
                className="p-1.5 text-[#5C534A] hover:text-[#1E1B18]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Internal Navigation Tabs */}
            <div className="px-6 py-3 bg-[#EFE9E1]/60 border-b border-[#1E1B18]/10 flex flex-wrap gap-2">
              {MODAL_TABS.map((mt) => (
                <button
                  key={mt.key}
                  type="button"
                  onClick={() => setSvcModalTab(mt.key)}
                  className={`px-3 py-1.5 text-[11px] uppercase tracking-[0.15em] font-medium border cursor-pointer transition-colors ${
                    svcModalTab === mt.key
                      ? 'bg-[#1E1B18] text-[#FAF8F5] border-[#1E1B18]'
                      : 'bg-white text-[#5C534A] border-[#1E1B18]/15 hover:border-[#B8924A]'
                  }`}
                >
                  {mt.label}
                </button>
              ))}
            </div>

            <form onSubmit={saveService} className="flex-1 overflow-y-auto p-6 space-y-5 text-sm bg-white">
              {svcModalTab === 'details' && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="admin-label">Subcategory Title *</label>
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
                        className="admin-input"
                      />
                    </div>
                    <div>
                      <label className="admin-label">Unique Slug *</label>
                      <input
                        required
                        value={svcModal.slug}
                        onChange={(e) => setSvcModal({ ...svcModal, slug: e.target.value })}
                        className="admin-input font-mono"
                      />
                    </div>
                    <div>
                      <label className="admin-label">Main Category *</label>
                      <select
                        required
                        value={svcModal.category}
                        onChange={(e) => setSvcModal({ ...svcModal, category: e.target.value })}
                        className="admin-input"
                      >
                        {categories.map((c) => (
                          <option key={c._id} value={c._id}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="admin-label">Timeline</label>
                        <input
                          value={svcModal.timeline || ''}
                          onChange={(e) => setSvcModal({ ...svcModal, timeline: e.target.value })}
                          placeholder="e.g. 6 – 10 Weeks"
                          className="admin-input"
                        />
                      </div>
                      <div>
                        <label className="admin-label">Display Order</label>
                        <input
                          type="number"
                          value={svcModal.order ?? 0}
                          onChange={(e) => setSvcModal({ ...svcModal, order: Number(e.target.value) })}
                          className="admin-input"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="admin-label">Short Description</label>
                    <input
                      value={svcModal.shortDescription || ''}
                      onChange={(e) => setSvcModal({ ...svcModal, shortDescription: e.target.value })}
                      className="admin-input"
                    />
                  </div>

                  <div>
                    <label className="admin-label">Detailed Architectural Description</label>
                    <textarea
                      rows={4}
                      value={svcModal.description || ''}
                      onChange={(e) => setSvcModal({ ...svcModal, description: e.target.value })}
                      className="admin-input"
                    />
                  </div>

                  <ImagePicker
                    label="Hero / Card Feature Image"
                    value={svcModal.mainImage || ''}
                    onChange={(url, pub) => setSvcModal({ ...svcModal, mainImage: url, mainImagePublicId: pub })}
                    folder="services"
                  />

                  <div className="flex flex-wrap items-center gap-6 pt-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={svcModal.isPublished}
                        onChange={(e) => setSvcModal({ ...svcModal, isPublished: e.target.checked })}
                        className="accent-[#B8924A]"
                      />
                      <span className="text-xs font-medium">Active / Published</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={svcModal.isFeatured}
                        onChange={(e) => setSvcModal({ ...svcModal, isFeatured: e.target.checked })}
                        className="accent-[#B8924A]"
                      />
                      <span className="text-xs font-medium">Featured Service</span>
                    </label>
                  </div>
                </>
              )}

              {svcModalTab === 'features' && (
                <>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="admin-label mb-0">Key Features & Benefits</span>
                      <button
                        type="button"
                        onClick={() =>
                          setSvcModal({
                            ...svcModal,
                            features: [...(svcModal.features || []), { title: '', description: '' }],
                          })
                        }
                        className="text-xs text-[#B8924A] font-semibold uppercase tracking-[0.14em]"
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
                          className="w-1/3 px-3 py-2 border text-xs"
                        />
                        <input
                          value={f.description}
                          onChange={(e) => {
                            const next = [...svcModal.features];
                            next[i] = { ...next[i], description: e.target.value };
                            setSvcModal({ ...svcModal, features: next });
                          }}
                          placeholder="Benefit description"
                          className="flex-1 px-3 py-2 border text-xs"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setSvcModal({ ...svcModal, features: svcModal.features.filter((_, idx) => idx !== i) })
                          }
                          className="admin-btn-danger"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-3 border-t border-[#1E1B18]/10 pt-4">
                    <div className="flex justify-between items-center">
                      <span className="admin-label mb-0">Technical Specifications</span>
                      <button
                        type="button"
                        onClick={() =>
                          setSvcModal({
                            ...svcModal,
                            specifications: [...(svcModal.specifications || []), { label: '', value: '' }],
                          })
                        }
                        className="text-xs text-[#B8924A] font-semibold uppercase tracking-[0.14em]"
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
                          placeholder="Spec Label"
                          className="w-1/3 px-3 py-2 border text-xs"
                        />
                        <input
                          value={sp.value}
                          onChange={(e) => {
                            const next = [...svcModal.specifications];
                            next[i] = { ...next[i], value: e.target.value };
                            setSvcModal({ ...svcModal, specifications: next });
                          }}
                          placeholder="Spec Value"
                          className="flex-1 px-3 py-2 border text-xs"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setSvcModal({
                              ...svcModal,
                              specifications: svcModal.specifications.filter((_, idx) => idx !== i),
                            })
                          }
                          className="admin-btn-danger"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {svcModalTab === 'process' && (
                <>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="admin-label mb-0">Design Approach & Execution Steps</span>
                      <button
                        type="button"
                        onClick={() =>
                          setSvcModal({
                            ...svcModal,
                            designProcess: [
                              ...(svcModal.designProcess || []),
                              {
                                step: `0${(svcModal.designProcess?.length || 0) + 1}`,
                                title: '',
                                description: '',
                              },
                            ],
                          })
                        }
                        className="text-xs text-[#B8924A] font-semibold uppercase tracking-[0.14em]"
                      >
                        + Add Step
                      </button>
                    </div>
                    {(svcModal.designProcess || []).map((st, i) => (
                      <div key={i} className="flex gap-2">
                        <input
                          value={st.step || ''}
                          onChange={(e) => {
                            const next = [...svcModal.designProcess];
                            next[i] = { ...next[i], step: e.target.value };
                            setSvcModal({ ...svcModal, designProcess: next });
                          }}
                          placeholder="01"
                          className="w-16 px-2.5 py-2 border text-xs text-center font-mono"
                        />
                        <input
                          value={st.title || ''}
                          onChange={(e) => {
                            const next = [...svcModal.designProcess];
                            next[i] = { ...next[i], title: e.target.value };
                            setSvcModal({ ...svcModal, designProcess: next });
                          }}
                          placeholder="Phase title"
                          className="w-1/3 px-3 py-2 border text-xs"
                        />
                        <input
                          value={st.description || ''}
                          onChange={(e) => {
                            const next = [...svcModal.designProcess];
                            next[i] = { ...next[i], description: e.target.value };
                            setSvcModal({ ...svcModal, designProcess: next });
                          }}
                          placeholder="Phase overview"
                          className="flex-1 px-3 py-2 border text-xs"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setSvcModal({
                              ...svcModal,
                              designProcess: svcModal.designProcess.filter((_, idx) => idx !== i),
                            })
                          }
                          className="admin-btn-danger"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-3 border-t border-[#1E1B18]/10 pt-4">
                    <div className="flex justify-between items-center">
                      <span className="admin-label mb-0">Materials & Finishing Options</span>
                      <button
                        type="button"
                        onClick={() =>
                          setSvcModal({
                            ...svcModal,
                            materials: [...(svcModal.materials || []), { name: '', description: '' }],
                          })
                        }
                        className="text-xs text-[#B8924A] font-semibold uppercase tracking-[0.14em]"
                      >
                        + Add Material
                      </button>
                    </div>
                    {(svcModal.materials || []).map((mat, i) => (
                      <div key={i} className="flex gap-2">
                        <input
                          value={mat.name || ''}
                          onChange={(e) => {
                            const next = [...svcModal.materials];
                            next[i] = { ...next[i], name: e.target.value };
                            setSvcModal({ ...svcModal, materials: next });
                          }}
                          placeholder="Material / Finish Name"
                          className="w-1/3 px-3 py-2 border text-xs"
                        />
                        <input
                          value={mat.description || ''}
                          onChange={(e) => {
                            const next = [...svcModal.materials];
                            next[i] = { ...next[i], description: e.target.value };
                            setSvcModal({ ...svcModal, materials: next });
                          }}
                          placeholder="Finish characteristics"
                          className="flex-1 px-3 py-2 border text-xs"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setSvcModal({
                              ...svcModal,
                              materials: svcModal.materials.filter((_, idx) => idx !== i),
                            })
                          }
                          className="admin-btn-danger"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {svcModalTab === 'media' && (
                <>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="admin-label mb-0">Subcategory Project Gallery</span>
                      <button
                        type="button"
                        onClick={() =>
                          setSvcModal({
                            ...svcModal,
                            imageGallery: [...(svcModal.imageGallery || []), { url: '', caption: '' }],
                          })
                        }
                        className="text-xs text-[#B8924A] font-semibold uppercase tracking-[0.14em]"
                      >
                        + Add Gallery Image
                      </button>
                    </div>
                    {(svcModal.imageGallery || []).map((g, i) => (
                      <div key={i} className="p-3.5 border border-[#1E1B18]/15 bg-[#FAF8F5] space-y-2.5">
                        <div className="flex gap-2">
                          <input
                            value={g.caption || ''}
                            onChange={(e) => {
                              const next = [...svcModal.imageGallery];
                              next[i] = { ...next[i], caption: e.target.value };
                              setSvcModal({ ...svcModal, imageGallery: next });
                            }}
                            placeholder="Image caption"
                            className="flex-1 px-3 py-1.5 border bg-white text-xs"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setSvcModal({
                                ...svcModal,
                                imageGallery: svcModal.imageGallery.filter((_, idx) => idx !== i),
                              })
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
                            const next = [...svcModal.imageGallery];
                            next[i] = { ...next[i], url, publicId: pub };
                            setSvcModal({ ...svcModal, imageGallery: next });
                          }}
                          folder="services"
                        />
                      </div>
                    ))}
                  </div>

                  <div className="space-y-3 border-t border-[#1E1B18]/10 pt-4">
                    <div className="flex justify-between items-center">
                      <span className="admin-label mb-0">Before & After Project Showcases</span>
                      <button
                        type="button"
                        onClick={() =>
                          setSvcModal({
                            ...svcModal,
                            beforeAfter: [
                              ...(svcModal.beforeAfter || []),
                              { title: '', description: '', beforeImage: '', afterImage: '' },
                            ],
                          })
                        }
                        className="text-xs text-[#B8924A] font-semibold uppercase tracking-[0.14em]"
                      >
                        + Add Before/After Comparison
                      </button>
                    </div>
                    {(svcModal.beforeAfter || []).map((ba, i) => (
                      <div key={i} className="p-4 border border-[#1E1B18]/15 bg-[#FAF8F5] space-y-3">
                        <div className="flex gap-2">
                          <input
                            value={ba.title || ''}
                            onChange={(e) => {
                              const next = [...svcModal.beforeAfter];
                              next[i] = { ...next[i], title: e.target.value };
                              setSvcModal({ ...svcModal, beforeAfter: next });
                            }}
                            placeholder="Transformation Title"
                            className="flex-1 px-3 py-1.5 border bg-white text-xs"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setSvcModal({
                                ...svcModal,
                                beforeAfter: svcModal.beforeAfter.filter((_, idx) => idx !== i),
                              })
                            }
                            className="admin-btn-danger"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <input
                          value={ba.description || ''}
                          onChange={(e) => {
                            const next = [...svcModal.beforeAfter];
                            next[i] = { ...next[i], description: e.target.value };
                            setSvcModal({ ...svcModal, beforeAfter: next });
                          }}
                          placeholder="Brief transformation notes"
                          className="w-full px-3 py-1.5 border bg-white text-xs"
                        />
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <ImagePicker
                            label="Before Fit-Out Photo"
                            value={ba.beforeImage || ''}
                            onChange={(url, pub) => {
                              const next = [...svcModal.beforeAfter];
                              next[i] = { ...next[i], beforeImage: url, beforePublicId: pub };
                              setSvcModal({ ...svcModal, beforeAfter: next });
                            }}
                            folder="services"
                          />
                          <ImagePicker
                            label="After Completion Photo"
                            value={ba.afterImage || ''}
                            onChange={(url, pub) => {
                              const next = [...svcModal.beforeAfter];
                              next[i] = { ...next[i], afterImage: url, afterPublicId: pub };
                              setSvcModal({ ...svcModal, beforeAfter: next });
                            }}
                            folder="services"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {svcModalTab === 'seo' && (
                <>
                  {projects.length > 0 && (
                    <div className="space-y-2.5">
                      <span className="admin-label mb-0">Linked Case Study Projects</span>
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
                              className={`px-3 py-1.5 text-xs border cursor-pointer transition-colors ${
                                selected
                                  ? 'bg-[#1E1B18] text-[#FAF8F5] border-[#1E1B18]'
                                  : 'border-[#1E1B18]/20 text-[#5C534A] hover:border-[#B8924A]'
                              }`}
                            >
                              {p.title}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <div className="space-y-3 border-t border-[#1E1B18]/10 pt-4">
                    <div>
                      <label className="admin-label">Price / Engagement Indicator</label>
                      <input
                        value={svcModal.priceIndicator || ''}
                        onChange={(e) => setSvcModal({ ...svcModal, priceIndicator: e.target.value })}
                        placeholder="e.g. Bespoke Turnkey Packages"
                        className="admin-input text-xs"
                      />
                    </div>
                    <div>
                      <label className="admin-label">SEO Meta Title</label>
                      <input
                        value={svcModal.seo?.metaTitle || ''}
                        onChange={(e) =>
                          setSvcModal({ ...svcModal, seo: { ...svcModal.seo, metaTitle: e.target.value } })
                        }
                        className="admin-input text-xs"
                      />
                    </div>
                    <div>
                      <label className="admin-label">SEO Meta Description</label>
                      <textarea
                        rows={2}
                        value={svcModal.seo?.metaDescription || ''}
                        onChange={(e) =>
                          setSvcModal({ ...svcModal, seo: { ...svcModal.seo, metaDescription: e.target.value } })
                        }
                        className="admin-input text-xs"
                      />
                    </div>
                  </div>
                </>
              )}

              <div className="flex justify-end gap-3 pt-4 border-t border-[#1E1B18]/10">
                <button type="button" onClick={() => setSvcModal(null)} className="admin-btn-outline">
                  Cancel
                </button>
                <button type="submit" disabled={saving} className="admin-btn-primary">
                  {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>Save Subcategory</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Category Modal */}
      {catModal && (
        <div className="admin-modal-backdrop">
          <div className="admin-modal-box max-w-lg max-h-[90vh]">
            <div className="admin-modal-header">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#B8924A]">Main Service Category</p>
                <h2 className="font-heading text-2xl font-normal text-[#1E1B18]">
                  {catModal._id ? 'Edit Category' : 'New Service Category'}
                </h2>
              </div>
              <button onClick={() => setCatModal(null)} className="p-1.5 text-[#5C534A] hover:text-[#1E1B18]">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={saveCategory} className="p-6 overflow-y-auto space-y-4 text-sm bg-white">
              <div>
                <label className="admin-label">Category Name *</label>
                <input
                  required
                  placeholder="e.g. Corporate Interior"
                  value={catModal.name}
                  onChange={(e) => {
                    const name = e.target.value;
                    const slug = catModal._id
                      ? catModal.slug
                      : name.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-');
                    setCatModal({ ...catModal, name, slug });
                  }}
                  className="admin-input"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="admin-label">Slug *</label>
                  <input
                    required
                    placeholder="corporate-interior"
                    value={catModal.slug}
                    onChange={(e) => setCatModal({ ...catModal, slug: e.target.value })}
                    className="admin-input font-mono"
                  />
                </div>
                <div>
                  <label className="admin-label">Display Order</label>
                  <input
                    type="number"
                    value={catModal.order ?? 0}
                    onChange={(e) => setCatModal({ ...catModal, order: Number(e.target.value) })}
                    className="admin-input"
                  />
                </div>
              </div>
              <div>
                <label className="admin-label">Tagline</label>
                <input
                  placeholder="Architectural Identity..."
                  value={catModal.tagline || ''}
                  onChange={(e) => setCatModal({ ...catModal, tagline: e.target.value })}
                  className="admin-input"
                />
              </div>
              <div>
                <label className="admin-label">Description</label>
                <textarea
                  rows={2}
                  placeholder="Description"
                  value={catModal.description || ''}
                  onChange={(e) => setCatModal({ ...catModal, description: e.target.value })}
                  className="admin-input"
                />
              </div>
              <ImagePicker
                label="Category Banner"
                value={catModal.bannerImage || ''}
                onChange={(url, pub) => setCatModal({ ...catModal, bannerImage: url, bannerPublicId: pub })}
                folder="categories"
              />
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={catModal.isPublished !== false}
                  onChange={(e) => setCatModal({ ...catModal, isPublished: e.target.checked })}
                  className="accent-[#B8924A]"
                />
                <span className="text-xs font-medium">Active Category (Visible on Site & Menus)</span>
              </label>
              <div className="flex justify-end gap-3 pt-4 border-t border-[#1E1B18]/10">
                <button type="button" onClick={() => setCatModal(null)} className="admin-btn-outline">
                  Cancel
                </button>
                <button type="submit" disabled={saving} className="admin-btn-primary">
                  Save Category
                </button>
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
