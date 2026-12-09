import Image from 'next/image';
import { MapPin } from 'lucide-react';
import type { Metadata } from 'next';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Tentang - Situs Cagar Budaya Taman Purbakala Pugungraharjo',
  description:
    'Media Informasi, Edukasi, dan Dokumentasi Cagar Budaya Situs Cagar Budaya Peringkat Nasional Taman Purbakala Pugungraharjo.',
};

const SITE_GALLERY = [
  {
    src: '/images/punden-kompleks.webp',
    alt: 'Struktur Punden Berundak di Taman Purbakala Pugung Raharjo',
    caption: 'Kompleks Punden Berundak Megalitik',
  },
  {
    src: '/images/punden-bunga.webp',
    alt: 'Punden berundak dikelilingi taman bunga habitat polinator',
    caption: 'Harmoni Punden & Habitat Polinator',
  },
  {
    src: '/images/papan-batu-mayat-1957.webp',
    alt: 'Papan informasi Batu Mayat (Kandang Menjangan) temuan tahun 1957',
    caption: 'Batu Mayat / Kandang Menjangan (Temuan 1957)',
  },
  {
    src: '/images/batu-megalitik.webp',
    alt: 'Tinggalan menhir dan batu megalitik di kawasan situs',
    caption: 'Tinggalan Menhir & Batu Megalitik',
  },
];

export default function TentangPage() {
  return (
    <main id="main-content" tabIndex={-1} className="min-h-screen bg-brand-bg">
      <section className="bg-brand-ink text-white py-20 border-b border-brand-orange-950">
        <div className="page-container text-center max-w-4xl">
          <MapPin className="w-11 h-11 text-brand-orange-300 mx-auto mb-5" />
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-orange-400">
            Media Informasi, Edukasi, dan Dokumentasi Cagar Budaya
          </p>
          <h1 className="font-heading text-3xl md:text-5xl font-bold leading-tight mb-4">
            Mengenal Warisan Sejarah Situs Cagar Budaya Peringkat Nasional Taman Purbakala
            Pugungraharjo
          </h1>
        </div>
      </section>

      <section className="py-16">
        <div className="page-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { v: '47+', l: 'Spesies Terdokumentasi' },
              { v: '33 Ha', l: 'Luas Kawasan' },
              { v: 'Sejak 1967', l: 'Cagar Budaya Nasional' },
            ].map((s) => (
              <div
                key={s.l}
                className="text-center bg-brand-surface border border-brand-surface-tint rounded-2xl p-8"
              >
                <p className="font-heading text-4xl font-bold text-brand-orange-500 mb-2">{s.v}</p>
                <p className="text-brand-ink-muted font-medium">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 border-t border-brand-surface-tint">
        <div className="page-container max-w-5xl">
          <div className="max-w-3xl mx-auto space-y-6 mb-14">
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-brand-ink">
              Media Informasi, Edukasi, dan Dokumentasi Cagar Budaya
            </h2>
            <p className="text-brand-ink-muted leading-relaxed text-base md:text-lg">
              Situs Cagar Budaya Peringkat Nasional Taman Purbakala Pugungraharjo merupakan salah
              satu warisan sejarah dan kepurbakalaan yang menyimpan jejak kehidupan manusia pada
              masa lampau. Berada di kawasan perbukitan dengan kondisi alam yang khas, situs ini
              menjadi bukti penting perkembangan tradisi megalitik serta pengaruh kebudayaan
              Hindu-Buddha di Indonesia.
            </p>
            <p className="text-brand-ink-muted leading-relaxed text-base md:text-lg">
              Beragam tinggalan arkeologis ditemukan di kawasan ini, mulai dari parit, punden
              berundak, arca, menhir, dolmen, lumpang batu, hingga prasasti abad XIV. Setiap
              peninggalan menyimpan nilai sejarah, budaya, dan pengetahuan yang mencerminkan
              kehidupan serta peradaban masyarakat pada masanya.
            </p>
            <p className="text-brand-ink-muted leading-relaxed text-base md:text-lg">
              Melalui website ini, kami menghadirkan informasi, dokumentasi, dan pengetahuan mengenai
              sejarah, tinggalan arkeologis, serta nilai penting Situs Cagar Budaya Taman
              Purbakala Pugungraharjo. Website ini diharapkan menjadi media edukasi dan publikasi
              untuk memperluas wawasan masyarakat sekaligus meningkatkan kepedulian terhadap
              pelindungan dan pelestarian warisan budaya.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {SITE_GALLERY.map((item) => (
              <figure
                key={item.src}
                className="overflow-hidden rounded-2xl border border-brand-surface-tint bg-white shadow-sm"
              >
                <div className="relative aspect-[4/3] w-full bg-brand-surface">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="px-5 py-3 text-sm font-medium text-brand-ink">
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-brand-orange-100/50 border-t border-brand-surface-tint">
        <div className="content-narrow">
          <h2 className="font-heading text-3xl font-bold text-brand-ink mb-6">
            Ekosistem Kupu-Kupu
          </h2>
          <p className="text-brand-ink-muted leading-relaxed mb-8">
            Penilaian ekologis kami menunjukkan bahwa Situs Megalitik Pugung Raharjo jauh lebih dari
            sekadar jendela ke masa lalu &mdash; ini adalah tempat perlindungan alam yang berkembang
            dan tangguh. Data yang dikumpulkan menggambarkan habitat yang sangat stabil dan seimbang
            di mana populasi kupu-kupu lokal berkembang dalam harmoni yang sempurna.
          </p>
          <p className="text-brand-ink-muted leading-relaxed italic text-sm">
            Our ecological assessment reveals that the Pugung Raharjo Megalithic Site is far more
            than a window into the past &mdash; it is a thriving, resilient sanctuary for nature.
          </p>
        </div>
      </section>
    </main>
  );
}
