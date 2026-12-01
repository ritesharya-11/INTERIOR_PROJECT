import { useEffect, useState, useCallback } from 'react';
import { Save, Plus, Trash2, Loader2, X } from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useSite } from '../../context/SiteContext';
import { useToast } from '../../context/ToastContext';
import ImagePicker from '../../components/common/ImagePicker';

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
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-stone-900">SEO Management</h1>
          <p className="text-sm text-stone-500">
            Configure route-level meta titles, descriptions, keywords, and OpenGraph social images.
          </p>
        </div>
        {canEdit && (
          <button
            onClick={() =>
              setModal({
                routeKey: '',
                label: '',
                seo: { metaTitle: '', metaDescription: '', metaKeywords: '', ogImage: '' },
              })
            }
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1E1B18] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#B8924A] cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Add SEO Route
          </button>
        )}
      </div>

      {loading ? (
        <div className="h-48 bg-white rounded-xl animate-pulse border" />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {items.map((item) => (
            <div key={item._id} className="bg-white rounded-xl border border-stone-200 p-5 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#EFE9E1] text-[#6B5023]">
                    /{item.routeKey}
                  </span>
                  <h3 className="font-semibold text-stone-900 mt-1">{item.label}</h3>
                </div>
                {canEdit && (
                  <div className="flex gap-2">
                    <button
                      onClick={() => setModal(item)}
                      className="px-3 py-1.5 rounded-lg border text-xs hover:bg-stone-50 cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(item._id)}
                      className="p-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
              <div className="text-xs text-stone-600 space-y-1 border-t pt-3">
                <p><strong>Title:</strong> {item.seo?.metaTitle || '—'}</p>
                <p><strong>Description:</strong> {item.seo?.metaDescription || '—'}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {modal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-lg w-full p-6 space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold">Edit SEO Route</h2>
              <button onClick={() => setModal(null)}><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleSave} className="space-y-3 text-sm">
              <div className="grid grid-cols-2 gap-3">
                <input
                  required
                  placeholder="Route Key (e.g. home, about)"
                  value={modal.routeKey}
                  onChange={(e) => setModal({ ...modal, routeKey: e.target.value })}
                  className="px-3 py-2 border rounded-lg font-mono"
                />
                <input
                  required
                  placeholder="Display Label"
                  value={modal.label}
                  onChange={(e) => setModal({ ...modal, label: e.target.value })}
                  className="px-3 py-2 border rounded-lg"
                />
              </div>
              <input
                placeholder="Meta Title"
                value={modal.seo?.metaTitle || ''}
                onChange={(e) => setModal({ ...modal, seo: { ...modal.seo, metaTitle: e.target.value } })}
                className="w-full px-3 py-2 border rounded-lg"
              />
              <textarea
                rows={3}
                placeholder="Meta Description"
                value={modal.seo?.metaDescription || ''}
                onChange={(e) => setModal({ ...modal, seo: { ...modal.seo, metaDescription: e.target.value } })}
                className="w-full px-3 py-2 border rounded-lg"
              />
              <input
                placeholder="Meta Keywords"
                value={modal.seo?.metaKeywords || ''}
                onChange={(e) => setModal({ ...modal, seo: { ...modal.seo, metaKeywords: e.target.value } })}
                className="w-full px-3 py-2 border rounded-lg"
              />
              <ImagePicker
                label="OG Social Share Image"
                value={modal.seo?.ogImage || ''}
                onChange={(url) => setModal({ ...modal, seo: { ...modal.seo, ogImage: url } })}
                folder="seo"
              />
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setModal(null)} className="px-4 py-2 border rounded-lg">Cancel</button>
                <button type="submit" disabled={saving} className="px-4 py-2 bg-[#1E1B18] text-white rounded-lg flex items-center gap-2">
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
