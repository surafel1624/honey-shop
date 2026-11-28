import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Language, Product } from './data/content';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { LiquidHoneyDivider } from './components/LiquidHoneyDivider';
import { HeritageSection } from './components/HeritageSection';
import { HarvestsSection } from './components/HarvestsSection';
import { RitualsTestimonialsSection } from './components/RitualsTestimonialsSection';
import { Footer } from './components/Footer';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { ProductQuickViewModal } from './components/ProductQuickViewModal';
import { StoryModal } from './components/StoryModal';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isStoryOpen, setIsStoryOpen] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  // Sync HTML lang attribute for Ethiopic serif/sans typography rules
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Lenis inertial smooth scroll synchronized with GSAP ScrollTrigger
  useEffect(() => {
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const rafTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(rafTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(rafTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Lock smooth scroll while drawers or modals are open
  useEffect(() => {
    const overlayOpen = isCartOpen || Boolean(quickViewProduct) || isStoryOpen;
    if (overlayOpen) {
      lenisRef.current?.stop();
    } else {
      lenisRef.current?.start();
    }
  }, [isCartOpen, quickViewProduct, isStoryOpen]);

  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -24, duration: 1.15 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleAddToCart = (product: Product, quantity = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const totalBagCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#1A1A17]">
      <Navbar
        lang={lang}
        onToggleLang={setLang}
        cartCount={totalBagCount}
        onOpenCart={() => setIsCartOpen(true)}
        onNavigate={scrollToSection}
      />

      <main>
        <HeroSection
          lang={lang}
          onExploreHarvests={() => scrollToSection('harvests')}
          onWatchStory={() => setIsStoryOpen(true)}
        />

        {/* Signature Morphing Liquid Golden Honey Drip Transition */}
        <LiquidHoneyDivider variant="hero-to-ivory" />

        <HeritageSection
          lang={lang}
          onInspectHarvest={() => scrollToSection('harvests')}
        />

        <HarvestsSection
          lang={lang}
          onAddToCart={handleAddToCart}
          onQuickView={setQuickViewProduct}
        />

        <RitualsTestimonialsSection lang={lang} />
      </main>

      <Footer lang={lang} onNavigate={scrollToSection} />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        lang={lang}
        items={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      <ProductQuickViewModal
        product={quickViewProduct}
        lang={lang}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <StoryModal
        isOpen={isStoryOpen}
        onClose={() => setIsStoryOpen(false)}
        lang={lang}
      />
    </div>
  );
}
