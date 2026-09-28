'use client';

/**
 * ScreenShell - the persistent frame for the /screen surface.
 *
 * Structurally the same as the kiosk `KioskShell`: a full-height flex column of
 * header + content + footer, with the IDLE attract screen rendered full-bleed
 * and chrome-free. Two things differ, and they are the whole point of this
 * surface:
 *
 * 1. **`h-dvh`, not `h-screen`.** `h-screen` is `100vh`, and on an Android kiosk
 *    browser `100vh` is the *large* viewport - it does not shrink to account for
 *    browser UI. The flex column therefore ends up taller than the visible area
 *    and the footer falls below the fold, which is the "cut off at the bottom"
 *    symptom on the kiosk device. `100dvh` tracks the viewport that is actually
 *    visible, so the column always fits. On a desktop browser the two are
 *    identical, which is why this cannot be demonstrated in a laptop
 *    screenshot - it is a structural fix, not a cosmetic one.
 *
 * 2. **Slimmer chrome.** `ScreenTopBar` + `ScreenNavControls` are about 65px
 *    each at 1080p instead of ~82px, so the content area gains roughly 34px.
 *    See those files for where the height came from.
 *
 * Everything else is reused from the kiosk as-is: the screen router and all its
 * screens, ambient particles, the grain overlay, the survey button, and the
 * stale-data notice.
 */

import type { Screen } from '../../kiosk/navigation/screens';
import type { KioskSpecies } from '../../kiosk/lib/speciesMapping';

import ScreenRouter from '../../kiosk/components/ScreenRouter';
import DataNotice from '../../kiosk/components/DataNotice';
import SurveyFloatButton from '../../kiosk/components/SurveyFloatButton';
import { AmbientParticles, GrainOverlay } from '../../kiosk/components/AmbientParticles';

import ScreenTopBar from './ScreenTopBar';
import ScreenNavControls from './ScreenNavControls';

export interface ScreenShellProps {
  /** The screen currently displayed. */
  current: Screen;
  /** Slide direction hint forwarded to the router (forward > 0, back < 0). */
  direction: number;
  /** Full species list passed through to species-dependent screens. */
  species: KioskSpecies[];
  /** Whether there is history to go back to; back control hidden when false. */
  canGoBack: boolean;
  /** Whether a successor screen exists; forward control hidden when false. */
  hasNext: boolean;
  /** Whether the static fallback species list is in use (shows DataNotice). */
  usedFallback?: boolean;
  /** Start the experience from the idle screen (IDLE → first flow screen). */
  onStart: () => void;
  /** Navigate to a Site Map tile's target screen. */
  onSelectTile: (screen: Screen) => void;
  /** Navigate to the previous screen (pop history). */
  onBack: () => void;
  /** Navigate forward to the successor screen. */
  onForward: () => void;
  /** Navigate home to the Site Map. */
  onHome: () => void;
}

export default function ScreenShell({
  current,
  direction,
  species,
  canGoBack,
  hasNext,
  usedFallback = false,
  onStart,
  onSelectTile,
  onBack,
  onForward,
  onHome,
}: ScreenShellProps) {
  const isIdle = current === 'IDLE';

  // IDLE: render only the full-bleed attract router, no chrome.
  if (isIdle) {
    return (
      <div className="relative flex h-dvh w-screen flex-col overflow-hidden bg-brand-bg text-brand-ink">
        <AmbientParticles />
        <GrainOverlay />
        <ScreenRouter
          current={current}
          direction={direction}
          species={species}
          onStart={onStart}
          onSelectTile={onSelectTile}
        />
      </div>
    );
  }

  // Non-idle: slim header + content (flex-1) + slim footer.
  return (
    <div className="relative flex h-dvh w-screen flex-col overflow-hidden bg-brand-bg text-brand-ink">
      <AmbientParticles />
      <GrainOverlay />
      <ScreenTopBar />

      <main className="relative flex min-h-0 flex-1 flex-col">
        {usedFallback && (
          <div className="px-4 pt-2">
            <DataNotice />
          </div>
        )}
        <div className="min-h-0 flex-1">
          <ScreenRouter
            current={current}
            direction={direction}
            species={species}
            onStart={onStart}
            onSelectTile={onSelectTile}
          />
        </div>
      </main>

      <ScreenNavControls
        canGoBack={canGoBack}
        hasNext={hasNext}
        onBack={onBack}
        onHome={onHome}
        onForward={onForward}
      />

      <SurveyFloatButton />
    </div>
  );
}
