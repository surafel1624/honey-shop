import { useEffect, useState } from 'react';
import { Minus, Plus, X } from 'lucide-react';
import { COPY, formatEtb, Language, Product } from '../data/content';

interface ProductQuickViewModalProps {
  product: Product | null;
  lang: Language;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export function ProductQuickViewModal({
  product,
  lang,
  onClose,
  onAddToCart,
}: ProductQuickViewModalProps) {
  const [quantity, setQuantity] = useState(1);
  const t = COPY[lang].harvests;

  useEffect(() => {
    setQuantity(1);
  }, [product?.id]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && product) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const handleAdd = () => {
    onAddToCart(product, quantity);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={product.name[lang]}
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#07150C]/72 transition-opacity"
      />

      <div className="relative z-10 grid max-h-[90vh] w-full max-w-[920px] grid-cols-1 overflow-y-auto rounded-2xl border border-[#1A1A17]/12 bg-[#FAF8F3] shadow-2xl md:grid-cols-12">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute right-4 top-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FAF8F3]/95 text-[#0B1F12] shadow-sm transition-colors hover:bg-[#0B1F12] hover:text-[#FAF8F3] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Left: Full-bleed Studio Product Photograph */}
        <div className="relative min-h-[280px] bg-[#EAE2D2] md:col-span-6">
          <img
            src={product.image}
            alt={product.name[lang]}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center"
          />
        </div>

        {/* Right: Contiguous Purchase & Tasting Module */}
        <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#B56E08]">
              {product.shortTag[lang]} · {product.weight[lang]}
            </p>

            <h3 className="font-editorial mt-2 text-2xl font-semibold leading-tight text-[#0B1F12] sm:text-3xl">
              {product.name[lang]}
            </h3>

            <p className="mt-3 font-mono text-xl font-semibold text-[#0B1F12] tabular-nums">
              {formatEtb(product.priceEtb, lang)}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-[#57534A]">
              {product.description[lang]}
            </p>

            {/* Tasting & Origin Specifications */}
            <dl className="mt-5 space-y-2.5 border-y border-[#1A1A17]/10 py-4 text-xs">
              <div className="flex items-baseline justify-between gap-4">
                <dt className="font-medium text-[#57534A]">{t.originLabel}</dt>
                <dd className="text-right font-medium text-[#0B1F12]">
                  {product.origin[lang]} ({product.elevation})
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="font-medium text-[#57534A]">{t.seasonLabel}</dt>
                <dd className="text-right font-medium text-[#0B1F12]">
                  {product.harvestSeason[lang]}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="font-medium text-[#57534A]">{t.floralLabel}</dt>
                <dd className="flex items-center gap-1" aria-label={`${product.floralIntensity} of 5`}>
                  {[1, 2, 3, 4, 5].map((level) => (
                    <span
                      key={level}
                      className={`h-1.5 w-5 rounded-full ${
                        level <= product.floralIntensity
                          ? 'bg-[#E59A18]'
                          : 'bg-[#1A1A17]/12'
                      }`}
                    />
                  ))}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="font-medium text-[#57534A]">{t.viscosityLabel}</dt>
                <dd className="flex items-center gap-1" aria-label={`${product.viscosity} of 5`}>
                  {[1, 2, 3, 4, 5].map((level) => (
                    <span
                      key={level}
                      className={`h-1.5 w-5 rounded-full ${
                        level <= product.viscosity
                          ? 'bg-[#0B1F12]'
                          : 'bg-[#1A1A17]/12'
                      }`}
                    />
                  ))}
                </dd>
              </div>
            </dl>

            <div className="mt-4">
              <p className="text-[11px] font-semibold tracking-wider uppercase text-[#B56E08]">
                {t.pairingLabel}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#57534A]">
                {product.pairing[lang]}
              </p>
            </div>
          </div>

          {/* Quantity Stepper + Primary Add CTA */}
          <div className="mt-7 flex items-center gap-3">
            <div className="inline-flex items-center rounded-full border border-[#1A1A17]/18 bg-white">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="flex h-11 w-10 items-center justify-center text-[#0B1F12] hover:text-[#B56E08] cursor-pointer"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="min-w-8 text-center font-mono text-sm font-semibold tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(12, q + 1))}
                aria-label="Increase quantity"
                className="flex h-11 w-10 items-center justify-center text-[#0B1F12] hover:text-[#B56E08] cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="flex-1 rounded-full bg-[#0B1F12] px-6 py-3.5 text-sm font-semibold text-[#FAF8F3] transition-colors hover:bg-[#E59A18] hover:text-[#0B1F12] cursor-pointer"
            >
              {t.addToCart} · {formatEtb(product.priceEtb * quantity, lang)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
