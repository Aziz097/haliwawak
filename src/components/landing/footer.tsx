import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Phone, Mail, Building2 } from 'lucide-react';

const NAV_ITEMS = [
  ['Katalog Spesies', '/katalog'],
  ['Artikel Edukasi', '/edukasi'],
  ['Tentang Situs', '/tentang'],
  ['Cara Berkunjung & Reservasi', '/kunjungi'],
  ['Help Desk & Kontak Balai', '/kontak'],
];

export default function Footer() {
  return (
    <footer className="bg-brand-ink px-4 py-16 text-white/70 border-t border-brand-orange-950">
      <div className="page-container">
        <div className="mb-12 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Kolom 1: Profil */}
          <div>
            <div className="mb-4 flex items-center gap-3">
              <Image
                src="/kupu-logo-white.svg"
                alt="Logo Eduwisata Polinator"
                width={40}
                height={40}
                className="opacity-90"
              />
              <span className="font-heading text-lg font-bold tracking-wide text-white">
                Eduwisata Polinator
              </span>
            </div>
            <p className="text-sm leading-relaxed text-white/70 mb-4">
              Pusat Informasi & Edukasi Digital Keanekaragaman Hayati Situs Purbakala Pugung Raharjo.
            </p>
            <p className="text-xs text-brand-orange-300/80 leading-relaxed">
              Cagar Budaya Peringkat Nasional (Kepmen No. 062/M/1993, penetapan 1967).
            </p>
          </div>

          {/* Kolom 2: Navigasi */}
          <div>
            <p className="mb-4 font-heading text-sm font-bold uppercase tracking-wider text-white">
              Navigasi Halaman
            </p>
            <div className="flex flex-col gap-2.5 text-sm">
              {NAV_ITEMS.map(([label, href]) => (
                <Link
                  key={href}
                  href={href}
                  className="flex items-center gap-2 transition-colors hover:text-brand-orange-300"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-accent-amber shrink-0" />
                  <span>{label}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Kolom 3: Alamat Fisik Situs */}
          <div>
            <p className="mb-4 font-heading text-sm font-bold uppercase tracking-wider text-white flex items-center gap-2">
              <MapPin className="w-4 h-4 text-brand-accent-amber" /> Lokasi Fisik Situs
            </p>
            <div className="space-y-3 text-sm text-white/80">
              <p className="leading-relaxed">
                <span className="font-semibold text-white block">Situs Purbakala Pugung Raharjo</span>
                Jalan Taman Purbakala No. 03, Desa Pugung Raharjo, Kec. Sekampung Udik, Kab. Lampung Timur, Provinsi Lampung 34371
              </p>
              <div className="pt-1">
                <span className="inline-block rounded-md bg-white/10 px-2.5 py-1 text-xs text-brand-orange-200">
                  Buka: 08.00 &ndash; 16.00 WIB (Gratis)
                </span>
              </div>
            </div>
          </div>

          {/* Kolom 4: Kantor Balai & Help Desk */}
          <div>
            <p className="mb-4 font-heading text-sm font-bold uppercase tracking-wider text-white flex items-center gap-2">
              <Building2 className="w-4 h-4 text-brand-accent-amber" /> Kantor Pengelola Balai
            </p>
            <div className="space-y-3 text-sm text-white/80">
              <p className="leading-relaxed">
                <span className="font-semibold text-white block">Balai Pelestarian Kebudayaan Wilayah VII</span>
                Kantor Kerja Lampung: Jl. Zainal Abidin Pagaralam No. 36, Kec. Kedaton, Kota Bandar Lampung 35145
              </p>
              <div className="space-y-1.5 pt-1 text-xs">
                <p className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-brand-accent-amber shrink-0" />
                  <span>Help Desk: +62 812-7890-4321 / (0721) 701-234</span>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-brand-accent-amber shrink-0" />
                  <span>bpk.wilayah7@kemdikbud.go.id</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs sm:text-sm md:flex-row">
          <p>&copy; 2026 Eduwisata Polinator Situs Pugung Raharjo. All rights reserved.</p>
          <p className="text-white/60 text-center md:text-right">
            Kerja sama Pengabdian Masyarakat <span className="font-medium text-white">Institut Teknologi Sumatera (ITERA)</span>,
            Kemdiktisaintek RI, dan <span className="font-medium text-white">Balai Pelestarian Kebudayaan (BPK) Wilayah VII</span>.
          </p>
        </div>
      </div>
    </footer>
  );
}
