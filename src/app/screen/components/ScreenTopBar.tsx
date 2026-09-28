'use client';

/**
 * ScreenTopBar - the slim header for the /screen surface.
 *
 * Same content and behaviour as the kiosk `TopBar` (brand lockup, centred
 * partner logo row, live clock, language toggle) but roughly 20% shorter, so
 * the content area gets the height back.
 *
 * Where the height went:
 * - `py-2` → `py-0`: the bar now hugs its tallest child instead of padding
 *   around it (-16px).
 * - `border-b-2` → `border-b` and no drop shadow (-1px, and less visual weight
 *   at the same height).
 * - Brand mark, partner logos and clock all stepped down one notch. None of
 *   them drove the height, but they made the bar *read* as tall.
 *
 * What deliberately did NOT shrink: the language toggle keeps
 * `min-h-[clamp(44px,4.8vh,52px)]`, i.e. 52px at 1080p (owner decision; SRS Req 1.4 says 64px,
 * WCAG floor is 44px), so it sets the bar height and the
 * remaining savings had to come from everything around it.
 *
 * Partner logos are kept and only scaled down - `content/assets.ts` records
 * their order as an explicit client request.
 */

import { useEffect, useState } from 'react';
import { Languages } from 'lucide-react';

import { KIOSK_BRAND_LOGO, KIOSK_LOGOS } from '../../kiosk/content/assets';
import { useLang } from '../../kiosk/language';
import KioskImage from '../../kiosk/components/KioskImage';

/** Formats a Date as a zero-padded 24-hour `HH:MM:SS` string. */
function formatClock(date: Date): string {
  const pad = (n: number) => n.toString().padStart(2, '0');
  return `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

/**
 * Live clock that re-renders every second. Starts from `null` so the
 * server/first paint and the client agree (avoids hydration mismatch), then
 * fills in on mount and ticks each second.
 */
function LiveClock() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <time
      suppressHydrationWarning
      aria-label="Waktu saat ini / Current time"
      className="font-mono text-[clamp(0.875rem,1.4vw,1.125rem)] font-semibold tabular-nums text-brand-ink"
    >
      {now ? formatClock(now) : '--:--:--'}
    </time>
  );
}

export default function ScreenTopBar() {
  const { lang, toggle } = useLang();
  // The button shows the language you will switch TO.
  const switchToLabel = lang === 'id' ? 'English' : 'Indonesia';
  const switchToCode = lang === 'id' ? 'EN' : 'ID';

  return (
    <header className="flex shrink-0 items-center justify-between gap-[clamp(0.5rem,1.6vw,1.25rem)] border-b border-brand-orange-200 bg-brand-surface px-[clamp(0.75rem,1.6vw,1.25rem)]">
      {/* 1. Brand lockup */}
      <div className="flex min-w-0 shrink items-center gap-[clamp(0.375rem,1vw,0.625rem)]">
        <KioskImage
          src={KIOSK_BRAND_LOGO}
          alt="Eduwisata Polinator"
          className="h-[clamp(1.75rem,2.4vw,2.25rem)] w-[clamp(1.75rem,2.4vw,2.25rem)]"
          fill={false}
          loading="eager"
        />
        <span className="flex min-w-0 flex-col leading-none">
          <span className="truncate text-[clamp(0.8rem,1.25vw,1rem)] font-extrabold text-brand-ink">
            Eduwisata Polinator
          </span>
          {/* The subtitle is the first thing to go when the bar tightens. */}
          <span className="mt-0.5 hidden truncate text-[clamp(0.55rem,0.8vw,0.7rem)] font-medium text-brand-orange-700 sm:block">
            Situs Purbakala Pugung Raharjo
          </span>
        </span>
      </div>

      {/* 2. Centred partner / funder logos. `min-w-0` + per-logo `shrink` lets
          the row give up width to the brand lockup and clock before anything
          overflows the bar. */}
      <div className="flex min-w-0 flex-1 items-center justify-center gap-[clamp(0.375rem,1.2vw,1rem)]">
        {KIOSK_LOGOS.map((logo) => (
          <KioskImage
            key={logo.src}
            src={logo.src}
            alt={logo.alt}
            className="h-[clamp(1.25rem,2.2vw,1.875rem)] max-w-[clamp(40px,5.5vw,68px)] shrink"
            fill={false}
            loading="eager"
          />
        ))}
      </div>

      {/* 3. Clock + 4. Language toggle */}
      <div className="flex shrink-0 items-center gap-[clamp(0.375rem,1.2vw,0.875rem)]">
        <LiveClock />
        <button
          type="button"
          onClick={toggle}
          aria-label={`Ganti bahasa ke ${switchToLabel} / Switch language to ${switchToLabel}`}
          className="flex min-h-[clamp(44px,4.8vh,52px)] items-center gap-1.5 rounded-xl bg-brand-orange-700 px-[clamp(0.625rem,1.25vw,1rem)] text-white transition-colors hover:bg-brand-orange-800 focus-visible:outline focus-visible:outline-4 focus-visible:outline-brand-orange-300"
        >
          <Languages
            className="h-[clamp(1.125rem,1.8vw,1.375rem)] w-[clamp(1.125rem,1.8vw,1.375rem)]"
            strokeWidth={2}
          />
          <span className="text-[clamp(0.75rem,1.1vw,0.9375rem)] font-medium">{switchToCode}</span>
          {/* The full language name is the first thing to go when the bar tightens. */}
          <span className="hidden text-[clamp(0.75rem,1.1vw,0.9375rem)] font-medium opacity-90 xl:inline">
            {switchToLabel}
          </span>
        </button>
      </div>
    </header>
  );
}
