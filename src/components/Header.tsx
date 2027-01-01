import {useEffect, useState} from 'react';
import {Menu, Search, ShoppingBag, X} from 'lucide-react';
import {AnimatePresence, motion} from 'framer-motion';

interface HeaderProps {
  cartCount: number;
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenSearch: () => void;
  onOpenQuiz: () => void;
  onOpenCart: () => void;
}

export function Header({
  cartCount,
  activeSection,
  onNavigate,
  onOpenSearch,
  onOpenQuiz,
  onOpenCart,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    {label: 'Shop All', action: () => onNavigate('catalog'), id: 'catalog'},
    {label: 'Collections', action: () => onNavigate('collections'), id: 'collections'},
    {label: 'Scent Quiz', action: onOpenQuiz, id: 'quiz'},
    {label: 'Our Story', action: () => onNavigate('story'), id: 'story'},
  ];

  const handleMobileClick = (fn: () => void) => {
    setMobileMenuOpen(false);
    fn();
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-[#FAF9F7]/95 backdrop-blur-md border-[#E2DDD7]'
          : 'bg-[#FAF9F7] border-[#E2DDD7]/70'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Brand wordmark (single text element) */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({top: 0, behavior: 'smooth'});
          }}
          className="font-editorial text-[23px] sm:text-[26px] font-semibold tracking-[0.18em] text-[#1A1A1A] hover:text-[#8B1E24] transition-colors whitespace-nowrap shrink-0 leading-none"
        >
          RED FLAG
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 lg:gap-9"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={item.action}
                className={`relative py-1 text-[13px] font-medium tracking-[0.02em] transition-colors whitespace-nowrap shrink-0 ${
                  isActive ? 'text-[#8B1E24]' : 'text-[#6E6A65] hover:text-[#1A1A1A]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-px bg-[#8B1E24] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Search & Cart controls */}
        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search fragrances"
            className="inline-flex items-center justify-center w-10 h-10 text-[#1A1A1A] hover:text-[#8B1E24] transition-colors whitespace-nowrap shrink-0"
          >
            <Search className="w-[18px] h-[18px]" strokeWidth={1.6} />
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping bag (${cartCount} items)`}
            className="inline-flex items-center gap-2 h-10 px-2 sm:px-3 text-[13px] font-medium text-[#1A1A1A] hover:text-[#8B1E24] transition-colors whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.6} />
            <span className="hidden sm:inline">Bag</span>
            <span
              className={`tabular-nums inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 text-[11px] font-semibold transition-colors ${
                cartCount > 0
                  ? 'bg-[#8B1E24] text-[#FAF9F7]'
                  : 'bg-[#F0EDE8] text-[#6E6A65]'
              }`}
            >
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#1A1A1A]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{opacity: 0, height: 0}}
            animate={{opacity: 1, height: 'auto'}}
            exit={{opacity: 0, height: 0}}
            transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
            aria-label="Mobile navigation"
            className="md:hidden overflow-hidden bg-[#FAF9F7] border-t border-[#E2DDD7]"
          >
            <div className="px-6 py-4 flex flex-col divide-y divide-[#E2DDD7]">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleMobileClick(item.action)}
                  className="py-3.5 text-left text-[15px] font-medium text-[#1A1A1A] hover:text-[#8B1E24] transition-colors flex items-center justify-between"
                >
                  <span>{item.label}</span>
                  <span className="text-xs text-[#6E6A65]" aria-hidden="true">
                    →
                  </span>
                </button>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
