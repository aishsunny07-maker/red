import {FormEvent, useState} from 'react';
import {Check} from 'lucide-react';
import {ScentFamily} from '../types';

interface FooterProps {
  onNavigateCatalog: (family?: ScentFamily | 'All') => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenQuiz: () => void;
  onAddDiscoveryKit: () => void;
}

export function Footer({
  onNavigateCatalog,
  onNavigateSection,
  onOpenQuiz,
  onAddDiscoveryKit,
}: FooterProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#1A1A1A] text-[#FAF9F7]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 pb-12">
        {/* Top Row: Brand & Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-[#FAF9F7]/12">
          <div className="lg:col-span-5 space-y-4">
            <p className="font-editorial text-[30px] font-semibold tracking-[0.2em] leading-none">
              RED FLAG
            </p>
            <p className="text-[14px] text-[#FAF9F7]/70 leading-relaxed max-w-sm">
              Small-batch Extrait de Parfum and Eau de Parfum formulated in Grasse and bottled for lasting presence.
            </p>
          </div>

          <div className="lg:col-span-7 lg:pl-12">
            <p className="text-[12px] tracking-[0.14em] uppercase text-[#FAF9F7]/65 mb-2">
              Private Dispatch
            </p>
            <h3 className="font-editorial text-[26px] leading-snug mb-4">
              Receive batch release notes and early access to limited extraits.
            </h3>

            {subscribed ? (
              <div className="inline-flex items-center gap-2.5 text-[14px] text-[#FAF9F7] border border-[#FAF9F7]/25 px-4 py-3">
                <Check className="w-4 h-4 text-[#C96B70]" />
                <span>You are on the list. Welcome to Red Flag.</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="max-w-md">
                <div className="flex flex-col sm:flex-row gap-3">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="name@domain.com"
                    className="flex-1 bg-transparent border border-[#FAF9F7]/25 px-4 py-3 text-[13px] text-[#FAF9F7] placeholder:text-[#FAF9F7]/40 focus:border-[#FAF9F7] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="bg-[#8B1E24] text-[#FAF9F7] px-6 py-3 text-[13px] font-medium tracking-[0.04em] hover:bg-[#A3272E] transition-colors whitespace-nowrap"
                  >
                    Subscribe
                  </button>
                </div>
                {error && (
                  <p className="mt-2 text-[12px] text-[#E5989C]" role="alert">
                    {error}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>

        {/* Link Columns */}
        <div className="py-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-[13px]">
          <div>
            <p className="text-[11px] tracking-[0.12em] uppercase text-[#FAF9F7]/50 mb-4">
              Shop
            </p>
            <ul className="space-y-2.5 text-[#FAF9F7]/80">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateCatalog('All')}
                  className="hover:text-[#FAF9F7] transition-colors"
                >
                  All Fragrances
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateCatalog('Amber')}
                  className="hover:text-[#FAF9F7] transition-colors"
                >
                  Amber Collection
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateCatalog('Oud')}
                  className="hover:text-[#FAF9F7] transition-colors"
                >
                  Oud & Smoke
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onAddDiscoveryKit}
                  className="hover:text-[#FAF9F7] transition-colors"
                >
                  Discovery Set
                </button>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[11px] tracking-[0.12em] uppercase text-[#FAF9F7]/50 mb-4">
              Customer Care
            </p>
            <ul className="space-y-2.5 text-[#FAF9F7]/80">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('story')}
                  className="hover:text-[#FAF9F7] transition-colors"
                >
                  Shipping & Returns
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenQuiz}
                  className="hover:text-[#FAF9F7] transition-colors"
                >
                  Scent Consultation
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('story')}
                  className="hover:text-[#FAF9F7] transition-colors"
                >
                  Refill Program
                </button>
              </li>
              <li>
                <a
                  href="mailto:concierge@redflagparfum.com"
                  className="hover:text-[#FAF9F7] transition-colors"
                >
                  Contact Concierge
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[11px] tracking-[0.12em] uppercase text-[#FAF9F7]/50 mb-4">
              Brand
            </p>
            <ul className="space-y-2.5 text-[#FAF9F7]/80">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('story')}
                  className="hover:text-[#FAF9F7] transition-colors"
                >
                  Our Story
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateCatalog('Woody')}
                  className="hover:text-[#FAF9F7] transition-colors"
                >
                  Ingredients
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateCatalog('Fresh')}
                  className="hover:text-[#FAF9F7] transition-colors"
                >
                  Fresh Editions
                </button>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[11px] tracking-[0.12em] uppercase text-[#FAF9F7]/50 mb-4">
              Social
            </p>
            <ul className="space-y-2.5 text-[#FAF9F7]/80">
              <li>
                <a
                  href="#top"
                  onClick={(e) => {
                    e.preventDefault();
                    window.scrollTo({top: 0, behavior: 'smooth'});
                  }}
                  className="hover:text-[#FAF9F7] transition-colors"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="#top"
                  onClick={(e) => {
                    e.preventDefault();
                    window.scrollTo({top: 0, behavior: 'smooth'});
                  }}
                  className="hover:text-[#FAF9F7] transition-colors"
                >
                  Pinterest
                </a>
              </li>
              <li>
                <a
                  href="#top"
                  onClick={(e) => {
                    e.preventDefault();
                    window.scrollTo({top: 0, behavior: 'smooth'});
                  }}
                  className="hover:text-[#FAF9F7] transition-colors"
                >
                  Journal
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-8 border-t border-[#FAF9F7]/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12px] text-[#FAF9F7]/50">
          <p>© {new Date().getFullYear()} Red Flag Parfums. All rights reserved.</p>
          <p>Paris · Grasse · New York</p>
        </div>
      </div>
    </footer>
  );
}
