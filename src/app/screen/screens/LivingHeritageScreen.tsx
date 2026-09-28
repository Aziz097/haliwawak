'use client';

/**
 * LivingHeritageScreen (/screen, "Batu & Sayap") - the opening story screen.
 *
 * One full-bleed photograph (the butterfly on site foliage) under a stone
 * gradient, with the title and bilingual intro set large on the left. The
 * standing stones and the stepped pyramid stay on screen as two framed photos
 * on the right: the screen's claim is that culture and nature are one thing
 * here, so both must be visible together. Tapping the text opens the same
 * info card as /kiosk.
 */

import { useState } from 'react';
import { motion } from 'framer-motion';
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

export default function LivingHeritageScreen() {
  const { lang, t } = useLang();
  const [infoCard, setInfoCard] = useState<InfoCard | null>(null);
  const secondary = lang === 'id' ? LIVING_HERITAGE_INTRO.en : LIVING_HERITAGE_INTRO.id;

  return (
    <section className="relative h-full w-full overflow-hidden bg-kiosk-bg text-kiosk-ink">
      <div className="absolute inset-0">
        <KioskImage
          src={HERO}
          alt="Kupu-kupu ekor walet hinggap di dedaunan kawasan situs"
          loading="eager"
          className="h-full w-full"
        />
      </div>
      <div
        className="absolute inset-0 bg-[linear-gradient(90deg,var(--stone-850)_0%,rgb(27_25_23/0.93)_36%,rgb(27_25_23/0.55)_56%,rgb(27_25_23/0)_78%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 grid h-full grid-cols-[minmax(0,46%)_1fr] items-center gap-[3vw] px-[4vw]">
        <motion.div
          variants={stagger}
          initial="initial"
          animate="animate"
          className="flex flex-col gap-7"
        >
          <motion.span variants={fadeUp} className="text-[1.25rem] font-bold text-[#fb923c]">
            Situs Purbakala Pugung Raharjo
          </motion.span>
          <motion.h1
            variants={fadeUp}
            className="text-[clamp(3.25rem,5vw,5.5rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-[#f3eee9]"
          >
            {t(LIVING_HERITAGE_TITLE)}
          </motion.h1>
          <motion.div variants={fadeUp}>
            <ClickableCard
              onClick={() => setInfoCard(LIVING_HERITAGE_INFO)}
              ariaLabel={t(LIVING_HERITAGE_INFO.title)}
              className="rounded-2xl p-2 -m-2"
            >
              <div className="flex items-start gap-5">
                <div className="flex min-w-0 flex-1 flex-col gap-3">
                  <p className="text-[clamp(1.4rem,1.6vw,1.85rem)] leading-relaxed text-[#ece5de]">
                    {t(LIVING_HERITAGE_INTRO)}
                  </p>
                  <p className="text-[1.15rem] italic leading-relaxed text-[#b3a79d]">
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

        <div className="flex h-full flex-col justify-end gap-4 pb-[4vh]">
          <div className="ml-auto flex gap-4">
            {[
              { src: STONES, alt: 'Susunan batu megalitik di kompleks situs' },
              { src: PYRAMID, alt: 'Punden berundak Situs Purbakala Pugung Raharjo' },
            ].map((p) => (
              <div
                key={p.src}
                className="h-[22vh] w-[16vw] overflow-hidden rounded-2xl ring-2 ring-[#f3eee9]/80 shadow-[0_18px_40px_rgba(0,0,0,0.45)]"
              >
                <KioskImage src={p.src} alt={p.alt} loading="eager" className="h-full w-full" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <InfoModal open={infoCard !== null} onClose={() => setInfoCard(null)} card={infoCard} />
    </section>
  );
}
