'use client';

/**
 * ScreenTopBar - slim header for /screen, in the same cream/orange look as /kiosk.
 *
 * Brand lockup, the six partner logos (required on every screen by the
 * funders), an HH:MM clock, and the language toggle showing only the code it
 * switches to. Tidier than the /kiosk TopBar: no seconds ticking, no doubled
 * "EN English" label, no drop shadow.
 *
 * The toggle keeps `min-h-[clamp(44px,4.8vh,52px)]`: 52px at 1080p by owner
 * decision (SRS Req 1.4 says 64px; WCAG floor is 44px). It sets the bar
 * height, and the footer uses the same expression so both bars match.
 */

import { useEffect, useState } from 'react';

import { KIOSK_BRAND_LOGO, KIOSK_LOGOS } from '../../kiosk/content/assets';
import { useLang } from '../../kiosk/language';
import KioskImage from '../../kiosk/components/KioskImage';

/** HH:MM; seconds are left out so nothing ticks at the edge of vision. */
function Clock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 15_000);
    return () => clearInterval(id);
  }, []);
  const pad = (n: number) => n.toString().padStart(2, '0');
  return (
    <time
      suppressHydrationWarning
      aria-label="Waktu saat ini / Current time"
      className="text-[clamp(1rem,1.3vw,1.3rem)] font-bold tabular-nums text-brand-ink"
    >
      {now ? `${pad(now.getHours())}:${pad(now.getMinutes())}` : '--:--'}
    </time>
  );
}

export default function ScreenTopBar() {
  const { lang, toggle } = useLang();
  const switchToLabel = lang === 'id' ? 'English' : 'Indonesia';
  const switchToCode = lang === 'id' ? 'EN' : 'ID';

  return (
    <header className="flex shrink-0 items-center justify-between gap-[clamp(0.5rem,1.6vw,1.25rem)] border-b border-brand-orange-200 bg-brand-surface px-[clamp(0.75rem,1.6vw,1.5rem)] py-[0.4rem]">
      <div className="flex min-w-0 shrink items-center gap-3">
        <KioskImage
          src={KIOSK_BRAND_LOGO}
          alt="Eduwisata Polinator"
          className="h-[clamp(1.75rem,2.4vw,2.25rem)] w-[clamp(1.75rem,2.4vw,2.25rem)]"
          fill={false}
          loading="eager"
        />
        <span className="flex min-w-0 flex-col leading-tight">
          <span className="truncate text-[clamp(1rem,1.3vw,1.25rem)] font-extrabold text-brand-ink">
            Eduwisata Polinator
          </span>
          <span className="hidden truncate text-[clamp(0.8rem,0.9vw,0.95rem)] font-medium text-brand-orange-700 sm:block">
            Situs Purbakala Pugung Raharjo
          </span>
        </span>
      </div>

      <div className="flex min-w-0 flex-1 items-center justify-center gap-[clamp(0.5rem,1.3vw,1.25rem)]">
        {KIOSK_LOGOS.map((logo) => (
          <KioskImage
            key={logo.src}
            src={logo.src}
            alt={logo.alt}
            className="h-[clamp(1.5rem,2.3vw,2.25rem)] max-w-[clamp(44px,5.5vw,76px)] shrink"
            fill={false}
            loading="eager"
          />
        ))}
      </div>

      <div className="flex shrink-0 items-center gap-[clamp(0.5rem,1.2vw,1rem)]">
        <Clock />
        <button
          type="button"
          onClick={toggle}
          aria-label={`Ganti bahasa ke ${switchToLabel} / Switch language to ${switchToLabel}`}
          className="flex min-h-[clamp(44px,4.8vh,52px)] min-w-[clamp(44px,4.8vh,52px)] items-center justify-center rounded-xl bg-brand-orange-700 px-3 text-[clamp(1rem,1.2vw,1.2rem)] font-extrabold text-white transition-colors hover:bg-brand-orange-800 focus-visible:outline focus-visible:outline-4 focus-visible:outline-brand-orange-300"
        >
          {switchToCode}
        </button>
      </div>
    </header>
  );
}
