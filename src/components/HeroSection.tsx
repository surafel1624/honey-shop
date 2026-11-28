import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, Play } from 'lucide-react';
import { COPY, HERO_ASSETS, Language } from '../data/content';
import { HeroPollenCanvas } from '../three/HeroPollenCanvas';

interface HeroSectionProps {
  lang: Language;
  onExploreHarvests: () => void;
  onWatchStory: () => void;
}

export function HeroSection({
  lang,
  onExploreHarvests,
  onWatchStory,
}: HeroSectionProps) {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [shimmerKey, setShimmerKey] = useState(0);
  const prevLangRef = useRef<Language>(lang);
  const t = COPY[lang].hero;

  useEffect(() => {
    if (prevLangRef.current !== lang) {
      prevLangRef.current = lang;
      setShimmerKey((k) => k + 1);
    }
  }, [lang]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setPointer({ x: nx, y: ny });
  };

  const handleMouseLeave = () => {
    setPointer({ x: 0, y: 0 });
  };

  const parallaxStyle = {
    transform: `translate3d(${(-pointer.x * 12).toFixed(1)}px, ${(-pointer.y * 8).toFixed(1)}px, 0) scale(1.045)`,
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative h-[100svh] min-h-[680px] max-h-[1040px] w-full overflow-hidden bg-[#0B1F12]"
    >
      {/* Full-Bleed Dual-Language Hero Photography with Silky Crossfade & Parallax */}
      <div
        className="absolute inset-0 transition-transform duration-500 ease-out will-change-transform"
        style={parallaxStyle}
      >
        {/* English Hero Visual */}
        <img
          src={HERO_ASSETS.en}
          alt="TAZMA 3D sculpted golden honeycomb lettering with Ethiopian highland bees and Berele glass flask"
          referrerPolicy="no-referrer"
          className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-700 ease-out ${
            lang === 'en'
              ? 'opacity-100 scale-100'
              : 'opacity-0 scale-[1.02] pointer-events-none'
          }`}
        />

        {/* Amharic Hero Visual */}
        <img
          src={HERO_ASSETS.am}
          alt="ጣዝማ 3D sculpted Amharic golden honeycomb lettering with Ethiopian highland bees and Berele glass flask"
          referrerPolicy="no-referrer"
          className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-700 ease-out ${
            lang === 'am'
              ? 'opacity-100 scale-100'
              : 'opacity-0 scale-[1.02] pointer-events-none'
          }`}
        />
      </div>

      {/* Golden Light Shimmer Sweep on Bilingual Switch */}
      {shimmerKey > 0 && (
        <div
          key={shimmerKey}
          aria-hidden="true"
          className="animate-golden-sweep pointer-events-none absolute inset-y-0 left-0 z-20 w-1/2 bg-gradient-to-r from-transparent via-[#F6C858]/35 to-transparent"
        />
      )}

      {/* Three.js Interactive 3D Golden Pollen & Nectar Particle Field */}
      <HeroPollenCanvas
        mouseX={pointer.x}
        mouseY={pointer.y}
        shimmerSignal={shimmerKey}
      />

      {/* Top subtle navbar legibility veil + localized bottom-left scrim leaving center 3D lettering & right Berele 100% unobstructed */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            'linear-gradient(180deg, rgba(11,31,18,0.52) 0%, rgba(11,31,18,0.0) 20%, rgba(11,31,18,0.0) 56%, rgba(11,31,18,0.72) 100%), radial-gradient(ellipse 56% 52% at 14% 92%, rgba(7,21,12,0.88) 0%, rgba(7,21,12,0.42) 58%, rgba(7,21,12,0) 100%)',
        }}
      />

      {/* Bottom-Left Editorial Typography Block in Negative Space */}
      <div className="relative z-20 mx-auto flex h-full max-w-[1280px] flex-col justify-end px-6 pb-10 sm:px-8 sm:pb-12 lg:pb-14">
        <div className="max-w-[540px]">
          <p className="mb-2.5 text-xs font-medium tracking-[0.16em] text-[#F4C453] sm:text-[13px]">
            {t.eyebrow}
          </p>

          <h1
            className="font-editorial text-balance text-[#FAF8F3] font-semibold tracking-[-0.01em]"
            style={{
              fontSize:
                lang === 'am'
                  ? 'clamp(1.85rem, 3.1vw, 2.95rem)'
                  : 'clamp(2.15rem, 3.6vw, 3.45rem)',
              lineHeight: lang === 'am' ? 1.24 : 1.08,
            }}
          >
            {t.headline}
          </h1>

          <p className="mt-3 max-w-[46ch] text-sm leading-relaxed text-[#FAF8F3]/80 sm:text-[15px]">
            {t.subcopy}
          </p>

          {/* Dual CTAs */}
          <div className="mt-6 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onExploreHarvests}
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#E59A18] px-6 py-3 text-sm font-semibold text-[#0B1F12] shadow-[0_10px_28px_-8px_rgba(229,154,24,0.65)] transition-all duration-200 hover:bg-[#F4B536] hover:-translate-y-0.5 whitespace-nowrap cursor-pointer"
            >
              <span>{t.ctaPrimary}</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={onWatchStory}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#FAF8F3]/28 bg-[#0B1F12]/72 px-5 py-3 text-sm font-medium text-[#FAF8F3] transition-all duration-200 hover:border-[#E59A18] hover:bg-[#143220] whitespace-nowrap cursor-pointer"
            >
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#E59A18]/20 text-[#F4C453]">
                <Play className="h-3 w-3 fill-current ml-0.5" />
              </span>
              <span>{t.ctaSecondary}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
