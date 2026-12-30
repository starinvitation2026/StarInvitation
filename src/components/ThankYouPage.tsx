import { ArrowLeft, CheckCircle2, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  buildLeadWhatsAppMessage,
  buildWhatsAppUrl,
  readLeadFromSessionStorage,
} from '../utils/leadForm';

interface ThankYouPageProps {
  onBackHome: () => void;
}

export function ThankYouPage({ onBackHome }: ThankYouPageProps) {
  const savedLead = readLeadFromSessionStorage();

  const waUrl = savedLead
    ? buildWhatsAppUrl(
        buildLeadWhatsAppMessage({
          mobile: savedLead.mobileNumber,
          brideName: savedLead.brideName,
          groomName: savedLead.groomName,
          weddingDateLocation: savedLead.weddingDateLocation,
          otherRequirements: savedLead.otherRequirements,
          preferredStyle: savedLead.preferredStyle,
        })
      )
    : buildWhatsAppUrl(SITE_CONFIG.floatingWhatsAppMessage);

  return (
    <main className="flex min-h-[calc(100vh-140px)] items-center justify-center px-4 py-14 sm:px-6 sm:py-20">
      <section
        data-testid="thank-you-page"
        className="animate-fade-in w-full max-w-xl rounded-2xl border border-[#E6DACB] bg-white p-6 sm:p-10"
      >
        <div className="mb-4 flex items-center gap-2.5 text-[#1A6B52]">
          <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
          <span className="text-sm font-semibold">Demo Request Received</span>
        </div>

        <h1 className="font-display text-4xl leading-tight font-semibold text-[#241715] sm:text-[2.75rem]">
          Thank You!
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-[#5C4A46] sm:text-base">
          We&apos;ve received your wedding invitation details. Our team will connect with you on
          WhatsApp shortly with your custom demo &amp; next steps.
        </p>

        {savedLead ? (
          <dl className="mt-6 space-y-3 border-y border-[#E6DACB] py-5 text-sm">
            <div className="flex items-start justify-between gap-4">
              <dt className="shrink-0 text-[#5C4A46]">WhatsApp</dt>
              <dd className="text-right tabular-nums font-semibold text-[#241715]">
                {savedLead.mobileNumber}
              </dd>
            </div>
            <div className="flex items-start justify-between gap-4">
              <dt className="shrink-0 text-[#5C4A46]">Bride</dt>
              <dd className="text-right font-semibold text-[#241715]">{savedLead.brideName}</dd>
            </div>
            <div className="flex items-start justify-between gap-4">
              <dt className="shrink-0 text-[#5C4A46]">Groom</dt>
              <dd className="text-right font-semibold text-[#241715]">{savedLead.groomName}</dd>
            </div>
            <div className="flex items-start justify-between gap-4">
              <dt className="shrink-0 text-[#5C4A46]">Date &amp; Location</dt>
              <dd className="text-right font-semibold text-[#241715]">
                {savedLead.weddingDateLocation}
              </dd>
            </div>
            {savedLead.otherRequirements ? (
              <div className="flex items-start justify-between gap-4">
                <dt className="shrink-0 text-[#5C4A46]">Requirements</dt>
                <dd className="text-right font-medium text-[#241715]">
                  {savedLead.otherRequirements}
                </dd>
              </div>
            ) : null}
            {savedLead.preferredStyle ? (
              <div className="flex items-start justify-between gap-4">
                <dt className="shrink-0 text-[#5C4A46]">Selected Design</dt>
                <dd className="text-right font-semibold text-[#6B1D2A]">
                  {savedLead.preferredStyle}
                </dd>
              </div>
            ) : null}
          </dl>
        ) : null}

        <div className="mt-7 flex flex-col gap-3">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="whatsapp-handoff-link"
            className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-lg bg-[#1A6B52] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#145440] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A6B52]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Open WhatsApp Now</span>
          </a>

          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#E6DACB] px-4 py-2 text-sm font-medium text-[#5C4A46] transition-colors hover:bg-[#FAF6F0] hover:text-[#241715]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </button>
        </div>
      </section>
    </main>
  );
}
