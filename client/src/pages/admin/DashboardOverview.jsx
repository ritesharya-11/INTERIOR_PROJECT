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
  ArrowUpRight,
  Cloud,
} from 'lucide-react';
import api from '../../services/api';
import AdminPageHeader from '../../components/admin/AdminPageHeader';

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
      <div className="space-y-8">
        <div className="h-20 bg-white border border-[#1E1B18]/10 animate-pulse" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div key={i} className="aspect-[5/4] bg-white border border-[#1E1B18]/10 animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  const c = data?.counts || {};
  const statCards = [
    { label: 'Total Pages', value: `${c.publishedPages || 0} / ${c.pages || 0}`, sub: 'Published / Total', icon: FileText, to: '/admin/pages' },
    { label: 'Page Sections', value: c.sections || 0, sub: 'Structured Blocks', icon: Layers, to: '/admin/pages' },
    { label: 'Services', value: c.services || 0, sub: 'Home, Industrial, Commercial', icon: Layers, to: '/admin/services' },
    { label: 'Projects', value: c.projects || 0, sub: 'Portfolio Case Studies', icon: FolderKanban, to: '/admin/projects' },
    { label: 'Gallery Media', value: c.gallery || 0, sub: 'Curated Studio Imagery', icon: Images, to: '/admin/gallery' },
    { label: 'New Enquiries', value: c.newEnquiries || 0, sub: 'Pending Follow-Up', icon: Inbox, to: '/admin/enquiries' },
    { label: 'Unread Messages', value: c.unreadMessages || 0, sub: 'Contact Submissions', icon: Inbox, to: '/admin/enquiries' },
    { label: 'Team & Reviews', value: `${c.team || 0} / ${c.testimonials || 0}`, sub: 'Members / Testimonials', icon: Users, to: '/admin/team' },
  ];

  return (
    <div className="space-y-8">
      <AdminPageHeader
        eyebrow="Studio Overview"
        title="CMS Architecture & Telemetry"
        description="Curate editorial pages, project case studies, services, gallery assets, and client consultations."
        actions={
          <div className="flex items-center gap-2.5 px-4 py-2.5 bg-white border border-[#1E1B18]/15 text-xs text-[#5C534A]">
            <Cloud className="w-4 h-4 text-[#B8924A] shrink-0" />
            <span>
              Media:{' '}
              <strong className="font-semibold text-[#1E1B18]">
                {data?.cloudinaryConfigured ? 'Cloudinary Active' : 'Express Storage'}
              </strong>
            </span>
          </div>
        }
      />

      {/* Square Architectural Stat Tiles */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {statCards.map((card, idx) => {
          const Icon = card.icon;
          const indexNum = String(idx + 1).padStart(2, '0');
          return (
            <Link
              key={card.label}
              to={card.to}
              className="admin-card admin-card-hover border-t-2 border-t-[#B8924A] p-6 aspect-[5/4] flex flex-col justify-between group"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="w-10 h-10 bg-[#EFE9E1] border border-[#B8924A]/35 flex items-center justify-center shrink-0 group-hover:bg-[#1E1B18] group-hover:border-[#1E1B18] transition-colors">
                  <Icon className="w-4 h-4 text-[#B8924A] group-hover:text-[#C9A45C]" />
                </div>
                <span className="font-heading text-lg italic text-[#B8924A]/70">
                  {indexNum}
                </span>
              </div>

              <div className="space-y-2">
                <p className="font-heading text-4xl xl:text-[2.65rem] font-normal text-[#1E1B18] leading-none tabular-nums">
                  {card.value}
                </p>
                <div className="pt-2 border-t border-[#1E1B18]/10">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1E1B18]">
                    {card.label}
                  </p>
                  <p className="text-xs text-[#7A6F64] mt-0.5 flex items-center justify-between gap-2">
                    <span className="truncate">{card.sub}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#B8924A] shrink-0 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </p>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Recent Client Submissions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="admin-card flex flex-col">
          <div className="px-6 py-4 bg-[#EFE9E1]/55 border-b border-[#1E1B18]/10 flex items-center justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#B8924A] font-medium">Consultations</p>
              <h2 className="font-heading text-2xl font-normal text-[#1E1B18]">Recent Service Enquiries</h2>
            </div>
            <Link
              to="/admin/enquiries"
              className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#1E1B18] border-b border-[#B8924A] pb-0.5 hover:text-[#B8924A] transition-colors"
            >
              View All
            </Link>
          </div>

          <div className="p-6 flex-1">
            {data?.recentEnquiries?.length ? (
              <div className="divide-y divide-[#1E1B18]/10">
                {data.recentEnquiries.map((e) => (
                  <div key={e._id} className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <p className="font-medium text-sm text-[#1E1B18] truncate">{e.name}</p>
                      <p className="text-xs text-[#7A6F64] mt-0.5 truncate">
                        {e.serviceCategory?.name || e.projectType || 'Consultation'} · {e.phone}
                      </p>
                    </div>
                    <span className="admin-badge-neutral shrink-0">{e.status}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-[#7A6F64] py-6 text-center">No service enquiries yet.</p>
            )}
          </div>
        </div>

        <div className="admin-card flex flex-col">
          <div className="px-6 py-4 bg-[#EFE9E1]/55 border-b border-[#1E1B18]/10 flex items-center justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#B8924A] font-medium">Inbox</p>
              <h2 className="font-heading text-2xl font-normal text-[#1E1B18]">Recent Contact Messages</h2>
            </div>
            <Link
              to="/admin/enquiries"
              className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#1E1B18] border-b border-[#B8924A] pb-0.5 hover:text-[#B8924A] transition-colors"
            >
              View All
            </Link>
          </div>

          <div className="p-6 flex-1">
            {data?.recentMessages?.length ? (
              <div className="divide-y divide-[#1E1B18]/10">
                {data.recentMessages.map((m) => (
                  <div key={m._id} className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <p className="font-medium text-sm text-[#1E1B18] truncate">{m.name}</p>
                      <p className="text-xs text-[#7A6F64] mt-0.5 truncate">{m.message}</p>
                    </div>
                    <span className="admin-badge-draft shrink-0">{m.status}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-[#7A6F64] py-6 text-center">No contact messages yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
