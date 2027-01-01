import {useEffect, useMemo, useRef, useState} from 'react';
import {Search, X} from 'lucide-react';
import {AnimatePresence, motion} from 'framer-motion';
import {Fragrance} from '../types';
import {BottleVisual} from './BottleVisual';

interface SearchOverlayProps {
  isOpen: boolean;
  fragrances: Fragrance[];
  onClose: () => void;
  onSelectProduct: (fragrance: Fragrance) => void;
}

const SUGGESTED_TERMS = ['Rose', 'Oud', 'Fig', 'Saffron', 'Cedar', 'Neroli'];

export function SearchOverlay({
  isOpen,
  fragrances,
  onClose,
  onSelectProduct,
}: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    setTimeout(() => inputRef.current?.focus(), 80);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return fragrances.slice(0, 4);
    return fragrances.filter((f) => {
      const haystack = [
        f.name,
        f.subtitle,
        f.family,
        f.secondaryFamily || '',
        f.concentration,
        ...f.notes.top,
        ...f.notes.heart,
        ...f.notes.base,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, fragrances]);

  const handlePick = (fragrance: Fragrance) => {
    onClose();
    setTimeout(() => onSelectProduct(fragrance), 100);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="Search Red Flag fragrances"
        >
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.2}}
            onClick={onClose}
            className="absolute inset-0 bg-[#1A1A1A]/50 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{y: -24, opacity: 0}}
            animate={{y: 0, opacity: 1}}
            exit={{y: -24, opacity: 0}}
            transition={{duration: 0.26, ease: [0.16, 1, 0.3, 1]}}
            className="relative bg-[#FAF9F7] border-b border-[#E2DDD7] shadow-xl max-h-[85vh] overflow-y-auto editorial-scroll"
          >
            <div className="max-w-5xl mx-auto px-5 sm:px-8 py-6">
              {/* Search Input Row */}
              <div className="flex items-center gap-4 pb-4 border-b border-[#1A1A1A]">
                <Search className="w-5 h-5 text-[#6E6A65] shrink-0" strokeWidth={1.6} />
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by fragrance, note (e.g. saffron, fig, oud), or family..."
                  className="flex-1 bg-transparent text-[16px] sm:text-[18px] text-[#1A1A1A] placeholder:text-[#6E6A65]/70 focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="text-[12px] text-[#6E6A65] hover:text-[#1A1A1A] whitespace-nowrap"
                  >
                    Clear
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close search"
                  className="p-1.5 text-[#1A1A1A] hover:text-[#8B1E24] transition-colors"
                >
                  <X className="w-5 h-5" strokeWidth={1.6} />
                </button>
              </div>

              {/* Quick Note Triggers */}
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[12px]">
                <span className="text-[#6E6A65]">Popular notes:</span>
                {SUGGESTED_TERMS.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="text-[#1A1A1A] underline underline-offset-4 decoration-[#E2DDD7] hover:decoration-[#8B1E24] hover:text-[#8B1E24] transition-colors"
                  >
                    {term}
                  </button>
                ))}
              </div>

              {/* Live Results */}
              <div className="mt-8">
                <p className="text-[11px] tracking-[0.12em] uppercase text-[#6E6A65] mb-4 tabular-nums">
                  {query.trim()
                    ? `${results.length} matching ${results.length === 1 ? 'edition' : 'editions'}`
                    : 'Featured Editions'}
                </p>

                {results.length === 0 ? (
                  <p className="py-10 text-[15px] text-[#6E6A65]">
                    No editions matched “{query}”. Try searching for <span className="text-[#1A1A1A]">rose</span>, <span className="text-[#1A1A1A]">amber</span>, or <span className="text-[#1A1A1A]">smoke</span>.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {results.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handlePick(item)}
                        className="group text-left flex sm:flex-col gap-4 sm:gap-2.5 p-2 -m-2 hover:bg-[#F0EDE8]/70 transition-colors"
                      >
                        <div className="w-20 h-24 sm:w-full sm:h-auto sm:aspect-[3/4] bg-[#F0EDE8] border border-[#E2DDD7] overflow-hidden shrink-0">
                          <BottleVisual
                            name={item.name}
                            number={item.number}
                            concentration={item.concentration}
                            image={item.image}
                            labelOverlay={item.labelOverlay}
                            bottleStyle={item.bottleStyle}
                            showLabelText={false}
                          />
                        </div>
                        <div className="min-w-0 flex-1 py-1 sm:py-0">
                          <p className="font-editorial text-[20px] leading-tight text-[#1A1A1A] group-hover:text-[#8B1E24] transition-colors truncate">
                            {item.name}
                          </p>
                          <p className="mt-1 text-[12px] text-[#6E6A65] line-clamp-2 sm:line-clamp-1">
                            {item.subtitle}
                          </p>
                          <p className="mt-1.5 text-[12px] font-medium text-[#1A1A1A] tabular-nums">
                            ${item.prices['50ml']} · 50ml
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
