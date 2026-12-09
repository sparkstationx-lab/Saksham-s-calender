/**
 * Centralized business & integration configuration for Saksham Calendars.
 *
 * Replace the clearly marked placeholder values below (or provide them via
 * Vite environment variables in `.env`) with your actual business details
 * before going live.
 */

const rawWhatsApp = (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined)?.trim() || '';
const rawPhone = (import.meta.env.VITE_BUSINESS_PHONE as string | undefined)?.trim() || '';
const rawEmail = (import.meta.env.VITE_BUSINESS_EMAIL as string | undefined)?.trim() || '';
const rawAddress = (import.meta.env.VITE_BUSINESS_ADDRESS as string | undefined)?.trim() || '';
const rawHours = (import.meta.env.VITE_BUSINESS_HOURS as string | undefined)?.trim() || '';
const rawEndpoint = (import.meta.env.VITE_ENQUIRY_FORM_ENDPOINT as string | undefined)?.trim() || '';

const parsedLat = Number(import.meta.env.VITE_MAP_LAT);
const parsedLng = Number(import.meta.env.VITE_MAP_LNG);
const hasConfiguredCoordinates =
  Boolean(import.meta.env.VITE_MAP_LAT) &&
  Boolean(import.meta.env.VITE_MAP_LNG) &&
  Number.isFinite(parsedLat) &&
  Number.isFinite(parsedLng);

export const SITE_CONFIG = {
  brandName: 'Saksham Calendars',
  tagline: 'Printed Calendar Manufacturer & Custom Printing',
  contact: {
    phoneDisplay: rawPhone || '[+91 XXXXX XXXXX — Add Business Phone]',
    phoneHref: rawPhone ? `tel:${rawPhone.replace(/[^+\d]/g, '')}` : 'tel:+910000000000',
    isPhonePlaceholder: !rawPhone,

    whatsappNumberDigits: rawWhatsApp.replace(/\D/g, ''),
    whatsappDisplay: rawWhatsApp || '[+91 XXXXX XXXXX — Add WhatsApp Number]',
    isWhatsAppPlaceholder: !rawWhatsApp,

    email: rawEmail || '[sales@sakshamcalendars.example — Add Email]',
    emailHref: rawEmail ? `mailto:${rawEmail}` : 'mailto:sales@sakshamcalendars.example',
    isEmailPlaceholder: !rawEmail,

    address:
      rawAddress ||
      '[Street Address, Industrial Estate, City, State, PIN — Add Business Address]',
    isAddressPlaceholder: !rawAddress,

    businessHours:
      rawHours ||
      '[Monday – Saturday: 9:30 AM – 6:30 PM | Sunday: Closed — Update Hours]',
    isHoursPlaceholder: !rawHours,
  },
  map: {
    /**
     * When VITE_MAP_LAT and VITE_MAP_LNG are not yet configured, the map displays
     * a broad regional view rather than fabricating a street address.
     */
    center: hasConfiguredCoordinates
      ? { lat: parsedLat, lng: parsedLng }
      : { lat: 22.54992, lng: 78.9629 },
    zoom: hasConfiguredCoordinates ? 15 : 5,
    isPlaceholderLocation: !hasConfiguredCoordinates,
  },
  enquiryForm: {
    endpoint: rawEndpoint,
    isEndpointConfigured: Boolean(rawEndpoint),
  },
} as const;

/**
 * Generates a dynamic WhatsApp chat URL with a pre-filled enquiry message.
 * Uses the configured VITE_WHATSAPP_NUMBER when present, or falls back to
 * WhatsApp's share URL with pre-filled text so the interaction still works
 * during preview before the business phone number is configured.
 */
export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  if (SITE_CONFIG.contact.whatsappNumberDigits) {
    return `https://wa.me/${SITE_CONFIG.contact.whatsappNumberDigits}?text=${encoded}`;
  }
  return `https://api.whatsapp.com/send?text=${encoded}`;
}

export function buildGeneralWhatsAppMessage(): string {
  return 'Hello Saksham Calendars, I would like to enquire about your printed calendars and request a quote.';
}

export function buildProductWhatsAppMessage(productName: string, category: string): string {
  return `Hello Saksham Calendars, I am interested in "${productName}" (${category}). Could you please share available specifications, customisation options, and pricing?`;
}

export function buildEnquirySummaryWhatsAppMessage(fields: {
  fullName: string;
  phone: string;
  email?: string;
  calendarType: string;
  quantity: string;
  customisation: string;
  message: string;
}): string {
  const lines = [
    'Hello Saksham Calendars, I am submitting a calendar enquiry:',
    `Name: ${fields.fullName}`,
    `Phone: ${fields.phone}`,
    fields.email ? `Email: ${fields.email}` : '',
    `Calendar Type: ${fields.calendarType}`,
    `Quantity Required: ${fields.quantity}`,
    fields.customisation ? `Customisation: ${fields.customisation}` : '',
    fields.message ? `Message: ${fields.message}` : '',
  ].filter(Boolean);
  return lines.join('\n');
}
