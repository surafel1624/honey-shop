import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { COPY, Language } from '../data/content';

interface RitualsTestimonialsSectionProps {
  lang: Language;
}

export function RitualsTestimonialsSection({ lang }: RitualsTestimonialsSectionProps) {
  const [activeQuoteIndex, setActiveQuoteIndex] = useState(0);
  const tRituals = COPY[lang].rituals;
  const tReviews = COPY[lang].testimonials;

  const quotes = tReviews.quotes;
  const activeQuote = quotes[activeQuoteIndex];

  const handlePrev = () => {
    setActiveQuoteIndex((prev) => (prev === 0 ? quotes.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveQuoteIndex((prev) => (prev === quotes.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="bg-[#FAF8F3]">
      {/* Ethiopian Honey Rituals Triptych */}
      <section
        id="rituals"
        className="border-t border-[#1A1A17]/10 bg-[#F4EFE4] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#B56E08]">
              {tRituals.eyebrow}
            </p>
            <h2
              className="font-editorial mt-2.5 text-balance font-semibold text-[#0B1F12]"
              style={{
                fontSize:
                  lang === 'am'
                    ? 'clamp(1.85rem, 2.9vw, 2.65rem)'
                    : 'clamp(2.15rem, 3.4vw, 3.1rem)',
                lineHeight: lang === 'am' ? 1.24 : 1.08,
              }}
            >
              {tRituals.title}
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-10 border-t border-[#1A1A17]/12 pt-10 md:grid-cols-3 md:gap-8">
            {tRituals.items.map((item, idx) => (
              <div
                key={item.index}
                className={
                  idx > 0
                    ? 'md:border-l md:border-[#1A1A17]/10 md:pl-8'
                    : ''
                }
              >
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-mono text-xs font-medium tracking-widest text-[#B56E08]">
                    {item.index}.
                  </span>
                  <span className="text-xs font-medium tracking-wider uppercase text-[#57534A]">
                    {item.subtitle}
                  </span>
                </div>

                <h3 className="font-editorial mt-4 text-2xl font-semibold text-[#0B1F12]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#57534A] sm:text-[15px]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Pull-Quote Testimonials */}
      <section id="reviews" className="bg-[#FAF8F3] py-20 sm:py-28">
        <div className="mx-auto max-w-[1040px] px-6 sm:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#B56E08]">
              {tReviews.eyebrow}
            </p>
            <h2
              className="font-editorial mx-auto mt-2.5 max-w-2xl text-balance font-semibold text-[#0B1F12]"
              style={{
                fontSize:
                  lang === 'am'
                    ? 'clamp(1.8rem, 2.8vw, 2.5rem)'
                    : 'clamp(2.1rem, 3.2vw, 2.95rem)',
                lineHeight: lang === 'am' ? 1.25 : 1.1,
              }}
            >
              {tReviews.title}
            </h2>
          </div>

          {/* Sculpted Golden Quotation Mark + Attributable Editorial Pull-Quote */}
          <div className="relative mt-12 border-y border-[#1A1A17]/10 py-12 text-center sm:py-16">
            <svg
              viewBox="0 0 64 46"
              fill="none"
              aria-hidden="true"
              className="mx-auto mb-6 h-9 w-12 text-[#E59A18]"
            >
              <path
                d="M15.2 45.6C6.4 45.6 0.8 39.2 0.8 29.4C0.8 15.8 10.6 4.8 24.8 0.8L27.4 6.2C18.2 9.4 13.8 15.2 13.4 21.8C14.8 21.2 16.4 20.8 18.2 20.8C24.4 20.8 29.2 25.4 29.2 32.2C29.2 39.8 23.4 45.6 15.2 45.6ZM49.6 45.6C40.8 45.6 35.2 39.2 35.2 29.4C35.2 15.8 45 4.8 59.2 0.8L61.8 6.2C52.6 9.4 48.2 15.2 47.8 21.8C49.2 21.2 50.8 20.8 52.6 20.8C58.8 20.8 63.6 25.4 63.6 32.2C63.6 39.8 57.8 45.6 49.6 45.6Z"
                fill="currentColor"
              />
            </svg>

            <blockquote
              key={activeQuoteIndex}
              className="font-editorial mx-auto max-w-3xl text-balance text-2xl font-medium italic leading-relaxed text-[#0B1F12] sm:text-3xl sm:leading-[1.42]"
            >
              “{activeQuote.quote}”
            </blockquote>

            <div className="mt-8 flex flex-col items-center gap-1">
              <p className="text-sm font-semibold text-[#0B1F12]">
                {activeQuote.author}
              </p>
              <p className="text-xs text-[#57534A]">{activeQuote.role}</p>
              <p className="mt-1 font-mono text-[11px] tracking-wide text-[#B56E08]">
                {activeQuote.metric}
              </p>
            </div>

            {/* Clean Editorial Navigation Controls */}
            <div className="mt-9 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#1A1A17]/15 text-[#0B1F12] transition-colors hover:border-[#0B1F12] hover:bg-[#0B1F12] hover:text-[#FAF8F3] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-2 font-mono text-xs text-[#57534A] tabular-nums">
                {quotes.map((q, i) => (
                  <button
                    key={q.author}
                    type="button"
                    onClick={() => setActiveQuoteIndex(i)}
                    className={`px-2 py-1 transition-colors cursor-pointer ${
                      i === activeQuoteIndex
                        ? 'font-semibold text-[#0B1F12] border-b border-[#E59A18]'
                        : 'text-[#57534A]/65 hover:text-[#0B1F12]'
                    }`}
                  >
                    0{i + 1}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#1A1A17]/15 text-[#0B1F12] transition-colors hover:border-[#0B1F12] hover:bg-[#0B1F12] hover:text-[#FAF8F3] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
