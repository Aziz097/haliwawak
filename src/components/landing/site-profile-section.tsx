import Link from 'next/link';
import { Landmark, Sparkles, ArrowRight, BookOpen, MapPin, ShieldCheck } from 'lucide-react';

export default function SiteProfileSection() {
  return (
    <section className="relative overflow-hidden bg-white py-20 border-y border-brand-surface-tint">
      <div className="page-container">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center mb-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-orange-500/20 bg-brand-orange-50 px-4 py-1 text-xs font-bold uppercase tracking-widest text-brand-orange-600">
            <Landmark className="w-3.5 h-3.5" /> Warisan Megalitik & Kawasan Konservasi
          </span>
          <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-brand-ink sm:text-4xl lg:text-5xl">
            Sejarah & Profil Situs Purbakala Pugung Raharjo
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-brand-ink-muted">
            Ditemukan kembali pada tahun 1957 dan ditetapkan sebagai Cagar Budaya Nasional sejak 1967,
            Situs Pugung Raharjo membentang seluas 33 hektar di Lampung Timur sebagai perpaduan langka
            antara punden berundak prasejarah, mata air purbakala, dan ekosistem kupu-kupu alami.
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
                Warisan Budaya Megalitik & Klasik
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-brand-ink-muted">
                Memiliki punden berundak, batu kandang, menhir, dolmen, serta peninggalan periode Hindu-Buddha
                hingga Islam. Struktur tanah dan batu purbakala tetap terjaga sebagai saksi kecerdasan peradaban leluhur.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-brand-surface-tint/60 text-xs text-brand-ink-muted/80">
              <span className="font-semibold text-brand-orange-700">Periode:</span> Abad ke-12 s.d. Abad ke-16 Masehi
            </div>
          </div>

          {/* Card 2 */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-brand-surface-tint bg-brand-bg p-8 transition-shadow hover:shadow-lg">
            <div>
              <div className="mb-6 flex size-12 items-center justify-center rounded-xl bg-brand-orange-500/10 text-brand-orange-600">
                <Sparkles className="size-6" />
              </div>
              <h3 className="font-heading text-xl font-bold text-brand-ink">
                Kolam Megalitik & Sanctuary Polinator
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-brand-ink-muted">
                Mata air alami kolam purba menyediakan mineral esensial untuk proses <em>puddling</em> kupu-kupu jantan.
                Kupu-kupu menjadi bioindikator kemurnian air sekaligus penyerbuk tanaman pertanian warga sekitar.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-brand-surface-tint/60 text-xs text-brand-ink-muted/80">
              <span className="font-semibold text-brand-orange-700">Biodiversitas:</span> 47+ Spesies Kupu-kupu (Lepidoptera)
            </div>
          </div>

          {/* Card 3 */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-brand-surface-tint bg-brand-bg p-8 transition-shadow hover:shadow-lg">
            <div>
              <div className="mb-6 flex size-12 items-center justify-center rounded-xl bg-brand-orange-500/10 text-brand-orange-600">
                <ShieldCheck className="size-6" />
              </div>
              <h3 className="font-heading text-xl font-bold text-brand-ink">
                Tata Kelola & Konservasi Berkelanjutan
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-brand-ink-muted">
                Dikelola di bawah naungan Balai Pelestarian Kebudayaan (BPK) Wilayah VII bersama masyarakat setempat,
                didukung riset biodiversitas dan digitalisasi dari Institut Teknologi Sumatera (ITERA).
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-brand-surface-tint/60 text-xs text-brand-ink-muted/80">
              <span className="font-semibold text-brand-orange-700">Status:</span> Cagar Budaya Peringkat Nasional
            </div>
          </div>
        </div>

        {/* Callout Strip: Dual Location Summary & Link */}
        <div className="mt-12 flex flex-col items-center justify-between gap-6 rounded-2xl bg-brand-ink p-8 text-white sm:flex-row">
          <div className="flex items-start gap-4">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-orange-500 text-white">
              <MapPin className="size-5" />
            </div>
            <div>
              <h4 className="font-heading text-lg font-bold">Kunjungi Langsung Situs Purbakala</h4>
              <p className="text-sm text-white/70">
                Jl. Taman Purbakala No. 03, Pugung Raharjo, Kec. Sekampung Udik, Lampung Timur. Buka setiap hari, Tiket Masuk Gratis.
              </p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <Link
              href="/tentang"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-brand-ink transition hover:bg-brand-surface-tint"
            >
              <BookOpen className="w-4 h-4 text-brand-orange-600" /> Profil Lengkap
            </Link>
            <Link
              href="/kunjungi#reservasi"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-orange-500 px-5 py-3 text-sm font-bold text-white transition hover:bg-brand-orange-600"
            >
              Reservasi <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
