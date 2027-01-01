/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useEffect, useState} from 'react';
import {AnimatePresence, motion, MotionConfig} from 'framer-motion';
import {Check} from 'lucide-react';
import {DISCOVERY_KIT, FRAGRANCES} from './data/fragrances';
import {BottleSize, CartItem, Fragrance, ScentFamily, SortOption} from './types';
import {AnnouncementBar} from './components/AnnouncementBar';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {CatalogSection} from './components/CatalogSection';
import {EditorialStory} from './components/EditorialStory';
import {Footer} from './components/Footer';
import {ProductDetailDrawer} from './components/ProductDetailDrawer';
import {ScentQuizModal} from './components/ScentQuizModal';
import {SearchOverlay} from './components/SearchOverlay';
import {CartDrawer} from './components/CartDrawer';

const CART_STORAGE_KEY = 'red_flag_bag_v1';

function loadInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [selectedFamily, setSelectedFamily] = useState<ScentFamily | 'All'>('All');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [activeProduct, setActiveProduct] = useState<Fragrance | null>(null);
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('catalog');
  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors in restricted browsing contexts
    }
  }, [cart]);

  useEffect(() => {
    const sectionIds = ['catalog', 'collections', 'story'];
    const handleScroll = () => {
      const y = window.scrollY + 180;
      for (const id of [...sectionIds].reverse()) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) {
          setActiveSection(id);
          return;
        }
      }
      setActiveSection('catalog');
    };
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const showToast = (message: string) => {
    setToastMessage(message);
    window.clearTimeout((window as Window & {__rfToastTimer?: number}).__rfToastTimer);
    (window as Window & {__rfToastTimer?: number}).__rfToastTimer = window.setTimeout(
      () => setToastMessage(null),
      2600
    );
  };

  const handleAddToCart = (fragrance: Fragrance, size: BottleSize, openBag = false) => {
    const id = `${fragrance.id}-${size}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.id === id);
      if (existing) {
        return prev.map((item) =>
          item.id === id ? {...item, quantity: item.quantity + 1} : item
        );
      }
      return [
        ...prev,
        {
          id,
          fragranceId: fragrance.id,
          name: fragrance.name,
          concentration: fragrance.concentration,
          family: fragrance.family,
          size,
          price: fragrance.prices[size],
          quantity: 1,
          image: fragrance.image,
          bottleStyle: fragrance.bottleStyle,
        },
      ];
    });
    if (openBag) {
      setIsCartOpen(true);
    } else {
      showToast(`Added ${fragrance.name} (${size}) to your bag`);
    }
  };

  const handleAddDiscoveryKit = () => {
    const id = DISCOVERY_KIT.id;
    setCart((prev) => {
      const existing = prev.find((item) => item.id === id);
      if (existing) {
        return prev.map((item) =>
          item.id === id ? {...item, quantity: item.quantity + 1} : item
        );
      }
      return [
        ...prev,
        {
          id,
          fragranceId: DISCOVERY_KIT.id,
          name: 'The Discovery Set',
          concentration: 'Eau de Parfum',
          family: 'Amber',
          size: '30ml',
          price: DISCOVERY_KIT.price,
          quantity: 1,
          bottleStyle: FRAGRANCES[0].bottleStyle,
        },
      ];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? {...item, quantity: Math.max(0, item.quantity + delta)} : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  const handleNavigateCatalog = (family?: ScentFamily | 'All') => {
    if (family) {
      setSelectedFamily(family);
    }
    scrollToSection('catalog');
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FAF9F7] text-[#1A1A1A]">
        {showAnnouncement && (
          <AnnouncementBar
            onDismiss={() => setShowAnnouncement(false)}
            onAddDiscoveryKit={handleAddDiscoveryKit}
          />
        )}

        <Header
          cartCount={totalItems}
          activeSection={activeSection}
          onNavigate={scrollToSection}
          onOpenSearch={() => setIsSearchOpen(true)}
          onOpenQuiz={() => setIsQuizOpen(true)}
          onOpenCart={() => setIsCartOpen(true)}
        />

        <main className="flex-1">
          <HeroSection
            flagship={FRAGRANCES[0]}
            onShopCollection={() => scrollToSection('catalog')}
            onOpenQuiz={() => setIsQuizOpen(true)}
            onInspectFlagship={() => setActiveProduct(FRAGRANCES[0])}
          />

          <CatalogSection
            fragrances={FRAGRANCES}
            selectedFamily={selectedFamily}
            sortBy={sortBy}
            onSelectFamily={setSelectedFamily}
            onChangeSort={setSortBy}
            onSelectProduct={(fragrance) => setActiveProduct(fragrance)}
            onQuickAdd={(fragrance) => handleAddToCart(fragrance, '50ml', false)}
          />

          <EditorialStory
            onAddDiscoveryKit={handleAddDiscoveryKit}
            onOpenQuiz={() => setIsQuizOpen(true)}
          />
        </main>

        <Footer
          onNavigateCatalog={handleNavigateCatalog}
          onNavigateSection={scrollToSection}
          onOpenQuiz={() => setIsQuizOpen(true)}
          onAddDiscoveryKit={handleAddDiscoveryKit}
        />

        {/* Interactive Overlays */}
        <ProductDetailDrawer
          fragrance={activeProduct}
          onClose={() => setActiveProduct(null)}
          onAddToCart={(fragrance, size) => handleAddToCart(fragrance, size, false)}
        />

        <ScentQuizModal
          isOpen={isQuizOpen}
          onClose={() => setIsQuizOpen(false)}
          onAddToCart={(fragrance, size) => handleAddToCart(fragrance, size, true)}
          onInspectProduct={(fragrance) => setActiveProduct(fragrance)}
        />

        <SearchOverlay
          isOpen={isSearchOpen}
          fragrances={FRAGRANCES}
          onClose={() => setIsSearchOpen(false)}
          onSelectProduct={(fragrance) => setActiveProduct(fragrance)}
        />

        <CartDrawer
          isOpen={isCartOpen}
          items={cart}
          onClose={() => setIsCartOpen(false)}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveItem}
          onClearCart={handleClearCart}
        />

        {/* Subtle Non-Intrusive Toast Feedback */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              initial={{opacity: 0, y: 16}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: 12}}
              transition={{duration: 0.22}}
              role="status"
              aria-live="polite"
              className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#1A1A1A] text-[#FAF9F7] px-5 py-3 shadow-lg flex items-center gap-3 text-[13px] whitespace-nowrap"
            >
              <Check className="w-4 h-4 text-[#C96B70] shrink-0" />
              <span>{toastMessage}</span>
              <button
                type="button"
                onClick={() => {
                  setToastMessage(null);
                  setIsCartOpen(true);
                }}
                className="ml-2 underline underline-offset-4 text-[#FAF9F7]/85 hover:text-[#FAF9F7] text-[12px]"
              >
                View Bag
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
