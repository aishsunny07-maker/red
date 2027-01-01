import {useMemo} from 'react';
import {ArrowUpDown, Plus} from 'lucide-react';
import {motion} from 'framer-motion';
import {SCENT_FAMILIES} from '../data/fragrances';
import {Fragrance, ScentFamily, SortOption} from '../types';
import {BottleVisual} from './BottleVisual';

interface CatalogSectionProps {
  fragrances: Fragrance[];
  selectedFamily: ScentFamily | 'All';
  sortBy: SortOption;
  onSelectFamily: (family: ScentFamily | 'All') => void;
  onChangeSort: (sort: SortOption) => void;
  onSelectProduct: (fragrance: Fragrance) => void;
  onQuickAdd: (fragrance: Fragrance) => void;
}

export function CatalogSection({
  fragrances,
  selectedFamily,
  sortBy,
  onSelectFamily,
  onChangeSort,
  onSelectProduct,
  onQuickAdd,
}: CatalogSectionProps) {
  const filteredFragrances = useMemo(() => {
    const matches =
      selectedFamily === 'All'
        ? fragrances
        : fragrances.filter(
            (f) => f.family === selectedFamily || f.secondaryFamily === selectedFamily
          );

    const sorted = [...matches];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.prices['50ml'] - b.prices['50ml']);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.prices['50ml'] - a.prices['50ml']);
    } else {
      sorted.sort((a, b) => a.featuredRank - b.featuredRank);
    }
    return sorted;
  }, [fragrances, selectedFamily, sortBy]);

  return (
    <section id="catalog" className="bg-[#FAF9F7] py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div
          id="collections"
          className="scroll-mt-24 flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E2DDD7]"
        >
          <div>
            <p className="text-[12px] tracking-[0.14em] uppercase text-[#8B1E24] font-medium mb-2">
              The Permanent Collection
            </p>
            <h2
              className="font-editorial text-[#1A1A1A] font-medium leading-[1.08]"
              style={{fontSize: 'clamp(2.1rem, 3.6vw, 3.2rem)'}}
            >
              Signature Fragrances
            </h2>
          </div>

          <p className="text-[14px] text-[#6E6A65] max-w-md leading-relaxed">
            Every edition is available in 30ml, 50ml, and 100ml refillable flacons. Select any bottle to inspect its full olfactory pyramid and sillage profile.
          </p>
        </div>

        {/* Filter & Sort Toolbar */}
        <div className="py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#E2DDD7]">
          {/* Scent Family Interactive Filter Buttons */}
          <div
            role="tablist"
            aria-label="Filter by scent family"
            className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 -mx-1 px-1"
          >
            {SCENT_FAMILIES.map((family) => {
              const active = selectedFamily === family;
              return (
                <button
                  key={family}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectFamily(family)}
                  className={`px-4 py-2 text-[13px] font-medium tracking-[0.02em] transition-colors whitespace-nowrap shrink-0 border ${
                    active
                      ? 'bg-[#1A1A1A] text-[#FAF9F7] border-[#1A1A1A]'
                      : 'bg-transparent text-[#6E6A65] border-transparent hover:text-[#1A1A1A] hover:bg-[#F0EDE8]'
                  }`}
                >
                  {family}
                </button>
              );
            })}
          </div>

          {/* Count + Sort Select */}
          <div className="flex items-center justify-between lg:justify-end gap-5 shrink-0">
            <span className="text-[12px] text-[#6E6A65] tabular-nums whitespace-nowrap">
              {filteredFragrances.length}{' '}
              {filteredFragrances.length === 1 ? 'edition' : 'editions'}
            </span>

            <label className="inline-flex items-center gap-2 text-[13px] text-[#6E6A65]">
              <ArrowUpDown className="w-3.5 h-3.5 text-[#6E6A65]" strokeWidth={1.6} />
              <span className="sr-only">Sort fragrances</span>
              <select
                value={sortBy}
                onChange={(e) => onChangeSort(e.target.value as SortOption)}
                className="bg-transparent text-[#1A1A1A] font-medium text-[13px] py-1.5 pr-6 border-b border-[#E2DDD7] focus:border-[#8B1E24] focus:outline-none cursor-pointer"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </label>
          </div>
        </div>

        {/* Product Grid */}
        {filteredFragrances.length === 0 ? (
          <div className="py-20 text-center">
            <p className="font-editorial text-2xl text-[#1A1A1A] mb-2">
              No fragrances match that family.
            </p>
            <button
              type="button"
              onClick={() => onSelectFamily('All')}
              className="mt-3 text-[13px] font-medium text-[#8B1E24] underline underline-offset-4"
            >
              Show all editions
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
            {filteredFragrances.map((fragrance, index) => (
              <motion.article
                key={fragrance.id}
                layout
                initial={{opacity: 0, y: 14}}
                animate={{opacity: 1, y: 0}}
                transition={{
                  duration: 0.35,
                  delay: Math.min(index * 0.04, 0.2),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col"
              >
                {/* Bottle Stage */}
                <div className="relative aspect-[3/4] w-full bg-[#F0EDE8] overflow-hidden border border-[#E2DDD7] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(fragrance)}
                    className="w-full h-full block text-left"
                    aria-label={`View details for ${fragrance.name}`}
                  >
                    <BottleVisual
                      name={fragrance.name}
                      number={fragrance.number}
                      concentration={fragrance.concentration}
                      image={fragrance.image}
                      labelOverlay={fragrance.labelOverlay}
                      bottleStyle={fragrance.bottleStyle}
                    />
                  </button>

                  {/* Single quiet text tag when present — zero pill clutter */}
                  {fragrance.tag && (
                    <span className="pointer-events-none absolute top-3 left-3 text-[10px] font-semibold tracking-[0.12em] uppercase text-[#8B1E24] bg-[#FAF9F7]/92 px-2 py-1">
                      {fragrance.tag}
                    </span>
                  )}

                  {/* Quick-Add Button */}
                  <button
                    type="button"
                    onClick={() => onQuickAdd(fragrance)}
                    aria-label={`Quick add ${fragrance.name} 50ml to bag`}
                    className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 bg-[#FAF9F7] text-[#1A1A1A] border border-[#E2DDD7] px-3 py-2 text-[11px] font-medium tracking-[0.04em] hover:bg-[#8B1E24] hover:text-[#FAF9F7] hover:border-[#8B1E24] transition-colors duration-200 sm:opacity-0 sm:translate-y-1 sm:group-hover:opacity-100 sm:group-hover:translate-y-0 focus-visible:opacity-100 focus-visible:translate-y-0"
                  >
                    <Plus className="w-3.5 h-3.5" strokeWidth={1.8} />
                    <span>Add 50ml</span>
                  </button>
                </div>

                {/* Clean Metadata — unboxed typography with separators */}
                <div className="pt-4 flex-1 flex flex-col">
                  <div className="flex items-center justify-between gap-2 text-[11px] tracking-[0.06em] uppercase text-[#6E6A65]">
                    <span>
                      {fragrance.family}
                      {fragrance.secondaryFamily ? ` · ${fragrance.secondaryFamily}` : ''}
                    </span>
                    <span className="tabular-nums">No. {fragrance.number}</span>
                  </div>

                  <div className="mt-1.5 flex items-baseline justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(fragrance)}
                      className="font-editorial text-[22px] leading-snug font-medium text-[#1A1A1A] group-hover:text-[#8B1E24] transition-colors text-left"
                    >
                      {fragrance.name}
                    </button>
                    <span className="text-[14px] font-medium text-[#1A1A1A] tabular-nums shrink-0">
                      ${fragrance.prices['50ml']}
                    </span>
                  </div>

                  <p className="mt-1 text-[13px] text-[#6E6A65] leading-snug">
                    {fragrance.subtitle}
                  </p>

                  <p className="mt-2.5 text-[11px] text-[#6E6A65]/90 tabular-nums">
                    {fragrance.concentration} · 50ml (30ml from ${fragrance.prices['30ml']})
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
