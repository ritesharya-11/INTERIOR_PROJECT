import { useEffect, useState, useCallback } from 'react';
import { Plus, Trash2, Shield, X, Loader2 } from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import ConfirmDialog from '../../components/common/ConfirmDialog';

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
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-stone-900">Admin Users & Roles</h1>
          <p className="text-sm text-stone-500">
            Role-based access control: Super Admin (full), Editor (content CRUD), Viewer (read-only).
          </p>
        </div>
        <button
          onClick={() => setModal({ name: '', email: '', password: '', role: 'editor', isActive: true })}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1E1B18] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#B8924A] cursor-pointer"
        >
          <Plus className="w-4 h-4" /> New Admin User
        </button>
      </div>

      {loading ? (
        <div className="h-40 bg-white rounded-xl animate-pulse border" />
      ) : (
        <div className="bg-white rounded-xl border border-stone-200 divide-y divide-stone-100">
          {users.map((u) => (
            <div key={u._id} className="p-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-[#B8924A]" />
                <div>
                  <p className="font-medium text-stone-900">{u.name}</p>
                  <p className="text-xs text-stone-500">{u.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs uppercase px-2.5 py-1 rounded-full bg-stone-100 text-stone-700 font-medium">
                  {u.role.replace('_', ' ')}
                </span>
                <button onClick={() => setModal({ ...u, password: '' })} className="px-3 py-1.5 border rounded-lg text-xs cursor-pointer">
                  Edit
                </button>
                {u._id !== currentAdmin?._id && (
                  <button onClick={() => setDeleteTarget(u)} className="p-1.5 border border-red-200 text-red-600 rounded-lg cursor-pointer">
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {modal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6 space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold">{modal._id ? 'Edit Admin User' : 'Create Admin User'}</h2>
              <button onClick={() => setModal(null)}><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleSave} className="space-y-3 text-sm">
              <input required placeholder="Name *" value={modal.name} onChange={(e) => setModal({ ...modal, name: e.target.value })} className="w-full px-3 py-2 border rounded-lg" />
              <input required type="email" disabled={Boolean(modal._id)} placeholder="Email *" value={modal.email} onChange={(e) => setModal({ ...modal, email: e.target.value })} className="w-full px-3 py-2 border rounded-lg disabled:bg-stone-100" />
              <input
                type="password"
                required={!modal._id}
                placeholder={modal._id ? 'New Password (leave blank to keep)' : 'Password *'}
                value={modal.password || ''}
                onChange={(e) => setModal({ ...modal, password: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />
              <select value={modal.role} onChange={(e) => setModal({ ...modal, role: e.target.value })} className="w-full px-3 py-2 border rounded-lg">
                <option value="super_admin">Super Admin</option>
                <option value="editor">Editor</option>
                <option value="viewer">Viewer (Read-Only)</option>
              </select>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={modal.isActive !== false} onChange={(e) => setModal({ ...modal, isActive: e.target.checked })} />
                <span className="text-xs">Account Active</span>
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
