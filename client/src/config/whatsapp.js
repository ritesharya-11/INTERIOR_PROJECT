// Centralized WhatsApp business support configuration
export const DEFAULT_WHATSAPP_NUMBER = '918651480201';
const LEGACY_PLACEHOLDER_NUMBER = '919811045210';

export const WHATSAPP_INQUIRY_OPTIONS = [
  {
    id: 'residential',
    label: 'Residential Interior Design',
    caption: 'Homes, villas, kitchens & bespoke living',
    message:
      'Hello, I visited your interior design website. I am interested in your Residential Interior Design services. I would like to discuss my project requirements and get a quotation.',
  },
  {
    id: 'corporate',
    label: 'Corporate Interior Design',
    caption: 'Offices, boardrooms & executive suites',
    message:
      'Hello, I visited your interior design website. I am interested in your Corporate Interior Design services. I would like to discuss my project requirements and get a quotation.',
  },
  {
    id: 'industrial',
    label: 'Industrial Interior Design',
    caption: 'Factories, warehouses, labs & plants',
    message:
      'Hello, I visited your interior design website. I am interested in your Industrial Interior Design services. I would like to discuss my project requirements and get a quotation.',
  },
  {
    id: 'quotation',
    label: 'Project Quotation',
    caption: 'Scope estimate, timelines & turnkey pricing',
    message:
      'Hello, I visited your interior design website. I would like to request a Project Quotation for my upcoming space and discuss scope, timelines, and deliverables.',
  },
  {
    id: 'general',
    label: 'General Inquiry',
    caption: 'Consultations, material library & studio visits',
    message:
      'Hello, I visited your interior design website and have a General Inquiry. I would like to connect with your design studio team.',
  },
];

/**
 * Normalizes a phone string into international digits-only format suitable for wa.me URLs.
 * Defaults 10-digit Indian mobile numbers cleanly to country code 91.
 */
export function normalizeWhatsAppNumber(rawNumber) {
  const digits = String(rawNumber || '').replace(/\D/g, '');
  if (!digits) return '';
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

/**
 * Resolves the active WhatsApp business number from environment config or CMS settings.
 */
export function getWhatsAppBusinessNumber(settings) {
  const envNumber = normalizeWhatsAppNumber(import.meta?.env?.VITE_WHATSAPP_NUMBER);
  const cmsNumber = normalizeWhatsAppNumber(settings?.contactInfo?.whatsappNumber);

  // Ignore legacy placeholder value if present in older DB seeds
  if (cmsNumber && cmsNumber !== LEGACY_PLACEHOLDER_NUMBER) {
    return cmsNumber;
  }

  return envNumber || DEFAULT_WHATSAPP_NUMBER;
}

/**
 * Builds an official WhatsApp Click-to-Chat URL (supports WhatsApp Web and mobile apps).
 */
export function buildWhatsAppChatUrl(phoneNumber, message) {
  const normalizedPhone = normalizeWhatsAppNumber(phoneNumber) || DEFAULT_WHATSAPP_NUMBER;
  const encodedMessage = encodeURIComponent(String(message || '').trim());
  return `https://wa.me/${normalizedPhone}?text=${encodedMessage}`;
}
