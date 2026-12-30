import { SITE_CONFIG } from '../config/siteConfig';
import { buildWhatsAppUrl } from '../utils/leadForm';

export function Header() {
  const headerWhatsAppUrl = buildWhatsAppUrl(SITE_CONFIG.floatingWhatsAppMessage);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6DACB] bg-[#FAF6F0]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-6 px-4 sm:h-16 sm:gap-8 sm:px-6">
        {/* Zone 1: Single text wordmark */}
        <a
          href="#top"
          className="font-display shrink-0 whitespace-nowrap text-2xl font-semibold tracking-tight text-[#241715] transition-colors hover:text-[#6B1D2A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6B1D2A]"
        >
          {SITE_CONFIG.brandName}
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 text-sm font-medium text-[#5C4A46] md:flex"
        >
          <a
            href="#our-work"
            className="shrink-0 whitespace-nowrap transition-colors hover:text-[#6B1D2A] hover:underline hover:underline-offset-4"
          >
            Our Work
          </a>
          <a
            href="#how-it-works"
            className="shrink-0 whitespace-nowrap transition-colors hover:text-[#6B1D2A] hover:underline hover:underline-offset-4"
          >
            How It Works
          </a>
          <a
            href="#reviews"
            className="shrink-0 whitespace-nowrap transition-colors hover:text-[#6B1D2A] hover:underline hover:underline-offset-4"
          >
            Reviews
          </a>
        </nav>

        {/* Zone 3: Single compact primary WhatsApp CTA */}
        <div className="flex shrink-0 items-center">
          <a
            href={headerWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 whitespace-nowrap rounded-lg bg-[#6B1D2A] px-3.5 py-2 text-xs font-semibold text-[#FAF6F0] transition-colors hover:bg-[#531520] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B1D2A] sm:px-5 sm:py-2.5 sm:text-sm"
          >
            Get Demo on WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}
