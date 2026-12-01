import { useEffect, useState, useCallback } from 'react';
import { Plus, Edit3, Trash2, X, Loader2 } from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import ImagePicker from '../../components/common/ImagePicker';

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
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-stone-900">Team Management</h1>
          <p className="text-sm text-stone-500">Manage architects, engineers, and leadership displayed on About Us.</p>
        </div>
        {canEdit && (
          <button
            onClick={() => setModal({ ...EMPTY })}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1E1B18] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#B8924A] cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Add Member
          </button>
        )}
      </div>

      {loading ? (
        <div className="h-48 bg-white rounded-xl animate-pulse border" />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {members.map((m) => (
            <div key={m._id} className="bg-white rounded-xl border border-stone-200 overflow-hidden flex flex-col">
              <div className="aspect-[4/3] bg-stone-100">
                {m.photo && <img src={m.photo} alt={m.name} className="w-full h-full object-cover" />}
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h3 className="font-semibold text-stone-900">{m.name}</h3>
                  <p className="text-xs text-[#B8924A] font-medium">{m.designation}</p>
                  <p className="text-xs text-stone-500 mt-2 line-clamp-3">{m.bio}</p>
                </div>
                {canEdit && (
                  <div className="flex justify-end gap-2 pt-3 border-t border-stone-100">
                    <button onClick={() => setModal(m)} className="p-1.5 rounded border hover:bg-stone-50 cursor-pointer"><Edit3 className="w-3.5 h-3.5" /></button>
                    <button onClick={() => setDeleteTarget(m)} className="p-1.5 rounded border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"><Trash2 className="w-3.5 h-3.5" /></button>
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
              <h2 className="text-lg font-semibold">{modal._id ? 'Edit Team Member' : 'Add Team Member'}</h2>
              <button onClick={() => setModal(null)}><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleSave} className="space-y-3 text-sm">
              <input required placeholder="Full Name *" value={modal.name} onChange={(e) => setModal({ ...modal, name: e.target.value })} className="w-full px-3 py-2 border rounded-lg" />
              <input required placeholder="Designation *" value={modal.designation} onChange={(e) => setModal({ ...modal, designation: e.target.value })} className="w-full px-3 py-2 border rounded-lg" />
              <div className="grid grid-cols-2 gap-3">
                <input placeholder="Experience (e.g. 12+ Years)" value={modal.experienceYears || ''} onChange={(e) => setModal({ ...modal, experienceYears: e.target.value })} className="px-3 py-2 border rounded-lg" />
                <input placeholder="Specialty" value={modal.specialty || ''} onChange={(e) => setModal({ ...modal, specialty: e.target.value })} className="px-3 py-2 border rounded-lg" />
              </div>
              <textarea rows={3} placeholder="Short Bio" value={modal.bio || ''} onChange={(e) => setModal({ ...modal, bio: e.target.value })} className="w-full px-3 py-2 border rounded-lg" />
              <ImagePicker label="Portrait Photo" value={modal.photo || ''} onChange={(url, pub) => setModal({ ...modal, photo: url, photoPublicId: pub })} folder="team" />
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={modal.isPublished} onChange={(e) => setModal({ ...modal, isPublished: e.target.checked })} />
                <span className="text-xs">Published on About Us</span>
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
