import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, Mail, ArrowRight, Loader2, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useSite } from '../../context/SiteContext';
import { useToast } from '../../context/ToastContext';
import { resolveMediaUrl } from '../../services/api';

export default function AdminLogin() {
  const { login } = useAuth();
  const { settings } = useSite();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      showToast('Welcome to Prikshita Interiors CMS');
      navigate('/admin');
    } catch (err) {
      const msg = err.response?.data?.message || 'Invalid login credentials';
      setError(msg);
      showToast(msg, 'error');
    } finally {
      setLoading(false);
    }
  };

  const brandLogo = settings?.logo || resolveMediaUrl('/uploads/brand/prikshita-logo-horizontal.png');
  const showcaseImage = resolveMediaUrl('/uploads/seed/hero-luxury-living.jpg');

  return (
    <div
      className="min-h-screen bg-[#FAF8F5] text-[#1E1B18] flex items-center justify-center p-4 sm:p-8 relative overflow-hidden"
      style={{
        backgroundImage:
          'radial-gradient(circle at 50% 40%, rgba(239, 233, 225, 0.85) 0%, rgba(250, 248, 245, 0.98) 70%), linear-gradient(to right, rgba(30, 27, 24, 0.025) 1px, transparent 1px), linear-gradient(to bottom, rgba(30, 27, 24, 0.025) 1px, transparent 1px)',
        backgroundSize: '100% 100%, 48px 48px, 48px 48px',
      }}
    >
      <div className="relative z-10 max-w-5xl w-full grid grid-cols-1 md:grid-cols-12 border border-[#1E1B18]/15 bg-[#FAF8F5] shadow-[0_28px_80px_-24px_rgba(30,27,24,0.28)]">
        {/* Left Architectural Atelier Showcase */}
        <div className="md:col-span-5 relative bg-[#EFE9E1] border-b md:border-b-0 md:border-r border-[#B8924A]/35 p-6 sm:p-10 flex flex-col items-center justify-between text-center overflow-hidden">
          {/* Subtle Top Accent Hairline */}
          <span
            aria-hidden="true"
            className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#B8924A] via-[#C9A45C] to-transparent"
          />

          {/* Top Editorial Bar */}
          <div className="w-full flex items-center justify-between text-[10px] uppercase tracking-[0.24em] text-[#7A6F64]">
            <span>Prikshita</span>
            <span className="h-[1px] flex-1 mx-3 bg-[#B8924A]/30" />
            <span>Studio Portal</span>
          </div>

          {/* Seamless Brand Crest + Architectural Arched Interior Window */}
          <div className="my-6 sm:my-8 flex flex-col items-center space-y-5 sm:space-y-6 w-full">
            <img
              src={brandLogo}
              alt={settings?.brandName || 'Prikshita Interiors'}
              className="h-11 sm:h-14 w-auto max-w-[190px] sm:max-w-[215px] object-contain drop-shadow-[0_1px_2px_rgba(30,27,24,0.08)]"
            />

            <div className="relative w-36 h-44 sm:w-48 sm:h-56 rounded-t-full p-1.5 border border-[#B8924A]/45 bg-[#FAF8F5] shadow-[0_18px_40px_-18px_rgba(30,27,24,0.28)]">
              <div className="w-full h-full rounded-t-full overflow-hidden bg-[#171411] relative">
                <img
                  src={showcaseImage}
                  alt="Prikshita Interiors Architectural Salon"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#171411]/55 via-transparent to-[#171411]/10"
                />
              </div>
            </div>
          </div>

          {/* Editorial Manifesto Footer */}
          <div className="w-full pt-4 border-t border-[#1E1B18]/10 space-y-1.5">
            <p className="font-heading text-xl sm:text-2xl italic text-[#1E1B18]">
              Material. Meaning. Mood.
            </p>
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#B8924A] font-medium">
              Content Management System
            </p>
          </div>
        </div>

        {/* Right Sign In Form */}
        <div className="md:col-span-7 relative bg-[#171411] text-[#FAF8F5] p-6 sm:p-12 flex flex-col justify-center space-y-6 sm:space-y-7 overflow-hidden">
          <span
            aria-hidden="true"
            className="hidden md:block absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#C9A45C]/50 via-[#B8924A]/20 to-transparent"
          />

          <div className="space-y-2.5 border-b border-white/10 pb-5 sm:pb-6">
            <div className="flex items-center gap-2">
              <span aria-hidden="true" className="w-1.5 h-1.5 rotate-45 bg-[#C9A45C]" />
              <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#C9A45C]">
                Authenticated Access
              </p>
            </div>
            <h1 className="font-heading text-3xl sm:text-[2.65rem] font-normal text-[#FAF8F5] tracking-tight leading-none">
              Studio <span className="font-accent italic text-[#C9A45C]">Sign In</span>
            </h1>
            <p className="text-sm text-[#EFE9E1]/65 leading-relaxed max-w-md pt-1">
              Manage editorial pages, sections, services, projects, gallery curation, SEO &amp; brand settings.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label
                htmlFor="admin-email"
                className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#EFE9E1]/75"
              >
                Email Address
              </label>
              <div className="relative group">
                <Mail className="w-4 h-4 text-[#C9A45C]/65 group-focus-within:text-[#C9A45C] transition-colors absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="admin-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@prikshitainteriors.com"
                  className="w-full pl-10 pr-4 py-3.5 bg-[#1E1B18]/80 border border-white/15 rounded-none text-sm text-[#FAF8F5] placeholder:text-white/30 focus:outline-none focus:border-[#C9A45C] focus:bg-[#1E1B18] transition-colors"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="admin-password"
                className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#EFE9E1]/75"
              >
                Password
              </label>
              <div className="relative group">
                <Lock className="w-4 h-4 text-[#C9A45C]/65 group-focus-within:text-[#C9A45C] transition-colors absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-11 py-3.5 bg-[#1E1B18]/80 border border-white/15 rounded-none text-sm text-[#FAF8F5] placeholder:text-white/30 focus:outline-none focus:border-[#C9A45C] focus:bg-[#1E1B18] transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#EFE9E1]/50 hover:text-[#C9A45C] transition-colors cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="p-3.5 bg-red-950/60 border border-red-600/50 rounded-none text-xs text-red-200">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="group w-full py-3.5 rounded-none bg-[#B8924A] hover:bg-[#C9A45C] text-[#171411] font-semibold text-xs uppercase tracking-[0.22em] flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  <span>Enter Studio CMS</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </>
              )}
            </button>
          </form>

          <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-[#EFE9E1]/55">
            <Link
              to="/"
              className="hover:text-[#C9A45C] transition-colors uppercase tracking-[0.14em] text-[11px]"
            >
              &larr; Return to Public Site
            </Link>
            <span className="uppercase tracking-[0.14em] text-[11px]">Role-Based Access</span>
          </div>
        </div>
      </div>
    </div>
  );
}
