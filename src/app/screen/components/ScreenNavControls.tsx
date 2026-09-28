'use client';

/**
 * ScreenNavControls - the slim footer for the /screen surface.
 *
 * Behaviour is identical to the kiosk `NavControls`:
 * - Back is hidden (not disabled) when there is no history.
 * - Forward is hidden when there is no successor screen.
 * - Home is always available.
 *
 * Only the box got smaller. `py-2` → `py-0`, `border-t-2` → `border-t`, the
 * upward drop shadow is gone, the icon medallion and label stepped down a
 * notch. The buttons themselves keep `min-h-[clamp(44px,4.8vh,52px)]` - 52px at
 * 1080p (owner decision; SRS Req 1.4 says 64px, WCAG floor is 44px) - so they, not
 * the padding, set the bar height.
 *
 * The height formula is deliberately the same expression as ScreenTopBar's
 * language button, so the two bars stay exactly equal at every viewport height.
 * A fixed 52px here would match the header only on a display at least ~1083px
 * tall; below that the header shrinks with `6vh` and a fixed footer would not.
 */

import { ChevronLeft, ChevronRight, Home } from 'lucide-react';

import { useLang } from '../../kiosk/language';

export interface ScreenNavControlsProps {
  /** Whether there is history to go back to; back is hidden when false. */
  canGoBack: boolean;
  /** Whether a successor screen exists; forward is hidden when false. */
  hasNext: boolean;
  /** Navigate to the previous screen (pop history). */
  onBack: () => void;
  /** Navigate home to the Site Map. */
  onHome: () => void;
  /** Navigate forward to the successor screen. */
  onForward: () => void;
}

const BUTTON_SIZE = 'min-h-[clamp(44px,4.8vh,52px)] min-w-[clamp(44px,4.8vh,52px)]';

const BUTTON_BASE = `group flex ${BUTTON_SIZE} items-center justify-center rounded-full transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] focus-visible:outline focus-visible:outline-4 focus-visible:outline-brand-orange-300 active:scale-[0.98]`;

/** Icon medallion inside each control, one step smaller than the kiosk's. */
const ICON_CIRCLE = 'h-[clamp(1.75rem,3.4vh,2.25rem)] w-[clamp(1.75rem,3.4vh,2.25rem)]';

const LABEL = 'text-[clamp(0.8125rem,1.1vw,0.9375rem)] font-semibold';

export default function ScreenNavControls({
  canGoBack,
  hasNext,
  onBack,
  onHome,
  onForward,
}: ScreenNavControlsProps) {
  const { lang } = useLang();
  const L = {
    back: lang === 'id' ? 'Kembali' : 'Back',
    home: lang === 'id' ? 'Beranda' : 'Home',
    next: lang === 'id' ? 'Lanjut' : 'Next',
  };

  return (
    <nav
      aria-label="Navigasi kios / Kiosk navigation"
      className="flex shrink-0 items-center justify-between gap-3 border-t border-brand-orange-200 bg-brand-surface px-[clamp(0.75rem,1.6vw,1.25rem)]"
    >
      {/* Back - hidden when there is no history */}
      <div className="flex flex-1 justify-start">
        {canGoBack && (
          <button
            type="button"
            onClick={onBack}
            aria-label={L.back}
            className={`${BUTTON_BASE} gap-2 bg-brand-surface-tint/80 pl-1.5 pr-4 text-brand-ink ring-1 ring-brand-orange-200 hover:bg-brand-orange-100`}
          >
            <span
              className={`flex ${ICON_CIRCLE} items-center justify-center rounded-full bg-white/50 transition-transform duration-500 group-hover:-translate-x-1`}
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
            </span>
            <span className={LABEL}>{L.back}</span>
          </button>
        )}
      </div>

      {/* Home - always available */}
      <div className="flex flex-1 justify-center">
        <button
          type="button"
          onClick={onHome}
          aria-label={L.home}
          className={`${BUTTON_BASE} gap-2 bg-brand-orange-700 pl-1.5 pr-4 text-white hover:bg-brand-orange-800`}
        >
          <span
            className={`flex ${ICON_CIRCLE} items-center justify-center rounded-full bg-white/15 transition-transform duration-500 group-hover:rotate-12`}
          >
            <Home className="h-4 w-4" strokeWidth={1.75} />
          </span>
          <span className={LABEL}>{L.home}</span>
        </button>
      </div>

      {/* Forward - hidden when there is no successor screen */}
      <div className="flex flex-1 justify-end">
        {hasNext && (
          <button
            type="button"
            onClick={onForward}
            aria-label={L.next}
            className={`${BUTTON_BASE} gap-2 bg-brand-orange-600 pl-4 pr-1.5 text-white hover:bg-brand-orange-700`}
          >
            <span className={LABEL}>{L.next}</span>
            <span
              className={`flex ${ICON_CIRCLE} items-center justify-center rounded-full bg-white/15 transition-transform duration-500 group-hover:translate-x-1`}
            >
              <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
            </span>
          </button>
        )}
      </div>
    </nav>
  );
}
