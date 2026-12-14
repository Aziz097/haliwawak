import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { reservations } from '@/db/schema';
import { desc, eq } from 'drizzle-orm';
import { sendReservationNotification } from '@/lib/mail';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const statusFilter = searchParams.get('status');

    let query = db.select().from(reservations).orderBy(desc(reservations.createdAt)).$dynamic();

    if (statusFilter && ['pending', 'confirmed', 'completed', 'cancelled'].includes(statusFilter)) {
      query = query.where(eq(reservations.status, statusFilter));
    }

    const data = await query;
    return NextResponse.json(data);
  } catch (error) {
    console.error('Failed to fetch reservations:', error);
    return NextResponse.json({ error: 'Gagal mengambil data reservasi' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      groupName,
      institution,
      leaderName,
      phone,
      email,
      visitDate,
      visitTime,
      visitorCount,
      purpose,
      notes,
    } = body;

    if (!groupName || !leaderName || !phone || !visitDate || !visitorCount) {
      return NextResponse.json(
        { error: 'Mohon lengkapi field wajib: Nama Rombongan, Penanggung Jawab, No HP, Tanggal, dan Jumlah Pengunjung' },
        { status: 400 },
      );
    }

    const countNum = parseInt(String(visitorCount), 10);
    if (isNaN(countNum) || countNum < 1) {
      return NextResponse.json(
        { error: 'Jumlah pengunjung harus minimal 1 orang' },
        { status: 400 },
      );
    }

    const [created] = await db
      .insert(reservations)
      .values({
        groupName: String(groupName).trim(),
        institution: institution ? String(institution).trim() : null,
        leaderName: String(leaderName).trim(),
        phone: String(phone).trim(),
        email: email ? String(email).trim() : null,
        visitDate: String(visitDate).trim(),
        visitTime: visitTime ? String(visitTime).trim() : '09:00',
        visitorCount: countNum,
        purpose: purpose ? String(purpose).trim() : 'Edukasi',
        notes: notes ? String(notes).trim() : null,
        status: 'pending',
      })
      .returning();

    const mailResult = await sendReservationNotification(created).catch((mailError) => {
      console.error('Failed to send reservation notification email:', mailError);
      return { sent: false, recipient: 'pugunghaliwawak@gmail.com', reason: 'mail_error' };
    });

    if (!mailResult.sent && mailResult.reason) {
      console.info('[ReservationMail]', mailResult.reason, '-> target:', mailResult.recipient);
    }

    return NextResponse.json(
      { message: 'Reservasi berhasil dikirim', data: created, mailSent: mailResult.sent },
      { status: 201 },
    );
  } catch (error) {
    console.error('Failed to create reservation:', error);
    return NextResponse.json(
      { error: 'Terjadi kesalahan sistem saat mengirim reservasi' },
      { status: 500 },
    );
  }
}
