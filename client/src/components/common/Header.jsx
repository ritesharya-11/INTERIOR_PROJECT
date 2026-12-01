import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { useSite } from '../../context/SiteContext';

export default function Header({ transparentOverHero = false }) {
  const { settings, navigation } = useSite();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  const headerItems = navigation?.header?.items || [];
  const cta = settings?.headerCta;
  const isLightOverlay = transparentOverHero && !scrolled;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isLightOverlay
        ? 'bg-gradient-to-b from-black/50 to-transparent text-white border-b border-white/25'
        : 'bg-[var(--color-bg)]/95 text-[var(--color-text)] backdrop-blur-md border-b border-black/10 shadow-sm'
        }`}
    >
      <div className="relative max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 h-20 flex items-center justify-between gap-6">
        {/* Brand Logo & Wordmark */}
        <Link to="/" className="flex items-center gap-3 shrink-0 group">
          {settings?.logo && (
            <div className="w-11 h-11 rounded-full overflow-hidden border border-[#C9A45C]/60 shadow-sm bg-[#EFE6D8] shrink-0 transition-transform duration-300 group-hover:scale-105">
              <img
                src={settings.logo}
                alt={settings.brandName || 'Brand Logo'}
                className="w-full h-full object-cover"
              />
            </div>
          )}
          <div className="flex flex-col">
            <span className="font-heading text-lg sm:text-xl tracking-[0.06em] uppercase leading-none font-medium">
              {settings?.brandName || ''}
            </span>
            {settings?.tagline && (
              <span
                className={`text-[9px] tracking-[0.18em] uppercase mt-1 hidden sm:block ${isLightOverlay ? 'text-white/75' : 'text-[var(--color-secondary)]'
                  }`}
              >
                {settings.tagline}
              </span>
            )}
          </div>
        </Link>

        {/* Desktop Navigation (Centered in Navbar) */}
        <nav className="hidden lg:flex items-center gap-8 lg:absolute lg:left-1/2 lg:-translate-x-1/2">
          {headerItems.map((item) => {
            const hasChildren = item.children && item.children.length > 0;
            if (hasChildren) {
              return (
                <div
                  key={item._id || item.label}
                  className="relative group"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <Link
                    to={item.url}
                    className="flex items-center gap-1 text-[11px] font-medium tracking-[0.2em] uppercase py-2 hover:opacity-75 transition-opacity"
                  >
                    {item.label}
                    <ChevronDown className="w-3.5 h-3.5 opacity-70" />
                  </Link>
                  <div
                    className={`absolute left-0 top-full pt-2 w-56 transition-all duration-200 ${openDropdown === item.label
                      ? 'opacity-100 translate-y-0 pointer-events-auto'
                      : 'opacity-0 translate-y-1 pointer-events-none'
                      }`}
                  >
                    <div className="bg-[var(--color-bg)] text-[var(--color-text)] border border-black/10 shadow-xl py-2 rounded-sm">
                      {item.children.map((child) => (
                        <Link
                          key={child._id || child.label}
                          to={child.url}
                          className="block px-5 py-2.5 text-[11px] tracking-[0.16em] uppercase hover:bg-[var(--color-surface)] hover:text-[var(--color-secondary)] transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              );
            }

            if (item.isExternal) {
              return (
                <a
                  key={item._id || item.label}
                  href={item.url}
                  target={item.openInNewTab ? '_blank' : '_self'}
                  rel="noreferrer"
                  className="text-[11px] font-medium tracking-[0.2em] uppercase py-2 hover:opacity-75 transition-opacity"
                >
                  {item.label}
                </a>
              );
            }

            return (
              <Link
                key={item._id || item.label}
                to={item.url}
                className={`text-[11px] font-medium tracking-[0.2em] uppercase py-2 transition-opacity hover:opacity-75 ${location.pathname === item.url ? 'underline underline-offset-8 decoration-[#C9A45C]' : ''
                  }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right CTA & Mobile Toggle */}
        <div
          className={`flex items-center gap-5 ${cta?.isVisible !== false && cta?.label ? '' : 'lg:hidden'
            }`}
        >
          {cta?.isVisible !== false && cta?.label && (
            <Link
              to={cta.url || '/contact'}
              className={`hidden sm:inline-flex items-center text-[11px] font-medium tracking-[0.2em] uppercase pb-0.5 border-b transition-opacity hover:opacity-75 ${isLightOverlay ? 'border-white/70' : 'border-current'
                }`}
            >
              {cta.label}
            </Link>
          )}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="lg:hidden p-2 rounded-md hover:bg-black/10"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[var(--color-bg)] text-[var(--color-text)] border-t border-black/10 px-6 py-6 space-y-4 shadow-xl">
          {headerItems.map((item) => (
            <div key={item._id || item.label} className="border-b border-black/5 pb-3">
              <Link
                to={item.url}
                className="block text-xs font-semibold tracking-[0.2em] uppercase py-1"
              >
                {item.label}
              </Link>
              {item.children?.length > 0 && (
                <div className="pl-4 mt-2 space-y-2 border-l border-[#C9A45C]/40">
                  {item.children.map((child) => (
                    <Link
                      key={child._id || child.label}
                      to={child.url}
                      className="block text-xs tracking-[0.14em] uppercase opacity-75 hover:opacity-100"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          {cta?.isVisible !== false && cta?.label && (
            <Link
              to={cta.url || '/contact'}
              className="inline-block text-xs font-semibold tracking-[0.2em] uppercase pt-2 border-b border-current pb-1"
            >
              {cta.label}
            </Link>
          )}
        </div>
      )}
    </header>
  );
}
