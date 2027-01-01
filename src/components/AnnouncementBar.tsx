import {X} from 'lucide-react';

interface AnnouncementBarProps {
  onDismiss: () => void;
  onAddDiscoveryKit: () => void;
}

export function AnnouncementBar({onDismiss, onAddDiscoveryKit}: AnnouncementBarProps) {
  return (
    <div className="relative bg-[#1A1A1A] text-[#FAF9F7] px-4 py-2 text-center text-[11px] sm:text-xs tracking-[0.04em]">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-x-2 pr-6">
        <span className="truncate">
          Complimentary shipping over $150
          <span className="mx-2 text-[#FAF9F7]/40" aria-hidden="true">
            ·
          </span>
          <button
            type="button"
            onClick={onAddDiscoveryKit}
            className="underline underline-offset-4 decoration-[#FAF9F7]/50 hover:decoration-[#FAF9F7] transition-colors whitespace-nowrap"
          >
            Order the 8-vial Discovery Set ($48)
          </button>
        </span>
      </div>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss announcement"
        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-[#FAF9F7]/70 hover:text-[#FAF9F7] transition-colors"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
