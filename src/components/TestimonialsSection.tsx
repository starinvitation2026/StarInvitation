import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/weddingContent';

interface TestimonialsSectionProps {
  onGetSamples: () => void;
}

export function TestimonialsSection({ onGetSamples }: TestimonialsSectionProps) {
  return (
    <section id="reviews" className="scroll-mt-16 border-t border-[#E6DACB] bg-[#FAF6F0] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[#6B1D2A]">Couple Reviews</p>
            <h2 className="font-display mt-2 text-3xl leading-tight font-semibold text-[#241715] sm:text-4xl">
              Trusted by Couples Across India
            </h2>
          </div>
          <p className="text-sm text-[#5C4A46]">
            4.9 / 5 average rating · 1,200+ custom wedding videos delivered
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3 md:items-stretch">
          {TESTIMONIALS.map((review) => (
            <figure
              key={review.id}
              className="flex flex-col rounded-xl border border-[#E6DACB] bg-white p-6"
            >
              <div
                className="flex items-center gap-0.5 text-[#B08B43]"
                aria-label={`${review.rating} out of 5 stars`}
              >
                {Array.from({ length: review.rating }).map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-current" aria-hidden="true" />
                ))}
              </div>

              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-[#3A2B28]">
                &ldquo;{review.quote}&rdquo;
              </blockquote>

              <figcaption className="mt-5 border-t border-[#E6DACB] pt-4">
                <p className="text-sm font-semibold text-[#241715]">{review.couple}</p>
                <p className="mt-0.5 text-xs text-[#5C4A46]">
                  {review.city}
                  <span className="mx-1.5" aria-hidden="true">
                    ·
                  </span>
                  {review.styleOrdered}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Quiet final conversion strip */}
        <div className="mt-14 flex flex-col items-center justify-between gap-5 rounded-xl border border-[#E6DACB] bg-[#F3ECE2] px-6 py-8 text-center sm:flex-row sm:px-10 sm:text-left">
          <div>
            <h3 className="font-display text-2xl font-semibold text-[#241715] sm:text-3xl">
              Ready to create your custom wedding invitation video?
            </h3>
            <p className="mt-1 text-sm text-[#5C4A46]">
              Share your wedding details and we&apos;ll send your demo on WhatsApp.
            </p>
          </div>
          <button
            type="button"
            onClick={onGetSamples}
            className="min-h-[48px] shrink-0 cursor-pointer whitespace-nowrap rounded-lg bg-[#6B1D2A] px-6 py-3 text-sm font-semibold text-[#FAF6F0] transition-colors hover:bg-[#531520] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B1D2A]"
          >
            Get Demo on WhatsApp
          </button>
        </div>
      </div>
    </section>
  );
}
