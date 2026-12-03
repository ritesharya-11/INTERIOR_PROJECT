import { useEffect, useState, useCallback } from 'react';
import { Save, Plus, Trash2, Loader2, X, Edit3 } from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useSite } from '../../context/SiteContext';
import { useToast } from '../../context/ToastContext';
import ImagePicker from '../../components/common/ImagePicker';
import AdminPageHeader from '../../components/admin/AdminPageHeader';

export default function SeoManager() {
  const { canEdit } = useAuth();
  const { refreshSite } = useSite();
  const { showToast } = useToast();

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/admin/seo');
      setItems(data.data || []);
    } catch {
      showToast('Failed to load SEO settings', 'error');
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
      await api.post('/admin/seo', modal);
      await refreshSite();
      showToast('SEO entry saved');
      setModal(null);
      load();
    } catch (err) {
      showToast(err.response?.data?.message || 'Save failed', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/admin/seo/${id}`);
      await refreshSite();
      showToast('SEO entry deleted');
      load();
    } catch {
      showToast('Delete failed', 'error');
    }
  };

  return (
    <div className="space-y-7">
      <AdminPageHeader
        eyebrow="Search Optimization"
        title="SEO Management"
        description="Configure route-level meta titles, descriptions, keywords, and OpenGraph social cards."
        actions={
          canEdit && (
            <button
              onClick={() =>
                setModal({
                  routeKey: '',
                  label: '',
                  seo: { metaTitle: '', metaDescription: '', metaKeywords: '', ogImage: '' },
                })
              }
              className="admin-btn-primary"
            >
              <Plus className="w-4 h-4" /> Add SEO Route
            </button>
          )
        }
      />

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-44 bg-white border border-[#1E1B18]/10 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {items.map((item) => (
            <div
              key={item._id}
              className="admin-card admin-card-hover border-t-2 border-t-[#B8924A] p-6 flex flex-col justify-between space-y-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="admin-badge-neutral font-mono">/{item.routeKey}</span>
                  <h3 className="font-heading text-2xl font-normal text-[#1E1B18] mt-1.5">
                    {item.label}
                  </h3>
                </div>
                {canEdit && (
                  <div className="flex gap-1.5 shrink-0">
                    <button onClick={() => setModal(item)} className="admin-btn-outline py-1.5 px-3">
                      <Edit3 className="w-3.5 h-3.5 text-[#B8924A]" /> Edit
                    </button>
                    <button onClick={() => handleDelete(item._id)} className="admin-btn-danger p-1.5">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
              <div className="text-xs text-[#5C534A] space-y-1.5 border-t border-[#1E1B18]/10 pt-3 leading-relaxed">
                <p>
                  <strong className="uppercase tracking-[0.12em] text-[#1E1B18]">Title:</strong>{' '}
                  {item.seo?.metaTitle || '—'}
                </p>
                <p>
                  <strong className="uppercase tracking-[0.12em] text-[#1E1B18]">Description:</strong>{' '}
                  {item.seo?.metaDescription || '—'}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {modal && (
        <div className="admin-modal-backdrop">
          <div className="admin-modal-box max-w-lg">
            <div className="admin-modal-header">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#B8924A]">Search Meta</p>
                <h2 className="font-heading text-2xl font-normal text-[#1E1B18]">Edit SEO Route</h2>
              </div>
              <button onClick={() => setModal(null)} className="p-1.5 text-[#5C534A] hover:text-[#1E1B18]">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-4 text-sm bg-white">
              <div className="grid grid-cols-2 gap-3">
                <input
                  required
                  placeholder="Route Key (e.g. home, about)"
                  value={modal.routeKey}
                  onChange={(e) => setModal({ ...modal, routeKey: e.target.value })}
                  className="admin-input font-mono"
                />
                <input
                  required
                  placeholder="Display Label"
                  value={modal.label}
                  onChange={(e) => setModal({ ...modal, label: e.target.value })}
                  className="admin-input"
                />
              </div>
              <input
                placeholder="Meta Title"
                value={modal.seo?.metaTitle || ''}
                onChange={(e) => setModal({ ...modal, seo: { ...modal.seo, metaTitle: e.target.value } })}
                className="admin-input"
              />
              <textarea
                rows={3}
                placeholder="Meta Description"
                value={modal.seo?.metaDescription || ''}
                onChange={(e) =>
                  setModal({ ...modal, seo: { ...modal.seo, metaDescription: e.target.value } })
                }
                className="admin-input"
              />
              <input
                placeholder="Meta Keywords"
                value={modal.seo?.metaKeywords || ''}
                onChange={(e) => setModal({ ...modal, seo: { ...modal.seo, metaKeywords: e.target.value } })}
                className="admin-input"
              />
              <ImagePicker
                label="OG Social Share Image"
                value={modal.seo?.ogImage || ''}
                onChange={(url) => setModal({ ...modal, seo: { ...modal.seo, ogImage: url } })}
                folder="seo"
              />
              <div className="flex justify-end gap-2 pt-3 border-t border-[#1E1B18]/10">
                <button type="button" onClick={() => setModal(null)} className="admin-btn-outline">
                  Cancel
                </button>
                <button type="submit" disabled={saving} className="admin-btn-primary">
                  {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} Save SEO
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
