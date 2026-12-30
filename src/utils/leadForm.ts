import { SITE_CONFIG } from '../config/siteConfig';

export interface LeadFormValues {
  mobile: string;
  brideName: string;
  groomName: string;
  weddingDateLocation: string;
  otherRequirements?: string;
  preferredStyle?: string;
}

export type LeadFormErrors = Partial<Record<keyof LeadFormValues, string>>;

/** Field names here are the ones the Make.com scenario receives. */
export interface LeadWebhookPayload {
  mobileNumber: string;
  brideName: string;
  groomName: string;
  weddingDateLocation: string;
  otherRequirements: string;
  preferredStyle?: string;
}

const LEAD_STORAGE_KEY = 'starinvitation:lead';

/** Reduces "+91 98765 43210", "098765 43210" etc. to the bare 10-digit number. */
export function normalizeIndianMobile(input: string): string {
  const digits = input.replace(/\D/g, '').replace(/^0+/, '');
  return digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;
}

export function validateLeadForm(values: LeadFormValues): LeadFormErrors {
  const errors: LeadFormErrors = {};

  if (!values.mobile.trim()) {
    errors.mobile = 'Please enter your mobile / WhatsApp number.';
  } else if (!/^[6-9]\d{9}$/.test(normalizeIndianMobile(values.mobile))) {
    errors.mobile = 'Please enter a valid 10-digit Indian mobile number.';
  }
  if (!values.brideName.trim()) {
    errors.brideName = "Please enter the bride's name.";
  }
  if (!values.groomName.trim()) {
    errors.groomName = "Please enter the groom's name.";
  }
  if (!values.weddingDateLocation.trim()) {
    errors.weddingDateLocation = 'Please enter the wedding date and location.';
  }

  return errors;
}

export function buildLeadWebhookPayload(values: LeadFormValues): LeadWebhookPayload {
  return {
    mobileNumber: values.mobile,
    brideName: values.brideName,
    groomName: values.groomName,
    weddingDateLocation: values.weddingDateLocation,
    otherRequirements: values.otherRequirements ?? '',
    preferredStyle: values.preferredStyle,
  };
}

export async function sendLeadToWebhook(payload: LeadWebhookPayload): Promise<void> {
  if (!SITE_CONFIG.leadWebhookUrl) return;

  const body = new URLSearchParams();
  for (const [key, value] of Object.entries(payload)) {
    if (value) body.set(key, value);
  }

  try {
    // Form-encoded + no-cors avoids a CORS preflight, so delivery does not depend
    // on the webhook's CORS headers. The response is unreadable, and not needed.
    await fetch(SITE_CONFIG.leadWebhookUrl, {
      method: 'POST',
      mode: 'no-cors',
      keepalive: true,
      body,
    });
  } catch (error) {
    console.error('Could not send the lead to the webhook', error);
  }
}

export function saveLeadToSessionStorage(lead: LeadWebhookPayload): void {
  try {
    window.sessionStorage.setItem(LEAD_STORAGE_KEY, JSON.stringify(lead));
  } catch {
    // Storage can be blocked; the thank-you page then shows its generic version.
  }
}

export function readLeadFromSessionStorage(): LeadWebhookPayload | null {
  try {
    const stored = window.sessionStorage.getItem(LEAD_STORAGE_KEY);
    return stored ? (JSON.parse(stored) as LeadWebhookPayload) : null;
  } catch {
    return null;
  }
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildLeadWhatsAppMessage(values: LeadFormValues): string {
  const lines = [
    `Hi ${SITE_CONFIG.brandName}, I want a demo for a Digital Wedding Invitation Video.`,
    '',
    `Mobile: ${values.mobile}`,
    `Bride: ${values.brideName}`,
    `Groom: ${values.groomName}`,
    `Wedding Date & Location: ${values.weddingDateLocation}`,
  ];
  if (values.preferredStyle) lines.push(`Selected Design: ${values.preferredStyle}`);
  if (values.otherRequirements) lines.push(`Requirements: ${values.otherRequirements}`);
  return lines.join('\n');
}

/** Does nothing until the Google tag is enabled in index.html and a real ID is configured. */
export function trackGoogleAdsConversion(_values: LeadFormValues): void {
  const sendTo: string = SITE_CONFIG.googleAdsConversionSendTo;
  const { gtag } = window as Window & { gtag?: (...args: unknown[]) => void };
  if (!gtag || !sendTo || sendTo.includes('XXXX')) return;

  gtag('event', 'conversion', { send_to: sendTo });
}
