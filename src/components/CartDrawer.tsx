import { FormEvent, useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { COPY, formatEtb, Language, Product } from '../data/content';

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  items: CartItem[];
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

const FREE_DELIVERY_THRESHOLD = 4500;
const DELIVERY_FEE = 250;

export function CartDrawer({
  isOpen,
  onClose,
  lang,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [orderRef, setOrderRef] = useState('');
  const [confirmedTotal, setConfirmedTotal] = useState(0);

  const t = COPY[lang].cart;

  useEffect(() => {
    if (!isOpen) {
      const timer = window.setTimeout(() => {
        if (step === 'confirmed') setStep('bag');
      }, 300);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen, step]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.priceEtb * item.quantity,
    0
  );
  const qualifiesFreeDelivery = subtotal >= FREE_DELIVERY_THRESHOLD || subtotal === 0;
  const deliveryCost = qualifiesFreeDelivery ? 0 : DELIVERY_FEE;
  const total = subtotal + deliveryCost;
  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const progressPct = Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100);

  const handlePlaceOrder = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim()) return;
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setOrderRef(`TZ-2026-${randomCode}`);
    setConfirmedTotal(total);
    onClearCart();
    setStep('confirmed');
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={t.title}
    >
      {/* Dimmed Forest Scrim */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#07150C]/65 transition-opacity"
      />

      {/* Slide-Over Panel */}
      <div className="relative z-10 flex h-full w-full max-w-[440px] flex-col bg-[#FAF8F3] text-[#1A1A17] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#1A1A17]/10 px-6 py-5">
          <div className="flex items-center gap-2.5">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('bag')}
                aria-label={t.backToBag}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#1A1A17] hover:bg-[#EDE6D6] transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            )}
            <h2 className="font-editorial text-2xl font-semibold text-[#0B1F12]">
              {step === 'checkout'
                ? t.checkoutTitle
                : step === 'confirmed'
                  ? t.confirmedTitle
                  : t.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#1A1A17] hover:bg-[#EDE6D6] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        {step === 'confirmed' ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#0B1F12] text-[#E59A18]">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="font-editorial mt-6 text-3xl font-semibold text-[#0B1F12]">
              {t.confirmedTitle}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#57534A]">
              {t.confirmedSub}
            </p>

            <div className="mt-8 w-full rounded-2xl border border-[#1A1A17]/10 bg-[#F2EDE1] p-5 text-left">
              <div className="flex items-center justify-between text-xs text-[#57534A]">
                <span>{t.orderRef}</span>
                <span className="font-mono font-semibold text-[#0B1F12]">
                  {orderRef}
                </span>
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-[#1A1A17]/8 pt-3 text-sm">
                <span className="text-[#57534A]">{t.total}</span>
                <span className="font-mono font-semibold text-[#0B1F12] tabular-nums">
                  {formatEtb(confirmedTotal, lang)}
                </span>
              </div>
              <p className="mt-3 text-xs text-[#57534A]">
                {customerName} · {phone}
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setStep('bag');
                onClose();
              }}
              className="mt-8 w-full rounded-full bg-[#0B1F12] px-6 py-3.5 text-sm font-semibold text-[#FAF8F3] transition-colors hover:bg-[#183823] cursor-pointer"
            >
              {t.continueShopping}
            </button>
          </div>
        ) : step === 'checkout' ? (
          <form onSubmit={handlePlaceOrder} className="flex flex-1 flex-col overflow-y-auto">
            <div className="flex-1 space-y-5 px-6 py-6">
              <p className="rounded-xl bg-[#F2EDE1] px-4 py-3 text-xs leading-relaxed text-[#57534A]">
                {t.checkoutNote}
              </p>

              <div>
                <label className="block text-xs font-semibold tracking-wider uppercase text-[#57534A]">
                  {t.nameLabel}
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder={t.namePlaceholder}
                  className="mt-1.5 w-full rounded-xl border border-[#1A1A17]/15 bg-white px-4 py-3 text-sm text-[#0B1F12] focus:border-[#E59A18] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold tracking-wider uppercase text-[#57534A]">
                  {t.phoneLabel}
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={t.phonePlaceholder}
                  className="mt-1.5 w-full rounded-xl border border-[#1A1A17]/15 bg-white px-4 py-3 text-sm text-[#0B1F12] focus:border-[#E59A18] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold tracking-wider uppercase text-[#57534A]">
                  {t.addressLabel}
                </label>
                <textarea
                  required
                  rows={3}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder={t.addressPlaceholder}
                  className="mt-1.5 w-full rounded-xl border border-[#1A1A17]/15 bg-white px-4 py-3 text-sm text-[#0B1F12] focus:border-[#E59A18] focus:outline-none resize-none"
                />
              </div>
            </div>

            <div className="border-t border-[#1A1A17]/10 bg-[#F4EFE4] px-6 py-5">
              <div className="flex items-center justify-between text-base font-semibold text-[#0B1F12]">
                <span>{t.total}</span>
                <span className="font-mono tabular-nums">{formatEtb(total, lang)}</span>
              </div>
              <button
                type="submit"
                className="mt-4 w-full rounded-full bg-[#E59A18] px-6 py-3.5 text-sm font-semibold text-[#0B1F12] transition-colors hover:bg-[#F3B038] cursor-pointer"
              >
                {t.placeOrder}
              </button>
            </div>
          </form>
        ) : items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#EFE9DA] text-[#B56E08]">
              <ShoppingBag className="h-6 w-6" />
            </div>
            <h3 className="font-editorial mt-5 text-2xl font-semibold text-[#0B1F12]">
              {t.emptyTitle}
            </h3>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#57534A]">
              {t.emptyCopy}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 rounded-full bg-[#0B1F12] px-6 py-3 text-xs font-semibold tracking-wide text-[#FAF8F3] transition-colors hover:bg-[#173A24] cursor-pointer"
            >
              {t.browseBtn}
            </button>
          </div>
        ) : (
          <>
            {/* Complimentary Addis Delivery Bar */}
            <div className="border-b border-[#1A1A17]/8 bg-[#F4EFE4] px-6 py-3.5">
              <p className="text-xs font-medium text-[#0B1F12]">
                {qualifiesFreeDelivery
                  ? t.freeDeliveryProgress
                  : t.freeDeliveryRemaining.replace(
                      '{amount}',
                      remainingForFree.toLocaleString('en-US')
                    )}
              </p>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#1A1A17]/10">
                <div
                  className="h-full rounded-full bg-[#E59A18] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            {/* Itemized List */}
            <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
              {items.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="flex gap-4 border-b border-[#1A1A17]/8 pb-4 last:border-b-0"
                >
                  <img
                    src={product.image}
                    alt={product.name[lang]}
                    referrerPolicy="no-referrer"
                    className="h-20 w-24 shrink-0 rounded-xl object-cover bg-[#EAE2D2]"
                  />

                  <div className="flex flex-1 flex-col justify-between min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="font-editorial text-base font-semibold leading-snug text-[#0B1F12] truncate">
                          {product.name[lang]}
                        </h3>
                        <p className="mt-0.5 text-xs text-[#57534A]">
                          {product.weight[lang]}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(product.id)}
                        aria-label={`Remove ${product.name[lang]}`}
                        className="p-1 text-[#57534A] hover:text-[#991B1B] transition-colors cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-[#1A1A17]/15 bg-white">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, -1)}
                          aria-label="Decrease quantity"
                          className="flex h-7 w-7 items-center justify-center text-[#0B1F12] hover:text-[#B56E08] cursor-pointer"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-6 text-center font-mono text-xs font-semibold tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, 1)}
                          aria-label="Increase quantity"
                          className="flex h-7 w-7 items-center justify-center text-[#0B1F12] hover:text-[#B56E08] cursor-pointer"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <span className="font-mono text-sm font-semibold text-[#0B1F12] tabular-nums">
                        {formatEtb(product.priceEtb * quantity, lang)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Sticky Subtotal & Checkout Footer */}
            <div className="border-t border-[#1A1A17]/10 bg-[#F4EFE4] px-6 py-5">
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between text-[#57534A]">
                  <span>{t.subtotal}</span>
                  <span className="font-mono tabular-nums">
                    {formatEtb(subtotal, lang)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[#57534A]">
                  <span>{t.delivery}</span>
                  <span className="font-mono tabular-nums">
                    {deliveryCost === 0 ? t.free : formatEtb(deliveryCost, lang)}
                  </span>
                </div>
                <div className="flex items-center justify-between border-t border-[#1A1A17]/10 pt-2.5 text-base font-semibold text-[#0B1F12]">
                  <span>{t.total}</span>
                  <span className="font-mono tabular-nums">
                    {formatEtb(total, lang)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="mt-4 w-full rounded-full bg-[#0B1F12] px-6 py-3.5 text-sm font-semibold text-[#FAF8F3] transition-colors hover:bg-[#E59A18] hover:text-[#0B1F12] cursor-pointer"
              >
                {t.proceedCheckout}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
