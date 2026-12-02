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

  const navItems = [
    { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
    { to: '/admin/pages', label: 'Pages & Sections', icon: FileText },
    { to: '/admin/services', label: 'Services & Categories', icon: Layers },
    { to: '/admin/projects', label: 'Projects', icon: FolderKanban },
    { to: '/admin/gallery', label: 'Gallery', icon: Images },
    { to: '/admin/testimonials', label: 'Testimonials', icon: MessageSquareQuote },
    { to: '/admin/team', label: 'Team Members', icon: Users },
    { to: '/admin/enquiries', label: 'Enquiries & Messages', icon: Inbox },
    { to: '/admin/navigation', label: 'Navigation & Footer', icon: MenuIcon },
    { to: '/admin/settings', label: 'Website Settings', icon: Settings },
    { to: '/admin/seo', label: 'SEO Management', icon: Search },
    ...(isSuperAdmin ? [{ to: '/admin/users', label: 'Admin Users', icon: ShieldCheck }] : []),
  ];

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-stone-100 text-stone-900 flex">
      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-64 bg-[#1B1815] text-stone-200 flex flex-col shrink-0 transition-transform duration-200 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
          }`}
      >
        <div className="p-5 border-b border-white/10 flex items-center justify-between">
          <Link to="/admin" className="block min-w-0">
            {settings?.logo ? (
              <img
                src={settings.logoLight || settings.logo}
                alt={settings?.brandName || 'Prikshita Interiors'}
                className="h-11 w-auto max-w-[185px] object-contain drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]"
              />
            ) : (
              <p className="font-heading text-base tracking-wider uppercase text-white leading-tight">
                {settings?.brandName || 'Prikshita CMS'}
              </p>
            )}
            <span className="block text-[10px] uppercase tracking-[0.2em] text-[#C9A45C] mt-1.5">
              Admin Studio
            </span>
          </Link>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-stone-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-medium tracking-wide transition-colors ${isActive
                    ? 'bg-[#B8924A] text-[#171411] font-semibold'
                    : 'text-stone-300 hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10 space-y-3">
          <div className="px-2">
            <p className="text-xs font-medium text-white truncate">{admin?.name}</p>
            <p className="text-[10px] uppercase tracking-wider text-[#C9A45C]">
              {admin?.role?.replace('_', ' ')}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-white/10 hover:bg-white/15 text-xs text-white transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Live Site</span>
            </a>
            <button
              onClick={handleLogout}
              className="p-2 rounded-lg bg-white/10 hover:bg-red-600/80 text-white transition-colors cursor-pointer"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 bg-white border-b border-stone-200 px-4 sm:px-8 flex items-center justify-between sticky top-0 z-30">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 rounded-lg hover:bg-stone-100"
          >
            <MenuIcon className="w-5 h-5" />
          </button>
          <p className="text-xs text-stone-500 hidden sm:block">
            100% Dynamic CMS — Changes reflect immediately on the live website.
          </p>
          <div className="flex items-center gap-3 text-xs">
            <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-medium">
              MongoDB Connected
            </span>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
