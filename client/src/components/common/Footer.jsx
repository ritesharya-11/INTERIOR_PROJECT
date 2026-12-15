import { Link } from 'react-router-dom';
import {
  Instagram,
  Linkedin,
  Facebook,
  Youtube,
  MapPin,
  Mail,
  Phone,
  ArrowRight,
  ArrowUpRight,
  ArrowUp,
} from 'lucide-react';
import { useSite } from '../../context/SiteContext';

const PRACTICE_PILLS = [
  { label: 'Corporate', to: '/services/commercial-interior' },
  { label: 'Industrial', to: '/services/industrial-interior' },
  { label: 'Residential', to: '/services/home-interior' },
];

export default function Footer() {
  const { settings, navigation, categories } = useSite();

  const practiceLinks =
    categories && categories.length > 0
      ? categories.map((cat) => ({
          label: cat.name.replace(/\s*Interior$/i, ''),
          to: `/services/${cat.slug}`,
        }))
      : PRACTICE_PILLS;

  const footerMenu = navigation?.footer_menu;
  const contact = settings?.contactInfo || {};
  const primaryAddress = contact.addresses?.[0];
  const primaryEmail = contact.emails?.[0];
  const primaryPhone = contact.phones?.[0];
  const socials = settings?.socialLinks || {};

  const socialEntries = [
    { key: 'instagram', label: 'Instagram', url: socials.instagram, Icon: Instagram },
    { key: 'linkedin', label: 'LinkedIn', url: socials.linkedin, Icon: Linkedin },
    { key: 'facebook', label: 'Facebook', url: socials.facebook, Icon: Facebook },
    { key: 'youtube', label: 'YouTube', url: socials.youtube, Icon: Youtube },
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

  const addressLine = primaryAddress
    ? [primaryAddress.line1, primaryAddress.line2, primaryAddress.city].filter(Boolean).join(', ')
    : '';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gradient-to-b from-[#FAF8F5] to-[#F3ECE2] text-[#1E1B18] border-t border-[#1E1B18]/12 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 pt-14 sm:pt-16 pb-10 sm:pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-10 items-start">
          {/* Brand & Studio Identity */}
          <div className="md:col-span-4 lg:col-span-4 space-y-5 md:pr-4">
            <Link
              to="/"
              className="inline-block group"
              aria-label={settings?.brandName || 'Prikshita Interiors'}
            >
              {settings?.logo ? (
                <img
                  src={settings.logo}
                  alt={settings.brandName || 'Prikshita Interiors'}
                  className="h-20 sm:h-24 w-auto max-w-[230px] object-contain drop-shadow-[0_1px_2px_rgba(30,27,24,0.1)] transition-transform duration-300 group-hover:scale-[1.02]"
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
              <p className="text-xs sm:text-[13px] leading-relaxed text-[#5C534A] max-w-sm">
                {footerDescription}
              </p>
            )}

            <div className="pt-1 flex flex-wrap gap-2">
              {practiceLinks.map((pill) => (
                <Link
                  key={pill.to}
                  to={pill.to}
                  className="px-3 py-1 bg-white/80 border border-[#1E1B18]/12 hover:border-[#B8924A] text-[10px] font-medium uppercase tracking-[0.16em] text-[#3E3730] hover:text-[#9E7834] transition-colors"
                >
                  {pill.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Menu Column */}
          <div className="md:col-span-2 lg:col-span-2">
            <h4 className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9E7834] mb-4 sm:mb-5">
              <span className="w-3 h-px bg-[#B8924A]" />
              <span>{footerMenu?.title || 'Menu'}</span>
            </h4>
            <ul className="space-y-2.5">
              {(footerMenu?.items || []).map((item) => (
                <li key={item._id || item.label}>
                  <Link
                    to={item.url}
                    className="group inline-flex items-center gap-2 py-0.5 text-xs font-medium uppercase tracking-[0.14em] text-[#2F2A25] hover:text-[#9E7834] transition-colors"
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[#B8924A]" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Follow Us Column */}
          <div className="md:col-span-3 lg:col-span-3">
            <h4 className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9E7834] mb-4 sm:mb-5">
              <span className="w-3 h-px bg-[#B8924A]" />
              <span>Connect</span>
            </h4>
            <ul className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-1 gap-2">
              {socialEntries.map((social) => {
                const Icon = social.Icon;
                return (
                  <li key={social.key}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center justify-between gap-3 px-3.5 py-2.5 bg-white/75 border border-[#1E1B18]/12 hover:border-[#B8924A] hover:bg-white transition-all"
                    >
                      <span className="flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#2F2A25] group-hover:text-[#1E1B18]">
                        <Icon className="w-3.5 h-3.5 text-[#9E7834] shrink-0" />
                        <span>{social.label}</span>
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#7A6F64] group-hover:text-[#9E7834] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-3 lg:col-span-3">
            <h4 className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9E7834] mb-4 sm:mb-5">
              <span className="w-3 h-px bg-[#B8924A]" />
              <span>Studio Contact</span>
            </h4>

            <div className="space-y-3.5 text-xs">
              {addressLine && (
                <div className="flex items-start gap-3">
                  <span className="w-8 h-8 shrink-0 bg-white border border-[#1E1B18]/12 flex items-center justify-center text-[#9E7834]">
                    <MapPin className="w-3.5 h-3.5" />
                  </span>
                  {primaryAddress?.mapUrl ? (
                    <a
                      href={primaryAddress.mapUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="leading-relaxed text-[#4B433B] hover:text-[#9E7834] transition-colors"
                    >
                      {addressLine}
                    </a>
                  ) : (
                    <p className="leading-relaxed text-[#4B433B]">{addressLine}</p>
                  )}
                </div>
              )}

              {primaryEmail?.email && (
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 shrink-0 bg-white border border-[#1E1B18]/12 flex items-center justify-center text-[#9E7834]">
                    <Mail className="w-3.5 h-3.5" />
                  </span>
                  <a
                    href={`mailto:${primaryEmail.email}`}
                    className="font-medium text-[#1E1B18] hover:text-[#9E7834] transition-colors break-all"
                  >
                    {primaryEmail.email}
                  </a>
                </div>
              )}

              {primaryPhone?.number && (
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 shrink-0 bg-white border border-[#1E1B18]/12 flex items-center justify-center text-[#9E7834]">
                    <Phone className="w-3.5 h-3.5" />
                  </span>
                  <a
                    href={`tel:${primaryPhone.number}`}
                    className="font-medium text-[#1E1B18] hover:text-[#9E7834] transition-colors"
                  >
                    {primaryPhone.number}
                  </a>
                </div>
              )}

              <div className="pt-2">
                <Link
                  to="/contact"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 bg-[#1E1B18] text-[#FAF8F5] hover:bg-[#B8924A] hover:text-[#171411] text-[11px] font-medium uppercase tracking-[0.18em] transition-colors"
                >
                  <span>Book Consultation</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Grounded Bottom Legal & Utility Bar */}
      <div className="border-t border-[#1E1B18]/10 bg-[#EDE4D8]/60">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 py-4 flex flex-wrap items-center justify-between gap-3 text-[11px] text-[#6E6358]">
          <p>{settings?.copyrightText || `© ${new Date().getFullYear()} Prikshita Interiors. All rights reserved.`}</p>

          <div className="flex items-center gap-5">
            <Link
              to="/admin"
              className="text-[10px] uppercase tracking-[0.18em] text-[#7A6F64] hover:text-[#1E1B18] transition-colors"
            >
              Admin CMS
            </Link>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] font-medium text-[#1E1B18] hover:text-[#9E7834] transition-colors cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      {/* Editorial Marquee Strip */}
      <Link
        to="/contact"
        className="block bg-[#171411] border-t border-[#DFB968]/25 py-5 sm:py-7 overflow-hidden group"
      >
        <div className="animate-marquee flex items-center whitespace-nowrap select-none">
          {Array.from({ length: 8 }).map((_, idx) => (
            <span
              key={idx}
              className="font-heading text-4xl sm:text-6xl lg:text-[4.75rem] uppercase tracking-[0.04em] text-[#DFB968]/45 group-hover:text-[#DFB968]/85 transition-colors px-4 sm:px-6 flex items-center gap-6 sm:gap-8"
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
