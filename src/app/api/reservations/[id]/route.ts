import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { reservations } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { getSession } from '@/lib/auth';

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: 'Tidak memiliki izin' }, { status: 401 });
    }

    const { id } = await params;
    const resId = parseInt(id, 10);
    if (isNaN(resId)) {
      return NextResponse.json({ error: 'ID tidak valid' }, { status: 400 });
    }

    const body = await request.json();
    const { status, notes } = body;

    const updates: Partial<{ status: string; notes: string; updatedAt: Date }> = {
      updatedAt: new Date(),
    };

    if (status && ['pending', 'confirmed', 'completed', 'cancelled'].includes(status)) {
      updates.status = status;
    }
    if (notes !== undefined) {
      updates.notes = String(notes);
    }

    const [updated] = await db
      .update(reservations)
      .set(updates)
      .where(eq(reservations.id, resId))
      .returning();

    if (!updated) {
      return NextResponse.json({ error: 'Reservasi tidak ditemukan' }, { status: 404 });
    }

    return NextResponse.json(updated);
  } catch (error) {
    console.error('Failed to update reservation:', error);
    return NextResponse.json({ error: 'Gagal memperbarui reservasi' }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: 'Tidak memiliki izin' }, { status: 401 });
    }

    const { id } = await params;
    const resId = parseInt(id, 10);
    if (isNaN(resId)) {
      return NextResponse.json({ error: 'ID tidak valid' }, { status: 400 });
    }

    const [deleted] = await db.delete(reservations).where(eq(reservations.id, resId)).returning();

    if (!deleted) {
      return NextResponse.json({ error: 'Reservasi tidak ditemukan' }, { status: 404 });
    }

    return NextResponse.json({ success: true, deletedId: resId });
  } catch (error) {
    console.error('Failed to delete reservation:', error);
    return NextResponse.json({ error: 'Gagal menghapus reservasi' }, { status: 500 });
  }
}
