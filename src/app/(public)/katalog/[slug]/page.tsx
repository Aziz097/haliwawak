export const revalidate = 300;

import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPublicSpeciesBySlug } from '@/lib/public-data';
import type { PublicSpeciesDetail } from '@/lib/public-data';
import SpeciesDetailClient from './species-detail-client';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const sp = (await getPublicSpeciesBySlug(slug)) as PublicSpeciesDetail | undefined;
  if (!sp || !sp.isPublished) {
    return { title: 'Spesies Tidak Ditemukan - Katalog Kupu-kupu' };
  }
  return {
    title: `${sp.commonName} (${sp.scientificName}) - Katalog Kupu-kupu`,
    description:
      sp.description?.slice(0, 160) ||
      `Profil spesies ${sp.commonName} (${sp.scientificName}) dari famili ${sp.family} di Situs Purbakala Pugung Raharjo.`,
  };
}

export default async function SpeciesDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const sp = (await getPublicSpeciesBySlug(slug)) as PublicSpeciesDetail | undefined;

  if (!sp || !sp.isPublished) notFound();

  return (
    <main id="main-content" tabIndex={-1} className="min-h-screen bg-brand-bg py-12">
      <div className="page-container">
        <SpeciesDetailClient species={sp} />
      </div>
    </main>
  );
}
