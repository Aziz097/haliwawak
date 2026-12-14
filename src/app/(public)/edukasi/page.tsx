export const revalidate = 300;

import type { Metadata } from 'next';
import { getPublicArticles } from '@/lib/public-data';
import EdukasiClient from './edukasi-client';

export const metadata: Metadata = {
  title: 'Artikel Edukasi - Eduwisata Polinator Pugung Raharjo',
  description:
    'Kumpulan artikel edukasi tentang ekologi kupu-kupu, peran polinator bagi ketahanan pangan, konservasi, dan sejarah Situs Purbakala Pugung Raharjo.',
};

export default async function EdukasiPage() {
  const allArticles = await getPublicArticles();

  return (
    <main id="main-content" tabIndex={-1} className="min-h-screen bg-brand-bg">
      <div className="page-container py-12">
        <div className="mb-10">
          <p className="section-kicker mb-2">Konten Edukasi</p>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-brand-ink">
            Artikel Edukasi
          </h1>
          <p className="text-brand-ink-muted mt-3 max-w-xl">
            Pelajari lebih lanjut tentang peran kupu-kupu sebagai polinator dan ekosistem Situs
            Purbakala Pugung Raharjo.
          </p>
        </div>
        <EdukasiClient articles={allArticles} />
      </div>
    </main>
  );
}
