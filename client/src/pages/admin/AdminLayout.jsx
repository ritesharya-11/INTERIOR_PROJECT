import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  FileText,
  Layers,
  FolderKanban,
  Images,
  MessageSquareQuote,
  Users,
  Inbox,
  Menu as MenuIcon,
  Settings,
  Search,
  ShieldCheck,
  ExternalLink,
  LogOut,
  X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useSite } from '../../context/SiteContext';

export default function AdminLayout() {
  const { admin, logout, isSuperAdmin } = useAuth();
  const { settings } = useSite();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navGroups = [
    {
      label: 'Studio',
      items: [
        { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
        { to: '/admin/pages', label: 'Pages & Sections', icon: FileText },
        { to: '/admin/navigation', label: 'Navigation & Footer', icon: MenuIcon },
      ],
    },
    {
      label: 'Portfolio & Craft',
      items: [
        { to: '/admin/services', label: 'Services & Categories', icon: Layers },
        { to: '/admin/projects', label: 'Projects', icon: FolderKanban },
        { to: '/admin/gallery', label: 'Gallery', icon: Images },
        { to: '/admin/testimonials', label: 'Testimonials', icon: MessageSquareQuote },
        { to: '/admin/team', label: 'Team Members', icon: Users },
      ],
    },
    {
      label: 'Inquiries & Config',
      items: [
        { to: '/admin/enquiries', label: 'Enquiries & Messages', icon: Inbox },
        { to: '/admin/settings', label: 'Website Settings', icon: Settings },
        { to: '/admin/seo', label: 'SEO Management', icon: Search },
        ...(isSuperAdmin ? [{ to: '/admin/users', label: 'Admin Users', icon: ShieldCheck }] : []),
      ],
    },
  ];

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  const initials = (admin?.name || 'P')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0].toUpperCase())
    .join('');

  return (
    <div data-admin-scope className="min-h-screen bg-[#FAF8F5] text-[#1E1B18] flex">
      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-[#171411]/70 backdrop-blur-[2px] lg:hidden"
        />
      )}

      {/* Architectural Espresso Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-56 bg-[#171411] text-[#EFE9E1] border-r border-[#C9A45C]/20 flex flex-col shrink-0 transition-transform duration-200 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
          }`}
      >
        <div className="px-4 py-4 border-b border-white/10 flex items-center justify-between gap-2">
          <Link to="/admin" className="block min-w-0 group">
            {settings?.logo ? (
              <img
                src={settings.logoLight || settings.logo}
                alt={settings?.brandName || 'Prikshita Interiors'}
                className="h-14 w-auto max-w-[165px] object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)] transition-transform duration-200 group-hover:scale-[1.02]"
              />
            ) : (
              <p className="font-heading text-lg tracking-[0.08em] uppercase text-[#FAF8F5] leading-tight">
                {settings?.brandName || 'Prikshita Interiors'}
              </p>
            )}
            <div className="flex items-center gap-2 mt-2">
              <span className="h-px w-4 bg-[#C9A45C]/60" />
              <span className="text-[9px] font-medium uppercase tracking-[0.24em] text-[#C9A45C]">
                Admin Studio
              </span>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
            className="lg:hidden p-1.5 text-[#EFE9E1]/60 hover:text-white border border-white/10"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav className="admin-sidebar-scroll flex-1 overflow-y-auto px-2.5 py-3.5 space-y-4">
          {navGroups.map((group) => (
            <div key={group.label} className="space-y-1">
              <p className="px-2.5 text-[9.5px] font-medium uppercase tracking-[0.22em] text-[#C9A45C]/65 mb-1.5">
                {group.label}
              </p>
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={() => setSidebarOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-2.5 px-2.5 py-2 rounded-none text-[12.5px] transition-all ${
                        isActive
                          ? 'bg-[#B8924A] text-[#171411] font-semibold shadow-sm'
                          : 'text-[#EFE9E1]/80 hover:bg-white/[0.06] hover:text-[#FAF8F5] border-l-2 border-transparent hover:border-[#C9A45C]/40'
                      }`
                    }
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </NavLink>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="p-3 border-t border-white/10 bg-[#14110F] space-y-2.5">
          <div className="flex items-center gap-2.5 p-2 border border-white/10 bg-[#1E1B18]/70">
            <div className="w-8 h-8 bg-[#B8924A]/15 border border-[#C9A45C]/40 text-[#C9A45C] font-heading text-sm font-medium flex items-center justify-center shrink-0">
              {initials}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-[#FAF8F5] truncate">{admin?.name}</p>
              <p className="text-[9.5px] uppercase tracking-[0.18em] text-[#C9A45C] mt-0.5 truncate">
                {admin?.role?.replace('_', ' ')}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="flex-1 flex items-center justify-center gap-1.5 py-2 px-2.5 border border-white/15 bg-white/[0.04] hover:border-[#C9A45C]/60 hover:bg-[#B8924A]/15 text-[10.5px] uppercase tracking-[0.15em] text-[#FAF8F5] transition-colors"
            >
              <ExternalLink className="w-3 h-3 text-[#C9A45C]" />
              <span>Live Site</span>
            </a>
            <button
              type="button"
              onClick={handleLogout}
              className="p-2 border border-white/15 bg-white/[0.04] hover:bg-red-900/60 hover:border-red-500/50 text-[#EFE9E1] transition-colors cursor-pointer"
              title="Sign Out"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Workspace */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="lg:hidden h-14 bg-[#FAF8F5] border-b border-[#1E1B18]/15 px-4 flex items-center justify-between sticky top-0 z-30">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open menu"
            className="p-2 border border-[#1E1B18]/15 bg-white text-[#1E1B18] hover:border-[#B8924A]"
          >
            <MenuIcon className="w-5 h-5" />
          </button>
          <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B8924A]">
            Admin Studio
          </span>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-8 lg:px-10 lg:py-9 max-w-[1360px] w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
