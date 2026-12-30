import { SITE_CONFIG } from '../config/siteConfig';
import { buildWhatsAppUrl } from '../utils/leadForm';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E6DACB] bg-[#241715] py-10 pb-24 text-[#FAF6F0]/85 sm:py-12 sm:pb-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="font-display text-2xl font-semibold text-[#FAF6F0]">
            {SITE_CONFIG.brandName}
          </p>
          <p className="mt-1 text-xs text-[#E9DEC6]/75">
            Custom digital wedding invitation videos crafted for Indian couples.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5 text-xs">
          <a href="#our-work" className="hover:text-[#FAF6F0] hover:underline">
            Our Work
          </a>
          <a href="#how-it-works" className="hover:text-[#FAF6F0] hover:underline">
            How It Works
          </a>
          <a href="#reviews" className="hover:text-[#FAF6F0] hover:underline">
            Reviews
          </a>
          <a
            href={buildWhatsAppUrl(SITE_CONFIG.floatingWhatsAppMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#FAF6F0] hover:underline"
          >
            WhatsApp
          </a>
          <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="hover:text-[#FAF6F0] hover:underline">
            {SITE_CONFIG.contactEmail}
          </a>
        </nav>
      </div>

      <div className="mx-auto mt-8 max-w-6xl border-t border-[#FAF6F0]/10 px-4 pt-5 text-xs text-[#E9DEC6]/60 sm:px-6">
        © {currentYear} {SITE_CONFIG.brandName}. All rights reserved.
      </div>
    </footer>
  );
}
