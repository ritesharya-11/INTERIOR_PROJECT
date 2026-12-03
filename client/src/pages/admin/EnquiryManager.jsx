import { useEffect, useState, useCallback } from 'react';
import { Trash2, Mail, Phone, MapPin } from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import AdminPageHeader from '../../components/admin/AdminPageHeader';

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
    <div className="space-y-7">
      <AdminPageHeader
        eyebrow="Client Inquiries"
        title="Enquiries & Messages"
        description="Track inbound studio contact forms and tailored project consultation requests."
      />

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setTab('messages')}
          className={tab === 'messages' ? 'admin-btn-primary' : 'admin-btn-outline'}
        >
          Contact Messages ({messages.length})
        </button>
        <button
          onClick={() => setTab('enquiries')}
          className={tab === 'enquiries' ? 'admin-btn-primary' : 'admin-btn-outline'}
        >
          Service Enquiries ({enquiries.length})
        </button>
      </div>

      {loading ? (
        <div className="h-48 bg-white border border-[#1E1B18]/10 animate-pulse" />
      ) : tab === 'messages' ? (
        messages.length === 0 ? (
          <div className="p-12 admin-card text-center text-sm text-[#7A6F64]">
            No contact messages submitted yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {messages.map((m) => (
              <div
                key={m._id}
                className="admin-card admin-card-hover border-l-2 border-l-[#B8924A] p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="admin-badge-neutral">From: {m.sourcePage}</span>
                      <h3 className="font-heading text-2xl font-normal text-[#1E1B18] mt-1.5">
                        {m.name}
                      </h3>
                    </div>
                    {canEdit && (
                      <div className="flex items-center gap-1.5 shrink-0">
                        <select
                          value={m.status}
                          onChange={(e) => updateMessageStatus(m._id, e.target.value)}
                          className="px-3 py-1.5 border border-[#1E1B18]/20 bg-[#FAF8F5] text-xs font-medium uppercase tracking-[0.1em]"
                        >
                          <option value="unread">Unread</option>
                          <option value="read">Read</option>
                          <option value="replied">Replied</option>
                          <option value="archived">Archived</option>
                        </select>
                        <button
                          onClick={() => setDeleteTarget({ kind: 'message', id: m._id })}
                          className="admin-btn-danger p-1.5"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-4 text-xs text-[#5C534A]">
                    <span className="flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-[#B8924A]" /> {m.email}
                    </span>
                    {m.phone && (
                      <span className="flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-[#B8924A]" /> {m.phone}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-[#1E1B18]/85 pt-2 border-t border-[#1E1B18]/10 leading-relaxed">
                    {m.message}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )
      ) : enquiries.length === 0 ? (
        <div className="p-12 admin-card text-center text-sm text-[#7A6F64]">
          No service enquiries submitted yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {enquiries.map((eq) => (
            <div
              key={eq._id}
              className="admin-card admin-card-hover border-l-2 border-l-[#B8924A] p-6 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="admin-badge-draft">
                      {eq.service?.title || eq.serviceCategory?.name || eq.projectType || 'Enquiry'}
                    </span>
                    <h3 className="font-heading text-2xl font-normal text-[#1E1B18] mt-1.5">
                      {eq.name}
                    </h3>
                  </div>
                  {canEdit && (
                    <div className="flex items-center gap-1.5 shrink-0">
                      <select
                        value={eq.status}
                        onChange={(e) => updateEnquiryStatus(eq._id, e.target.value)}
                        className="px-3 py-1.5 border border-[#1E1B18]/20 bg-[#FAF8F5] text-xs font-medium uppercase tracking-[0.1em]"
                      >
                        <option value="new">New</option>
                        <option value="in_review">In Review</option>
                        <option value="contacted">Contacted</option>
                        <option value="quoted">Quoted</option>
                        <option value="closed">Closed</option>
                      </select>
                      <button
                        onClick={() => setDeleteTarget({ kind: 'enquiry', id: eq._id })}
                        className="admin-btn-danger p-1.5"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-[#5C534A]">
                  <span className="flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-[#B8924A]" /> {eq.email}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-[#B8924A]" /> {eq.phone}
                  </span>
                  {eq.location && (
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#B8924A]" /> {eq.location}
                    </span>
                  )}
                  {eq.propertySize && <span>Area: {eq.propertySize}</span>}
                  {eq.budgetRange && <span>Budget: {eq.budgetRange}</span>}
                </div>
                {eq.message && (
                  <p className="text-sm text-[#1E1B18]/85 pt-2 border-t border-[#1E1B18]/10 leading-relaxed">
                    {eq.message}
                  </p>
                )}
              </div>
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
