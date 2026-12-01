import { useEffect, useState, useCallback } from 'react';
import { Trash2, Mail, Phone, MapPin } from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import ConfirmDialog from '../../components/common/ConfirmDialog';

export default function EnquiryManager() {
  const { canEdit } = useAuth();
  const { showToast } = useToast();

  const [tab, setTab] = useState('messages');
  const [messages, setMessages] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [saving, setSaving] = useState(false);

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [mRes, eRes] = await Promise.all([
        api.get('/admin/contact-messages'),
        api.get('/admin/enquiries'),
      ]);
      setMessages(mRes.data.data || []);
      setEnquiries(eRes.data.data || []);
    } catch {
      showToast('Failed to load submissions', 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const updateMessageStatus = async (id, status) => {
    try {
      await api.put(`/admin/contact-messages/${id}`, { status });
      setMessages((prev) => prev.map((m) => (m._id === id ? { ...m, status } : m)));
      showToast('Message status updated');
    } catch {
      showToast('Update failed', 'error');
    }
  };

  const updateEnquiryStatus = async (id, status) => {
    try {
      await api.put(`/admin/enquiries/${id}`, { status });
      setEnquiries((prev) => prev.map((e) => (e._id === id ? { ...e, status } : e)));
      showToast('Enquiry status updated');
    } catch {
      showToast('Update failed', 'error');
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setSaving(true);
    try {
      if (deleteTarget.kind === 'message') {
        await api.delete(`/admin/contact-messages/${deleteTarget.id}`);
      } else {
        await api.delete(`/admin/enquiries/${deleteTarget.id}`);
      }
      showToast('Submission deleted');
      setDeleteTarget(null);
      loadAll();
    } catch {
      showToast('Delete failed', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-stone-900">Enquiries & Contact Messages</h1>
        <p className="text-sm text-stone-500">
          All website contact forms and service consultation requests stored in MongoDB.
        </p>
      </div>

      <div className="flex gap-2 border-b border-stone-200 pb-3">
        <button
          onClick={() => setTab('messages')}
          className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider cursor-pointer ${
            tab === 'messages' ? 'bg-[#1E1B18] text-white' : 'bg-white text-stone-600 border border-stone-200'
          }`}
        >
          Contact Messages ({messages.length})
        </button>
        <button
          onClick={() => setTab('enquiries')}
          className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider cursor-pointer ${
            tab === 'enquiries' ? 'bg-[#1E1B18] text-white' : 'bg-white text-stone-600 border border-stone-200'
          }`}
        >
          Service Enquiries ({enquiries.length})
        </button>
      </div>

      {loading ? (
        <div className="h-48 bg-white rounded-xl animate-pulse border" />
      ) : tab === 'messages' ? (
        messages.length === 0 ? (
          <div className="p-10 bg-white rounded-xl border text-center text-sm text-stone-500">
            No contact messages submitted yet.
          </div>
        ) : (
          <div className="space-y-3">
            {messages.map((m) => (
              <div key={m._id} className="bg-white rounded-xl border border-stone-200 p-5 flex flex-col sm:flex-row justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-3">
                    <h3 className="font-semibold text-stone-900">{m.name}</h3>
                    <span className="text-[10px] uppercase px-2 py-0.5 rounded bg-stone-100 text-stone-600">
                      From: {m.sourcePage}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-4 text-xs text-stone-500">
                    <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5" /> {m.email}</span>
                    {m.phone && <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5" /> {m.phone}</span>}
                  </div>
                  <p className="text-sm text-stone-700 pt-1">{m.message}</p>
                </div>
                {canEdit && (
                  <div className="flex items-center gap-2 shrink-0 self-start">
                    <select
                      value={m.status}
                      onChange={(e) => updateMessageStatus(m._id, e.target.value)}
                      className="px-2.5 py-1.5 border rounded-lg text-xs"
                    >
                      <option value="unread">Unread</option>
                      <option value="read">Read</option>
                      <option value="replied">Replied</option>
                      <option value="archived">Archived</option>
                    </select>
                    <button
                      onClick={() => setDeleteTarget({ kind: 'message', id: m._id })}
                      className="p-2 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )
      ) : enquiries.length === 0 ? (
        <div className="p-10 bg-white rounded-xl border text-center text-sm text-stone-500">
          No service enquiries submitted yet.
        </div>
      ) : (
        <div className="space-y-3">
          {enquiries.map((eq) => (
            <div key={eq._id} className="bg-white rounded-xl border border-stone-200 p-5 flex flex-col sm:flex-row justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-semibold text-stone-900">{eq.name}</h3>
                  <span className="text-[10px] uppercase px-2 py-0.5 rounded bg-[#EFE9E1] text-[#6B5023] font-semibold">
                    {eq.service?.title || eq.serviceCategory?.name || eq.projectType || 'Enquiry'}
                  </span>
                </div>
                <div className="flex flex-wrap gap-4 text-xs text-stone-500">
                  <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5" /> {eq.email}</span>
                  <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5" /> {eq.phone}</span>
                  {eq.location && <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {eq.location}</span>}
                  {eq.propertySize && <span>Area: {eq.propertySize}</span>}
                  {eq.budgetRange && <span>Budget: {eq.budgetRange}</span>}
                </div>
                {eq.message && <p className="text-sm text-stone-700 pt-1">{eq.message}</p>}
              </div>
              {canEdit && (
                <div className="flex items-center gap-2 shrink-0 self-start">
                  <select
                    value={eq.status}
                    onChange={(e) => updateEnquiryStatus(eq._id, e.target.value)}
                    className="px-2.5 py-1.5 border rounded-lg text-xs"
                  >
                    <option value="new">New</option>
                    <option value="in_review">In Review</option>
                    <option value="contacted">Contacted</option>
                    <option value="quoted">Quoted</option>
                    <option value="closed">Closed</option>
                  </select>
                  <button
                    onClick={() => setDeleteTarget({ kind: 'enquiry', id: eq._id })}
                    className="p-2 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Submission"
        message="Permanently delete this record?"
        confirmLabel="Delete"
        loading={saving}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
