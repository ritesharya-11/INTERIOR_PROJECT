import { Link } from 'react-router-dom';
import { useSite } from '../../context/SiteContext';

export default function Footer() {
  const { settings, navigation } = useSite();

  const footerMenu = navigation?.footer_menu;
  const footerServices = navigation?.footer_services;
  const contact = settings?.contactInfo || {};
  const socials = settings?.socialLinks || {};

  const socialEntries = [
    { label: 'INSTAGRAM', url: socials.instagram },
    { label: 'PINTEREST', url: socials.pinterest },
    { label: 'BEHANCE', url: socials.behance },
    { label: 'LINKEDIN', url: socials.linkedin },
    { label: 'FACEBOOK', url: socials.facebook },
    { label: 'YOUTUBE', url: socials.youtube },
  ].filter((s) => Boolean(s.url));

  const marqueeText =
    !settings?.marqueeText || settings.marqueeText === 'GET IN TOUCH'
      ? 'THOUGHTFUL DESIGN · TIMELESS SPACES'
      : settings.marqueeText;
  const legacyFooterDesc =
    'Prikshita Interiors is a full-spectrum architectural & interior design studio crafting bespoke Home, Industrial, and Commercial environments defined by material honesty and timeless poise.';
  const footerDescription =
    !settings?.footerDescription || settings.footerDescription === legacyFooterDesc
      ? 'Prikshita Interiors is an architectural and interior design studio crafting refined residential, corporate, and industrial spaces defined by clarity, craft, and timeless poise.'
      : settings.footerDescription;

  return (
    <footer className="bg-[var(--color-bg)] text-[var(--color-text)] border-t border-black/15 pt-12 sm:pt-16 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 pb-10 sm:pb-14">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-x-6 gap-y-9 md:gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-4 space-y-4 sm:space-y-5">
            <Link
              to="/"
              className="inline-block group"
              aria-label={settings?.brandName || 'Prikshita Interiors'}
            >
              {settings?.logo ? (
                <img
                  src={settings.logo}
                  alt={settings.brandName || 'Prikshita Interiors'}
                  className="h-20 sm:h-24 w-auto max-w-[220px] sm:max-w-[250px] object-contain drop-shadow-[0_1px_2px_rgba(30,27,24,0.1)] transition-transform duration-300 group-hover:scale-[1.02]"
                />
              ) : (
                <div>
                  <p className="font-heading text-xl uppercase tracking-[0.06em]">
                    {settings?.brandName || ''}
                  </p>
                  {settings?.tagline && (
                    <p className="text-[10px] tracking-[0.18em] uppercase text-[var(--color-secondary)]">
                      {settings.tagline}
                    </p>
                  )}
                </div>
              )}
            </Link>
            {footerDescription && (
              <p className="text-xs leading-relaxed opacity-70 max-w-sm">
                {footerDescription}
              </p>
            )}
            {settings?.copyrightText && (
              <p className="text-[11px] opacity-50 pt-1 sm:pt-2">{settings.copyrightText}</p>
            )}
          </div>

          {/* Menu Column */}
          <div className="col-span-1 md:col-span-2">
            <h4 className="text-[10px] uppercase tracking-[0.22em] opacity-50 mb-4 sm:mb-5">
              {footerMenu?.title || 'MENU'}
            </h4>
            <ul className="space-y-2 sm:space-y-2.5">
              {(footerMenu?.items || []).map((item) => (
                <li key={item._id || item.label}>
                  <Link
                    to={item.url}
                    className="inline-block py-0.5 text-[11px] uppercase tracking-[0.16em] hover:text-[var(--color-secondary)] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services / Practices Column */}
          <div className="col-span-1 md:col-span-2">
            <h4 className="text-[10px] uppercase tracking-[0.22em] opacity-50 mb-4 sm:mb-5">
              {footerServices?.title || 'PRACTICES'}
            </h4>
            <ul className="space-y-2 sm:space-y-2.5">
              {(footerServices?.items || []).map((item) => (
                <li key={item._id || item.label}>
                  <Link
                    to={item.url}
                    className="inline-block py-0.5 text-[11px] uppercase tracking-[0.16em] hover:text-[var(--color-secondary)] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Follow Us Column */}
          <div className="col-span-2 sm:col-span-1 md:col-span-2">
            <h4 className="text-[10px] uppercase tracking-[0.22em] opacity-50 mb-4 sm:mb-5">FOLLOW US</h4>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 sm:block sm:space-y-2.5">
              {socialEntries.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block py-0.5 text-[11px] uppercase tracking-[0.16em] hover:text-[var(--color-secondary)] transition-colors"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="col-span-2 sm:col-span-1 md:col-span-2">
            <h4 className="text-[10px] uppercase tracking-[0.22em] opacity-50 mb-4 sm:mb-5">CONTACT</h4>
            <div className="space-y-3 text-[11px] tracking-[0.06em] leading-relaxed">
              {contact.addresses?.[0] && (
                <p className="uppercase opacity-80">
                  {[contact.addresses[0].line1, contact.addresses[0].line2, contact.addresses[0].city]
                    .filter(Boolean)
                    .join(', ')}
                </p>
              )}
              {contact.emails?.[0] && (
                <a
                  href={`mailto:${contact.emails[0].email}`}
                  className="block uppercase hover:text-[var(--color-secondary)] break-all py-0.5"
                >
                  {contact.emails[0].email}
                </a>
              )}
              {contact.phones?.[0] && (
                <a
                  href={`tel:${contact.phones[0].number}`}
                  className="inline-block hover:text-[var(--color-secondary)] py-0.5"
                >
                  {contact.phones[0].number}
                </a>
              )}
              <div>
                <Link
                  to="/admin"
                  className="inline-block text-[10px] uppercase tracking-[0.18em] opacity-40 hover:opacity-90 pt-2 sm:pt-3"
                >
                  Admin CMS
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Editorial Marquee Strip (from screen recording footer) */}
      <Link
        to="/contact"
        className="block bg-[var(--color-surface)] border-t border-black/10 py-5 sm:py-8 overflow-hidden group"
      >
        <div className="animate-marquee flex items-center whitespace-nowrap select-none">
          {Array.from({ length: 8 }).map((_, idx) => (
            <span
              key={idx}
              className="font-heading text-4xl sm:text-7xl lg:text-[5.5rem] uppercase tracking-[0.04em] text-[var(--color-secondary)]/35 group-hover:text-[var(--color-secondary)]/65 transition-colors px-4 sm:px-6 flex items-center gap-6 sm:gap-8"
            >
              <span>{marqueeText}</span>
              <span className="text-lg sm:text-xl align-middle">•</span>
            </span>
          ))}
        </div>
      </Link>
    </footer>
  );
}
