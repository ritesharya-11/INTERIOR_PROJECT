import { useEffect, useState, useCallback } from 'react';
import { Plus, Edit3, Trash2, X, Loader2 } from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import ImagePicker from '../../components/common/ImagePicker';
import AdminPageHeader from '../../components/admin/AdminPageHeader';

const EMPTY = {
  name: '',
  designation: '',
  bio: '',
  photo: '',
  experienceYears: '',
  specialty: '',
  isPublished: true,
  order: 0,
};

export default function TeamManager() {
  const { canEdit } = useAuth();
  const { showToast } = useToast();
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/admin/team');
      setMembers(data.data || []);
    } catch {
      showToast('Failed to load team', 'error');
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
        await api.put(`/admin/team/${modal._id}`, modal);
        showToast('Team member updated');
      } else {
        await api.post('/admin/team', modal);
        showToast('Team member added');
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
      await api.delete(`/admin/team/${deleteTarget._id}`);
      showToast('Team member deleted');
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
        eyebrow="Leadership & Studio"
        title="Team Members"
        description="Manage principal architects, engineers, and studio leads featured on About Us."
        actions={
          canEdit && (
            <button onClick={() => setModal({ ...EMPTY })} className="admin-btn-primary">
              <Plus className="w-4 h-4" /> Add Member
            </button>
          )
        }
      />

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="aspect-square bg-white border border-[#1E1B18]/10 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {members.map((m) => (
            <div key={m._id} className="admin-card admin-card-hover flex flex-col">
              <div className="aspect-square bg-[#EFE9E1] overflow-hidden border-b border-[#1E1B18]/10">
                {m.photo && <img src={m.photo} alt={m.name} className="w-full h-full object-cover" />}
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="font-heading text-2xl font-normal text-[#1E1B18]">{m.name}</h3>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#B8924A] font-semibold mt-0.5">
                    {m.designation}
                  </p>
                  <p className="text-xs text-[#7A6F64] mt-2.5 line-clamp-3 leading-relaxed">{m.bio}</p>
                </div>
                {canEdit && (
                  <div className="flex justify-end gap-2 pt-3 border-t border-[#1E1B18]/10">
                    <button onClick={() => setModal(m)} className="admin-btn-icon p-1.5">
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button onClick={() => setDeleteTarget(m)} className="admin-btn-danger p-1.5">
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
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#B8924A]">Studio Profile</p>
                <h2 className="font-heading text-2xl font-normal text-[#1E1B18]">
                  {modal._id ? 'Edit Team Member' : 'Add Team Member'}
                </h2>
              </div>
              <button onClick={() => setModal(null)} className="p-1.5 text-[#5C534A] hover:text-[#1E1B18]">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-4 text-sm bg-white">
              <input
                required
                placeholder="Full Name *"
                value={modal.name}
                onChange={(e) => setModal({ ...modal, name: e.target.value })}
                className="admin-input"
              />
              <input
                required
                placeholder="Designation *"
                value={modal.designation}
                onChange={(e) => setModal({ ...modal, designation: e.target.value })}
                className="admin-input"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  placeholder="Experience (e.g. 12+ Years)"
                  value={modal.experienceYears || ''}
                  onChange={(e) => setModal({ ...modal, experienceYears: e.target.value })}
                  className="admin-input"
                />
                <input
                  placeholder="Specialty"
                  value={modal.specialty || ''}
                  onChange={(e) => setModal({ ...modal, specialty: e.target.value })}
                  className="admin-input"
                />
              </div>
              <textarea
                rows={3}
                placeholder="Short Bio"
                value={modal.bio || ''}
                onChange={(e) => setModal({ ...modal, bio: e.target.value })}
                className="admin-input"
              />
              <ImagePicker
                label="Portrait Photo"
                value={modal.photo || ''}
                onChange={(url, pub) => setModal({ ...modal, photo: url, photoPublicId: pub })}
                folder="team"
              />
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={modal.isPublished}
                  onChange={(e) => setModal({ ...modal, isPublished: e.target.checked })}
                  className="accent-[#B8924A]"
                />
                <span className="text-xs font-medium">Published on About Us</span>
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
        title="Remove Team Member"
        message={`Remove "${deleteTarget?.name}"?`}
        confirmLabel="Remove"
        loading={saving}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
