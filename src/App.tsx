import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { LeadForm } from './components/LeadForm';
import { PortfolioSection } from './components/PortfolioSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ThankYouPage } from './components/ThankYouPage';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';

function isThankYouPath(): boolean {
  if (typeof window === 'undefined') return false;
  return window.location.pathname.replace(/\/+$/, '') === '/thank-you';
}

export default function App() {
  const [selectedDesign, setSelectedDesign] = useState('');
  const [showThankYou, setShowThankYou] = useState<boolean>(() => isThankYouPath());

  useEffect(() => {
    function handlePopState() {
      setShowThankYou(isThankYouPath());
    }

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  function navigateTo(path: '/' | '/thank-you') {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setShowThankYou(path === '/thank-you');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function scrollToLeadForm(designTitle?: string) {
    if (designTitle) {
      setSelectedDesign(designTitle);
    }

    const formElement = document.getElementById('lead-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
      window.setTimeout(() => {
        const mobileInput = document.getElementById('lead-mobile') as HTMLInputElement | null;
        if (mobileInput && !designTitle) {
          mobileInput.focus({ preventScroll: true });
        }
      }, 450);
    }
  }

  return (
    <div id="top" className="min-h-screen bg-[#FAF6F0] text-[#241715]">
      <Header />

      {showThankYou ? (
        <ThankYouPage onBackHome={() => navigateTo('/')} />
      ) : (
        <main>
          {/* Hero Section (Above the Fold) */}
          <section className="relative overflow-x-clip py-7 sm:py-16 lg:py-20">
            {/* Subtle antique gold top hairline rule */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-1/2 h-px w-full max-w-6xl -translate-x-1/2 bg-gradient-to-r from-transparent via-[#B08B43]/35 to-transparent"
            />

            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-14">
                {/* Left Column: Royal Headline, Subheadline & Trust Markers */}
                <div className="lg:col-span-6">
                  <h1 className="font-display text-[clamp(2.4rem,5.2vw,4rem)] leading-[1.06] font-semibold tracking-tight text-[#241715]">
                    Turn Your Wedding Invite Into a Royal Digital Video
                  </h1>

                  <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#5C4A46] sm:text-lg">
                    Custom-designed wedding invitation videos tailored to your story &amp; theme.
                    Delivered in 24–48 hours.
                  </p>

                  {/* Trust badges row: clean unboxed typographic separators */}
                  <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#6B1D2A] sm:text-sm">
                    <span className="whitespace-nowrap">24–48 Hr Delivery</span>
                    <span className="whitespace-nowrap">
                      <span className="mr-2.5 text-[#B08B43]" aria-hidden="true">
                        •
                      </span>
                      100% Custom Designs
                    </span>
                    <span className="whitespace-nowrap">
                      <span className="mr-2.5 hidden text-[#B08B43] sm:inline" aria-hidden="true">
                        •
                      </span>
                      Unlimited Minor Revisions
                    </span>
                  </div>

                  {/* Quiet scroll link directly to the 2 real wedding videos */}
                  <div className="mt-7 hidden lg:block">
                    <a
                      href="#our-work"
                      className="inline-flex items-center gap-2 border-b border-[#6B1D2A]/40 pb-1 text-sm font-semibold text-[#6B1D2A] transition-colors hover:border-[#6B1D2A] hover:text-[#531520]"
                    >
                      Watch our 2 featured wedding videos
                    </a>
                  </div>
                </div>

                {/* Right Column: Prominent 5-Field Lead Capture Form */}
                <div className="lg:col-span-6">
                  <div className="mx-auto max-w-lg lg:mr-0 lg:ml-auto">
                    <LeadForm
                      selectedStyle={selectedDesign}
                      onClearSelectedStyle={() => setSelectedDesign('')}
                      onSuccess={() => navigateTo('/thank-you')}
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Video Portfolio / Our Work — Strictly the 2 Requested YouTube Embeds */}
          <PortfolioSection onWantDesign={(designTitle) => scrollToLeadForm(designTitle)} />

          {/* How It Works (3 Steps) */}
          <HowItWorksSection />

          {/* Social Proof / Couple Testimonials */}
          <TestimonialsSection onGetSamples={() => scrollToLeadForm()} />
        </main>
      )}

      <Footer />

      {/* Fixed Bottom-Right Floating WhatsApp Button */}
      <FloatingWhatsApp />
    </div>
  );
}
