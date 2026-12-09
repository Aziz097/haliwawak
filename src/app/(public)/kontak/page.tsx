import {
  Mail,
  Building2,
  MapPin,
  Clock,
  ArrowRight,
} from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Help Desk & Kontak Pengelola - Situs Pugung Raharjo',
  description:
    'Layanan Help Desk resmi kantor pengelola Situs Cagar Budaya Peringkat Nasional Taman Purbakala Pugungraharjo dan Balai Pelestarian Kebudayaan Lampung. Kontak koordinasi, penelitian, dan perizinan cagar budaya.',
};

export default function KontakPage() {
  return (
    <main id="main-content" tabIndex={-1} className="min-h-screen bg-brand-bg">
      {/* Header Banner */}
      <section className="bg-brand-ink text-white py-20 border-b border-brand-orange-950">
        <div className="page-container text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-orange-400">
            Help Desk
          </p>
          <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">
            Help Desk & Kontak
          </h1>
          <p className="text-white/70 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            Layanan informasi kedinasan, perizinan penelitian, dan koordinasi pelestarian cagar budaya
            bersama Balai Pelestarian Kebudayaan Lampung.
          </p>
        </div>
      </section>

      {/* Distinction Card: Kunjungan vs Help Desk */}
      <section className="py-8 bg-brand-orange-50 border-b border-brand-surface-tint">
        <div className="page-container max-w-4xl">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-xl border border-brand-orange-200 bg-white p-4 sm:p-5 shadow-xs">
            <div className="flex items-start gap-3">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-orange-100 text-brand-orange-600">
                <Clock className="size-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-brand-ink">
                  Mencari info tiket wisata atau reservasi?
                </p>
                <p className="text-xs text-brand-ink-muted">
                  Halaman ini untuk administrasi kantor. Untuk tata cara berkunjung, buka panduan kunjungan.
                </p>
              </div>
            </div>
            <Link
              href="/kunjungi"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-brand-orange-500 px-4 py-2 text-xs font-bold text-white transition hover:bg-brand-orange-600"
            >
              Info Kunjungan <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Kontak Channels */}
      <section className="py-16">
        <div className="page-container max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {/* Saluran 1: Email Resmi */}
            <div className="bg-white border border-brand-surface-tint rounded-2xl p-8 flex flex-col justify-between shadow-sm transition-shadow hover:shadow-md">
              <div>
                <div className="size-12 rounded-xl bg-brand-orange-50 text-brand-orange-600 flex items-center justify-center mb-6">
                  <Mail className="size-6" />
                </div>
                <h3 className="font-heading text-xl font-bold text-brand-ink mb-2">
                  Email Resmi
                </h3>
                <p className="text-sm text-brand-ink-muted leading-relaxed mb-4">
                  Korespondensi resmi terkait perizinan penelitian, kunjungan edukasi, dan layanan informasi cagar budaya.
                </p>
                <p className="text-sm font-semibold text-brand-ink break-all mb-1">
                  bpkebudayaanlampung@kemenbud.go.id
                </p>
                <p className="text-xs text-brand-ink-muted">
                  Hari Kerja (08.00 - 16.00 WIB)
                </p>
              </div>
              <a
                href="mailto:bpkebudayaanlampung@kemenbud.go.id"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-brand-orange-500 px-5 py-3 text-sm font-bold text-white transition hover:bg-brand-orange-600"
              >
                Kirim Email <ArrowRight className="size-4" />
              </a>
            </div>

            {/* Saluran 2: Kantor Pengelola */}
            <div className="bg-white border border-brand-surface-tint rounded-2xl p-8 flex flex-col justify-between shadow-sm transition-shadow hover:shadow-md">
              <div>
                <div className="size-12 rounded-xl bg-brand-orange-50 text-brand-orange-600 flex items-center justify-center mb-6">
                  <Building2 className="size-6" />
                </div>
                <h3 className="font-heading text-xl font-bold text-brand-ink mb-2">
                  Kantor Pengelola
                </h3>
                <p className="text-sm text-brand-ink-muted leading-relaxed mb-4">
                  Pusat administrasi, surat kedinasan, legalitas cagar budaya, dan kerja sama penelitian.
                </p>
                <div className="text-xs text-brand-ink-muted space-y-1">
                  <p className="font-semibold text-brand-ink">Balai Pelestarian Kebudayaan Lampung</p>
                  <p>Jl. Zainal Abidin Pagaralam No. 36, Gedong Meneng/Kedaton, Kota Bandar Lampung, Lampung 35147</p>
                </div>
              </div>
              <a
                href="https://maps.google.com/?q=Jl.+Zainal+Abidin+Pagaralam+No.+36+Gedong+Meneng+Bandar+Lampung"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl border border-brand-orange-300 bg-brand-bg px-5 py-3 text-sm font-bold text-brand-orange-700 transition hover:bg-brand-surface-tint"
              >
                Peta Lokasi <ArrowRight className="size-4" />
              </a>
            </div>

            {/* Saluran 3: Lokasi Situs */}
            <div className="bg-white border border-brand-surface-tint rounded-2xl p-8 flex flex-col justify-between shadow-sm transition-shadow hover:shadow-md">
              <div>
                <div className="size-12 rounded-xl bg-brand-orange-50 text-brand-orange-600 flex items-center justify-center mb-6">
                  <MapPin className="size-6" />
                </div>
                <h3 className="font-heading text-xl font-bold text-brand-ink mb-2">
                  Lokasi Situs
                </h3>
                <p className="text-sm text-brand-ink-muted leading-relaxed mb-4">
                  Pos jaga dan anjungan Kiosk informasi di kompleks cagar budaya.
                </p>
                <div className="text-xs text-brand-ink-muted space-y-1">
                  <p className="font-semibold text-brand-ink">
                    Situs Cagar Budaya Peringkat Nasional Taman Purbakala Pugungraharjo
                  </p>
                  <p>
                    Jl. Taman Purbakala No.03, Desa Pugung Raharjo, Kecamatan Sekampung Udik, Kabupaten Lampung Timur, Provinsi Lampung, 34384
                  </p>
                  <p className="text-brand-orange-700 font-semibold">Buka Setiap Hari (08.00 - 16.00 WIB)</p>
                </div>
              </div>
              <Link
                href="/kunjungi"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl border border-brand-orange-300 bg-brand-bg px-5 py-3 text-sm font-bold text-brand-orange-700 transition hover:bg-brand-surface-tint"
              >
                Petunjuk Rute <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
