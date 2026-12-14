import { db } from '@/db';
import { articles } from '@/db/schema';
import { desc } from 'drizzle-orm';
import { NextRequest, NextResponse } from 'next/server';
import { invalidateArticlesCache } from '@/lib/public-cache';
import { sanitizeArticleHtml } from '@/lib/sanitize-html';

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const page = parseInt(url.searchParams.get('page') || '1');
  const limit = parseInt(url.searchParams.get('limit') || '50');
  const offset = (page - 1) * limit;
  const data = await db
    .select()
    .from(articles)
    .orderBy(desc(articles.createdAt))
    .limit(limit)
    .offset(offset);
  return NextResponse.json(data);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  if (typeof body.content === 'string') {
    body.content = sanitizeArticleHtml(body.content);
  }
  const result = await db.insert(articles).values(body).returning();
  invalidateArticlesCache();
  return NextResponse.json(result[0], { status: 201 });
}
