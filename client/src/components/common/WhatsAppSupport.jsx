import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { X, ArrowRight, Check } from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import {
  WHATSAPP_INQUIRY_OPTIONS,
  getWhatsAppBusinessNumber,
  buildWhatsAppChatUrl,
} from '../../config/whatsapp';

function WhatsAppIcon({ className = 'w-6 h-6' }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M16.002 2.667c-7.363 0-13.335 5.972-13.335 13.335 0 2.351.615 4.648 1.784 6.672L2.667 29.333l6.819-1.789a13.28 13.28 0 0 0 6.516 1.703h.005c7.362 0 13.334-5.972 13.334-13.335 0-3.562-1.387-6.912-3.906-9.431a13.248 13.248 0 0 0-9.433-3.814Zm0 24.331h-.004a11.028 11.028 0 0 1-5.619-1.539l-.403-.239-4.047 1.061 1.08-3.946-.263-.418a11.02 11.02 0 0 1-1.693-5.875c0-6.091 4.956-11.047 11.052-11.047 2.95 0 5.724 1.15 7.81 3.237a10.977 10.977 0 0 1 3.236 7.813c0 6.092-4.956 11.048-11.149 11.048Zm6.06-8.273c-.332-.166-1.964-.969-2.268-1.08-.305-.11-.526-.166-.748.166-.221.332-.858 1.08-1.052 1.302-.194.221-.388.249-.72.083-.332-.166-1.402-.517-2.671-1.649-.987-.88-1.654-1.967-1.848-2.299-.194-.332-.02-.511.146-.676.149-.149.332-.388.498-.581.166-.194.221-.332.332-.554.111-.221.055-.415-.028-.581-.083-.166-.748-1.801-1.025-2.466-.27-.648-.544-.56-.748-.571l-.637-.011c-.221 0-.581.083-.886.415-.305.332-1.163 1.136-1.163 2.771 0 1.635 1.191 3.214 1.357 3.435.166.221 2.343 3.578 5.676 5.017.793.342 1.412.547 1.894.7.796.253 1.521.217 2.094.132.639-.095 1.964-.803 2.241-1.579.277-.776.277-1.441.194-1.579-.083-.138-.305-.221-.637-.387Z" />
    </svg>
  );
}

