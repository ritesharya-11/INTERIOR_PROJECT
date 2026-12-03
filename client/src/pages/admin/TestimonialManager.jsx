import { useEffect, useState, useCallback } from 'react';
import { Plus, Edit3, Trash2, Star, X, Loader2 } from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import ImagePicker from '../../components/common/ImagePicker';
import AdminPageHeader from '../../components/admin/AdminPageHeader';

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
    <div className="space-y-7">
      <AdminPageHeader
        eyebrow="Client Patrons"
        title="Testimonials"
        description="Manage verified client endorsements published across studio pages."
        actions={
          canEdit && (
            <button onClick={() => setModal({ ...EMPTY })} className="admin-btn-primary">
              <Plus className="w-4 h-4" /> Add Testimonial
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <div
              key={item._id}
              className="admin-card admin-card-hover border-t-2 border-t-[#B8924A] p-6 aspect-[6/5] flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex gap-1 text-[#B8924A]">
                    {Array.from({ length: item.rating || 5 }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <span className={item.isPublished ? 'admin-badge-live' : 'admin-badge-draft'}>
                    {item.isPublished ? 'Published' : 'Draft'}
                  </span>
                </div>
                <p className="font-heading text-xl italic text-[#1E1B18] leading-snug line-clamp-5">
                  “{item.quote}”
                </p>
              </div>
              <div className="pt-4 border-t border-[#1E1B18]/10 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-semibold text-xs uppercase tracking-[0.12em] text-[#1E1B18] truncate">
                    {item.clientName}
                  </p>
                  <p className="text-xs text-[#7A6F64] truncate mt-0.5">{item.roleOrCompany}</p>
                </div>
                {canEdit && (
                  <div className="flex gap-1.5 shrink-0">
                    <button onClick={() => setModal(item)} className="admin-btn-icon p-1.5">
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button onClick={() => setDeleteTarget(item)} className="admin-btn-danger p-1.5">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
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
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#B8924A]">Client Voice</p>
                <h2 className="font-heading text-2xl font-normal text-[#1E1B18]">
                  {modal._id ? 'Edit Testimonial' : 'Add Testimonial'}
                </h2>
              </div>
              <button onClick={() => setModal(null)} className="p-1.5 text-[#5C534A] hover:text-[#1E1B18]">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-4 text-sm bg-white">
              <input
                required
                placeholder="Client Name *"
                value={modal.clientName}
                onChange={(e) => setModal({ ...modal, clientName: e.target.value })}
                className="admin-input"
              />
              <input
                placeholder="Role / Company / Residence"
                value={modal.roleOrCompany || ''}
                onChange={(e) => setModal({ ...modal, roleOrCompany: e.target.value })}
                className="admin-input"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  placeholder="Project Type"
                  value={modal.projectType || ''}
                  onChange={(e) => setModal({ ...modal, projectType: e.target.value })}
                  className="admin-input"
                />
                <input
                  type="number"
                  min="1"
                  max="5"
                  value={modal.rating || 5}
                  onChange={(e) => setModal({ ...modal, rating: Number(e.target.value) })}
                  className="admin-input"
                />
              </div>
              <textarea
                required
                rows={3}
                placeholder="Client Quote *"
                value={modal.quote}
                onChange={(e) => setModal({ ...modal, quote: e.target.value })}
                className="admin-input"
              />
              <ImagePicker
                label="Client Avatar (Optional)"
                value={modal.avatar || ''}
                onChange={(url) => setModal({ ...modal, avatar: url })}
                folder="testimonials"
              />
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={modal.isPublished}
                  onChange={(e) => setModal({ ...modal, isPublished: e.target.checked })}
                  className="accent-[#B8924A]"
                />
                <span className="text-xs font-medium">Published</span>
              </label>
              <div className="flex justify-end gap-2 pt-3 border-t border-[#1E1B18]/10">
                <button type="button" onClick={() => setModal(null)} className="admin-btn-outline">
                  Cancel
                </button>
                <button type="submit" disabled={saving} className="admin-btn-primary">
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
