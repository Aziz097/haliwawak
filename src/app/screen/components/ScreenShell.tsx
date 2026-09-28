'use client';

/**
 * ScreenShell - the persistent frame for /screen.
 *
 * Same structure and look as the /kiosk KioskShell: full-height column of
 * header + content + footer, with the IDLE attract screen full-bleed and
 * chrome-free. What differs:
 *
 * - `h-dvh`, not `h-screen`: on an Android kiosk browser `100vh` is the large
 *   viewport and pushes the footer below the fold.
 * - Slimmer header/footer; the footer shows story progress.
 * - Its own ScreenRouter renders the /screen copies of the 11 screens (text
 *   sized for kiosk reading distance). Navigation, data, language and copy
 *   still come from /kiosk.
 */

import type { Screen } from '../../kiosk/navigation/screens';
import type { KioskSpecies } from '../../kiosk/lib/speciesMapping';

import DataNotice from '../../kiosk/components/DataNotice';
import SurveyFloatButton from '../../kiosk/components/SurveyFloatButton';
import { AmbientParticles, GrainOverlay } from '../../kiosk/components/AmbientParticles';

import ScreenRouter from './ScreenRouter';
import ScreenTopBar from './ScreenTopBar';
import ScreenNavControls from './ScreenNavControls';

export interface ScreenShellProps {
  current: Screen;
  direction: number;
  species: KioskSpecies[];
  canGoBack: boolean;
  hasNext: boolean;
  usedFallback?: boolean;
  onStart: () => void;
  onSelectTile: (screen: Screen) => void;
  onBack: () => void;
  onForward: () => void;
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
  const router = (
    <ScreenRouter
      current={current}
      direction={direction}
      species={species}
      onStart={onStart}
      onSelectTile={onSelectTile}
    />
  );

  if (current === 'IDLE') {
    return (
      <div className="relative flex h-dvh w-screen flex-col overflow-hidden bg-brand-bg text-brand-ink">
        <AmbientParticles />
        <GrainOverlay />
        {router}
      </div>
    );
  }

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
        <div className="min-h-0 flex-1">{router}</div>
      </main>

      <ScreenNavControls
        current={current}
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
