import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { COPY, HERO_ASSETS, Language } from '../data/content';

gsap.registerPlugin(ScrollTrigger);

interface HeritageSectionProps {
  lang: Language;
  onInspectHarvest: () => void;
}

export function HeritageSection({ lang, onInspectHarvest }: HeritageSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const flightPathRef = useRef<SVGPathElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [imgError, setImgError] = useState(false);

  const t = COPY[lang].heritage;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.heritage-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 76%',
          once: true,
        },
      });

      const path = flightPathRef.current;
      if (path) {
        const length = path.getTotalLength();
        gsap.set(path, {
          strokeDasharray: '6 8',
          strokeDashoffset: length,
        });
        gsap.to(path, {
          strokeDashoffset: 0,
          duration: 2.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 72%',
            once: true,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  const handleHexMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 10, ry: nx * 12 });
  };

  const handleHexLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#FAF8F3] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Precision Hexagonal Honeycomb Photo Frame + Animated Bee Flight Path */}
          <div className="heritage-reveal relative flex flex-col items-center lg:col-span-6">
            {/* Decorative SVG Dashed Golden Bee Flight Curve */}
            <svg
              viewBox="0 0 460 460"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="pointer-events-none absolute -top-10 -left-4 z-20 h-[112%] w-[112%] max-w-[540px] overflow-visible"
            >
              <path
                ref={flightPathRef}
                d="M28 118C74 42 178 14 274 34C364 52 428 116 426 218C424 316 356 392 268 416"
                stroke="#D89218"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeDasharray="6 8"
                opacity="0.72"
              />
              {/* Hovering Highland Bee SVG along upper-right flight arc */}
              <g className="animate-bee-hover" transform="translate(388, 108)">
                <ellipse cx="-8" cy="-7" rx="9" ry="4.5" transform="rotate(-28 -8 -7)" fill="#FAF8F3" stroke="#C47B0A" strokeWidth="1.1" fillOpacity="0.88" />
                <ellipse cx="6" cy="-9" rx="8.5" ry="4" transform="rotate(18 6 -9)" fill="#FAF8F3" stroke="#C47B0A" strokeWidth="1.1" fillOpacity="0.88" />
                <ellipse cx="0" cy="2" rx="11" ry="6.2" transform="rotate(16 0 2)" fill="#E59A18" />
                <path d="M-4 -2.5L-6 7M1 -2L-1 8M6 -0.5L4 8.5" stroke="#0B1F12" strokeWidth="1.8" strokeLinecap="round" />
                <circle cx="-10" cy="-0.5" r="2.2" fill="#0B1F12" />
              </g>
            </svg>

            {/* 3D Mouse-Tilt Hexagonal Honeycomb Container */}
            <div
              onMouseMove={handleHexMove}
              onMouseLeave={handleHexLeave}
              className="relative z-10 w-full max-w-[440px] transition-transform duration-300 ease-out"
              style={{
                transform: `perspective(920px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              }}
            >
              {/* Outer Sculpted Gold Hexagonal Frame Accent */}
              <div className="relative aspect-square w-full p-3.5">
                <svg
                  viewBox="0 0 100 100"
                  fill="none"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  aria-hidden="true"
                >
                  <polygon
                    points="50,1 96,25.5 96,74.5 50,99 4,74.5 4,25.5"
                    stroke="#D89218"
                    strokeWidth="0.65"
                    fill="none"
                  />
                  <polygon
                    points="50,3.8 93.4,26.9 93.4,73.1 50,96.2 6.6,73.1 6.6,26.9"
                    stroke="#0B1F12"
                    strokeOpacity="0.14"
                    strokeWidth="0.4"
                    fill="none"
                  />
                </svg>

                {/* Hexagonal Masked Apiary Editorial Photograph */}
                <div className="hex-clip relative h-full w-full overflow-hidden bg-[#143220] shadow-2xl">
                  {!imgError ? (
                    <img
                      src={HERO_ASSETS.heritage}
                      alt="Ethiopian highland beekeeper lifting raw dripping golden honeycomb frame at sunrise"
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B1F12] via-[#1C3B26] to-[#B56E08] p-8 text-center text-[#FAF8F3]">
                      <span className="font-editorial text-3xl font-semibold">TAZMA</span>
                      <span className="mt-2 text-xs tracking-widest uppercase text-[#F4C453]">
                        2,850m Ethiopian Highlands
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <p className="mt-4 font-mono text-xs tracking-wider text-[#57534A]">
              {t.frameCaption}
            </p>
          </div>

          {/* Right Column: Editorial Storytelling & Clean Tabular Purity Metrics */}
          <div className="lg:col-span-6">
            <p className="heritage-reveal text-xs font-semibold tracking-[0.16em] uppercase text-[#B56E08]">
              {t.eyebrow}
            </p>

            <h2
              className="heritage-reveal font-editorial mt-3 text-balance font-semibold text-[#0B1F12]"
              style={{
                fontSize:
                  lang === 'am'
                    ? 'clamp(1.9rem, 3vw, 2.75rem)'
                    : 'clamp(2.25rem, 3.6vw, 3.35rem)',
                lineHeight: lang === 'am' ? 1.25 : 1.08,
              }}
            >
              {t.title}
            </h2>

            <p className="heritage-reveal mt-6 text-base leading-relaxed text-[#1A1A17]/88 sm:text-[17px]">
              {t.lead}
            </p>

            <p className="heritage-reveal mt-4 text-[15px] leading-relaxed text-[#57534A]">
              {t.body}
            </p>

            {/* Clean Unboxed Purity Metrics Grid with Hairline Dividers */}
            <div className="heritage-reveal mt-10 grid grid-cols-2 gap-y-6 border-y border-[#1A1A17]/12 py-6 sm:grid-cols-4 sm:gap-x-4">
              {t.metrics.map((metric, idx) => (
                <div
                  key={metric.label}
                  className={
                    idx > 0
                      ? 'sm:border-l sm:border-[#1A1A17]/10 sm:pl-4'
                      : ''
                  }
                >
                  <p className="font-mono text-lg font-medium tracking-tight text-[#0B1F12] tabular-nums sm:text-xl">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-[#57534A]">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="heritage-reveal mt-8">
              <button
                type="button"
                onClick={onInspectHarvest}
                className="group inline-flex items-center gap-2.5 text-sm font-semibold text-[#0B1F12] transition-colors hover:text-[#B56E08] cursor-pointer"
              >
                <span className="border-b border-[#0B1F12]/40 pb-0.5 transition-colors group-hover:border-[#B56E08]">
                  {t.cta}
                </span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
