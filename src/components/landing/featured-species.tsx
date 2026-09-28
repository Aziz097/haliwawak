import Link from 'next/link';
import { Bug, ChevronRight } from 'lucide-react';
import PublicImage from '@/components/shared/public-image';
import type { PublicSpeciesListItem } from '@/lib/public-data';
import { slugify } from '@/lib/utils';
import IucnBadge from '@/components/shared/iucn-badge';

export default function FeaturedSpecies({
  species,
  featuredSpecies,
}: {
  species: PublicSpeciesListItem[];
  featuredSpecies?: PublicSpeciesListItem[];
}) {
  const displaySpecies = featuredSpecies && featuredSpecies.length > 0 ? featuredSpecies : species;
  if (displaySpecies.length === 0) {
    return (
      <section className="py-20 bg-brand-surface">
        <div className="page-container text-center">
          <Bug className="w-12 h-12 text-brand-ink-muted mx-auto mb-4" />
          <p className="text-brand-ink font-medium">Belum ada spesies yang dipublikasikan.</p>
        </div>
      </section>
    );
  }

  const cover = displaySpecies[0];
  const rest = displaySpecies.slice(1, 5);

  return (
    <section className="py-20 bg-brand-surface">
      <div className="page-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <p className="section-kicker mb-2">Ensiklopedia Spesies</p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-brand-ink">
              Spesies Unggulan
            </h2>
          </div>
          <Link
            href="/katalog"
            className="inline-flex items-center gap-2 text-sm font-bold text-brand-orange-500 hover:text-brand-orange-500/80 transition-colors bg-brand-surface-tint px-4 py-2.5 rounded-lg w-fit"
          >
            Lihat Semua <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-4 auto-rows-[240px] sm:grid-cols-2 sm:auto-rows-[280px] md:grid-cols-4">
          <Link
            href={`/katalog/${cover.slug || slugify(cover.commonName, cover.id)}`}
            className="group relative sm:col-span-2 md:row-span-2 rounded-2xl overflow-hidden bg-white border border-brand-surface-tint hover:border-brand-orange-500/30 transition-all"
          >
            {cover.primaryPhotoUrl ? (
              <PublicImage
                src={cover.primaryPhotoUrl}
                alt={cover.commonName}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover group-hover:scale-[1.02] transition-transform duration-700"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-brand-surface-tint">
                <Bug className="w-16 h-16 text-brand-orange-500/30" />
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h3 className="font-heading text-2xl font-bold text-white mb-1">
                {cover.commonName}
              </h3>
              <p className="text-white/70 italic text-sm">{cover.scientificName}</p>
            </div>
            {cover.iucnStatus && (
              <IucnBadge status={cover.iucnStatus} className="absolute top-4 right-4" />
            )}
          </Link>
          {rest.map((s) => {
            const href = `/katalog/${s.slug || slugify(s.commonName, s.id)}`;
            return (
              <Link
                key={s.id}
                href={href}
                className="group relative rounded-2xl overflow-hidden bg-white border border-brand-surface-tint hover:border-brand-orange-500/30 transition-all"
              >
                {s.primaryPhotoUrl ? (
                  <PublicImage
                    src={s.primaryPhotoUrl}
                    alt={s.commonName}
                    fill
                    sizes="(min-width: 768px) 25vw, 100vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-brand-surface-tint">
                    <Bug className="w-8 h-8 text-brand-orange-500/30" />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="font-heading font-bold text-white text-sm leading-tight">
                    {s.commonName}
                  </h3>
                  <p className="text-white/60 text-xs italic mt-0.5">{s.scientificName}</p>
                </div>
                {s.iucnStatus && (
                  <IucnBadge status={s.iucnStatus} className="absolute top-3 right-3" />
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
