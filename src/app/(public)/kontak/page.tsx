import {
  HelpCircle,
  Phone,
  Mail,
  Building2,
  MapPin,
  Clock,
  MessageSquare,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Help Desk & Kontak Pengelola - Situs Pugung Raharjo',
  description:
    'Layanan Help Desk resmi kantor pengelola Situs Purbakala Pugung Raharjo dan Balai Pelestarian Kebudayaan (BPK) Wilayah VII. Kontak koordinasi, penelitian, dan aduan cagar budaya.',
};

export default function KontakPage() {
  return (
    <main className="min-h-screen bg-brand-bg">
      {/* Header Banner */}
      <section className="bg-brand-ink text-white py-20 border-b border-brand-orange-950">
        <div className="page-container text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-orange-400/30 bg-brand-orange-500/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-brand-orange-300 mb-4">
            <HelpCircle className="w-3.5 h-3.5" /> Layanan Bantuan & Kontak Kantor
          </span>
          <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">
            Help Desk & Kontak Resmi Pengelola
          </h1>
          <p className="text-white/70 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            Pusat layanan informasi resmi, bantuan teknis pengunjung, permohonan izin penelitian,
            dan koordinasi pelestarian cagar budaya bersama Balai Pelestarian Kebudayaan (BPK) Wilayah VII.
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
                  Mencari info jam buka, rute wisata, atau reservasi rombongan?
                </p>
                <p className="text-xs text-brand-ink-muted">
                  Halaman ini khusus untuk layanan Help Desk & administrasi kantor. Untuk tata cara berkunjung umum, silakan buka halaman Kunjungan.
                </p>
              </div>
            </div>
            <Link
              href="/kunjungi"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-brand-orange-500 px-4 py-2 text-xs font-bold text-white transition hover:bg-brand-orange-600"
            >
              Halaman Kunjungan <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Kontak Channels */}
      <section className="py-16">
        <div className="page-container max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {/* Saluran 1: WhatsApp Help Desk */}
            <div className="bg-white border border-brand-surface-tint rounded-2xl p-8 flex flex-col justify-between shadow-sm transition-shadow hover:shadow-md">
              <div>
                <div className="size-12 rounded-xl bg-green-50 text-green-600 flex items-center justify-center mb-6">
                  <MessageSquare className="size-6" />
                </div>
                <h3 className="font-heading text-xl font-bold text-brand-ink mb-2">
                  WhatsApp Help Desk
                </h3>
                <p className="text-sm text-brand-ink-muted leading-relaxed mb-4">
                  Terhubung langsung dengan tim respon cepat Help Desk kantor pengelola untuk pertanyaan kunjungan mendesak dan konfirmasi reservasi.
                </p>
              </div>
              <div>
                <p className="text-lg font-bold text-brand-ink mb-3">+62 812-7890-4321</p>
                <a
                  href="https://wa.me/6281278904321?text=Halo%20Help%20Desk%20Situs%20Pugung%20Raharjo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-green-700"
                >
                  Chat WhatsApp <ExternalLink className="size-3.5" />
                </a>
              </div>
            </div>

            {/* Saluran 2: Telepon Kantor */}
            <div className="bg-white border border-brand-surface-tint rounded-2xl p-8 flex flex-col justify-between shadow-sm transition-shadow hover:shadow-md">
              <div>
                <div className="size-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6">
                  <Phone className="size-6" />
                </div>
                <h3 className="font-heading text-xl font-bold text-brand-ink mb-2">
                  Telepon Kantor Balai
                </h3>
                <p className="text-sm text-brand-ink-muted leading-relaxed mb-4">
                  Saluran telepon resmi sekretariat Balai Pelestarian Kebudayaan (BPK) Wilayah VII pada jam operasional kantor kerja.
                </p>
              </div>
              <div>
                <p className="text-lg font-bold text-brand-ink mb-1">(0721) 701-234</p>
                <p className="text-xs text-brand-ink-muted mb-3">Senin &ndash; Jumat, 08.00 &ndash; 16.00 WIB</p>
                <a
                  href="tel:+62721701234"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-xs font-bold text-blue-700 transition hover:bg-blue-100"
                >
                  Panggil Kantor
                </a>
              </div>
            </div>

            {/* Saluran 3: Email Korespondensi */}
            <div className="bg-white border border-brand-surface-tint rounded-2xl p-8 flex flex-col justify-between shadow-sm transition-shadow hover:shadow-md">
              <div>
                <div className="size-12 rounded-xl bg-brand-orange-50 text-brand-orange-600 flex items-center justify-center mb-6">
                  <Mail className="size-6" />
                </div>
                <h3 className="font-heading text-xl font-bold text-brand-ink mb-2">
                  Surat &amp; Surel Resmi
                </h3>
                <p className="text-sm text-brand-ink-muted leading-relaxed mb-4">
                  Untuk surat resmi izin riset akademis, permohonan narasumber, atau kerja sama konservasi cagar budaya dan lingkungan.
                </p>
              </div>
              <div>
                <p className="text-xs sm:text-sm font-semibold text-brand-ink mb-3 break-all">
                  bpk.wilayah7@kemdikbud.go.id
                </p>
                <a
                  href="mailto:bpk.wilayah7@kemdikbud.go.id?subject=Permohonan%20Informasi%20Situs%20Pugung%20Raharjo"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-brand-orange-200 bg-brand-surface-tint/60 px-4 py-2.5 text-xs font-bold text-brand-orange-700 transition hover:bg-brand-surface-tint"
                >
                  Kirim Surel
                </a>
              </div>
            </div>
          </div>

          {/* Dual Physical & Administrative Locations */}
          <div className="rounded-2xl border border-brand-surface-tint bg-white p-8 sm:p-10 shadow-sm">
            <h2 className="font-heading text-2xl font-bold text-brand-ink mb-6 text-center sm:text-left">
              Alamat Kantor Pengelola &amp; Lokasi Fisik Situs
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Alamat 1: Kantor Balai BPK */}
              <div className="rounded-xl border border-brand-surface-tint bg-brand-bg p-6">
                <div className="flex items-center gap-2 text-brand-orange-700 font-bold text-sm mb-3">
                  <Building2 className="size-4" /> Kantor Pengelola Balai
                </div>
                <h4 className="font-heading font-bold text-brand-ink text-base mb-1">
                  Balai Pelestarian Kebudayaan (BPK) Wilayah VII
                </h4>
                <p className="text-xs text-brand-ink-muted font-medium mb-3">
                  Unit Pelaksana Teknis Kementerian Kebudayaan RI (Wilayah Kerja Bengkulu &amp; Lampung)
                </p>
                <div className="space-y-2 text-xs sm:text-sm text-brand-ink-muted leading-relaxed">
                  <p>
                    <span className="font-semibold text-brand-ink">Kantor Kerja Lampung:</span><br />
                    Jl. Zainal Abidin Pagaralam No. 36, Gedong Meneng, Kec. Kedaton, Kota Bandar Lampung, Provinsi Lampung 35145.
                  </p>
                  <p className="text-xs text-brand-ink-muted/80 pt-2 border-t border-brand-surface-tint">
                    Melayani: Koordinasi perizinan riset, pemugaran cagar budaya, tata kelola aset negara, dan pengaduan perlindungan situs.
                  </p>
                </div>
              </div>

              {/* Alamat 2: Lokasi Fisik Lapangan */}
              <div className="rounded-xl border border-brand-surface-tint bg-brand-bg p-6">
                <div className="flex items-center gap-2 text-brand-orange-700 font-bold text-sm mb-3">
                  <MapPin className="size-4" /> Alamat Fisik Situs Lapangan
                </div>
                <h4 className="font-heading font-bold text-brand-ink text-base mb-1">
                  Situs Purbakala Megalitik Pugung Raharjo
                </h4>
                <p className="text-xs text-brand-ink-muted font-medium mb-3">
                  Kawasan Cagar Budaya &amp; Eduwisata Polinator 33 Hektar
                </p>
                <div className="space-y-2 text-xs sm:text-sm text-brand-ink-muted leading-relaxed">
                  <p>
                    <span className="font-semibold text-brand-ink">Alamat Pos Situs:</span><br />
                    Jalan Taman Purbakala No. 03, Desa Pugung Raharjo, Kec. Sekampung Udik, Kab. Lampung Timur, Provinsi Lampung 34371.
                  </p>
                  <p className="text-xs text-brand-ink-muted/80 pt-2 border-t border-brand-surface-tint">
                    Fasilitas di Lokasi: Pos Jaga Pendaftaran Tamu, Gedung Koleksi Artefak, Punden Berundak, Kolam Megalitik, dan Smart Digital Kiosk.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
