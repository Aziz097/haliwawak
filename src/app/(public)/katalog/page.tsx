export const revalidate = 300;

import { getPublicSpecies } from '@/lib/public-data';
import CatalogClient from './catalog-client';

export default async function KatalogPage() {
  const allSpecies = await getPublicSpecies();

  return (
    <main id="main-content" tabIndex={-1} className="min-h-screen bg-brand-bg">
      <div className="page-container py-12">
        <div className="mb-10">
          <p className="section-kicker mb-2">Ensiklopedia Spesies</p>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-brand-ink">
            Katalog Kupu-kupu
          </h1>
          <p className="text-brand-ink-muted mt-3 max-w-xl">
            Seluruh spesies Lepidoptera yang terdokumentasi di Situs Purbakala Pugung Raharjo.
          </p>
        </div>
        <CatalogClient species={allSpecies} />
      </div>
    </main>
  );
}
