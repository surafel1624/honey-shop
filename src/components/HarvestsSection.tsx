import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Eye, Plus } from 'lucide-react';
import { COPY, formatEtb, Language, Product, PRODUCTS } from '../data/content';
import { HoneyInspectorCanvas } from '../three/HoneyInspectorCanvas';

gsap.registerPlugin(ScrollTrigger);

interface HarvestsSectionProps {
  lang: Language;
  onAddToCart: (product: Product, quantity?: number) => void;
  onQuickView: (product: Product) => void;
}

export function HarvestsSection({
  lang,
  onAddToCart,
  onQuickView,
}: HarvestsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const inspectorWrapRef = useRef<HTMLDivElement>(null);
  const [selected3dProductId, setSelected3dProductId] = useState<string>(PRODUCTS[1].id);
  const [scrollRotation, setScrollRotation] = useState(0);
  const [addedId, setAddedId] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const tInspector = COPY[lang].inspector;
  const tHarvests = COPY[lang].harvests;

  useEffect(() => {
    const inspectorWrap = inspectorWrapRef.current;
    const section = sectionRef.current;
    if (!inspectorWrap || !section) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: inspectorWrap,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          setScrollRotation((self.progress - 0.5) * 1.4);
        },
      });

      gsap.from('.harvest-card-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.harvest-grid-trigger',
          start: 'top 80%',
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const handleAdd = (product: Product) => {
    onAddToCart(product, 1);
    setAddedId(product.id);
    window.setTimeout(() => {
      setAddedId((prev) => (prev === product.id ? null : prev));
    }, 1250);
  };

  return (
    <section
      id="harvests"
      ref={sectionRef}
      className="relative bg-[#FAF8F3] pb-24 pt-6 sm:pb-32"
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
        {/* Interactive 3D Honey Jar & Translucent Honeycomb Inspector */}
        <div ref={inspectorWrapRef} className="mb-20 sm:mb-28">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#B56E08]">
                {tInspector.eyebrow}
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
                {tInspector.title}
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#57534A]">
              {tInspector.subtitle}
            </p>
          </div>

          <HoneyInspectorCanvas
            lang={lang}
            activeProductId={selected3dProductId}
            onSelectProduct={setSelected3dProductId}
            scrollRotation={scrollRotation}
          />

          <p className="mt-3 text-center text-xs text-[#57534A]">
            {tInspector.dragHint}
          </p>
        </div>

        {/* Curated 4-Card Luxury E-Commerce Product Grid */}
        <div className="harvest-grid-trigger border-t border-[#1A1A17]/10 pt-16 sm:pt-20">
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#B56E08]">
                {tHarvests.eyebrow}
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
                {tHarvests.title}
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#57534A]">
              {tHarvests.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {PRODUCTS.map((product) => {
              const isAdded = addedId === product.id;
              const isSelected3d = selected3dProductId === product.id;
              const imgFailed = failedImages[product.id];

              return (
                <article
                  key={product.id}
                  onMouseEnter={() => setSelected3dProductId(product.id)}
                  className={`harvest-card-reveal group flex flex-col justify-between rounded-2xl border bg-[#F5F0E4] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_38px_-18px_rgba(11,31,18,0.22)] ${
                    isSelected3d
                      ? 'border-[#D89218]/65'
                      : 'border-[#1A1A17]/10'
                  }`}
                >
                  <div>
                    {/* Uniform 4:3 Studio Product Photography */}
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-2xl bg-[#EAE2D2]">
                      {!imgFailed ? (
                        <img
                          src={product.image}
                          alt={product.name[lang]}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [product.id]: true }))
                          }
                          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F2E6CA] to-[#D69A2B] p-6 text-center text-[#0B1F12]">
                          <span className="font-editorial text-xl font-semibold">
                            {product.name[lang]}
                          </span>
                        </div>
                      )}

                      {/* Quick View Overlay Trigger */}
                      <button
                        type="button"
                        onClick={() => onQuickView(product)}
                        aria-label={`${tHarvests.quickView} ${product.name[lang]}`}
                        className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-[#FAF8F3]/95 px-3 py-1.5 text-xs font-medium text-[#0B1F12] shadow-sm transition-all duration-200 hover:bg-[#0B1F12] hover:text-[#FAF8F3] cursor-pointer"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>{tHarvests.quickView}</span>
                      </button>
                    </div>

                    {/* Clean Unboxed Metadata & Editorial Title */}
                    <div className="p-5 pb-4">
                      <p className="text-[11px] font-medium tracking-[0.12em] uppercase text-[#8A5A0A]">
                        {product.shortTag[lang]} · {product.weight[lang]}
                      </p>

                      <button
                        type="button"
                        onClick={() => onQuickView(product)}
                        className="mt-1.5 block text-left cursor-pointer"
                      >
                        <h3 className="font-editorial text-xl font-semibold leading-snug text-[#0B1F12] transition-colors group-hover:text-[#B56E08]">
                          {product.name[lang]}
                        </h3>
                      </button>

                      {/* Unboxed Tasting Notes separated by middots (Zero-Pill Discipline) */}
                      <p className="mt-2.5 text-xs leading-relaxed text-[#57534A]">
                        {product.tastingNotes[lang].join(' · ')}
                      </p>
                    </div>
                  </div>

                  {/* Aligned Price & Add-to-Bag Footer Baseline */}
                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#1A1A17]/8 px-5 py-4">
                    <div>
                      <span className="font-mono text-base font-semibold text-[#0B1F12] tabular-nums">
                        {formatEtb(product.priceEtb, lang)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAdd(product)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                        isAdded
                          ? 'bg-[#143220] text-[#F4C453]'
                          : 'bg-[#0B1F12] text-[#FAF8F3] hover:bg-[#E59A18] hover:text-[#0B1F12]'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>{tHarvests.added}</span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-3.5 w-3.5" />
                          <span>{tHarvests.addToCart}</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
