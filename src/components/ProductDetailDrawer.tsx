import {useEffect, useState} from 'react';
import {Check, X} from 'lucide-react';
import {AnimatePresence, motion} from 'framer-motion';
import {BOTTLE_SIZES} from '../data/fragrances';
import {BottleSize, Fragrance} from '../types';
import {BottleVisual} from './BottleVisual';

interface ProductDetailDrawerProps {
  fragrance: Fragrance | null;
  onClose: () => void;
  onAddToCart: (fragrance: Fragrance, size: BottleSize) => void;
}

export function ProductDetailDrawer({
  fragrance,
  onClose,
  onAddToCart,
}: ProductDetailDrawerProps) {
  const [selectedSize, setSelectedSize] = useState<BottleSize>('50ml');
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    setSelectedSize('50ml');
    setJustAdded(false);
  }, [fragrance?.id]);

  useEffect(() => {
    if (!fragrance) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [fragrance, onClose]);

  const handleAdd = () => {
    if (!fragrance) return;
    onAddToCart(fragrance, selectedSize);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1600);
  };

  return (
    <AnimatePresence>
      {fragrance && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pdp-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.22}}
            onClick={onClose}
            className="absolute inset-0 bg-[#1A1A1A]/45 backdrop-blur-[2px]"
          />

          {/* Slide-over Panel */}
          <motion.aside
            initial={{x: '100%'}}
            animate={{x: 0}}
            exit={{x: '100%'}}
            transition={{duration: 0.36, ease: [0.16, 1, 0.3, 1]}}
            className="relative w-full max-w-xl bg-[#FAF9F7] h-full flex flex-col border-l border-[#E2DDD7] shadow-2xl"
          >
            {/* Drawer Header */}
            <div className="px-6 py-4 flex items-center justify-between border-b border-[#E2DDD7] shrink-0">
              <p className="text-[11px] tracking-[0.14em] uppercase text-[#6E6A65] tabular-nums">
                No. {fragrance.number} · {fragrance.concentration}
              </p>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close product details"
                className="w-9 h-9 inline-flex items-center justify-center text-[#1A1A1A] hover:text-[#8B1E24] transition-colors"
              >
                <X className="w-5 h-5" strokeWidth={1.6} />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto editorial-scroll">
              {/* Product Visual */}
              <div className="aspect-[4/3] sm:aspect-[16/11] w-full bg-[#F0EDE8] border-b border-[#E2DDD7] overflow-hidden">
                <BottleVisual
                  name={fragrance.name}
                  number={fragrance.number}
                  concentration={fragrance.concentration}
                  image={fragrance.image}
                  labelOverlay={fragrance.labelOverlay}
                  bottleStyle={fragrance.bottleStyle}
                />
              </div>

              <div className="px-6 sm:px-8 py-7 space-y-8">
                {/* Title & Price */}
                <div>
                  <div className="flex items-center gap-2 text-[11px] tracking-[0.1em] uppercase text-[#8B1E24] font-medium">
                    <span>{fragrance.family}</span>
                    {fragrance.secondaryFamily && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{fragrance.secondaryFamily}</span>
                      </>
                    )}
                    <span className="text-[#6E6A65]" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-[#6E6A65]">{fragrance.occasion}</span>
                  </div>

                  <div className="mt-2 flex items-baseline justify-between gap-4">
                    <h2
                      id="pdp-title"
                      className="font-editorial text-[34px] leading-tight font-medium text-[#1A1A1A]"
                    >
                      {fragrance.name}
                    </h2>
                    <span className="text-[22px] font-medium text-[#1A1A1A] tabular-nums shrink-0">
                      ${fragrance.prices[selectedSize]}
                    </span>
                  </div>

                  <p className="mt-3 text-[14px] leading-[1.65] text-[#6E6A65]">
                    {fragrance.description}
                  </p>
                </div>

                {/* Size Selector */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="font-medium text-[#1A1A1A] tracking-[0.04em] uppercase">
                      Select Bottle Size
                    </span>
                    <span className="text-[#6E6A65]">Refillable flacon</span>
                  </div>

                  <div className="grid grid-cols-3 gap-2.5">
                    {BOTTLE_SIZES.map((size) => {
                      const active = selectedSize === size;
                      return (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setSelectedSize(size)}
                          className={`py-3 px-2 border text-center transition-colors ${
                            active
                              ? 'border-[#8B1E24] bg-[#8B1E24]/6 text-[#1A1A1A]'
                              : 'border-[#E2DDD7] bg-transparent text-[#6E6A65] hover:border-[#1A1A1A]/40 hover:text-[#1A1A1A]'
                          }`}
                        >
                          <span className="block text-[13px] font-semibold tabular-nums">
                            {size}
                          </span>
                          <span className="block text-[11px] mt-0.5 tabular-nums">
                            ${fragrance.prices[size]}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Olfactory Pyramid */}
                <div className="pt-6 border-t border-[#E2DDD7] space-y-4">
                  <h3 className="text-[12px] font-semibold tracking-[0.12em] uppercase text-[#1A1A1A]">
                    Olfactory Pyramid
                  </h3>

                  <div className="space-y-3.5">
                    <PyramidRow label="Top Notes" notes={fragrance.notes.top} tier={1} />
                    <PyramidRow label="Heart Notes" notes={fragrance.notes.heart} tier={2} />
                    <PyramidRow label="Base Notes" notes={fragrance.notes.base} tier={3} />
                  </div>
                </div>

                {/* Performance Profile */}
                <div className="pt-6 border-t border-[#E2DDD7] space-y-5">
                  <h3 className="text-[12px] font-semibold tracking-[0.12em] uppercase text-[#1A1A1A]">
                    Wear Profile
                  </h3>

                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between text-[12px] mb-2">
                        <span className="text-[#1A1A1A] font-medium">Longevity</span>
                        <span className="text-[#6E6A65] tabular-nums">
                          {fragrance.longevityHours} · {fragrance.longevity.toFixed(1)} / 10
                        </span>
                      </div>
                      <div className="h-1.5 w-full bg-[#E2DDD7] overflow-hidden">
                        <motion.div
                          initial={{scaleX: 0}}
                          animate={{scaleX: fragrance.longevity / 10}}
                          transition={{duration: 0.5, ease: [0.16, 1, 0.3, 1]}}
                          style={{transformOrigin: 'left'}}
                          className="h-full w-full bg-[#8B1E24]"
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between text-[12px] mb-2">
                        <span className="text-[#1A1A1A] font-medium">Sillage</span>
                        <span className="text-[#6E6A65] tabular-nums">
                          {fragrance.sillageLabel} · {fragrance.sillage.toFixed(1)} / 10
                        </span>
                      </div>
                      <div className="h-1.5 w-full bg-[#E2DDD7] overflow-hidden">
                        <motion.div
                          initial={{scaleX: 0}}
                          animate={{scaleX: fragrance.sillage / 10}}
                          transition={{duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
                          style={{transformOrigin: 'left'}}
                          className="h-full w-full bg-[#1A1A1A]"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Perfumer's Note */}
                <div className="pt-6 border-t border-[#E2DDD7]">
                  <p className="text-[11px] tracking-[0.12em] uppercase text-[#6E6A65] mb-2">
                    Perfumer’s Note
                  </p>
                  <p className="font-editorial italic text-[19px] leading-relaxed text-[#1A1A1A]">
                    “{fragrance.story}”
                  </p>
                </div>
              </div>
            </div>

            {/* Sticky Bottom Purchase Bar */}
            <div className="px-6 py-4 bg-[#FAF9F7] border-t border-[#E2DDD7] shrink-0">
              <button
                type="button"
                onClick={handleAdd}
                className={`w-full py-3.5 px-6 text-[13px] font-medium tracking-[0.05em] uppercase inline-flex items-center justify-center gap-2 transition-colors ${
                  justAdded
                    ? 'bg-[#1A1A1A] text-[#FAF9F7]'
                    : 'bg-[#8B1E24] text-[#FAF9F7] hover:bg-[#6E161B]'
                }`}
              >
                {justAdded ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added {selectedSize} to Bag</span>
                  </>
                ) : (
                  <span className="tabular-nums">
                    Add to Bag · {selectedSize} — ${fragrance.prices[selectedSize]}
                  </span>
                )}
              </button>
              <p className="mt-2.5 text-center text-[11px] text-[#6E6A65]">
                Includes two complimentary 2ml vials with every full-size flacon.
              </p>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

function PyramidRow({
  label,
  notes,
  tier,
}: {
  label: string;
  notes: string[];
  tier: 1 | 2 | 3;
}) {
  const barWidth = tier === 1 ? 'w-1/3' : tier === 2 ? 'w-2/3' : 'w-full';
  return (
    <div className="grid grid-cols-[100px_1fr] items-start gap-4">
      <div className="pt-0.5">
        <p className="text-[12px] font-medium text-[#1A1A1A]">{label}</p>
        <div className="mt-1.5 h-[2px] w-16 bg-[#E2DDD7]">
          <div className={`h-full bg-[#8B1E24] ${barWidth}`} />
        </div>
      </div>
      <p className="text-[13px] text-[#6E6A65] leading-relaxed">
        {notes.join('  ·  ')}
      </p>
    </div>
  );
}
