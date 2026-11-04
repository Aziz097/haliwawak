import { Clock, Ticket, MapPin, Compass, ShieldCheck } from 'lucide-react';
import type { Metadata } from 'next';
import ReservationForm from '@/components/shared/reservation-form';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Kunjungan & Reservasi - Situs Purbakala Pugung Raharjo',
  description:
    'Panduan lengkap cara berkunjung, jam operasional, tiket masuk, lokasi fisik situs, dan formulir reservasi kunjungan kelompok/edukasi di Situs Pugung Raharjo.',
};

export default function KunjungiPage() {
  return (
    <main className="min-h-screen bg-brand-bg">
      {/* Hero Header */}
      <section className="bg-brand-ink text-white py-20 border-b border-brand-orange-950">
        <div className="page-container text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-orange-400/30 bg-brand-orange-500/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-brand-orange-300 mb-4">
            <Compass className="w-3.5 h-3.5" /> Panduan Pengunjung & Wisatawan
          </span>
          <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">
            Informasi Kunjungan & Reservasi
          </h1>
          <p className="text-white/70 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            Rencanakan perjalanan edukatif Anda ke Situs Purbakala Pugung Raharjo. Nikmati perpaduan
            monumen megalitikum prasejarah dan keanekaragaman kupu-kupu alami di Lampung Timur.
          </p>
        </div>
      </section>

      {/* Ringkasan Operasional & Tiket */}
      <section className="py-12">
        <div className="page-container grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-brand-surface border border-brand-surface-tint rounded-2xl p-6 sm:p-8 shadow-sm">
            <Clock className="w-8 h-8 text-brand-orange-500 mb-3" />
            <h2 className="font-heading text-xl font-bold text-brand-ink mb-2">Jam Buka Situs</h2>
            <p className="text-brand-ink-muted text-sm mb-1">Setiap Hari (Senin &mdash; Minggu)</p>
            <p className="text-brand-ink font-bold text-lg">08.00 &mdash; 16.00 WIB</p>
            <p className="text-xs text-brand-ink-muted/80 mt-2">
              Waktu terbaik mengamati kupu-kupu: pukul 08.30 &ndash; 11.00 WIB.
            </p>
          </div>

          <div className="bg-brand-surface border border-brand-surface-tint rounded-2xl p-6 sm:p-8 shadow-sm">
            <Ticket className="w-8 h-8 text-brand-orange-500 mb-3" />
            <h2 className="font-heading text-xl font-bold text-brand-ink mb-2">Tiket Masuk</h2>
            <p className="text-brand-ink-muted text-sm mb-1">Semua Kategori Wisatawan</p>
            <p className="text-green-700 font-bold text-lg">Gratis (Tanpa Biaya)</p>
            <p className="text-xs text-brand-ink-muted/80 mt-2">
              Pengunjung hanya diminta mengisi buku registrasi tamu di pos jaga situs.
            </p>
          </div>

          <div className="bg-brand-surface border border-brand-surface-tint rounded-2xl p-6 sm:p-8 shadow-sm">
            <MapPin className="w-8 h-8 text-brand-orange-500 mb-3" />
            <h2 className="font-heading text-xl font-bold text-brand-ink mb-2">Lokasi Fisik Situs</h2>
            <p className="text-brand-ink font-semibold text-sm leading-relaxed mb-1">
              Jl. Taman Purbakala No. 03, Pugung Raharjo
            </p>
            <p className="text-brand-ink-muted text-xs leading-relaxed">
              Kec. Sekampung Udik, Kab. Lampung Timur, Lampung 34371.
            </p>
            <a
              href="https://maps.google.com/?q=Situs+Purbakala+Pugung+Raharjo"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-3 text-xs font-bold text-brand-orange-600 hover:text-brand-orange-700 underline"
            >
              Buka di Google Maps &rarr;
            </a>
          </div>
        </div>
      </section>

      {/* Formulir Reservasi Kunjungan */}
      <section id="reservasi" className="py-12 bg-brand-orange-100/40 border-t border-brand-surface-tint scroll-mt-20">
        <div className="page-container max-w-4xl">
          <ReservationForm />
        </div>
      </section>

      {/* Tata Tertib Cagar Budaya */}
      <section className="py-16 border-t border-brand-surface-tint">
        <div className="content-narrow">
          <div className="flex items-center gap-2 text-brand-orange-600 font-semibold text-sm mb-2">
            <ShieldCheck className="w-4 h-4" /> Etika & Tata Tertib Cagar Budaya
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-brand-ink mb-6">
            Panduan Menjaga Kelestarian Cagar Budaya & Polinator
          </h2>

          <div className="space-y-4 text-sm sm:text-base text-brand-ink-muted">
            <div className="flex items-start gap-3 rounded-xl bg-white p-4 border border-brand-surface-tint">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-orange-500 text-xs font-bold text-white">
                1
              </span>
              <div>
                <p className="font-semibold text-brand-ink">Jangan Memetik Tanaman & Merusak Vegetasi</p>
                <p className="text-xs sm:text-sm text-brand-ink-muted mt-0.5">
                  Tanaman liar di sekitar situs merupakan inang pakan ulat dan nektar kupu-kupu yang vital bagi kelangsungan siklus hidup polinator.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-xl bg-white p-4 border border-brand-surface-tint">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-orange-500 text-xs font-bold text-white">
                2
              </span>
              <div>
                <p className="font-semibold text-brand-ink">Jaga Kemurnian Air Kolam Megalitik</p>
                <p className="text-xs sm:text-sm text-brand-ink-muted mt-0.5">
                  Dilarang membuang sampah, sabun, atau bahan kimia ke dalam kolam purba. Kolam ini adalah tempat <em>puddling</em> alami kupu-kupu.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-xl bg-white p-4 border border-brand-surface-tint">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-orange-500 text-xs font-bold text-white">
                3
              </span>
              <div>
                <p className="font-semibold text-brand-ink">Amati, Foto, Jangan Menangkap Kupu-kupu</p>
                <p className="text-xs sm:text-sm text-brand-ink-muted mt-0.5">
                  Nikmati keindahan serangga penyerbuk melalui foto ponsel. Beberapa spesies kupu-kupu di kawasan dilindungi oleh regulasi konservasi.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-xl bg-white p-4 border border-brand-surface-tint">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-orange-500 text-xs font-bold text-white">
                4
              </span>
              <div>
                <p className="font-semibold text-brand-ink">Gunakan Smart Digital Kiosk di Lokasi</p>
                <p className="text-xs sm:text-sm text-brand-ink-muted mt-0.5">
                  Manfaatkan layar sentuh interaktif di dekat pos pengunjung untuk mempelajari anatomi, spesies, dan peta sebaran situs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
