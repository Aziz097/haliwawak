'use client';

/**
 * LivingHeritageScreen (/screen, "Batu & Sayap") - the opening story screen.
 *
 * Uses the light "Bright Organic Heritage" canvas (`bg-kiosk-bg` / `text-kiosk-ink`)
 * paired with /kiosk's Golden Ratio triptych (61.8% imagery / 38.2% copy) and
 * scaled display typography legible from 1-2 m.
 */

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Landmark } from 'lucide-react';
import {
  LIVING_HERITAGE_TITLE,
  LIVING_HERITAGE_INTRO,
  LIVING_HERITAGE_INFO,
  type InfoCard,
} from '../../kiosk/content/i18n';
import { KIOSK_ASSETS } from '../../kiosk/content/assets';
import { fadeUp, stagger } from '../../kiosk/kiosk-theme/motion';
import { useLang } from '../../kiosk/language';
import ClickableCard from '../../kiosk/components/ClickableCard';
import InfoHotspot from '../../kiosk/components/InfoHotspot';
import InfoModal from '../../kiosk/components/InfoModal';
import KioskImage from '../../kiosk/components/KioskImage';

const [HERO, STONES, PYRAMID] = KIOSK_ASSETS.scenes.livingHeritage;

const PHOTO_FRAME =
  'min-h-0 overflow-hidden rounded-[1.5rem] border-4 border-white shadow-[0_8px_30px_rgba(30,51,40,0.08)]';

export default function LivingHeritageScreen() {
  const { lang, t } = useLang();
  const [infoCard, setInfoCard] = useState<InfoCard | null>(null);
  const secondary = lang === 'id' ? LIVING_HERITAGE_INTRO.en : LIVING_HERITAGE_INTRO.id;

  return (
    <section className="relative flex h-full w-full overflow-hidden bg-kiosk-bg text-kiosk-ink">
      {/* Golden Ratio Left Panel (61.8% width): light triptych uniting nature and megalithic heritage. */}
      <div className="relative z-10 grid h-full w-[61.8%] grid-cols-[1.3fr_1fr] grid-rows-[1.35fr_1fr] gap-[clamp(0.45rem,0.75vw,0.9rem)] overflow-hidden rounded-r-[40px] p-[clamp(0.5rem,0.85vw,1rem)] shadow-[20px_0_40px_rgba(30,51,40,0.05)]">
        <div className={`row-span-2 ${PHOTO_FRAME}`}>
          <KioskImage
            src={HERO}
            alt="Kupu-kupu ekor walet hinggap di dedaunan kawasan situs"
            loading="eager"
            className="h-full w-full"
          />
        </div>

        <div className={PHOTO_FRAME}>
          <KioskImage
            src={PYRAMID}
            alt="Punden berundak utama Situs Cagar Budaya Taman Purbakala Pugungraharjo"
            loading="eager"
            className="h-full w-full"
          />
        </div>

        <div className={PHOTO_FRAME}>
          <KioskImage
            src={STONES}
            alt="Struktur Batu Mayat (Kandang Menjangan) di Taman Purbakala Pugung Raharjo"
            loading="eager"
            className="h-full w-full"
          />
        </div>
      </div>

      {/* Golden Ratio Right Panel (38.2% width): high-contrast typography sized for 1-2 m viewing. */}
      <div className="relative z-20 flex h-full w-[38.2%] flex-col justify-center px-[clamp(2rem,3.5vw,4.25rem)] py-8">
        <motion.div
          variants={stagger}
          initial="initial"
          animate="animate"
          className="flex flex-col items-start gap-[clamp(1.25rem,2.4vh,2.5rem)]"
        >
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-3 text-[1.15rem] font-bold tracking-wide text-[#c2410c]"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-kiosk-surface-tint text-kiosk-accent-teal shadow-inner">
              <Landmark className="h-6 w-6" strokeWidth={1.75} />
            </span>
            <span>Situs Cagar Budaya Taman Purbakala Pugungraharjo</span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="font-serif text-[clamp(3rem,4.3vw,4.5rem)] font-bold leading-[1.04] tracking-tight text-kiosk-ink"
          >
            {t(LIVING_HERITAGE_TITLE)}
          </motion.h1>

          <motion.div variants={fadeUp} className="w-full">
            <ClickableCard
              onClick={() => setInfoCard(LIVING_HERITAGE_INFO)}
              ariaLabel={t(LIVING_HERITAGE_INFO.title)}
              className="relative w-full border-l-2 border-kiosk-accent-amber/50 py-5 pl-6 pr-4 transition-transform hover:-translate-y-1"
            >
              <div className="flex items-start gap-4">
                <div className="flex min-w-0 flex-1 flex-col gap-3">
                  <p className="text-[clamp(1.2rem,1.45vw,1.6rem)] font-medium leading-relaxed text-kiosk-ink">
                    {t(LIVING_HERITAGE_INTRO)}
                  </p>
                  <p className="text-[1.05rem] italic leading-relaxed text-kiosk-ink-muted">
                    {secondary}
                  </p>
                </div>
                <InfoHotspot
                  onClick={() => setInfoCard(LIVING_HERITAGE_INFO)}
                  className="relative shrink-0"
                />
              </div>
            </ClickableCard>
          </motion.div>
        </motion.div>
      </div>

      <InfoModal open={infoCard !== null} onClose={() => setInfoCard(null)} card={infoCard} />
    </section>
  );
}
