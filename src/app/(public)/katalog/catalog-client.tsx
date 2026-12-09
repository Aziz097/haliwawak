'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Bug, Search, ImageOff } from 'lucide-react';
import PublicImage from '@/components/shared/public-image';
import type { PublicSpeciesListItem } from '@/lib/public-data';
import { slugify } from '@/lib/utils';
import IucnBadge from '@/components/shared/iucn-badge';
import { Input } from '@/components/ui/input';

export default function CatalogClient({ species }: { species: PublicSpeciesListItem[] }) {
  const [search, setSearch] = useState('');
  const [family, setFamily] = useState('Semua');
  const families = ['Semua', ...new Set(species.map((s) => s.family).filter(Boolean))];

  const filtered = species.filter((s) => {
    const matchSearch =
      !search ||
      s.commonName?.toLowerCase().includes(search.toLowerCase()) ||
      s.scientificName?.toLowerCase().includes(search.toLowerCase());
    const matchFamily = family === 'Semua' || s.family === family;
    return matchSearch && matchFamily;
  });

  return (
    <div>
      <search aria-label="Cari dan saring spesies kupu-kupu">
        <div className="mb-8">
          <div className="relative">
            <Search
              aria-hidden="true"
              className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-ink-muted"
            />
            <Input
              type="search"
              name="q"
              aria-label="Cari spesies"
              placeholder="Cari spesies..."
              spellCheck={false}
              autoCapitalize="none"
              enterKeyHint="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="py-3 pl-11"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {families.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFamily(f)}
              aria-pressed={family === f}
              className={`min-h-11 px-4 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                family === f
                  ? 'bg-brand-orange-500 text-white'
                  : 'bg-brand-surface border border-brand-surface-tint text-brand-ink-muted hover:border-brand-orange-500/30'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </search>

      {filtered.length === 0 ? (
        <div className="text-center py-20">
          <Bug aria-hidden="true" className="w-12 h-12 text-brand-ink-muted mx-auto mb-4" />
          <p className="text-brand-ink-muted text-lg">Tidak ada spesies ditemukan</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((s, idx) => {
            const href = `/katalog/${s.slug || slugify(s.commonName, s.id)}`;
            return (
              <Link
                key={s.id}
                href={href}
                className={`group bg-brand-surface border border-brand-surface-tint rounded-2xl overflow-hidden hover:border-brand-orange-500/30 hover:shadow-lg transition-all ${
                  idx >= 6 ? 'offscreen-card' : ''
                }`}
              >
                <div className="aspect-[4/3] bg-brand-orange-100 relative">
                  {s.primaryPhotoUrl ? (
                    <PublicImage
                      src={s.primaryPhotoUrl}
                      alt={s.commonName}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <ImageOff
                        aria-hidden="true"
                        className="w-10 h-10 text-brand-orange-500/30"
                      />
                    </div>
                  )}
                  {s.iucnStatus && (
                    <IucnBadge status={s.iucnStatus} className="absolute right-3 top-3" />
                  )}
                </div>
                <div className="p-5">
                  <h2 className="font-heading font-bold text-brand-ink text-xl mb-1 group-hover:text-brand-orange-500 transition-colors">
                    {s.commonName}
                  </h2>
                  <p className="text-brand-ink-muted italic text-sm mb-3">{s.scientificName}</p>
                  {s.family && (
                    <span className="inline-block text-xs font-medium text-brand-accent-amber bg-brand-accent-amber/10 px-2 py-1 rounded">
                      {s.family}
                    </span>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
