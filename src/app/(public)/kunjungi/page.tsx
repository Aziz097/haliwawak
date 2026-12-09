import { Clock, Ticket, MapPin, ExternalLink } from 'lucide-react';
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
    <main id="main-content" tabIndex={-1} className="min-h-screen bg-brand-bg">
      {/* Hero Header */}
      <section className="bg-brand-ink text-white py-20 border-b border-brand-orange-950">
        <div className="page-container text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-orange-400">
            Panduan Wisata
          </p>
          <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">
            Kunjungan & Reservasi
          </h1>
          <p className="text-white/70 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            Rencanakan kunjungan Anda ke Situs Purbakala Pugung Raharjo. Nikmati perpaduan
            monumen megalitik dan keanekaragaman kupu-kupu alami di Lampung Timur.
          </p>
        </div>
      </section>

      {/* Ringkasan Operasional & Tiket */}
      <section className="py-12">
        <div className="page-container grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-brand-surface border border-brand-surface-tint rounded-2xl p-6 sm:p-8 shadow-sm">
            <Clock className="w-8 h-8 text-brand-orange-500 mb-3" />
            <h2 className="font-heading text-xl font-bold text-brand-ink mb-2">Jam Buka</h2>
            <p className="text-brand-ink-muted text-sm mb-1">Setiap Hari</p>
            <p className="text-brand-ink font-bold text-lg">08.00 &ndash; 16.00 WIB</p>
            <p className="text-xs text-brand-ink-muted/80 mt-2">
              Waktu terbaik amati kupu-kupu: 08.30 &ndash; 11.00 WIB.
            </p>
          </div>

          <div className="bg-brand-surface border border-brand-surface-tint rounded-2xl p-6 sm:p-8 shadow-sm">
            <Ticket className="w-8 h-8 text-brand-orange-500 mb-3" />
            <h2 className="font-heading text-xl font-bold text-brand-ink mb-2">Tiket Masuk</h2>
            <p className="text-brand-ink-muted text-sm mb-1">Semua Pengunjung</p>
            <p className="text-green-700 font-bold text-lg">Gratis</p>
            <p className="text-xs text-brand-ink-muted/80 mt-2">
              Pengunjung mengisi buku tamu di pos penjagaan.
            </p>
          </div>

          <div className="bg-brand-surface border border-brand-surface-tint rounded-2xl p-6 sm:p-8 shadow-sm">
            <MapPin className="w-8 h-8 text-brand-orange-500 mb-3" />
            <h2 className="font-heading text-xl font-bold text-brand-ink mb-2">Lokasi Situs</h2>
            <p className="text-brand-ink font-semibold text-sm leading-relaxed mb-1">
              Situs Cagar Budaya Peringkat Nasional Taman Purbakala Pugungraharjo
            </p>
            <p className="text-brand-ink-muted text-xs leading-relaxed">
              Jl. Taman Purbakala No.03, Desa Pugung Raharjo, Kecamatan Sekampung Udik, Kabupaten Lampung Timur, Provinsi Lampung, 34384.
            </p>
            <a
              href="https://maps.google.com/?q=Situs+Purbakala+Pugung+Raharjo"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 mt-3 text-xs font-bold text-brand-orange-600 hover:text-brand-orange-700 underline"
            >
              Google Maps <ExternalLink className="size-3.5" />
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
    </main>
  );
}
