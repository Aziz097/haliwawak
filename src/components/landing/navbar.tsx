import Link from 'next/link';
import Image from 'next/image';
import MobileNav from './mobile-nav';

const NAV_LINKS = [
  { label: 'Beranda', href: '/' },
  { label: 'Katalog Spesies', href: '/katalog' },
  { label: 'Artikel Edukasi', href: '/edukasi' },
  { label: 'Tentang Situs', href: '/tentang' },
  { label: 'Kunjungan & Reservasi', href: '/kunjungi' },
  { label: 'Help Desk & Kontak', href: '/kontak' },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-brand-orange-200 bg-brand-bg/95 backdrop-blur-sm">
      <nav className="page-container flex items-center justify-between gap-4 py-3.5">
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <Image
            src="/kupu2-logo-black.svg"
            alt="Eduwisata Polinator"
            width={38}
            height={38}
            className="object-contain"
          />
          <span className="font-heading text-lg sm:text-xl font-bold text-brand-ink">
            Eduwisata Polinator
          </span>
        </Link>

        <div className="hidden items-center gap-5 lg:gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-xs lg:text-sm font-semibold text-brand-ink-muted transition-colors hover:text-brand-orange-600"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/kunjungi#reservasi"
            className="rounded-xl bg-brand-orange-500 px-4 py-2 text-xs lg:text-sm font-bold text-white shadow-sm transition hover:bg-brand-orange-600"
          >
            Reservasi
          </Link>
        </div>
        <MobileNav links={NAV_LINKS} />
      </nav>
    </header>
  );
}
