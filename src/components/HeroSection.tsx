import {ArrowRight} from 'lucide-react';
import {motion} from 'framer-motion';
import {Fragrance} from '../types';
import {BottleVisual} from './BottleVisual';

interface HeroSectionProps {
  flagship: Fragrance;
  onShopCollection: () => void;
  onOpenQuiz: () => void;
  onInspectFlagship: () => void;
}

export function HeroSection({
  flagship,
  onShopCollection,
  onOpenQuiz,
  onInspectFlagship,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="bg-[#FAF9F7] border-b border-[#E2DDD7]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 pb-14 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Editorial Copy */}
          <div className="lg:col-span-7 flex flex-col justify-between py-2 lg:py-8">
            <motion.div
              initial={{opacity: 0, y: 16}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
              className="space-y-6 lg:space-y-8"
            >
              <p className="text-[12px] tracking-[0.14em] uppercase text-[#8B1E24] font-medium">
                Maison Red Flag · Small-Batch Extrait de Parfum
              </p>

              <h1
                className="font-editorial text-[#1A1A1A] font-medium leading-[1.02] tracking-[-0.02em]"
                style={{
                  fontSize: 'clamp(2.85rem, 5.6vw, 4.75rem)',
                  textWrap: 'balance',
                }}
              >
                Unmistakable Presence.{' '}
                <span className="italic text-[#8B1E24]">Zero Apologies.</span>
              </h1>

              <p className="text-[16px] sm:text-[17px] leading-[1.65] text-[#6E6A65] max-w-[54ch]">
                Eight concentrated compositions macerated for twelve weeks in Grasse and bottled in heavy architectural glass. Built to hold the room without raising its voice.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={onShopCollection}
                  className="inline-flex items-center justify-center gap-2.5 bg-[#8B1E24] text-[#FAF9F7] px-7 py-3.5 text-[13px] font-medium tracking-[0.04em] hover:bg-[#6E161B] transition-colors duration-200 whitespace-nowrap"
                >
                  <span>Shop Signature Collection</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                </button>

                <button
                  type="button"
                  onClick={onOpenQuiz}
                  className="inline-flex items-center justify-center px-7 py-3.5 text-[13px] font-medium tracking-[0.04em] text-[#1A1A1A] border border-[#1A1A1A]/25 hover:border-[#1A1A1A] hover:bg-[#F0EDE8]/60 transition-colors duration-200 whitespace-nowrap"
                >
                  Find Your Scent
                </button>
              </div>
            </motion.div>

            {/* Bottom Key Fact Strip — clean unboxed typography */}
            <div className="mt-12 lg:mt-16 pt-6 border-t border-[#E2DDD7] grid grid-cols-3 gap-6 max-w-xl">
              <div>
                <p className="font-editorial text-[26px] leading-none text-[#1A1A1A] tabular-nums">
                  28%
                </p>
                <p className="mt-1.5 text-[12px] text-[#6E6A65] leading-snug">
                  Extrait oil concentration
                </p>
              </div>
              <div>
                <p className="font-editorial text-[26px] leading-none text-[#1A1A1A] tabular-nums">
                  12 hrs
                </p>
                <p className="mt-1.5 text-[12px] text-[#6E6A65] leading-snug">
                  Average skin longevity
                </p>
              </div>
              <div>
                <p className="font-editorial text-[26px] leading-none text-[#1A1A1A] tabular-nums">
                  8
                </p>
                <p className="mt-1.5 text-[12px] text-[#6E6A65] leading-snug">
                  Numbered house editions
                </p>
              </div>
            </div>
          </div>

          {/* Right Flagship Editorial Bottle */}
          <motion.div
            initial={{opacity: 0, scale: 0.985}}
            animate={{opacity: 1, scale: 1}}
            transition={{duration: 0.7, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5 flex flex-col"
          >
            <button
              type="button"
              onClick={onInspectFlagship}
              className="group relative flex-1 min-h-[380px] sm:min-h-[460px] lg:min-h-[540px] w-full overflow-hidden bg-[#F0EDE8] text-left border border-[#E2DDD7]"
              aria-label={`View details for ${flagship.name}`}
            >
              <BottleVisual
                name={flagship.name}
                number={flagship.number}
                concentration={flagship.concentration}
                image={flagship.image}
                labelOverlay={flagship.labelOverlay}
                bottleStyle={flagship.bottleStyle}
                priority
              />

              {/* Subtle bottom scrim caption */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 sm:p-6 bg-gradient-to-t from-[#1A1A1A]/75 via-[#1A1A1A]/30 to-transparent flex items-end justify-between gap-4">
                <div>
                  <p className="text-[11px] tracking-[0.12em] uppercase text-[#FAF9F7]/80">
                    Flagship · No. {flagship.number}
                  </p>
                  <p className="font-editorial text-[26px] leading-tight text-[#FAF9F7]">
                    {flagship.name}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-[13px] font-medium text-[#FAF9F7] tabular-nums">
                    From ${flagship.prices['30ml']}
                  </p>
                  <p className="text-[11px] text-[#FAF9F7]/80 underline underline-offset-4">
                    Inspect Notes
                  </p>
                </div>
              </div>
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
