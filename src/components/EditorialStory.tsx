import {useState} from 'react';
import {ArrowRight} from 'lucide-react';
import {DISCOVERY_KIT, STORY_IMAGE} from '../data/fragrances';

interface EditorialStoryProps {
  onAddDiscoveryKit: () => void;
  onOpenQuiz: () => void;
}

export function EditorialStory({onAddDiscoveryKit, onOpenQuiz}: EditorialStoryProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="story"
      className="scroll-mt-16 bg-[#F0EDE8] border-y border-[#E2DDD7] py-16 sm:py-24"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Atelier Photography */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[320px] sm:min-h-[420px] overflow-hidden border border-[#E2DDD7] bg-[#E2DDD7]">
              {!imgFailed ? (
                <img
                  src={STORY_IMAGE}
                  alt="Raw smoked oud chips, halved crimson fig, amber resin, and glass blotter strips inside the Red Flag atelier"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-10 bg-[#E8E2D9] text-center">
                  <p className="font-editorial text-3xl text-[#1A1A1A]">
                    Raw materials macerated in small batches.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Editorial Narrative */}
          <div className="lg:col-span-6 flex flex-col justify-between py-1">
            <div className="space-y-6">
              <p className="text-[12px] tracking-[0.14em] uppercase text-[#8B1E24] font-medium">
                Our Story & Craft
              </p>

              <h2
                className="font-editorial text-[#1A1A1A] font-medium leading-[1.06]"
                style={{
                  fontSize: 'clamp(2.1rem, 3.6vw, 3.1rem)',
                  textWrap: 'balance',
                }}
              >
                Restraint is louder than spectacle.
              </h2>

              <p className="text-[15px] leading-[1.7] text-[#6E6A65] max-w-[58ch]">
                Red Flag was founded on a simple frustration: luxury perfumery had drifted toward polite florals and synthetic sweetness. We formulate the opposite—high-contrast accords built around blackened rose, smoked birch, resinous labdanum, and bitter orchard greens.
              </p>

              <p className="text-[15px] leading-[1.7] text-[#6E6A65] max-w-[58ch]">
                Each batch rests twelve weeks in cool darkness before unfiltered hand bottling. No artificial dyes, no celebrity licensing, no seasonal fluff—only eight permanent editions engineered to evolve over a full day on skin.
              </p>

              <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-[#D8D1C7]">
                <div>
                  <h3 className="text-[13px] font-semibold text-[#1A1A1A] tracking-[0.02em]">
                    Cold Maceration
                  </h3>
                  <p className="mt-1 text-[13px] text-[#6E6A65] leading-relaxed">
                    Slow twelve-week resting marries sharp spices to deep woods for smoother projection.
                  </p>
                </div>
                <div>
                  <h3 className="text-[13px] font-semibold text-[#1A1A1A] tracking-[0.02em]">
                    Refillable Flacons
                  </h3>
                  <p className="mt-1 text-[13px] text-[#6E6A65] leading-relaxed">
                    Weighted European glass with magnetic obsidian caps built to remain on your shelf.
                  </p>
                </div>
              </div>
            </div>

            {/* Discovery Set Callout Strip */}
            <div className="mt-10 pt-6 border-t border-[#D8D1C7] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-editorial text-[22px] text-[#1A1A1A] leading-tight">
                  {DISCOVERY_KIT.name}
                </p>
                <p className="mt-1 text-[13px] text-[#6E6A65] max-w-sm">
                  {DISCOVERY_KIT.subtitle}
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={onAddDiscoveryKit}
                  className="inline-flex items-center gap-2 bg-[#1A1A1A] text-[#FAF9F7] px-5 py-3 text-[12px] font-medium tracking-[0.04em] hover:bg-[#8B1E24] transition-colors whitespace-nowrap"
                >
                  <span>Add Set · ${DISCOVERY_KIT.price}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={onOpenQuiz}
                  className="text-[12px] font-medium text-[#1A1A1A] underline underline-offset-4 hover:text-[#8B1E24] transition-colors whitespace-nowrap px-2 py-2"
                >
                  Take Quiz
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
