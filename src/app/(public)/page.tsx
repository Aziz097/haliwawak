export const revalidate = 300;

import type { Metadata } from 'next';
import { getPublicArticles, getPublicSpecies } from '@/lib/public-data';

export const metadata: Metadata = {
  title: 'Beranda - Eduwisata Polinator Situs Purbakala Pugung Raharjo',
  description:
    'Pusat informasi dan edukasi keanekaragaman kupu-kupu polinator serta warisan megalitik di Taman Purbakala Pugung Raharjo, Lampung Timur.',
};
import Hero from '@/components/landing/hero';
import InfoBar from '@/components/landing/info-bar';
import SiteProfileSection from '@/components/landing/site-profile-section';
import ExploreThemes from '@/components/landing/explore-themes';
import FeaturedSpecies from '@/components/landing/featured-species';
import PollinatorSection from '@/components/landing/pollinator-section';
import LatestArticles from '@/components/landing/latest-articles';
import VisitCta from '@/components/landing/visit-cta';

export default async function HomePage() {
  const [activeArticles, allSpecies] = await Promise.all([getPublicArticles(), getPublicSpecies()]);

  // Curated in the CMS via `featuredOnHome`; until an editor flags any, fall
  // back to the first few in `homeOrder` so the section is never empty.
  const flagged = allSpecies.filter((s) => s.featuredOnHome);
  const featuredSpecies = flagged.length > 0 ? flagged : allSpecies.slice(0, 4);

  return (
    <main id="main-content" tabIndex={-1}>
      <Hero />
      <InfoBar />
      <SiteProfileSection />
      <ExploreThemes />
      <FeaturedSpecies species={allSpecies} featuredSpecies={featuredSpecies} />
      <PollinatorSection />
      <LatestArticles articles={activeArticles} />
      <VisitCta />
    </main>
  );
}
