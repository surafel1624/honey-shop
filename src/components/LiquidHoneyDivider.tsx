import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface LiquidHoneyDividerProps {
  variant: 'hero-to-ivory' | 'ivory-to-footer';
}

export function LiquidHoneyDivider({ variant }: LiquidHoneyDividerProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const dripLayerRef = useRef<SVGGElement>(null);
  const beadLayerRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const dripLayer = dripLayerRef.current;
    const beadLayer = beadLayerRef.current;
    if (!wrapper || !dripLayer || !beadLayer) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (variant === 'hero-to-ivory') {
        gsap.fromTo(
          dripLayer,
          { scaleY: 0.72, transformOrigin: '50% 0%' },
          {
            scaleY: 1.18,
            ease: 'none',
            scrollTrigger: {
              trigger: wrapper,
              start: 'top 95%',
              end: 'bottom 25%',
              scrub: 0.9,
            },
          }
        );

        gsap.fromTo(
          beadLayer,
          { y: -10, opacity: 0.85 },
          {
            y: 26,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: wrapper,
              start: 'top 90%',
              end: 'bottom 18%',
              scrub: 1.1,
            },
          }
        );
      } else {
        gsap.fromTo(
          dripLayer,
          { scaleY: 0.8, transformOrigin: '50% 100%' },
          {
            scaleY: 1.14,
            ease: 'none',
            scrollTrigger: {
              trigger: wrapper,
              start: 'top 95%',
              end: 'bottom 45%',
              scrub: 0.9,
            },
          }
        );
      }
    }, wrapper);

    return () => ctx.revert();
  }, [variant]);

  if (variant === 'hero-to-ivory') {
    return (
      <div
        ref={wrapperRef}
        aria-hidden="true"
        className="relative z-20 -mt-1 w-full overflow-hidden bg-[#FAF8F3] leading-none select-none"
      >
        <svg
          viewBox="0 0 1440 205"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="block h-[96px] w-full sm:h-[135px] lg:h-[175px]"
        >
          <defs>
            <linearGradient id="honeyGlossMain" x1="720" y1="0" x2="720" y2="195" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#9C5604" />
              <stop offset="32%" stopColor="#D6860E" />
              <stop offset="72%" stopColor="#EFA620" />
              <stop offset="100%" stopColor="#F8C84F" />
            </linearGradient>
            <linearGradient id="honeyBackDepth" x1="720" y1="0" x2="720" y2="170" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#6D3902" />
              <stop offset="55%" stopColor="#B86B07" />
              <stop offset="100%" stopColor="#E59A18" />
            </linearGradient>
            <linearGradient id="honeySpecular" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFF7D4" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#FFF7D4" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Upper deep forest green canopy edge connecting cleanly to Hero #0B1F12 */}
          <path
            d="M0 0H1440V32C1340 46 1265 18 1170 30C1075 42 985 16 885 28C775 42 695 14 590 29C480 45 385 15 275 31C170 46 80 22 0 36V0Z"
            fill="#0B1F12"
          />

          {/* Secondary darker translucent amber depth layer */}
          <path
            d="M0 24C92 38 148 92 208 86C268 80 294 34 368 42C442 50 472 132 536 128C600 124 624 44 708 42C792 40 832 108 898 104C964 100 998 38 1084 44C1170 50 1212 126 1278 122C1344 118 1378 52 1440 44V18H0V24Z"
            fill="url(#honeyBackDepth)"
            fillOpacity="0.86"
          />

          {/* Primary morphing liquid-gold honey drips (animated with GSAP ScrollTrigger) */}
          <g ref={dripLayerRef}>
            <path
              d="M0 16H1440V46C1395 48 1372 68 1358 102C1348 128 1330 140 1314 134C1296 127 1296 92 1278 68C1258 42 1212 42 1190 66C1168 90 1168 158 1142 162C1116 166 1112 108 1088 76C1064 44 1018 44 990 68C962 92 958 122 932 122C906 122 898 76 870 56C836 32 786 38 758 72C734 101 736 172 706 174C676 176 672 104 646 72C618 38 566 36 534 62C504 86 498 142 470 144C442 146 436 92 406 66C374 38 320 40 286 68C254 94 252 162 222 164C192 166 188 102 158 72C128 42 74 44 46 84C30 106 16 114 0 108V16Z"
              fill="url(#honeyGlossMain)"
            />

            {/* Glossy specular liquid highlights on each major honey lobe */}
            <path
              d="M214 102C210 124 212 145 220 152C225 144 224 121 219 102H214Z"
              fill="url(#honeySpecular)"
            />
            <path
              d="M463 94C459 112 461 128 468 134C473 127 472 110 468 94H463Z"
              fill="url(#honeySpecular)"
            />
            <path
              d="M698 106C694 132 696 156 704 163C710 154 709 128 703 106H698Z"
              fill="url(#honeySpecular)"
            />
            <path
              d="M1134 100C1130 124 1132 146 1140 152C1145 144 1144 120 1139 100H1134Z"
              fill="url(#honeySpecular)"
            />
            <path
              d="M1308 86C1305 104 1307 118 1313 124C1317 118 1316 102 1312 86H1308Z"
              fill="url(#honeySpecular)"
            />
          </g>

          {/* Suspended falling golden amber nectar beads */}
          <g ref={beadLayerRef}>
            <path
              d="M222 174C222 174 230 186 230 192C230 196.4 226.4 200 222 200C217.6 200 214 196.4 214 192C214 186 222 174 222 174Z"
              fill="#EFA620"
            />
            <circle cx="220" cy="191" r="2" fill="#FFF7D4" fillOpacity="0.85" />

            <path
              d="M706 180C706 180 715 193 715 199C715 204 711 205 706 205C701 205 697 204 697 199C697 193 706 180 706 180Z"
              fill="#E59A18"
            />
            <circle cx="703.5" cy="197.5" r="2.2" fill="#FFF7D4" fillOpacity="0.88" />

            <path
              d="M1142 170C1142 170 1149 181 1149 186.5C1149 190.4 1145.9 193.5 1142 193.5C1138.1 193.5 1135 190.4 1135 186.5C1135 181 1142 170 1142 170Z"
              fill="#F1AE29"
            />
            <circle cx="1140" cy="185.5" r="1.8" fill="#FFF7D4" fillOpacity="0.85" />
          </g>
        </svg>
      </div>
    );
  }

  // Inverted liquid-gold honey wave topping the deep forest-green footer
  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="relative z-20 -mb-1 w-full overflow-hidden bg-[#FAF8F3] leading-none select-none"
    >
      <svg
        viewBox="0 0 1440 148"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="block h-[76px] w-full sm:h-[108px] lg:h-[132px]"
      >
        <defs>
          <linearGradient id="footerHoneyWave" x1="720" y1="0" x2="720" y2="148" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F5BC3E" />
            <stop offset="48%" stopColor="#E59A18" />
            <stop offset="100%" stopColor="#9A5404" />
          </linearGradient>
        </defs>

        {/* Golden honey crest ribbon */}
        <g ref={dripLayerRef}>
          <path
            d="M0 92C95 44 180 28 295 54C410 80 485 112 612 68C738 24 830 16 958 58C1086 100 1192 98 1300 50C1362 22 1408 24 1440 38V148H0V92Z"
            fill="url(#footerHoneyWave)"
          />
          <path
            d="M0 108C105 64 198 52 310 74C422 96 502 126 626 84C750 42 845 36 972 76C1098 116 1202 114 1310 68C1368 44 1412 46 1440 58V148H0V108Z"
            fill="#0B1F12"
          />
        </g>
        <g ref={beadLayerRef} />
      </svg>
    </div>
  );
}
