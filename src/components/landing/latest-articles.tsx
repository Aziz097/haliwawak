import Link from 'next/link';
import { ChevronRight, ImageOff } from 'lucide-react';
import PublicImage from '@/components/shared/public-image';
import type { PublicArticleListItem } from '@/lib/public-data';

export default function LatestArticles({ articles }: { articles: PublicArticleListItem[] }) {
  if (articles.length === 0) {
    return null;
  }

  const featured = articles[0];
  const side = articles.slice(1, 3);

  return (
    <section className="py-20 bg-brand-bg">
      <div className="page-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <p className="section-kicker mb-2">Konten Edukasi</p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-brand-ink">
              Artikel Terbaru
            </h2>
          </div>
          <Link
            href="/edukasi"
            className="inline-flex items-center gap-2 text-sm font-bold text-brand-orange-500 hover:text-brand-orange-500/80 transition-colors bg-brand-surface-tint px-4 py-2.5 rounded-lg w-fit"
          >
            Lihat Semua <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link
            href={`/edukasi/${featured.slug}`}
            className="group md:col-span-2 bg-white border border-brand-surface-tint rounded-2xl overflow-hidden hover:border-brand-orange-500/30 transition-all"
          >
            <div className="aspect-[2/1] bg-brand-surface-tint relative">
              {featured.thumbnailUrl ? (
                <PublicImage
                  src={featured.thumbnailUrl}
                  alt={featured.title}
                  fill
                  sizes="(min-width: 768px) 66vw, 100vw"
                  className="object-cover group-hover:scale-[1.02] transition-transform duration-700"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <ImageOff className="w-12 h-12 text-brand-ink-muted/30" />
                </div>
              )}
            </div>
            <div className="p-6">
              <span className="inline-block text-xs font-bold text-brand-accent-amber bg-brand-accent-amber/10 px-2.5 py-1 rounded-md mb-3">
                {featured.category}
              </span>
              <h3 className="font-heading font-bold text-2xl text-brand-ink leading-snug group-hover:text-brand-orange-500 transition-colors mb-2">
                {featured.title}
              </h3>
              {featured.summary && (
                <p className="text-brand-ink-muted text-sm line-clamp-2">{featured.summary}</p>
              )}
            </div>
          </Link>
          <div className="flex flex-col gap-6">
            {side.map((a) => (
              <Link
                key={a.id}
                href={`/edukasi/${a.slug}`}
                className="group flex gap-4 bg-white border border-brand-surface-tint rounded-2xl p-4 hover:border-brand-orange-500/30 transition-all"
              >
                <div className="relative w-24 h-24 shrink-0 bg-brand-surface-tint rounded-xl overflow-hidden">
                  {a.thumbnailUrl ? (
                    <PublicImage
                      src={a.thumbnailUrl}
                      alt={a.title}
                      fill
                      sizes="96px"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <ImageOff className="w-6 h-6 text-brand-ink-muted/30" />
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-[10px] font-bold text-brand-accent-amber uppercase tracking-wider">
                    {a.category}
                  </span>
                  <h3 className="font-heading font-bold text-sm text-brand-ink leading-snug group-hover:text-brand-orange-500 transition-colors line-clamp-2 mt-1">
                    {a.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
