import { db } from '@/db';
import { species, articles, activityLogs, accounts, pageViews } from '@/db/schema';
import { count, desc, eq, gte, sql } from 'drizzle-orm';
import { NextResponse } from 'next/server';

export async function GET() {
  const [speciesCount, articlesCount, activeArticlesCount, draftCount, usersCount] =
    await Promise.all([
      db
        .select({ value: count() })
        .from(species)
        .then((r) => r[0].value),
      db
        .select({ value: count() })
        .from(articles)
        .then((r) => r[0].value),
      db
        .select({ value: count() })
        .from(articles)
        .where(eq(articles.status, 'active'))
        .then((r) => r[0].value),
      db
        .select({ value: count() })
        .from(articles)
        .where(eq(articles.status, 'draft'))
        .then((r) => r[0].value),
      db
        .select({ value: count() })
        .from(accounts)
        .then((r) => r[0].value),
    ]);

  const recentActivity = await db
    .select()
    .from(activityLogs)
    .orderBy(desc(activityLogs.createdAt))
    .limit(15);

  const recentSpecies = await db
    .select({
      id: species.id,
      commonName: species.commonName,
      scientificName: species.scientificName,
      family: species.family,
      iucnStatus: species.iucnStatus,
      primaryPhotoUrl: species.primaryPhotoUrl,
    })
    .from(species)
    .orderBy(desc(species.createdAt))
    .limit(5);

  const since30d = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
  let views30d = 0;
  let uniqueVisitors30d = 0;
  try {
    const pvSummary = await db
      .select({
        views: sql<number>`count(*)::int`,
        uniqueVisitors: sql<number>`count(distinct ${pageViews.visitorHash})::int`,
      })
      .from(pageViews)
      .where(gte(pageViews.createdAt, since30d))
      .then((r) => r[0]);
    views30d = pvSummary?.views ?? 0;
    uniqueVisitors30d = pvSummary?.uniqueVisitors ?? 0;
  } catch {
    // Graceful fallback before page_views migration runs.
  }

  return NextResponse.json({
    speciesCount,
    articlesCount,
    activeArticlesCount,
    draftCount,
    usersCount,
    views30d,
    uniqueVisitors30d,
    recentActivity,
    recentSpecies,
  });
}
