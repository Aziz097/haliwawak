import { db } from '@/db';
import { species } from '@/db/schema';
import { inArray } from 'drizzle-orm';
import { NextRequest, NextResponse } from 'next/server';
import { invalidateSpeciesCache } from '@/lib/public-cache';

export async function POST(req: NextRequest) {
  const { action, ids } = await req.json();
  const numericIds = Array.isArray(ids)
    ? ids.map((id) => Number(id)).filter((n) => Number.isInteger(n) && n > 0)
    : [];

  if (numericIds.length === 0) {
    return NextResponse.json({ error: 'Pilih minimal satu spesies' }, { status: 400 });
  }

  if (action === 'publish') {
    await db.update(species).set({ isPublished: true }).where(inArray(species.id, numericIds));
  } else if (action === 'archive') {
    await db.update(species).set({ isPublished: false }).where(inArray(species.id, numericIds));
  } else if (action === 'delete') {
    await db.delete(species).where(inArray(species.id, numericIds));
  } else {
    return NextResponse.json({ error: 'Aksi tidak valid' }, { status: 400 });
  }

  invalidateSpeciesCache();
  return NextResponse.json({ success: true, count: numericIds.length });
}