export default function WhatsAppSupport() {
  const { settings } = useSite();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(WHATSAPP_INQUIRY_OPTIONS[0].id);

  const wrapperRef = useRef(null);
  const triggerRef = useRef(null);

  const isHiddenRoute = location.pathname.startsWith('/admin');
  const businessNumber = getWhatsAppBusinessNumber(settings);
  const selectedOption =
    WHATSAPP_INQUIRY_OPTIONS.find((opt) => opt.id === selectedId) || WHATSAPP_INQUIRY_OPTIONS[0];
  const whatsappUrl = buildWhatsAppChatUrl(businessNumber, selectedOption.message);

  // Close popup smoothly on route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // Close popup on outside click/touch or Escape key
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside, { passive: true });
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  if (isHiddenRoute) return null;

  const handleOptionKeyDown = (event, idx) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      event.preventDefault();
      const next = WHATSAPP_INQUIRY_OPTIONS[(idx + 1) % WHATSAPP_INQUIRY_OPTIONS.length];
      setSelectedId(next.id);
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      event.preventDefault();
      const prev =
        WHATSAPP_INQUIRY_OPTIONS[
          (idx - 1 + WHATSAPP_INQUIRY_OPTIONS.length) % WHATSAPP_INQUIRY_OPTIONS.length
        ];
      setSelectedId(prev.id);
    }
  };

  return (
    <div
      ref={wrapperRef}
      className="fixed bottom-4 right-4 sm:bottom-7 sm:right-7 z-[90] flex flex-col items-end"
    >
      {/* Premium Architectural WhatsApp Support Popup */}
      <div
        id="whatsapp-concierge-popup"
        role="dialog"
        aria-modal="false"
        aria-labelledby="whatsapp-concierge-heading"
        aria-hidden={!isOpen}
        className={`mb-3 w-[min(calc(100vw-2rem),388px)] origin-bottom-right transition-all duration-300 ease-out ${
          isOpen
            ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
            : 'opacity-0 translate-y-3 scale-[0.96] pointer-events-none'
        }`}
      >
        <div className="bg-[#FAF8F5] text-[#1E1B18] border border-[#B8924A]/45 shadow-[0_28px_70px_-18px_rgba(23,20,17,0.38)] overflow-hidden max-h-[calc(100dvh-6.25rem)] sm:max-h-[calc(100vh-7.5rem)] flex flex-col">
          {/* Top Antique Gold Hairline */}
          <div className="h-[2px] w-full bg-gradient-to-r from-[#B8924A] via-[#C9A45C] to-[#25D366]" />

          {/* Branded Header */}
          <div className="bg-[#1E1B18] text-[#FAF8F5] px-4 py-3.5 sm:px-5 sm:py-4 flex items-center justify-between gap-3 border-b border-[#C9A45C]/30 shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              {settings?.logo ? (
                <div className="bg-[#FAF8F5] px-2 py-1 border border-[#C9A45C]/40 shrink-0">
                  <img
                    src={settings.logo}
                    alt={settings.brandName || 'Prikshita Interiors'}
                    className="h-9 sm:h-10 w-auto max-w-[96px] sm:max-w-[110px] object-contain"
                  />
                </div>
              ) : (
                <div className="w-9 h-9 border border-[#C9A45C]/50 bg-[#171411] flex items-center justify-center text-[#25D366] shrink-0">
                  <WhatsAppIcon className="w-5 h-5" />
                </div>
              )}

              <div className="min-w-0">
                <p className="font-heading text-sm sm:text-base tracking-[0.06em] uppercase leading-tight truncate text-[#FAF8F5]">
                  {settings?.brandName || 'Prikshita Interiors'}
                </p>
                <p className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] sm:tracking-[0.18em] text-[#C9A45C] mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#25D366] inline-block" />
                  <span>Studio Desk Active</span>
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close WhatsApp support popup"
              className="p-2 text-[#FAF8F5]/70 hover:text-[#C9A45C] transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Scrollable Inquiry Content */}
          <div className="p-3.5 sm:p-5 space-y-3 sm:space-y-4 overflow-y-auto">
            <div className="space-y-1">
              <p className="text-[10px] font-medium uppercase tracking-[0.22em] sm:tracking-[0.24em] text-[#B8924A]">
                WhatsApp Studio Concierge
              </p>
              <h3
                id="whatsapp-concierge-heading"
                className="font-heading text-xl sm:text-[1.6rem] leading-tight text-[#1E1B18]"
              >
                Let&apos;s Talk About Your Dream Space
              </h3>
            </div>

            {/* Welcome Note */}
            <div className="bg-[#EFE9E1]/85 border-l-2 border-[#B8924A] px-3 py-2 sm:px-3.5 sm:py-2.5 text-xs leading-relaxed text-[#433C36]">
              Hello! Welcome to our Interior Design Studio. How can we help you?
            </div>

            {/* Inquiry Options */}
            <div className="space-y-2">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7A6F64]">
                Select Your Inquiry
              </p>
              <div role="radiogroup" aria-label="Interior design inquiry topics" className="space-y-1.5">
                {WHATSAPP_INQUIRY_OPTIONS.map((option, idx) => {
                  const isSelected = option.id === selectedOption.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => setSelectedId(option.id)}
                      onKeyDown={(e) => handleOptionKeyDown(e, idx)}
                      className={`w-full text-left px-3 py-2 sm:px-3.5 sm:py-2.5 border transition-all duration-200 flex items-center justify-between gap-3 cursor-pointer ${
                        isSelected
                          ? 'bg-[#EFE9E1] border-[#B8924A] shadow-[inset_2px_0_0_#B8924A]'
                          : 'bg-white/80 border-[#1E1B18]/12 hover:border-[#B8924A]/65 hover:bg-[#EFE9E1]/45'
                      }`}
                    >
                      <div className="min-w-0">
                        <span
                          className={`block text-xs font-medium tracking-[0.04em] transition-colors ${
                            isSelected ? 'text-[#1E1B18] font-semibold' : 'text-[#1E1B18]/90'
                          }`}
                        >
                          {option.label}
                        </span>
                        <span className="block text-[11px] text-[#7A6F64] truncate mt-0.5">
                          {option.caption}
                        </span>
                      </div>
                      <span
                        aria-hidden="true"
                        className={`w-4 h-4 shrink-0 flex items-center justify-center border transition-colors ${
                          isSelected
                            ? 'bg-[#1E1B18] border-[#1E1B18] text-[#C9A45C]'
                            : 'border-[#1E1B18]/25 bg-white'
                        }`}
                      >
                        {isSelected && <Check className="w-2.5 h-2.5 stroke-[2.75]" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Pinned Direct WhatsApp Redirect CTA */}
          <div className="shrink-0 px-3.5 py-3 sm:px-5 sm:py-3.5 border-t border-[#1E1B18]/10 bg-[#FAF8F5] space-y-1.5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="group w-full flex items-center justify-center gap-2.5 px-5 py-3 sm:py-3.5 bg-[#1E1B18] hover:bg-[#171411] text-[#FAF8F5] border border-[#B8924A]/40 hover:border-[#C9A45C] text-[11px] font-medium uppercase tracking-[0.2em] transition-all duration-300 shadow-sm"
            >
              <span className="text-[#25D366] transition-transform duration-300 group-hover:scale-110">
                <WhatsAppIcon className="w-4 h-4" />
              </span>
              <span>Start WhatsApp Chat</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#C9A45C] transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>
            <p className="text-[10px] text-center tracking-[0.06em] text-[#7A6F64]">
              Opens official WhatsApp with your selected inquiry pre-filled.
            </p>
          </div>
        </div>
      </div>

      {/* Floating Trigger Row + Tooltip */}
      <div className="relative group/wa flex items-center">
        {!isOpen && (
          <span
            role="tooltip"
            className="hidden sm:inline-flex items-center mr-3 px-3.5 py-2 bg-[#1E1B18] text-[#FAF8F5] border border-[#B8924A]/45 text-[11px] font-medium tracking-[0.16em] uppercase whitespace-nowrap shadow-lg opacity-0 translate-x-2 group-hover/wa:opacity-100 group-hover/wa:translate-x-0 group-focus-within/wa:opacity-100 group-focus-within/wa:translate-x-0 transition-all duration-200 pointer-events-none"
          >
            Chat With Our Team
          </span>
        )}

        <button
          ref={triggerRef}
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls="whatsapp-concierge-popup"
          aria-label="Chat With Our Team on WhatsApp"
          title="Chat With Our Team"
          className={`relative w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center shadow-[0_14px_34px_-8px_rgba(23,20,17,0.45)] border transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] focus-visible:ring-offset-2 ${
            isOpen
              ? 'bg-[#1E1B18] text-[#C9A45C] border-[#C9A45C]/65 rotate-90'
              : 'bg-[#25D366] hover:bg-[#1FB858] text-white border-white/80 hover:scale-105'
          }`}
        >
          {!isOpen && (
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-full bg-[#25D366]/35 motion-safe:animate-ping pointer-events-none"
              style={{ animationDuration: '2.8s' }}
            />
          )}
          <span className="relative z-10 flex items-center justify-center">
            {isOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <WhatsAppIcon className="w-6 h-6 sm:w-7 sm:h-7" />}
          </span>
        </button>
      </div>
    </div>
  );
}
