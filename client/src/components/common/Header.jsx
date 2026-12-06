import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, ArrowRight, Plus, Minus } from 'lucide-react';
import { useSite } from '../../context/SiteContext';

const PROJECT_DROPDOWN_ITEMS = [
  {
    label: 'Ongoing Projects',
    subtitle: 'Active sites & fit-out commissions',
    url: '/projects/ongoing',
  },
  {
    label: 'Completed Projects',
    subtitle: 'Delivered architectural portfolio',
    url: '/projects/completed',
  },
];

export default function Header() {
  const { settings, navigation, categories, servicesByCategory } = useSite();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileProjectsOpen, setMobileProjectsOpen] = useState(false);
  const [mobileCatSlug, setMobileCatSlug] = useState(null);

  const projectsWrapperRef = useRef(null);
  const projectsTriggerRef = useRef(null);
  const projectMenuRefs = useRef([]);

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

  useEffect(() => {
    const isProjectsOpen = openDropdown === '__projects__';
    if (!isProjectsOpen) return undefined;

    const handleOutsideClick = (event) => {
      if (projectsWrapperRef.current && !projectsWrapperRef.current.contains(event.target)) {
        setOpenDropdown(null);
      }
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        projectsTriggerRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('touchstart', handleOutsideClick, { passive: true });
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('touchstart', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [openDropdown]);

  const handleProjectsTriggerKeyDown = (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setOpenDropdown('__projects__');
      requestAnimationFrame(() => projectMenuRefs.current[0]?.focus());
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setOpenDropdown('__projects__');
      requestAnimationFrame(() =>
        projectMenuRefs.current[PROJECT_DROPDOWN_ITEMS.length - 1]?.focus()
      );
    } else if (event.key === 'Escape') {
      setOpenDropdown(null);
    }
  };

  const handleProjectItemKeyDown = (event, idx) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      const next = (idx + 1) % PROJECT_DROPDOWN_ITEMS.length;
      projectMenuRefs.current[next]?.focus();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      const prev = (idx - 1 + PROJECT_DROPDOWN_ITEMS.length) % PROJECT_DROPDOWN_ITEMS.length;
      projectMenuRefs.current[prev]?.focus();
    } else if (event.key === 'Home') {
      event.preventDefault();
      projectMenuRefs.current[0]?.focus();
    } else if (event.key === 'End') {
      event.preventDefault();
      projectMenuRefs.current[PROJECT_DROPDOWN_ITEMS.length - 1]?.focus();
    } else if (event.key === 'Escape') {
      event.preventDefault();
      setOpenDropdown(null);
      projectsTriggerRef.current?.focus();
    }
  };

  const headerItems = navigation?.header?.items || [];
  const cta = settings?.headerCta;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-[var(--color-bg)]/95 text-[var(--color-text)] backdrop-blur-md border-b ${
        scrolled ? 'border-black/10 shadow-sm' : 'border-[#C9A45C]/25'
      }`}
    >
      <div className="relative max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 h-20 flex items-center justify-between gap-6">
        {/* Brand Logo Lockup */}
        <Link
          to="/"
          className="flex items-center shrink-0 group py-1"
          aria-label={settings?.brandName || 'Prikshita Interiors'}
        >
          {settings?.logo ? (
            <img
              src={settings.logo}
              alt={settings.brandName || 'Prikshita Interiors'}
              className="h-11 sm:h-12 lg:h-[52px] w-auto max-w-[185px] sm:max-w-[215px] object-contain drop-shadow-[0_1px_2px_rgba(30,27,24,0.12)] transition-transform duration-300 group-hover:scale-[1.02]"
            />
          ) : (
            <div className="flex flex-col">
              <span className="font-heading text-lg sm:text-xl tracking-[0.06em] uppercase leading-none font-medium">
                {settings?.brandName || ''}
              </span>
              {settings?.tagline && (
                <span className="text-[9px] tracking-[0.18em] uppercase mt-1 hidden sm:block text-[var(--color-secondary)]">
                  {settings.tagline}
                </span>
              )}
            </div>
          )}
        </Link>

        {/* Desktop Navigation (Centered in Navbar) */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8 lg:absolute lg:left-1/2 lg:-translate-x-1/2">
          {headerItems.map((item) => {
            const isServicesNav =
              item.url === '/services' || item.pageSlug === 'services' || item.label?.toUpperCase() === 'SERVICES';
            const isProjectsNav =
              item.url === '/projects' || item.pageSlug === 'projects' || item.label?.toUpperCase() === 'PROJECTS';

            if (isProjectsNav) {
              const isOpen = openDropdown === '__projects__';
              const isProjectsActive = location.pathname.startsWith('/projects');

              return (
                <div key={item._id || item.label} ref={projectsWrapperRef} className="relative">
                  <button
                    ref={projectsTriggerRef}
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="menu"
                    onClick={() => setOpenDropdown((prev) => (prev === '__projects__' ? null : '__projects__'))}
                    onKeyDown={handleProjectsTriggerKeyDown}
                    className={`flex items-center gap-1 text-[11px] font-medium tracking-[0.2em] uppercase py-2 hover:opacity-75 transition-opacity cursor-pointer ${
                      isProjectsActive
                        ? 'underline underline-offset-8 decoration-[#C9A45C]'
                        : ''
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 text-[#B8924A] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {/* Architectural Projects Dropdown */}
                  <div
                    role="menu"
                    aria-label="Projects Portfolio Categories"
                    className={`absolute left-0 top-full pt-2.5 w-72 max-w-[calc(100vw-2rem)] transition-all duration-200 origin-top ${
                      isOpen
                        ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
                        : 'opacity-0 -translate-y-1 scale-[0.98] pointer-events-none'
                    }`}
                  >
                    <div className="bg-[var(--color-bg)] text-[var(--color-text)] border border-[#B8924A]/40 shadow-[0_22px_50px_-18px_rgba(30,27,24,0.28)] overflow-hidden">
                      <div className="h-[2px] w-full bg-gradient-to-r from-[#B8924A] via-[#C9A45C] to-transparent" />
                      <div className="py-1.5 divide-y divide-black/5">
                        {PROJECT_DROPDOWN_ITEMS.map((sub, idx) => {
                          const isSelected = location.pathname === sub.url;
                          return (
                            <Link
                              key={sub.url}
                              ref={(el) => {
                                projectMenuRefs.current[idx] = el;
                              }}
                              to={sub.url}
                              role="menuitem"
                              tabIndex={isOpen ? 0 : -1}
                              onClick={() => setOpenDropdown(null)}
                              onKeyDown={(e) => handleProjectItemKeyDown(e, idx)}
                              className={`group/proj flex items-center justify-between gap-3 px-5 py-3.5 transition-colors outline-none focus-visible:bg-[var(--color-surface)] ${
                                isSelected
                                  ? 'bg-[var(--color-surface)] text-[#1E1B18]'
                                  : 'hover:bg-[var(--color-surface)]/80 text-[var(--color-text)]'
                              }`}
                            >
                              <div className="min-w-0 space-y-0.5">
                                <div className="flex items-center gap-2">
                                  <span
                                    aria-hidden="true"
                                    className={`w-1.5 h-1.5 rotate-45 transition-colors ${
                                      isSelected
                                        ? 'bg-[#B8924A]'
                                        : 'border border-[#B8924A]/65 group-hover/proj:bg-[#B8924A]'
                                    }`}
                                  />
                                  <span
                                    className={`text-[11px] font-medium uppercase tracking-[0.18em] transition-colors ${
                                      isSelected
                                        ? 'text-[#B8924A] font-semibold'
                                        : 'group-hover/proj:text-[#B8924A]'
                                    }`}
                                  >
                                    {sub.label}
                                  </span>
                                </div>
                                <p className="text-[11px] text-[#7A6F64] pl-3.5 truncate">
                                  {sub.subtitle}
                                </p>
                              </div>
                              <ArrowRight
                                className={`w-3.5 h-3.5 shrink-0 transition-all ${
                                  isSelected
                                    ? 'text-[#B8924A] opacity-100'
                                    : 'text-[#B8924A] opacity-40 group-hover/proj:opacity-100 group-hover/proj:translate-x-0.5'
                                }`}
                              />
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              );
            }

            const hasChildren = (item.children && item.children.length > 0) || (isServicesNav && categories.length > 0);

            if (hasChildren) {
              const isOpen = openDropdown === item.label;
              return (
                <div
                  key={item._id || item.label}
                  className="relative group"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <Link
                    to={item.url}
                    className={`flex items-center gap-1 text-[11px] font-medium tracking-[0.2em] uppercase py-2 hover:opacity-75 transition-opacity ${
                      location.pathname.startsWith('/services')
                        ? 'underline underline-offset-8 decoration-[#C9A45C]'
                        : ''
                    }`}
                  >
                    {item.label}
                    <ChevronDown
                      className={`w-3.5 h-3.5 opacity-70 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </Link>

                  {isServicesNav && categories.length > 0 ? (
                    /* Architectural 3-Column Subcategory Mega-Menu */
                    <div
                      className={`fixed left-1/2 -translate-x-1/2 top-20 pt-2 w-[min(1120px,94vw)] transition-all duration-200 ${
                        isOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-1 pointer-events-none'
                      }`}
                    >
                      <div className="bg-[var(--color-bg)] text-[var(--color-text)] border border-[#B8924A]/35 shadow-2xl p-6 lg:p-7">
                        <div className="grid grid-cols-3 gap-6 lg:gap-8">
                          {categories.map((cat) => {
                            const subs = servicesByCategory[cat.slug] || [];
                            return (
                              <div key={cat._id} className="space-y-3 border-r last:border-r-0 border-black/10 pr-5 last:pr-0">
                                <Link
                                  to={`/services/${cat.slug}`}
                                  onClick={() => setOpenDropdown(null)}
                                  className="group/cat block pb-2.5 border-b border-[#B8924A]/30"
                                >
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="font-heading text-xl uppercase tracking-wide group-hover/cat:text-[var(--color-secondary)] transition-colors">
                                      {cat.name}
                                    </span>
                                    <ArrowRight className="w-3.5 h-3.5 text-[#B8924A] opacity-60 group-hover/cat:opacity-100 group-hover/cat:translate-x-0.5 transition-all" />
                                  </div>
                                  <span className="block text-[10px] uppercase tracking-[0.18em] text-black/50 mt-0.5">
                                    {subs.length} Specialized Offerings
                                  </span>
                                </Link>

                                <ul className="space-y-1 max-h-[290px] overflow-y-auto pr-1">
                                  {subs.map((sub) => (
                                    <li key={sub._id}>
                                      <Link
                                        to={`/services/${cat.slug}/${sub.slug}`}
                                        onClick={() => setOpenDropdown(null)}
                                        className={`flex items-center justify-between py-1.5 px-2 text-xs transition-colors hover:bg-[var(--color-surface)] hover:text-[var(--color-secondary)] ${
                                          location.pathname === `/services/${cat.slug}/${sub.slug}`
                                            ? 'bg-[var(--color-surface)] text-[var(--color-secondary)] font-medium'
                                            : 'text-[var(--color-text)]/85'
                                        }`}
                                      >
                                        <span className="truncate">{sub.title}</span>
                                      </Link>
                                    </li>
                                  ))}
                                </ul>

                                <Link
                                  to={`/services/${cat.slug}`}
                                  onClick={() => setOpenDropdown(null)}
                                  className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] font-semibold text-[#B8924A] hover:underline pt-1"
                                >
                                  <span>View All {cat.name}</span>
                                  <ArrowRight className="w-3 h-3" />
                                </Link>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* Standard Dropdown Menu */
                    <div
                      className={`absolute left-0 top-full pt-2 w-60 transition-all duration-200 ${
                        isOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-1 pointer-events-none'
                      }`}
                    >
                      <div className="bg-[var(--color-bg)] text-[var(--color-text)] border border-black/10 shadow-xl py-2">
                        {(item.children || []).map((child) => (
                          <Link
                            key={child._id || child.label}
                            to={child.url}
                            onClick={() => setOpenDropdown(null)}
                            className="block px-5 py-2.5 text-[11px] tracking-[0.16em] uppercase hover:bg-[var(--color-surface)] hover:text-[var(--color-secondary)] transition-colors"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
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
                className={`text-[11px] font-medium tracking-[0.2em] uppercase py-2 transition-opacity hover:opacity-75 ${
                  location.pathname === item.url ? 'underline underline-offset-8 decoration-[#C9A45C]' : ''
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right CTA & Mobile Toggle */}
        <div
          className={`flex items-center gap-5 ${
            cta?.isVisible !== false && cta?.label ? '' : 'lg:hidden'
          }`}
        >
          {cta?.isVisible !== false && cta?.label && (
            <Link
              to={cta.url || '/contact'}
              className="hidden sm:inline-flex items-center text-[11px] font-medium tracking-[0.2em] uppercase pb-0.5 border-b border-current transition-opacity hover:opacity-75"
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

      {/* Mobile & Tablet Responsive Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[var(--color-bg)] text-[var(--color-text)] border-t border-black/10 px-6 py-6 space-y-3 shadow-xl max-h-[82vh] overflow-y-auto">
          {headerItems.map((item) => {
            const isServicesNav =
              item.url === '/services' || item.pageSlug === 'services' || item.label?.toUpperCase() === 'SERVICES';
            const isProjectsNav =
              item.url === '/projects' || item.pageSlug === 'projects' || item.label?.toUpperCase() === 'PROJECTS';

            if (isProjectsNav) {
              const isProjectsActive = location.pathname.startsWith('/projects');
              return (
                <div key={item._id || item.label} className="border-b border-black/10 pb-3">
                  <button
                    type="button"
                    aria-expanded={mobileProjectsOpen}
                    onClick={() => setMobileProjectsOpen((prev) => !prev)}
                    className="w-full flex items-center justify-between text-left py-1 cursor-pointer"
                  >
                    <span
                      className={`text-xs font-semibold tracking-[0.2em] uppercase ${
                        isProjectsActive ? 'text-[#B8924A]' : ''
                      }`}
                    >
                      {item.label}
                    </span>
                    <span className="p-1 text-[#B8924A]">
                      {mobileProjectsOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>

                  {mobileProjectsOpen && (
                    <div className="mt-2.5 pl-3 border-l border-[#C9A45C]/50 space-y-1.5">
                      {PROJECT_DROPDOWN_ITEMS.map((sub) => {
                        const isSelected = location.pathname === sub.url;
                        return (
                          <Link
                            key={sub.url}
                            to={sub.url}
                            onClick={() => setMobileOpen(false)}
                            className={`flex items-center justify-between py-2 px-2.5 text-xs transition-colors ${
                              isSelected
                                ? 'bg-[var(--color-surface)] text-[#B8924A] font-semibold'
                                : 'text-[#1E1B18]/85 hover:bg-[var(--color-surface)]/70 hover:text-[#B8924A]'
                            }`}
                          >
                            <div>
                              <span className="block uppercase tracking-[0.14em]">{sub.label}</span>
                              <span className="block text-[11px] opacity-65 mt-0.5">{sub.subtitle}</span>
                            </div>
                            <ArrowRight className="w-3.5 h-3.5 text-[#B8924A]" />
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            }

            if (isServicesNav && categories.length > 0) {
              return (
                <div key={item._id || item.label} className="border-b border-black/10 pb-3">
                  <div className="flex items-center justify-between">
                    <Link
                      to={item.url}
                      className="text-xs font-semibold tracking-[0.2em] uppercase py-1"
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      onClick={() => setMobileServicesOpen((prev) => !prev)}
                      aria-label="Expand Services"
                      className="p-1.5 text-[#B8924A]"
                    >
                      {mobileServicesOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </button>
                  </div>

                  {mobileServicesOpen && (
                    <div className="mt-2.5 pl-3 border-l border-[#C9A45C]/50 space-y-2.5">
                      {categories.map((cat) => {
                        const subs = servicesByCategory[cat.slug] || [];
                        const expanded = mobileCatSlug === cat.slug;
                        return (
                          <div key={cat._id} className="space-y-1.5">
                            <div className="flex items-center justify-between gap-2">
                              <Link
                                to={`/services/${cat.slug}`}
                                className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1E1B18]"
                              >
                                {cat.name}
                              </Link>
                              {subs.length > 0 && (
                                <button
                                  type="button"
                                  onClick={() => setMobileCatSlug(expanded ? null : cat.slug)}
                                  className="text-[10px] uppercase tracking-wider px-2 py-0.5 bg-[var(--color-surface)] text-[#B8924A]"
                                >
                                  {expanded ? 'Hide' : `${subs.length} Subcategories`}
                                </button>
                              )}
                            </div>
                            {expanded && subs.length > 0 && (
                              <div className="pl-3 space-y-1.5 border-l border-black/10">
                                {subs.map((sub) => (
                                  <Link
                                    key={sub._id}
                                    to={`/services/${cat.slug}/${sub.slug}`}
                                    className="block text-xs py-0.5 opacity-80 hover:text-[#B8924A]"
                                  >
                                    {sub.title}
                                  </Link>
                                ))}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            }

            return (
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
            );
          })}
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
