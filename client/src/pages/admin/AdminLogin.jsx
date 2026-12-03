import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, Mail, ArrowRight, Loader2 } from 'lucide-react';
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

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1E1B18] flex items-center justify-center p-4 sm:p-8">
      <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-12 border border-[#1E1B18]/15 bg-white shadow-[0_24px_70px_-24px_rgba(30,27,24,0.22)]">
        {/* Left Architectural Showcase */}
        <div className="md:col-span-5 bg-[#EFE9E1] border-b md:border-b-0 md:border-r border-[#B8924A]/30 p-8 sm:p-10 flex flex-col items-center justify-between text-center">
          <div className="w-full flex items-center justify-between text-[10px] uppercase tracking-[0.24em] text-[#7A6F64]">
            <span>Prikshita</span>
            <span>Studio Portal</span>
          </div>

          <div className="my-8 p-4 bg-[#FAF8F5] border border-[#B8924A]/35 shadow-sm">
            <img
              src={settings?.logoFull || resolveMediaUrl('/uploads/brand/prikshita-logo-card.jpg')}
              alt={settings?.brandName || 'Prikshita Interiors'}
              className="max-w-[240px] w-full object-contain"
            />
          </div>

          <div className="space-y-2">
            <p className="font-heading text-xl italic text-[#1E1B18]">
              Material. Meaning. Mood.
            </p>
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#B8924A] font-medium">
              Content Management System
            </p>
          </div>
        </div>

        {/* Right Sign In Form */}
        <div className="md:col-span-7 bg-[#171411] text-[#FAF8F5] p-8 sm:p-12 flex flex-col justify-center space-y-7">
          <div className="space-y-2 border-b border-white/10 pb-6">
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#C9A45C]">
              Authenticated Access
            </p>
            <h1 className="font-heading text-4xl font-normal text-[#FAF8F5] tracking-tight">
              Studio Sign In
            </h1>
            <p className="text-sm text-[#EFE9E1]/65 leading-relaxed">
              Manage editorial pages, sections, services, projects, gallery curation, SEO & brand settings.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#EFE9E1]/75">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#C9A45C]/70 absolute left-3.5 top-3.5" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@prikshitainteriors.com"
                  className="w-full pl-10 pr-4 py-3 bg-white/[0.04] border border-white/15 rounded-none text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#C9A45C] transition-colors"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#EFE9E1]/75">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#C9A45C]/70 absolute left-3.5 top-3.5" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-3 bg-white/[0.04] border border-white/15 rounded-none text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#C9A45C] transition-colors"
                />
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
              className="w-full py-3.5 rounded-none bg-[#B8924A] hover:bg-[#C9A45C] text-[#171411] font-semibold text-xs uppercase tracking-[0.22em] flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  <span>Enter Studio CMS</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="pt-5 border-t border-white/10 flex items-center justify-between text-xs text-[#EFE9E1]/55">
            <Link to="/" className="hover:text-[#C9A45C] transition-colors uppercase tracking-[0.14em] text-[11px]">
              ← Return to Public Site
            </Link>
            <span className="uppercase tracking-[0.14em] text-[11px]">Role-Based Access</span>
          </div>
        </div>
      </div>
    </div>
  );
}
