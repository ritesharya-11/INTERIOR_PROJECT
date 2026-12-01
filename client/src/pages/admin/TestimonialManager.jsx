import { useEffect, useState, useCallback } from 'react';
import { Plus, Edit3, Trash2, Star, X, Loader2 } from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import ImagePicker from '../../components/common/ImagePicker';

const EMPTY = {
  clientName: '',
  roleOrCompany: '',
  location: '',
  projectType: 'Home Interior',
  quote: '',
  rating: 5,
  avatar: '',
  isFeatured: true,
  isPublished: true,
};

export default function TestimonialManager() {
  const { canEdit } = useAuth();
  const { showToast } = useToast();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/admin/testimonials');
      setItems(data.data || []);
    } catch {
      showToast('Failed to load testimonials', 'error');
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
      if (modal._id) {
        await api.put(`/admin/testimonials/${modal._id}`, modal);
        showToast('Testimonial updated');
      } else {
        await api.post('/admin/testimonials', modal);
        showToast('Testimonial added');
      }
      setModal(null);
      load();
    } catch (err) {
      showToast(err.response?.data?.message || 'Save failed', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setSaving(true);
    try {
      await api.delete(`/admin/testimonials/${deleteTarget._id}`);
      showToast('Testimonial deleted');
      setDeleteTarget(null);
      load();
    } catch {
      showToast('Delete failed', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-stone-900">Testimonial Management</h1>
          <p className="text-sm text-stone-500">Manage client reviews displayed on the website.</p>
        </div>
        {canEdit && (
          <button
            onClick={() => setModal({ ...EMPTY })}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1E1B18] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#B8924A] cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Add Testimonial
          </button>
        )}
      </div>

      {loading ? (
        <div className="h-48 bg-white rounded-xl animate-pulse border" />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item) => (
            <div key={item._id} className="bg-white rounded-xl border border-stone-200 p-5 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex gap-1 text-[#B8924A]">
                    {Array.from({ length: item.rating || 5 }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <span className={`text-[10px] uppercase px-2 py-0.5 rounded-full ${item.isPublished ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
                    {item.isPublished ? 'Published' : 'Draft'}
                  </span>
                </div>
                <p className="text-sm italic text-stone-700">“{item.quote}”</p>
              </div>
              <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-xs text-stone-900">{item.clientName}</p>
                  <p className="text-[11px] text-stone-500">{item.roleOrCompany}</p>
                </div>
                {canEdit && (
                  <div className="flex gap-1.5">
                    <button onClick={() => setModal(item)} className="p-1.5 rounded border hover:bg-stone-50 cursor-pointer"><Edit3 className="w-3.5 h-3.5" /></button>
                    <button onClick={() => setDeleteTarget(item)} className="p-1.5 rounded border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"><Trash2 className="w-3.5 h-3.5" /></button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {modal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-lg w-full p-6 space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold">{modal._id ? 'Edit Testimonial' : 'Add Testimonial'}</h2>
              <button onClick={() => setModal(null)}><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleSave} className="space-y-3 text-sm">
              <input required placeholder="Client Name *" value={modal.clientName} onChange={(e) => setModal({ ...modal, clientName: e.target.value })} className="w-full px-3 py-2 border rounded-lg" />
              <input placeholder="Role / Company / Residence" value={modal.roleOrCompany || ''} onChange={(e) => setModal({ ...modal, roleOrCompany: e.target.value })} className="w-full px-3 py-2 border rounded-lg" />
              <div className="grid grid-cols-2 gap-3">
                <input placeholder="Project Type" value={modal.projectType || ''} onChange={(e) => setModal({ ...modal, projectType: e.target.value })} className="px-3 py-2 border rounded-lg" />
                <input type="number" min="1" max="5" value={modal.rating || 5} onChange={(e) => setModal({ ...modal, rating: Number(e.target.value) })} className="px-3 py-2 border rounded-lg" />
              </div>
              <textarea required rows={3} placeholder="Client Quote *" value={modal.quote} onChange={(e) => setModal({ ...modal, quote: e.target.value })} className="w-full px-3 py-2 border rounded-lg" />
              <ImagePicker label="Client Avatar (Optional)" value={modal.avatar || ''} onChange={(url) => setModal({ ...modal, avatar: url })} folder="testimonials" />
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={modal.isPublished} onChange={(e) => setModal({ ...modal, isPublished: e.target.checked })} />
                <span className="text-xs">Published</span>
              </label>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setModal(null)} className="px-4 py-2 border rounded-lg">Cancel</button>
                <button type="submit" disabled={saving} className="px-4 py-2 bg-[#1E1B18] text-white rounded-lg flex items-center gap-2">
                  {saving && <Loader2 className="w-4 h-4 animate-spin" />} Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Testimonial"
        message={`Delete testimonial from "${deleteTarget?.clientName}"?`}
        confirmLabel="Delete"
        loading={saving}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
