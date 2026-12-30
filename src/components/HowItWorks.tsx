import { PROCESS_STEPS } from '../data/weddingContent';

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-16 border-t border-[#E6DACB] bg-[#F3ECE2] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#6B1D2A]">How It Works</p>
          <h2 className="font-display mt-2 text-3xl leading-tight font-semibold text-[#241715] sm:text-4xl">
            From Details to WhatsApp-Ready Video in 3 Steps
          </h2>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3 md:gap-10">
          {PROCESS_STEPS.map((step) => (
            <div key={step.number} className="border-t border-[#B08B43]/55 pt-5">
              <p className="font-display text-3xl font-semibold tabular-nums text-[#6B1D2A]">
                {step.number}
              </p>
              <h3 className="font-display mt-2 text-2xl leading-snug font-semibold text-[#241715]">
                {step.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5C4A46]">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
