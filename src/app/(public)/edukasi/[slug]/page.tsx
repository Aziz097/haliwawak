export const revalidate = 300;

import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { getPublicArticleBySlug } from '@/lib/public-data';
import { sanitizeArticleHtml } from '@/lib/sanitize-html';
import PublicImage from '@/components/shared/public-image';
import ShareButtons from '@/components/shared/share-buttons';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getPublicArticleBySlug(slug);
  if (!article || article.status !== 'active') {
    return { title: 'Artikel Tidak Ditemukan - Eduwisata Polinator' };
  }
  return {
    title: `${article.title} - Artikel Edukasi`,
    description:
      article.summary?.slice(0, 160) ||
      `Baca artikel ${article.title} dalam kategori ${article.category} di Eduwisata Polinator Pugung Raharjo.`,
  };
}

export default async function ArticleDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await getPublicArticleBySlug(slug);

  if (!article || article.status !== 'active') notFound();

  return (
    <main id="main-content" tabIndex={-1} className="min-h-screen bg-brand-bg py-12">
      <div className="page-container">
        <Link
          href="/edukasi"
          className="inline-flex items-center gap-2 text-brand-ink-muted hover:text-brand-orange-500 transition-colors mb-8 text-sm font-medium"
        >
          <ChevronLeft className="w-4 h-4" /> Kembali ke Artikel
        </Link>

        <article className="max-w-4xl mx-auto">
          {article.thumbnailUrl && (
            <div className="relative aspect-[2/1] rounded-2xl overflow-hidden mb-8 bg-brand-orange-100">
              <PublicImage
                src={article.thumbnailUrl}
                alt={article.title}
                fill
                sizes="(min-width: 1024px) 896px, 100vw"
                className="object-cover"
              />
            </div>
          )}

          <div className="content-narrow">
            <span className="inline-block text-xs font-bold text-brand-accent-amber bg-brand-accent-amber/10 px-3 py-1.5 rounded-md mb-4">
              {article.category}
            </span>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-brand-ink leading-tight mb-4">
              {article.title}
            </h1>

            {/* Share buttons top */}
            <div className="mb-6 pb-4 border-b border-brand-surface-tint">
              <ShareButtons title={article.title} slug={slug} />
            </div>

            {article.summary && (
              <blockquote className="font-serif text-lg md:text-xl italic text-brand-ink-muted mb-8 rounded-xl bg-brand-surface px-6 py-4">
                {article.summary}
              </blockquote>
            )}
            {article.content && /<[a-z][\s\S]*>/i.test(article.content) ? (
              <div
                className="prose prose-stone max-w-none prose-headings:font-heading prose-headings:text-brand-ink prose-a:text-brand-orange-700 md:prose-lg"
                dangerouslySetInnerHTML={{ __html: sanitizeArticleHtml(article.content) }}
              />
            ) : (
              <div className="text-brand-ink-muted leading-relaxed whitespace-pre-line font-light text-base md:text-lg">
                {article.content || 'Konten artikel tidak tersedia.'}
              </div>
            )}

            {/* Share buttons bottom & publication date */}
            <div className="mt-12 pt-8 border-t border-brand-surface-tint flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              {article.publishedAt && (
                <div className="text-sm text-brand-ink-muted/60">
                  Dipublikasikan pada{' '}
                  <span className="font-medium text-brand-ink">
                    {new Date(article.publishedAt).toLocaleDateString('id-ID', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </span>
                </div>
              )}
              <ShareButtons title={article.title} slug={slug} />
            </div>
          </div>
        </article>
      </div>
    </main>
  );
}
