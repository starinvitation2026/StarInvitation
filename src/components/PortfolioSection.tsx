import { PORTFOLIO_VIDEOS } from '../data/weddingContent';

interface PortfolioSectionProps {
  onWantDesign: (designTitle: string) => void;
}

export function PortfolioSection({ onWantDesign }: PortfolioSectionProps) {
  return (
    <section
      id="our-work"
      className="scroll-mt-16 border-t border-[#E6DACB] bg-[#F3ECE2] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#6B1D2A]">Our Work</p>
          <h2 className="font-display mt-2 text-3xl leading-tight font-semibold text-[#241715] sm:text-4xl">
            Featured Wedding Invitation Videos
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#5C4A46] sm:text-base">
            Watch our real custom wedding invite films and pick the design you love.
          </p>
        </div>

        {/* Strictly 2 YouTube video embeds centered in a balanced 2-column grid */}
        <div
          data-testid="portfolio-videos-grid"
          className="mx-auto mt-10 grid max-w-4xl gap-6 md:grid-cols-2 lg:gap-8"
        >
          {PORTFOLIO_VIDEOS.map((video) => (
            <article
              key={video.id}
              data-testid="portfolio-video-card"
              className="flex flex-col overflow-hidden rounded-xl border border-[#E6DACB] bg-[#FAF6F0]"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-[#1E1311]">
                <iframe
                  src={`https://www.youtube.com/embed/${video.embedId}?rel=0&modestbranding=1`}
                  title={`Wedding Invitation Video — ${video.title}`}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="h-full w-full border-0"
                />
              </div>

              <div className="flex flex-col p-4 sm:p-5">
                <button
                  type="button"
                  onClick={() => onWantDesign(video.title)}
                  className="min-h-[46px] w-full cursor-pointer whitespace-nowrap rounded-lg bg-[#6B1D2A] px-4 py-2.5 text-sm font-semibold text-[#FAF6F0] transition-colors hover:bg-[#531520] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B1D2A]"
                >
                  Want This Design?
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
