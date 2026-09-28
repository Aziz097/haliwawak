'use client';

/**
 * ScreenNavControls - slim footer for /screen with story progress.
 *
 * Behaviour is the same as the /kiosk NavControls: Back hides (not disables)
 * without history, Next hides at the end of the flow, Home is always there.
 * Added: a 10-segment progress bar with "Cerita N dari 10", and the Next
 * button names where it goes ("Lanjut: Metamorfosis"), so a group knows how
 * much story is left and what comes next.
 *
 * White text sits only on orange-700 (TEXT_PAIRINGS contrast rule). Buttons
 * keep `min-h-[clamp(44px,4.8vh,52px)]`, the same expression as the header's
 * language toggle, so both bars stay equal at every height.
 */

import { ChevronLeft, ChevronRight, Home } from 'lucide-react';

import { SCREEN_FLOW, SITE_MAP_TILES, type Screen } from '../../kiosk/navigation/screens';
import { useLang } from '../../kiosk/language';

export interface ScreenNavControlsProps {
  /** The screen currently displayed (drives progress and the Next label). */
  current: Screen;
  canGoBack: boolean;
  hasNext: boolean;
  onBack: () => void;
  onHome: () => void;
  onForward: () => void;
}

const LABELS: Partial<Record<Screen, { id: string; en: string }>> = {
  SITE_MAP: { id: 'Peta Situs', en: 'Site Map' },
  ...Object.fromEntries(SITE_MAP_TILES.map((tile) => [tile.screen, tile.label])),
};

const BUTTON =
  'group flex min-h-[clamp(44px,4.8vh,52px)] items-center gap-2 rounded-full px-5 text-[clamp(1rem,1.15vw,1.2rem)] font-bold transition-colors focus-visible:outline focus-visible:outline-4 focus-visible:outline-brand-orange-300 active:scale-[0.98]';

export default function ScreenNavControls({
  current,
  canGoBack,
  hasNext,
  onBack,
  onHome,
  onForward,
}: ScreenNavControlsProps) {
  const { lang } = useLang();
  const index = SCREEN_FLOW.indexOf(current);
  const next = index >= 0 ? SCREEN_FLOW[index + 1] : undefined;
  const nextLabel = next ? LABELS[next]?.[lang] : undefined;
  const L = {
    back: lang === 'id' ? 'Kembali' : 'Back',
    home: lang === 'id' ? 'Beranda' : 'Home',
    next: lang === 'id' ? 'Lanjut' : 'Next',
    step:
      lang === 'id'
        ? `Cerita ${index + 1} dari ${SCREEN_FLOW.length}`
        : `Story ${index + 1} of ${SCREEN_FLOW.length}`,
  };

  return (
    <nav
      aria-label="Navigasi kios / Kiosk navigation"
      className="flex shrink-0 items-center gap-[clamp(0.75rem,1.6vw,1.5rem)] border-t border-brand-orange-200 bg-brand-surface px-[clamp(0.75rem,1.6vw,1.5rem)] py-[0.4rem]"
    >
      <div className="flex shrink-0 items-center gap-3">
        <button
          type="button"
          onClick={onHome}
          aria-label={L.home}
          className={`${BUTTON} bg-brand-orange-700 text-white hover:bg-brand-orange-800`}
        >
          <Home className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
          {L.home}
        </button>
        {canGoBack && (
          <button
            type="button"
            onClick={onBack}
            aria-label={L.back}
            className={`${BUTTON} bg-brand-surface-tint text-brand-ink ring-1 ring-brand-orange-200 hover:bg-brand-orange-100`}
          >
            <ChevronLeft
              className="h-5 w-5 transition-transform group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            {L.back}
          </button>
        )}
      </div>

      {/* Story progress */}
      <div className="flex min-w-0 flex-1 flex-col gap-1.5" aria-label={L.step}>
        {index >= 0 && (
          <>
            <div className="grid grid-cols-10 gap-1.5" aria-hidden="true">
              {SCREEN_FLOW.map((s, i) => (
                <i
                  key={s}
                  className={`h-1.5 rounded-full ${i <= index ? 'bg-brand-orange-600' : 'bg-brand-orange-200'}`}
                />
              ))}
            </div>
            <span className="text-[clamp(0.95rem,1vw,1.1rem)] font-semibold text-brand-ink-muted">
              {L.step}
            </span>
          </>
        )}
      </div>

      <div className="flex shrink-0 justify-end">
        {hasNext && (
          <button
            type="button"
            onClick={onForward}
            aria-label={nextLabel ? `${L.next}: ${nextLabel}` : L.next}
            className={`${BUTTON} bg-brand-orange-700 pr-4 text-white hover:bg-brand-orange-800`}
          >
            {nextLabel ? `${L.next}: ${nextLabel}` : L.next}
            <ChevronRight
              className="h-5 w-5 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
        )}
      </div>
    </nav>
  );
}
