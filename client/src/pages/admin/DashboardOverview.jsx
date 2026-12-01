import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FileText,
  Layers,
  FolderKanban,
  Images,
  Inbox,
  MessageSquareQuote,
  Users,
  ArrowRight,
  Cloud,
} from 'lucide-react';
import api from '../../services/api';

export default function DashboardOverview() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/admin/dashboard')
      .then((res) => setData(res.data.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <div key={i} className="h-28 bg-white rounded-xl animate-pulse border border-stone-200" />
        ))}
      </div>
    );
  }

  const c = data?.counts || {};
  const statCards = [
    { label: 'Total Pages', value: `${c.publishedPages || 0} / ${c.pages || 0}`, sub: 'Published / Total', icon: FileText, to: '/admin/pages' },
    { label: 'Page Sections', value: c.sections || 0, sub: 'Structured Blocks', icon: Layers, to: '/admin/pages' },
    { label: 'Services', value: c.services || 0, sub: 'Home, Industrial, Commercial', icon: Layers, to: '/admin/services' },
    { label: 'Projects', value: c.projects || 0, sub: 'Portfolio Case Studies', icon: FolderKanban, to: '/admin/projects' },
    { label: 'Gallery Media', value: c.gallery || 0, sub: 'Categorized Images', icon: Images, to: '/admin/gallery' },
    { label: 'New Enquiries', value: c.newEnquiries || 0, sub: 'Pending Follow-Up', icon: Inbox, to: '/admin/enquiries' },
    { label: 'Unread Messages', value: c.unreadMessages || 0, sub: 'Contact Submissions', icon: Inbox, to: '/admin/enquiries' },
    { label: 'Team & Testimonials', value: `${c.team || 0} / ${c.testimonials || 0}`, sub: 'Members / Reviews', icon: Users, to: '/admin/team' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-stone-900">CMS Dashboard Overview</h1>
          <p className="text-sm text-stone-500 mt-0.5">
            Real-time snapshot of all pages, catalog items, and client submissions in MongoDB.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs px-3 py-1.5 rounded-lg bg-white border border-stone-200">
          <Cloud className="w-4 h-4 text-[#B8924A]" />
          <span>
            Media Storage:{' '}
            <strong>{data?.cloudinaryConfigured ? 'Cloudinary Active' : 'Local Express Uploads (Ready for Cloudinary)'}</strong>
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              to={card.to}
              className="bg-white rounded-xl p-5 border border-stone-200 hover:border-[#B8924A] transition-colors flex flex-col justify-between group"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium uppercase tracking-wider text-stone-500">
                  {card.label}
                </span>
                <Icon className="w-4 h-4 text-[#B8924A]" />
              </div>
              <div className="mt-3">
                <p className="text-3xl font-semibold text-stone-900">{card.value}</p>
                <p className="text-xs text-stone-500 mt-1 flex items-center justify-between">
                  <span>{card.sub}</span>
                  <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </p>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Recent Submissions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-stone-200 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-stone-900">Recent Service Enquiries</h2>
            <Link to="/admin/enquiries" className="text-xs text-[#B8924A] hover:underline">
              View All
            </Link>
          </div>
          {data?.recentEnquiries?.length ? (
            <div className="divide-y divide-stone-100">
              {data.recentEnquiries.map((e) => (
                <div key={e._id} className="py-3 flex items-center justify-between text-sm">
                  <div>
                    <p className="font-medium text-stone-800">{e.name}</p>
                    <p className="text-xs text-stone-500">
                      {e.serviceCategory?.name || e.projectType || 'Consultation'} · {e.phone}
                    </p>
                  </div>
                  <span className="text-[11px] uppercase px-2 py-0.5 rounded bg-stone-100 text-stone-700">
                    {e.status}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-stone-400 py-4">No service enquiries yet.</p>
          )}
        </div>

        <div className="bg-white rounded-xl border border-stone-200 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-stone-900">Recent Contact Messages</h2>
            <Link to="/admin/enquiries" className="text-xs text-[#B8924A] hover:underline">
              View All
            </Link>
          </div>
          {data?.recentMessages?.length ? (
            <div className="divide-y divide-stone-100">
              {data.recentMessages.map((m) => (
                <div key={m._id} className="py-3 flex items-center justify-between text-sm gap-4">
                  <div className="min-w-0">
                    <p className="font-medium text-stone-800 truncate">{m.name}</p>
                    <p className="text-xs text-stone-500 truncate">{m.message}</p>
                  </div>
                  <span className="text-[11px] uppercase px-2 py-0.5 rounded bg-amber-50 text-amber-800 shrink-0">
                    {m.status}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-stone-400 py-4">No contact messages yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
