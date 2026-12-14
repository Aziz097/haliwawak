import { NextRequest, NextResponse } from 'next/server';
import { sql, gte, desc } from 'drizzle-orm';
import { db } from '@/db';
import { pageViews, articles, species } from '@/db/schema';
import { getSession } from '@/lib/auth';

const PAGE_LABELS: Record<string, string> = {
  '/': 'Beranda',
  '/katalog': 'Katalog Spesies',
  '/edukasi': 'Artikel Edukasi',
  '/tentang': 'Tentang Situs',
  '/kunjungi': 'Kunjungan & Reservasi',
  '/kontak': 'Help Desk & Kontak',
  '/kiosk': 'Mode Kiosk (/kiosk)',
  '/screen': 'Mode Kiosk (/screen)',
};

export async function GET(request: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const rawDays = parseInt(searchParams.get('days') || '30', 10);
    const days = [7, 30, 90].includes(rawDays) ? rawDays : 30;
    const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000);

    const [
      summaryRows,
      dailyRows,
      topArticleRows,
      topPageRows,
      topSpeciesRows,
      locationRows,
      sourceRows,
      deviceRows,
    ] = await Promise.all([
      db
        .select({
          totalViews: sql<number>`count(*)::int`,
          uniqueVisitors: sql<number>`count(distinct ${pageViews.visitorHash})::int`,
          articleViews: sql<number>`count(*) filter (where ${pageViews.entityType} = 'article')::int`,
          pageViewsCount: sql<number>`count(*) filter (where ${pageViews.entityType} = 'page')::int`,
          speciesViews: sql<number>`count(*) filter (where ${pageViews.entityType} = 'species')::int`,
        })
        .from(pageViews)
        .where(gte(pageViews.createdAt, since)),

      db
        .select({
          date: sql<string>`to_char(${pageViews.createdAt}, 'YYYY-MM-DD')`,
          views: sql<number>`count(*)::int`,
          uniqueVisitors: sql<number>`count(distinct ${pageViews.visitorHash})::int`,
        })
        .from(pageViews)
        .where(gte(pageViews.createdAt, since))
        .groupBy(sql`to_char(${pageViews.createdAt}, 'YYYY-MM-DD')`)
        .orderBy(sql`to_char(${pageViews.createdAt}, 'YYYY-MM-DD')`),

      db
        .select({
          path: pageViews.path,
          slug: pageViews.entitySlug,
          title: articles.title,
          category: articles.category,
          views: sql<number>`count(*)::int`,
          uniqueVisitors: sql<number>`count(distinct ${pageViews.visitorHash})::int`,
        })
        .from(pageViews)
        .leftJoin(articles, sql`${articles.slug} = ${pageViews.entitySlug}`)
        .where(sql`${pageViews.createdAt} >= ${since} AND ${pageViews.entityType} = 'article'`)
        .groupBy(pageViews.path, pageViews.entitySlug, articles.title, articles.category)
        .orderBy(desc(sql`count(*)`))
        .limit(15),

      db
        .select({
          path: pageViews.path,
          views: sql<number>`count(*)::int`,
          uniqueVisitors: sql<number>`count(distinct ${pageViews.visitorHash})::int`,
        })
        .from(pageViews)
        .where(sql`${pageViews.createdAt} >= ${since} AND ${pageViews.entityType} = 'page'`)
        .groupBy(pageViews.path)
        .orderBy(desc(sql`count(*)`))
        .limit(15),

      db
        .select({
          path: pageViews.path,
          slug: pageViews.entitySlug,
          commonName: species.commonName,
          views: sql<number>`count(*)::int`,
          uniqueVisitors: sql<number>`count(distinct ${pageViews.visitorHash})::int`,
        })
        .from(pageViews)
        .leftJoin(species, sql`${species.slug} = ${pageViews.entitySlug}`)
        .where(sql`${pageViews.createdAt} >= ${since} AND ${pageViews.entityType} = 'species'`)
        .groupBy(pageViews.path, pageViews.entitySlug, species.commonName)
        .orderBy(desc(sql`count(*)`))
        .limit(10),

      db
        .select({
          city: pageViews.city,
          region: pageViews.region,
          country: pageViews.country,
          views: sql<number>`count(*)::int`,
          uniqueVisitors: sql<number>`count(distinct ${pageViews.visitorHash})::int`,
        })
        .from(pageViews)
        .where(gte(pageViews.createdAt, since))
        .groupBy(pageViews.city, pageViews.region, pageViews.country)
        .orderBy(desc(sql`count(*)`))
        .limit(15),

      db
        .select({
          source: pageViews.referrerDomain,
          utmSource: pageViews.utmSource,
          views: sql<number>`count(*)::int`,
          uniqueVisitors: sql<number>`count(distinct ${pageViews.visitorHash})::int`,
        })
        .from(pageViews)
        .where(gte(pageViews.createdAt, since))
        .groupBy(pageViews.referrerDomain, pageViews.utmSource)
        .orderBy(desc(sql`count(*)`))
        .limit(15),

      db
        .select({
          device: pageViews.deviceType,
          views: sql<number>`count(*)::int`,
        })
        .from(pageViews)
        .where(gte(pageViews.createdAt, since))
        .groupBy(pageViews.deviceType)
        .orderBy(desc(sql`count(*)`)),
    ]);

    return NextResponse.json({
      days,
      summary: summaryRows[0] ?? {
        totalViews: 0,
        uniqueVisitors: 0,
        articleViews: 0,
        pageViewsCount: 0,
        speciesViews: 0,
      },
      dailyTrend: dailyRows,
      topArticles: topArticleRows,
      topPages: topPageRows.map((row) => ({
        ...row,
        label: PAGE_LABELS[row.path] || row.path,
      })),
      topSpecies: topSpeciesRows,
      locations: locationRows.map((row) => ({
        city: row.city || 'Lokal / Tidak Diketahui',
        region: row.region || '',
        country: row.country || '-',
        views: row.views,
        uniqueVisitors: row.uniqueVisitors,
      })),
      sources: sourceRows.map((row) => ({
        label: row.utmSource ? `UTM: ${row.utmSource}` : row.source,
        referrer: row.source,
        utmSource: row.utmSource,
        views: row.views,
        uniqueVisitors: row.uniqueVisitors,
      })),
      devices: deviceRows,
    });
  } catch (error) {
    console.error('Analytics fetch error:', error);
    return NextResponse.json({ error: 'Gagal memuat statistik analitik' }, { status: 500 });
  }
}
