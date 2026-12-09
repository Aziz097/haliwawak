import { Landmark, Sparkles, ShieldCheck } from 'lucide-react';

export default function SiteProfileSection() {
  return (
    <section className="relative overflow-hidden bg-white py-20 border-y border-brand-surface-tint">
      <div className="page-container">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center mb-16">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-orange-500">
            Cagar Budaya
          </p>
          <h2 className="font-heading text-3xl font-bold tracking-tight text-brand-ink sm:text-4xl lg:text-5xl">
            Profil Situs Pugung Raharjo
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-brand-ink-muted">
            Kawasan cagar budaya 33 hektar di Lampung Timur yang memadukan punden berundak prasejarah,
            mata air purba, dan ekosistem alami kupu-kupu.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Card 1 */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-brand-surface-tint bg-brand-bg p-8 transition-shadow hover:shadow-lg">
            <div>
              <div className="mb-6 flex size-12 items-center justify-center rounded-xl bg-brand-orange-500/10 text-brand-orange-600">
                <Landmark className="size-6" />
              </div>
              <h3 className="font-heading text-xl font-bold text-brand-ink">
                Peninggalan Megalitik
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-brand-ink-muted">
                Memiliki punden berundak, batu kandang, menhir, dan dolmen yang terawat sejak masa prasejarah,
                klasik, hingga Islam.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-brand-surface-tint/60 text-xs text-brand-ink-muted/80">
              <span className="font-semibold text-brand-orange-700">Periode:</span> Abad ke-12 s.d. 16 Masehi
            </div>
          </div>

          {/* Card 2 */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-brand-surface-tint bg-brand-bg p-8 transition-shadow hover:shadow-lg">
            <div>
              <div className="mb-6 flex size-12 items-center justify-center rounded-xl bg-brand-orange-500/10 text-brand-orange-600">
                <Sparkles className="size-6" />
              </div>
              <h3 className="font-heading text-xl font-bold text-brand-ink">
                Mata Air & Polinator
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-brand-ink-muted">
                Kolam purba menyediakan mineral alami bagi kupu-kupu yang berperan vital menjaga ketahanan
                pangan tanaman warga sekitar.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-brand-surface-tint/60 text-xs text-brand-ink-muted/80">
              <span className="font-semibold text-brand-orange-700">Koleksi:</span> 47+ Spesies Kupu-kupu
            </div>
          </div>

          {/* Card 3 */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-brand-surface-tint bg-brand-bg p-8 transition-shadow hover:shadow-lg">
            <div>
              <div className="mb-6 flex size-12 items-center justify-center rounded-xl bg-brand-orange-500/10 text-brand-orange-600">
                <ShieldCheck className="size-6" />
              </div>
              <h3 className="font-heading text-xl font-bold text-brand-ink">
                Konservasi Berkelanjutan
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-brand-ink-muted">
                Dikelola oleh Balai Pelestarian Kebudayaan Lampung bersama masyarakat dan didukung
                digitalisasi riset biodiversitas dari ITERA.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-brand-surface-tint/60 text-xs text-brand-ink-muted/80">
              <span className="font-semibold text-brand-orange-700">Status:</span> Cagar Budaya Nasional
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
