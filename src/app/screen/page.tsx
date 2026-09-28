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

import { useKioskNavigation } from '../kiosk/navigation/useKioskNavigation';
import { useIdleTimer } from '../kiosk/hooks/useIdleTimer';
import { useSpeciesData } from '../kiosk/hooks/useSpeciesData';
import { IDLE_TIMEOUT_MS } from '../kiosk/kiosk-theme/motion';
import { LanguageProvider } from '../kiosk/language';
import KioskOrientationGuard from '../kiosk/components/KioskOrientationGuard';
import ScreenShell from './components/ScreenShell';

export default function ScreenPage() {
  const { state, go, back, home, start, resetIdle, canGoBack, nextScreen } = useKioskNavigation();

  // Published species from /api/kiosk/species, with the static list as the
  // documented fallback. The hook memoizes its own state, so the array identity
  // is stable between fetches.
  const { species, usedFallback } = useSpeciesData();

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
    <KioskOrientationGuard>
      <LanguageProvider initial="id">
        <ScreenShell
          current={state.current}
          direction={state.direction}
          species={species}
          canGoBack={canGoBack}
          hasNext={nextScreen !== null}
          usedFallback={usedFallback}
          onStart={handleStart}
          onSelectTile={go}
          onBack={back}
          onForward={() => nextScreen && go(nextScreen)}
          onHome={home}
        />
      </LanguageProvider>
    </KioskOrientationGuard>
  );
}
