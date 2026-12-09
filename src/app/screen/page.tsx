'use client';

/**
 * /screen - redesigned kiosk surface.
 *
 * Same features, same data, same flow as `/kiosk`. What changes is the frame:
 * a slimmer header and footer so the content gets the height back, and
 * `h-dvh` instead of `h-screen` so nothing falls below the fold on an Android
 * kiosk browser. See `components/ScreenShell.tsx` for the reasoning.
 *
 * Everything behavioural is reused from `/kiosk` rather than reimplemented:
 * - Navigation state: {@link useKioskNavigation} (the same reducer-backed flow
 *   machine, history, transition direction, and go/back/home/start API).
 * - Idle handling: {@link useIdleTimer}, armed only away from the IDLE screen;
 *   on timeout it resets to the attract state.
 * - Screens: every screen component, unchanged, via `ScreenRouter`.
 * - Language, content, theme, modals, particles: all imported from `../kiosk`.
 *
 * One deliberate difference from `/kiosk`: species come from the **API**, not
 * the hard-coded list. `/kiosk` reads `STATIC_SPECIES` directly; here
 * {@link useSpeciesData} fetches `/api/kiosk/species` so `/screen` shows the
 * same published rows the public site does, and an editor's change in the CMS
 * reaches the kiosk without a redeploy. The hook already falls back to
 * `STATIC_SPECIES` on any failure (network error, non-2xx, bad JSON, or a hung
 * request past its ~10s timeout) and reports `usedFallback`, which the shell
 * surfaces as a non-blocking `DataNotice`. `/kiosk` hard-codes that flag to
 * `false`; here it is wired to the real value.
 */

import { useMemo } from 'react';
import { MotionConfig } from 'framer-motion';
import { useKioskNavigation } from '../kiosk/navigation/useKioskNavigation';
import { useIdleTimer } from '../kiosk/hooks/useIdleTimer';
import { IDLE_TIMEOUT_MS } from '../kiosk/kiosk-theme/motion';
import { STATIC_SPECIES } from '../kiosk/content/staticSpecies';
import { enrichSpeciesPhotos } from '../kiosk/content/speciesPhotos';
import { LanguageProvider } from '../kiosk/language';
import KioskOrientationGuard from '../kiosk/components/KioskOrientationGuard';
import ScreenShell from './components/ScreenShell';

export default function ScreenPage() {
  const { state, go, back, home, start, resetIdle, canGoBack, nextScreen } = useKioskNavigation();

  // Hard-coded curated species matching /kiosk (guarantees top/underside photos)
  const species = useMemo(() => enrichSpeciesPhotos(STATIC_SPECIES), []);

  // Arm the inactivity timer only when away from the idle screen; on timeout it
  // returns to IDLE and clears transient navigation state (Req 4.1, 4.2).
  useIdleTimer(IDLE_TIMEOUT_MS, resetIdle, state.current !== 'IDLE');

  const handleStart = () => {
    start();
    if (typeof document !== 'undefined' && document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(() => {
        // Fullscreen may be blocked by the browser; ignore silently.
      });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <KioskOrientationGuard>
        <LanguageProvider initial="id">
          <ScreenShell
            current={state.current}
            direction={state.direction}
            species={species}
            canGoBack={canGoBack}
            hasNext={nextScreen !== null}
            usedFallback={false}
            onStart={handleStart}
            onSelectTile={go}
            onBack={back}
            onForward={() => nextScreen && go(nextScreen)}
            onHome={home}
          />
        </LanguageProvider>
      </KioskOrientationGuard>
    </MotionConfig>
  );
}
