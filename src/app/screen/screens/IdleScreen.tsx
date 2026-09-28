'use client';

/**
 * IdleScreen (/screen, "Batu & Sayap") - the attract loop.
 *
 * Full-bleed species photograph that cross-fades on the same cycle as /kiosk,
 * with a stone gradient on the left carrying the title and one large touch
 * prompt. The whole screen is the touch target; the prompt only makes that
 * visible from a distance. Partner logos sit on a light strip at the bottom
 * because the funders require them on every screen.
 */

import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Hand, MapPin } from 'lucide-react';
import type { KioskSpecies } from '../../kiosk/lib/speciesMapping';
import { idleCycleIndex } from '../../kiosk/lib/idleCycle';
import { IDLE_CYCLE_MS } from '../../kiosk/kiosk-theme/motion';
import { IDLE_PROMPT } from '../../kiosk/content/i18n';
import { KIOSK_LOGOS } from '../../kiosk/content/assets';
import { useLang } from '../../kiosk/language';
import KioskImage from '../../kiosk/components/KioskImage';

export interface IdleScreenProps {
  /** Species whose photographs the attract loop cycles through. */
  species: KioskSpecies[];
  /** Invoked on any touch / click to begin a session. */
  onStart: () => void;
}

/** Distinct photo URLs, top views first. */
function collectImageUrls(species: KioskSpecies[]): string[] {
  const urls: string[] = [];
  for (const s of species) if (s.topPhotoUrl) urls.push(s.topPhotoUrl);
  for (const s of species) if (s.undersidePhotoUrl) urls.push(s.undersidePhotoUrl);
  return Array.from(new Set(urls));
}

/** HH:MM clock; seconds are left out on purpose so nothing ticks at the edge of vision. */
function IdleClock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 15_000);
    return () => clearInterval(id);
  }, []);
  const pad = (n: number) => n.toString().padStart(2, '0');
  return (
    <span suppressHydrationWarning className="text-[1.5rem] font-bold tabular-nums text-[#f3eee9]">
      {now ? `${pad(now.getHours())}:${pad(now.getMinutes())}` : '--:--'}
    </span>
  );
}

export default function IdleScreen({ species, onStart }: IdleScreenProps) {
  const { lang, t } = useLang();
  const reduceMotion = useReducedMotion();
  const images = useMemo(() => collectImageUrls(species), [species]);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (images.length < 2) return;
    const interval = setInterval(() => setTick((v) => v + 1), IDLE_CYCLE_MS);
    return () => clearInterval(interval);
  }, [images.length]);

  const currentImage = images.length > 0 ? images[idleCycleIndex(tick, images.length)] : null;
  const current = species.find(
    (s) => s.topPhotoUrl === currentImage || s.undersidePhotoUrl === currentImage,
  );

  return (
    <section
      role="button"
      tabIndex={0}
      aria-label={`${IDLE_PROMPT.id} / ${IDLE_PROMPT.en}`}
      onClick={onStart}
      onTouchStart={onStart}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onStart();
        }
      }}
      className="relative h-full w-full cursor-pointer select-none overflow-hidden bg-kiosk-bg text-kiosk-ink"
    >
      {/* Full-bleed photograph */}
      <AnimatePresence mode="sync">
        {currentImage && (
          <motion.div
            key={currentImage}
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2 }}
            className="absolute inset-y-0 right-0 w-[70%]"
          >
            <KioskImage src={currentImage} alt="" loading="eager" className="h-full w-full" />
          </motion.div>
        )}
      </AnimatePresence>
      {/* Stone gradient: solid under the text, clear over the specimen */}
      <div
        className="absolute inset-0 bg-[linear-gradient(90deg,var(--stone-850)_0%,var(--stone-850)_32%,rgb(27_25_23/0.78)_46%,rgb(27_25_23/0)_72%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 flex h-full max-w-[46%] flex-col justify-between px-[4rem] pb-[7.5rem] pt-[3.5rem]">
        <div className="flex items-center gap-4">
          <KioskImage
            src="/kupu-logo-white.svg"
            alt="Eduwisata Polinator"
            loading="eager"
            className="h-12 w-12"
            fill={false}
          />
          <IdleClock />
        </div>

        <div className="flex flex-col gap-7">
          <span className="flex items-center gap-2 text-[1.25rem] font-bold text-[#fb923c]">
            <MapPin className="h-6 w-6" aria-hidden="true" />
            Situs Purbakala Pugung Raharjo
          </span>
          <h1 className="text-[clamp(3.5rem,5.4vw,6rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-[#f3eee9]">
            Eduwisata Polinator
          </h1>
          <p className="max-w-[34ch] text-[clamp(1.35rem,1.5vw,1.75rem)] leading-relaxed text-[#d8cfc7]">
            {lang === 'id'
              ? 'Jelajahi keanekaragaman kupu-kupu dan perannya bagi ketahanan pangan di situs megalitik Pugung Raharjo.'
              : 'Explore butterfly biodiversity and its role in food security at the Pugung Raharjo megalithic site.'}
          </p>
          <motion.div
            animate={reduceMotion ? undefined : { scale: [1, 1.03, 1] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            className="flex w-max items-center gap-4 rounded-full bg-[#fb923c] px-9 py-5 text-[#1b1917] shadow-[0_10px_40px_rgba(251,146,60,0.35)]"
          >
            <Hand className="h-8 w-8" aria-hidden="true" />
            <span className="text-[1.6rem] font-extrabold">{t(IDLE_PROMPT)}</span>
          </motion.div>
        </div>

        {current && (
          <p className="text-[1.1rem] text-[#c7bbb1]">
            <span className="font-semibold italic text-[#f3eee9]">{current.scientificName}</span>
            {current.family ? ` · ${current.family}` : ''}
          </p>
        )}
      </div>

      {/* Partner logos: required on every screen */}
      <div className="absolute inset-x-0 bottom-0 z-10 flex justify-center pb-6">
        <div className="flex items-center gap-8 rounded-2xl bg-[#f3eee9] px-8 py-3">
          {KIOSK_LOGOS.map((logo) => (
            <KioskImage
              key={logo.src}
              src={logo.src}
              alt={logo.alt}
              loading="eager"
              className="h-12 max-w-[96px]"
              fill={false}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
