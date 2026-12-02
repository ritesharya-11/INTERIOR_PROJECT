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
    <div className="min-h-screen bg-[#171411] text-[#FAF8F5] flex items-center justify-center p-4">
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 bg-[#211D19] border border-[#C9A45C]/30 rounded-2xl overflow-hidden shadow-2xl">
        {/* Left Brand Showcase */}
        <div className="bg-[#EFE6D8] p-8 flex flex-col items-center justify-center text-center">
          <img
            src={settings?.logoFull || resolveMediaUrl('/uploads/brand/prikshita-logo-card.jpg')}
            alt={settings?.brandName || 'Prikshita Interiors'}
            className="max-w-[260px] w-full rounded-lg shadow-md"
          />
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#5C4B32] mt-6">
            Content Management System
          </p>
        </div>

        {/* Right Login Form */}
        <div className="p-8 sm:p-10 flex flex-col justify-center space-y-6">
          <div>
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#C9A45C] mb-1">
              ADMIN PORTAL
            </p>
            <h1 className="font-heading text-3xl text-white">Studio Sign In</h1>
            <p className="text-xs text-white/60 mt-1">
              Manage pages, sections, services, projects, gallery, SEO & settings.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs uppercase tracking-wider text-white/70">Email</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-white/40 absolute left-3.5 top-3" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@prikshitainteriors.com"
                  className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/15 rounded-lg text-sm text-white focus:outline-none focus:border-[#C9A45C]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs uppercase tracking-wider text-white/70">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-white/40 absolute left-3.5 top-3" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/15 rounded-lg text-sm text-white focus:outline-none focus:border-[#C9A45C]"
                />
              </div>
            </div>

            {error && (
              <div className="p-3 rounded-lg bg-red-950/60 border border-red-700/60 text-xs text-red-200">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg bg-[#B8924A] hover:bg-[#C9A45C] text-[#171411] font-semibold text-xs uppercase tracking-[0.18em] flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  <span>Sign In to CMS</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-white/50">
            <Link to="/" className="hover:text-[#C9A45C] transition-colors">
              ← Return to Public Site
            </Link>
            <span>Role-Based Access</span>
          </div>
        </div>
      </div>
    </div>
  );
}
