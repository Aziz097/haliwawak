import { db } from '@/db';
import { settings } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { NextRequest, NextResponse } from 'next/server';
import { DEFAULT_RESERVATION_NOTIFY_EMAIL } from '@/lib/mail';

export async function GET() {
  await db
    .insert(settings)
    .values({
      key: 'reservation_notify_email',
      value: DEFAULT_RESERVATION_NOTIFY_EMAIL,
      group: 'umum',
    })
    .onConflictDoNothing({ target: settings.key });

  const data = await db.select().from(settings);
  return NextResponse.json(data);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const results = [];
  for (const item of body) {
    if (item.id) {
      const result = await db
        .update(settings)
        .set({ value: item.value })
        .where(eq(settings.id, item.id))
        .returning();
      results.push(result[0]);
    } else {
      const result = await db
        .insert(settings)
        .values({ key: item.key, value: item.value, group: item.group })
        .returning();
      results.push(result[0]);
    }
  }
  return NextResponse.json(results);
}
