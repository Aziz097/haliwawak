'use client';

import { useState } from 'react';
import Link from 'next/link';
import { BookOpen, Search, ImageOff } from 'lucide-react';
import PublicImage from '@/components/shared/public-image';
import type { PublicArticleListItem } from '@/lib/public-data';
import { Input } from '@/components/ui/input';

export default function EdukasiClient({ articles }: { articles: PublicArticleListItem[] }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Semua');

  const categories = ['Semua', ...new Set(articles.map((a) => a.category).filter(Boolean))];

  const filtered = articles.filter((a) => {
    const matchSearch =
      !search ||
      a.title?.toLowerCase().includes(search.toLowerCase()) ||
      a.summary?.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === 'Semua' || a.category === category;
    return matchSearch && matchCategory;
  });

  return (
    <div>
      <search aria-label="Cari dan saring artikel edukasi">
        <div className="mb-8">
          <div className="relative">
            <Search
              aria-hidden="true"
              className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-ink-muted"
            />
            <Input
              type="search"
              name="q"
              aria-label="Cari artikel"
              placeholder="Cari artikel..."
              spellCheck={false}
              enterKeyHint="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="py-3 pl-11"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              aria-pressed={category === c}
              className={`min-h-11 px-4 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                category === c
                  ? 'bg-brand-orange-500 text-white'
                  : 'bg-brand-surface border border-brand-surface-tint text-brand-ink-muted hover:border-brand-orange-500/30'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </search>

      {filtered.length === 0 ? (
        <div className="text-center py-20">
          <BookOpen aria-hidden="true" className="w-12 h-12 text-brand-ink-muted mx-auto mb-4" />
          <p className="text-brand-ink-muted text-lg">Tidak ada artikel ditemukan</p>
        </div>
      ) : (
        <div className="flex flex-col gap-5">
          {filtered.map((a, idx) => (
            <Link
              key={a.id}
              href={`/edukasi/${a.slug}`}
              className={`group flex flex-col md:flex-row gap-6 bg-brand-surface border border-brand-surface-tint rounded-2xl p-5 hover:border-brand-orange-500/30 hover:shadow-md transition-all ${
                idx >= 4 ? 'offscreen-card' : ''
              }`}
            >
              <div className="relative w-full md:w-48 h-40 md:h-32 bg-brand-orange-100 rounded-xl overflow-hidden shrink-0">
                {a.thumbnailUrl ? (
                  <PublicImage
                    src={a.thumbnailUrl}
                    alt={a.title}
                    fill
                    sizes="(min-width: 768px) 192px, 100vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <ImageOff
                      aria-hidden="true"
                      className="w-8 h-8 text-brand-orange-500/30"
                    />
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0 flex flex-col justify-center">
                <span className="text-xs font-semibold text-brand-accent-amber bg-brand-accent-amber/10 px-2.5 py-1 rounded-md w-fit mb-3">
                  {a.category}
                </span>
                <h2 className="font-heading font-bold text-xl text-brand-ink leading-snug group-hover:text-brand-orange-500 transition-colors line-clamp-2 mb-2">
                  {a.title}
                </h2>
                {a.summary && (
                  <p className="text-sm text-brand-ink-muted line-clamp-2 mb-3">{a.summary}</p>
                )}
                {a.publishedAt && (
                  <p className="text-xs text-brand-ink-muted/50 font-medium">
                    {new Date(a.publishedAt).toLocaleDateString('id-ID', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
