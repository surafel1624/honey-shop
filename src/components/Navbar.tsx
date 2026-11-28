import { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { COPY, Language } from '../data/content';

interface NavbarProps {
  lang: Language;
  onToggleLang: (next: Language) => void;
  cartCount: number;
  onOpenCart: () => void;
  onNavigate: (sectionId: string) => void;
}

export function HexBeeEmblem({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer sculpted honeycomb hexagon */}
      <path
        d="M18 2.5L31.5 10.25V25.75L18 33.5L4.5 25.75V10.25L18 2.5Z"
        stroke="#E59A18"
        strokeWidth="1.6"
        fill="rgba(229, 154, 24, 0.1)"
      />
      {/* Inner delicate hex facet */}
      <path
        d="M18 6.8L27.8 12.4V23.6L18 29.2L8.2 23.6V12.4L18 6.8Z"
        stroke="rgba(229, 154, 24, 0.4)"
        strokeWidth="0.9"
      />
      {/* Minimalist highland bee wings & body */}
      <ellipse cx="14.5" cy="15.8" rx="3.4" ry="1.9" transform="rotate(-24 14.5 15.8)" fill="#F5C451" fillOpacity="0.85" />
      <ellipse cx="21.5" cy="15.8" rx="3.4" ry="1.9" transform="rotate(24 21.5 15.8)" fill="#F5C451" fillOpacity="0.85" />
      <rect x="16.3" y="14.2" width="3.4" height="9.4" rx="1.7" fill="#E59A18" />
      <line x1="16.5" y1="17.5" x2="19.5" y2="17.5" stroke="#0B1F12" strokeWidth="1" />
      <line x1="16.5" y1="20.1" x2="19.5" y2="20.1" stroke="#0B1F12" strokeWidth="1" />
    </svg>
  );
}

export function Navbar({
  lang,
  onToggleLang,
  cartCount,
  onOpenCart,
  onNavigate,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const t = COPY[lang];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > window.innerHeight * 0.72);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { id: 'home', label: t.nav.home },
    { id: 'story', label: t.nav.story },
    { id: 'harvests', label: t.nav.harvests },
    { id: 'rituals', label: t.nav.rituals },
    { id: 'reviews', label: t.nav.reviews },
  ];

  const handleLinkClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-3 sm:px-6 sm:pt-4">
      <div
        className={`mx-auto flex max-w-[1280px] items-center justify-between gap-4 sm:gap-8 rounded-full border px-4 py-2.5 sm:px-6 transition-all duration-300 ${
          scrolled
            ? 'border-[#1A1A17]/10 bg-[#FAF8F3]/95 text-[#0B1F12] shadow-[0_10px_30px_-14px_rgba(11,31,18,0.18)]'
            : 'border-[#FAF8F3]/14 bg-[#0B1F12]/84 text-[#FAF8F3] shadow-[0_14px_34px_-16px_rgba(0,0,0,0.55)]'
        }`}
      >
        {/* Zone 1: Single-line Brand Emblem + Wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E59A18] rounded-full"
        >
          <HexBeeEmblem className="h-7 w-7 shrink-0" />
          <span className="font-editorial text-xl font-semibold tracking-[0.14em] whitespace-nowrap">
            {t.brand}
          </span>
        </button>

        {/* Zone 2: Clean 5-Link Single-Line Typography Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleLinkClick(item.id)}
              className={`group relative py-1 text-sm font-medium tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                scrolled
                  ? 'text-[#1A1A17]/80 hover:text-[#0B1F12]'
                  : 'text-[#FAF8F3]/82 hover:text-[#FAF8F3]'
              }`}
            >
              <span>{item.label}</span>
              <span className="absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left scale-x-0 bg-[#E59A18] transition-transform duration-200 group-hover:scale-x-100" />
            </button>
          ))}
        </nav>

        {/* Zone 3: Bilingual EN | አማ Pill Switcher + Shopping Bag */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          {/* Tactile Bilingual Toggle */}
          <div
            role="group"
            aria-label="Language switcher"
            className={`relative flex items-center rounded-full p-0.5 border ${
              scrolled
                ? 'border-[#1A1A17]/12 bg-[#EDE6D6]'
                : 'border-[#FAF8F3]/18 bg-[#143220]'
            }`}
          >
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              aria-pressed={lang === 'en'}
              className={`rounded-full px-2.5 py-1 text-xs font-semibold tracking-wider transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#E59A18] text-[#0B1F12] shadow-xs'
                  : scrolled
                    ? 'text-[#1A1A17]/75 hover:text-[#0B1F12]'
                    : 'text-[#FAF8F3]/75 hover:text-[#FAF8F3]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('am')}
              aria-pressed={lang === 'am'}
              className={`rounded-full px-2.5 py-1 text-xs font-semibold transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'am'
                  ? 'bg-[#E59A18] text-[#0B1F12] shadow-xs'
                  : scrolled
                    ? 'text-[#1A1A17]/75 hover:text-[#0B1F12]'
                    : 'text-[#FAF8F3]/75 hover:text-[#FAF8F3]'
              }`}
            >
              አማ
            </button>
          </div>

          {/* Bag Button with Live Item Count */}
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`${t.nav.cart} (${cartCount})`}
            className={`relative inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold tracking-wide transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
              scrolled
                ? 'bg-[#0B1F12] text-[#FAF8F3] hover:bg-[#173A24]'
                : 'bg-[#E59A18] text-[#0B1F12] hover:bg-[#F3B038]'
            }`}
          >
            <ShoppingBag className="h-4 w-4 shrink-0" />
            <span className="hidden sm:inline">{t.nav.cart}</span>
            <span
              className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[11px] font-bold tabular-nums ${
                scrolled
                  ? 'bg-[#E59A18] text-[#0B1F12]'
                  : 'bg-[#0B1F12] text-[#FAF8F3]'
              }`}
            >
              {cartCount}
            </span>
          </button>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className={`inline-flex h-9 w-9 items-center justify-center rounded-full lg:hidden transition-colors cursor-pointer ${
              scrolled
                ? 'text-[#0B1F12] hover:bg-[#1A1A17]/8'
                : 'text-[#FAF8F3] hover:bg-[#FAF8F3]/10'
            }`}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Sheet */}
      {mobileMenuOpen && (
        <div className="mx-auto mt-2 max-w-[1280px] rounded-2xl border border-[#1A1A17]/12 bg-[#FAF8F3] p-4 shadow-xl lg:hidden">
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-base font-medium text-[#0B1F12] hover:bg-[#EDE6D6] transition-colors cursor-pointer"
              >
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
