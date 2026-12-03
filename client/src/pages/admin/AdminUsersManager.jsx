import { useEffect, useState, useCallback } from 'react';
import { Plus, Trash2, Shield, X, Loader2, Edit3 } from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import AdminPageHeader from '../../components/admin/AdminPageHeader';

export default function AdminUsersManager() {
  const { admin: currentAdmin } = useAuth();
  const { showToast } = useToast();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/admin/users');
      setUsers(data.data || []);
    } catch {
      showToast('Failed to load admin users', 'error');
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
        await api.put(`/admin/users/${modal._id}`, modal);
        showToast('Admin updated');
      } else {
        await api.post('/admin/users', modal);
        showToast('Admin user created');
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
      await api.delete(`/admin/users/${deleteTarget._id}`);
      showToast('Admin deleted');
      setDeleteTarget(null);
      load();
    } catch (err) {
      showToast(err.response?.data?.message || 'Delete failed', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-7">
      <AdminPageHeader
        eyebrow="Access Control"
        title="Admin Users & Roles"
        description="Assign Super Admin, Content Editor, or Read-Only Viewer roles across studio team accounts."
        actions={
          <button
            onClick={() => setModal({ name: '', email: '', password: '', role: 'editor', isActive: true })}
            className="admin-btn-primary"
          >
            <Plus className="w-4 h-4" /> New Admin User
          </button>
        }
      />

      {loading ? (
        <div className="h-40 bg-white border border-[#1E1B18]/10 animate-pulse" />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {users.map((u) => (
            <div
              key={u._id}
              className="admin-card admin-card-hover border-t-2 border-t-[#B8924A] p-6 aspect-[6/5] flex flex-col justify-between"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="w-10 h-10 bg-[#EFE9E1] border border-[#B8924A]/35 flex items-center justify-center shrink-0">
                  <Shield className="w-4 h-4 text-[#B8924A]" />
                </div>
                <span className="admin-badge-neutral">{u.role.replace('_', ' ')}</span>
              </div>

              <div className="space-y-1">
                <h3 className="font-heading text-2xl font-normal text-[#1E1B18]">{u.name}</h3>
                <p className="text-xs text-[#7A6F64] font-mono break-all">{u.email}</p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-[#1E1B18]/10">
                <span className={u.isActive !== false ? 'admin-badge-live' : 'admin-badge-draft'}>
                  {u.isActive !== false ? 'Active' : 'Inactive'}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setModal({ ...u, password: '' })}
                    className="admin-btn-outline py-1.5 px-3"
                  >
                    <Edit3 className="w-3.5 h-3.5 text-[#B8924A]" /> Edit
                  </button>
                  {u._id !== currentAdmin?._id && (
                    <button onClick={() => setDeleteTarget(u)} className="admin-btn-danger p-1.5">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {modal && (
        <div className="admin-modal-backdrop">
          <div className="admin-modal-box max-w-md">
            <div className="admin-modal-header">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#B8924A]">Studio Credentials</p>
                <h2 className="font-heading text-2xl font-normal text-[#1E1B18]">
                  {modal._id ? 'Edit Admin User' : 'Create Admin User'}
                </h2>
              </div>
              <button onClick={() => setModal(null)} className="p-1.5 text-[#5C534A] hover:text-[#1E1B18]">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-4 text-sm bg-white">
              <input
                required
                placeholder="Name *"
                value={modal.name}
                onChange={(e) => setModal({ ...modal, name: e.target.value })}
                className="admin-input"
              />
              <input
                required
                type="email"
                disabled={Boolean(modal._id)}
                placeholder="Email *"
                value={modal.email}
                onChange={(e) => setModal({ ...modal, email: e.target.value })}
                className="admin-input disabled:bg-[#EFE9E1]/60"
              />
              <input
                type="password"
                required={!modal._id}
                placeholder={modal._id ? 'New Password (leave blank to keep)' : 'Password *'}
                value={modal.password || ''}
                onChange={(e) => setModal({ ...modal, password: e.target.value })}
                className="admin-input"
              />
              <select
                value={modal.role}
                onChange={(e) => setModal({ ...modal, role: e.target.value })}
                className="admin-input"
              >
                <option value="super_admin">Super Admin</option>
                <option value="editor">Editor</option>
                <option value="viewer">Viewer (Read-Only)</option>
              </select>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={modal.isActive !== false}
                  onChange={(e) => setModal({ ...modal, isActive: e.target.checked })}
                  className="accent-[#B8924A]"
                />
                <span className="text-xs font-medium">Account Active</span>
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
        title="Delete Admin User"
        message={`Delete admin account "${deleteTarget?.email}"?`}
        confirmLabel="Delete"
        loading={saving}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
