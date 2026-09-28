'use client';

/**
 * ScreenHeader (/screen, "Batu & Sayap") - the one header every content screen uses.
 *
 * Same API as the /kiosk version. Visual changes: the eyebrow is plain orange
 * text instead of a pill chip (a chip above every title reads templated), the
 * title is a heavy sans at display size, and the intro line is sized for
 * reading from 1-2 m.
 */

import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

import type { Caption } from '../../kiosk/content/i18n';
import { useLang } from '../../kiosk/language';
import { FadeUp } from '../../kiosk/components/ScreenEntrance';

export interface ScreenHeaderProps {
  /** Small icon shown before the eyebrow. */
  icon: LucideIcon;
  /** Short kicker above the title. */
  eyebrow: Caption;
  /** The screen title. */
  title: Caption;
  /** One sentence describing the screen, always rendered under the title. */
  description: Caption;
  /** Optional right-hand slot, e.g. a curator's note panel. */
  aside?: ReactNode;
}

export default function ScreenHeader({
  icon: Icon,
  eyebrow,
  title,
  description,
  aside,
}: ScreenHeaderProps) {
  const { t } = useLang();

  return (
    <FadeUp>
      <header className="flex flex-wrap items-end justify-between gap-x-[clamp(1.5rem,3vw,3rem)] gap-y-3 pb-[clamp(0.5rem,1.3vh,1rem)]">
        <div className="flex max-w-[62ch] flex-col gap-2">
          <span className="inline-flex items-center gap-2 text-[clamp(1.05rem,1.1vw,1.25rem)] font-bold text-kiosk-orange-500">
            <Icon className="h-5 w-5" aria-hidden="true" />
            {t(eyebrow)}
          </span>
          <h2 className="text-[clamp(2.25rem,3.2vw,3.5rem)] font-extrabold leading-[1.05] tracking-[-0.025em] text-kiosk-ink">
            {t(title)}
          </h2>
          <p className="text-[clamp(1.2rem,1.3vw,1.5rem)] leading-relaxed text-kiosk-ink-muted">
            {t(description)}
          </p>
        </div>

        {aside}
      </header>
    </FadeUp>
  );
}
