import { FormEvent, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { COPY, Language } from '../data/content';
import { HexBeeEmblem } from './Navbar';
import { LiquidHoneyDivider } from './LiquidHoneyDivider';

interface FooterProps {
  lang: Language;
  onNavigate: (sectionId: string) => void;
}

export function Footer({ lang, onNavigate }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const t = COPY[lang].footer;
  const nav = COPY[lang].nav;

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="relative bg-[#0B1F12] text-[#FAF8F3]">
      {/* Inverted Golden Liquid Honey Wave Transition */}
      <LiquidHoneyDivider variant="ivory-to-footer" />

      <div className="mx-auto max-w-[1240px] px-6 pb-14 pt-12 sm:px-8 sm:pt-16">
        <div className="grid grid-cols-1 gap-12 border-b border-[#FAF8F3]/12 pb-14 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-3">
              <HexBeeEmblem className="h-8 w-8 shrink-0" />
              <span className="font-editorial text-2xl font-semibold tracking-[0.16em]">
                {COPY[lang].brand}
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#FAF8F3]/72">
              {t.tagline}
            </p>
            <p className="mt-5 font-mono text-xs text-[#F4C453]/90">
              {t.address}
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#F4C453]">
              {t.exploreTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF8F3]/78">
              {[
                { id: 'home', label: nav.home },
                { id: 'story', label: nav.story },
                { id: 'harvests', label: nav.harvests },
                { id: 'rituals', label: nav.rituals },
                { id: 'reviews', label: nav.reviews },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="transition-colors hover:text-[#E59A18] cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Highland Origins */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#F4C453]">
              {t.originsTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF8F3]/74">
              {t.origins.map((origin) => (
                <li key={origin} className="font-mono text-xs leading-relaxed">
                  {origin}
                </li>
              ))}
            </ul>
          </div>

          {/* Quiet Harvest Dispatch Form */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#F4C453]">
              {t.dispatchTitle}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[#FAF8F3]/72">
              {t.dispatchCopy}
            </p>

            {subscribed ? (
              <div className="mt-4 flex items-center gap-2 rounded-xl border border-[#E59A18]/40 bg-[#143220] px-4 py-3 text-xs font-medium text-[#F4C453]">
                <Check className="h-4 w-4 shrink-0" />
                <span>{t.subscribedMsg}</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-4 flex flex-col gap-2.5">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.emailPlaceholder}
                  aria-label={t.emailPlaceholder}
                  className="w-full rounded-full border border-[#FAF8F3]/20 bg-[#07150C] px-4 py-2.5 text-sm text-[#FAF8F3] placeholder:text-[#FAF8F3]/40 focus:border-[#E59A18] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E59A18] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#0B1F12] transition-colors hover:bg-[#F3B038] cursor-pointer"
                >
                  <span>{t.subscribeBtn}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 text-xs text-[#FAF8F3]/55 sm:flex-row">
          <p>{t.copyright}</p>
          <p className="font-mono text-[11px] tracking-wider">
            9.0192° N, 38.7525° E · ADDIS ABABA
          </p>
        </div>
      </div>
    </footer>
  );
}
