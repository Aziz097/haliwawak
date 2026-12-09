import Link from 'next/link';
import Image from 'next/image';

const NAV_ITEMS = [
  ['Katalog', '/katalog'],
  ['Edukasi', '/edukasi'],
  ['Tentang', '/tentang'],
  ['Kunjungan', '/kunjungi'],
  ['Kontak', '/kontak'],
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
                loading="lazy"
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
          <nav aria-label="Footer">
            <p className="mb-4 font-heading text-sm font-bold uppercase tracking-wider text-white">
              Menu
            </p>
            <ul className="flex flex-col gap-2.5 text-sm">
              {NAV_ITEMS.map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="flex items-center gap-2 transition-colors hover:text-brand-orange-300"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-brand-accent-amber shrink-0"
                    />
                    <span>{label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Kolom 3: Alamat Fisik Situs */}
          <div>
            <p className="mb-4 font-heading text-sm font-bold uppercase tracking-wider text-white">
              Lokasi Situs
            </p>
            <div className="text-sm leading-relaxed flex flex-col gap-2">
              <p className="font-semibold text-white">
                Situs Cagar Budaya Peringkat Nasional Taman Purbakala Pugungraharjo
              </p>
              <p>
                Jl. Taman Purbakala No.03, Desa Pugung Raharjo, Kecamatan Sekampung Udik, Kabupaten Lampung Timur, Provinsi Lampung, 34384
              </p>
              <p className="text-xs text-brand-orange-300/80">Jam Buka: Setiap Hari (08.00 - 16.00 WIB)</p>
            </div>
          </div>

          {/* Kolom 4: Kantor Balai BPK */}
          <div>
            <p className="mb-4 font-heading text-sm font-bold uppercase tracking-wider text-white">
              Kantor Pengelola
            </p>
            <div className="text-sm leading-relaxed flex flex-col gap-2">
              <p className="font-semibold text-white">Balai Pelestarian Kebudayaan Lampung</p>
              <p>Jl. Zainal Abidin Pagaralam No. 36, Gedong Meneng/Kedaton, Kota Bandar Lampung, Lampung 35147</p>
              <p className="text-xs text-brand-orange-300/80">Help Desk & Administrasi Kedinasan</p>
            </div>
          </div>
        </div>

        <div className="border-t border-brand-orange-950/80 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>© {new Date().getFullYear()} Eduwisata Polinator Pugung Raharjo. All rights reserved.</p>
          <p>Kolaborasi Balai Pelestarian Kebudayaan Lampung & Tim Pengabdian Masyarakat ITERA</p>
        </div>
      </div>
    </footer>
  );
}
