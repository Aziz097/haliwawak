'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Bug, ChevronLeft } from 'lucide-react';
import type { PublicSpeciesDetail } from '@/lib/public-data';
import PublicImage from '@/components/shared/public-image';
import IucnBadge from '@/components/shared/iucn-badge';

export default function SpeciesDetailClient({ species: s }: { species: PublicSpeciesDetail }) {
  const [tab, setTab] = useState<'deskripsi' | 'ekologi'>('deskripsi');
  const [mainPhoto, setMainPhoto] = useState<string | null>(null);
  const galleryUrls: string[] = (s.galleryUrls as string[]) || [];
  const displayedPhoto = mainPhoto || s.primaryPhotoUrl;

  return (
    <div>
      <Link
        href="/katalog"
        className="inline-flex items-center gap-2 text-brand-ink-muted hover:text-brand-orange-500 transition-colors mb-8 text-sm font-medium"
      >
        <ChevronLeft className="w-4 h-4" /> Kembali ke Katalog
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5">
          <div className="aspect-[4/3] bg-brand-surface border border-brand-surface-tint rounded-2xl overflow-hidden relative">
            {displayedPhoto ? (
              <PublicImage
                src={displayedPhoto}
                alt={s.commonName}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <Bug className="w-24 h-24 text-brand-ink-muted/20" />
              </div>
            )}
            {s.iucnStatus && (
              <IucnBadge
                status={s.iucnStatus}
                full
                className="absolute right-4 top-4 px-3 py-1.5 text-sm shadow-md"
              />
            )}
          </div>
          {galleryUrls.length > 0 && (
            <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
              {s.primaryPhotoUrl && (
                <button
                  onClick={() => setMainPhoto(null)}
                  aria-label="Foto utama"
                  aria-pressed={!mainPhoto}
                  className={`relative shrink-0 w-20 h-16 rounded-lg overflow-hidden border-2 cursor-pointer transition-all ${!mainPhoto ? 'border-brand-orange-500' : 'border-brand-surface-tint hover:border-brand-orange-500/50'}`}
                >
                  <PublicImage
                    src={s.primaryPhotoUrl}
                    alt=""
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </button>
              )}
              {galleryUrls.map((url: string, i: number) => (
                <button
                  key={i}
                  onClick={() => setMainPhoto(url)}
                  aria-label={`Foto galeri ${i + 1}`}
                  aria-pressed={mainPhoto === url}
                  className={`relative shrink-0 w-20 h-16 rounded-lg overflow-hidden border-2 cursor-pointer transition-all ${mainPhoto === url ? 'border-brand-orange-500' : 'border-brand-surface-tint hover:border-brand-orange-500/50'}`}
                >
                  <PublicImage src={url} alt="" fill sizes="80px" className="object-cover" />
                </button>
              ))}
            </div>
          )}
          {s.siteStatus && (
            <div className="mt-4 bg-brand-surface border border-brand-surface-tint rounded-xl p-4 flex items-center justify-between">
              <span className="text-brand-ink-muted text-sm font-medium">Status di Situs:</span>
              <span className="text-brand-orange-500 font-bold">{s.siteStatus}</span>
            </div>
          )}
        </div>

        <div className="lg:col-span-7">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-brand-ink leading-tight mb-2">
            {s.commonName}
          </h1>
          <p className="text-brand-orange-500 italic font-serif text-2xl mb-6">
            {s.scientificName}
          </p>

          <div className="flex flex-wrap gap-3 mb-6">
            {s.family && (
              <span className="bg-brand-surface border border-brand-surface-tint px-4 py-2 rounded-lg text-sm font-medium">
                {s.family}
              </span>
            )}
            {s.wingspan && (
              <span className="bg-brand-surface border border-brand-surface-tint px-4 py-2 rounded-lg text-sm font-medium">
                Rentang Sayap: {s.wingspan}
              </span>
            )}
            {s.ecosystemRole && (
              <span className="bg-brand-orange-100 text-brand-orange-500 border border-brand-orange-500/30 px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2">
                <Bug className="w-4 h-4" /> {s.ecosystemRole}
              </span>
            )}
          </div>

          <div
            role="tablist"
            aria-label="Informasi spesies"
            className="flex gap-2 mb-6 bg-brand-surface border border-brand-surface-tint p-1.5 rounded-xl w-fit"
          >
            {(['deskripsi', 'ekologi'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                role="tab"
                aria-selected={tab === t}
                className={`min-h-11 px-6 py-2.5 rounded-lg text-sm font-bold cursor-pointer transition-all ${
                  tab === t
                    ? 'bg-brand-orange-500 text-white shadow-md'
                    : 'text-brand-ink-muted hover:text-brand-ink'
                }`}
              >
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>

          <div role="tabpanel" className="text-brand-ink-muted leading-relaxed">
            {tab === 'deskripsi' &&
              (s.description || s.characteristics || 'Informasi deskripsi belum tersedia.')}
            {tab === 'ekologi' && (
              <div className="space-y-6">
                {s.hostPlants?.length > 0 && (
                  <div>
                    <p className="text-brand-ink-muted/50 text-xs font-bold uppercase tracking-widest mb-2">
                      Tanaman Inang
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {s.hostPlants.map((h: string) => (
                        <span
                          key={h}
                          className="text-sm font-medium bg-brand-surface border border-brand-surface-tint px-3 py-1.5 rounded-md"
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {s.pollinatedPlants?.length > 0 && (
                  <div>
                    <p className="text-brand-ink-muted/50 text-xs font-bold uppercase tracking-widest mb-2">
                      Tanaman yang Diserbuki
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {s.pollinatedPlants.map((h: string) => (
                        <span
                          key={h}
                          className="text-sm font-medium bg-brand-orange-100 border border-brand-orange-500/30 text-brand-orange-500 px-3 py-1.5 rounded-md"
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {s.activeMonths?.length > 0 && (
                  <div>
                    <p className="text-brand-ink-muted/50 text-xs font-bold uppercase tracking-widest mb-2">
                      Musim Aktif
                    </p>
                    <p className="text-sm">{s.activeMonths.join(', ')}</p>
                  </div>
                )}
                {s.foundLocations?.length > 0 && (
                  <div>
                    <p className="text-brand-ink-muted/50 text-xs font-bold uppercase tracking-widest mb-2">
                      Lokasi Temuan
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {s.foundLocations.map((l: string) => (
                        <span
                          key={l}
                          className="text-sm font-medium bg-brand-surface border border-brand-surface-tint px-3 py-1.5 rounded-md"
                        >
                          {l}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {s.ecologyNotes && (
                  <div>
                    <p className="text-brand-ink-muted/50 text-xs font-bold uppercase tracking-widest mb-2">
                      Catatan Ekologi
                    </p>
                    <p className="text-sm">{s.ecologyNotes}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
