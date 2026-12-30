import { MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { buildWhatsAppUrl } from '../utils/leadForm';

export function FloatingWhatsApp() {
  const href = buildWhatsAppUrl(SITE_CONFIG.floatingWhatsAppMessage);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp for wedding invitation video samples and price"
      data-testid="floating-whatsapp-button"
      className="fixed right-4 bottom-4 z-40 inline-flex h-13 w-13 items-center justify-center gap-2 rounded-full bg-[#1A6B52] text-sm font-semibold text-white shadow-[0_10px_28px_-6px_rgba(26,107,82,0.55)] transition-transform duration-200 hover:scale-[1.03] hover:bg-[#145440] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A6B52] sm:right-6 sm:bottom-6 sm:h-14 sm:w-auto sm:px-5"
    >
      <MessageCircle className="h-6 w-6 shrink-0 fill-white/15 sm:h-5 sm:w-5" aria-hidden="true" />
      <span className="hidden whitespace-nowrap sm:inline">WhatsApp</span>
    </a>
  );
}
