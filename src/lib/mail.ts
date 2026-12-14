import nodemailer from 'nodemailer';
import { eq } from 'drizzle-orm';
import { db } from '@/db';
import { settings } from '@/db/schema';

export const DEFAULT_RESERVATION_NOTIFY_EMAIL = 'pugunghaliwawak@gmail.com';

export interface ReservationEmailPayload {
  id: number;
  groupName: string;
  institution?: string | null;
  leaderName: string;
  phone: string;
  email?: string | null;
  visitDate: string;
  visitTime: string;
  visitorCount: number;
  purpose: string;
  notes?: string | null;
}

/** Resolve recipient address from DB setting -> env -> official default email. */
export async function getReservationNotifyEmail(): Promise<string> {
  try {
    const row = await db
      .select({ value: settings.value })
      .from(settings)
      .where(eq(settings.key, 'reservation_notify_email'))
      .limit(1)
      .then((r) => r[0]);
    if (row?.value && row.value.includes('@')) {
      return row.value.trim();
    }
  } catch {
    // Settings lookup is best-effort so mail sending never blocks on missing rows.
  }
  return process.env.RESERVATION_NOTIFY_EMAIL?.trim() || DEFAULT_RESERVATION_NOTIFY_EMAIL;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Send reservation alert email via Resend API or SMTP (Gmail App Password).
 * Non-blocking when credentials are not yet set in environment variables.
 */
export async function sendReservationNotification(
  data: ReservationEmailPayload,
): Promise<{ sent: boolean; recipient: string; reason?: string }> {
  const recipient = await getReservationNotifyEmail();
  const subject = `[Reservasi Baru #${data.id}] ${data.groupName} (${data.visitDate})`;

  const lines = [
    `Permohonan reservasi kunjungan baru diterima:`,
    ``,
    `Rombongan: ${data.groupName}`,
    `Instansi: ${data.institution || '-'}`,
    `Penanggung Jawab: ${data.leaderName}`,
    `WhatsApp / No. HP: ${data.phone}`,
    `Email Pemohon: ${data.email || '-'}`,
    `Tanggal & Jam: ${data.visitDate} pukul ${data.visitTime} WIB`,
    `Jumlah Peserta: ${data.visitorCount} orang`,
    `Tujuan: ${data.purpose}`,
    `Catatan: ${data.notes || '-'}`,
  ];
  const textBody = lines.join('\n');

  const htmlBody = `
    <div style="font-family:sans-serif;max-width:600px;color:#431407;">
      <h2 style="color:#c2410c;margin-bottom:8px;">Permohonan Reservasi Baru (#${data.id})</h2>
      <p style="margin-top:0;color:#9a3412;">Eduwisata Polinator &mdash; Taman Purbakala Pugung Raharjo</p>
      <table style="width:100%;border-collapse:collapse;font-size:14px;">
        <tr><td style="padding:6px 0;font-weight:bold;width:160px;">Nama Rombongan</td><td>${escapeHtml(data.groupName)}</td></tr>
        <tr><td style="padding:6px 0;font-weight:bold;">Instansi / Sekolah</td><td>${escapeHtml(data.institution || '-')}</td></tr>
        <tr><td style="padding:6px 0;font-weight:bold;">Penanggung Jawab</td><td>${escapeHtml(data.leaderName)}</td></tr>
        <tr><td style="padding:6px 0;font-weight:bold;">WhatsApp / HP</td><td>${escapeHtml(data.phone)}</td></tr>
        <tr><td style="padding:6px 0;font-weight:bold;">Email Pemohon</td><td>${escapeHtml(data.email || '-')}</td></tr>
        <tr><td style="padding:6px 0;font-weight:bold;">Jadwal Kunjungan</td><td>${escapeHtml(data.visitDate)} (${escapeHtml(data.visitTime)} WIB)</td></tr>
        <tr><td style="padding:6px 0;font-weight:bold;">Jumlah Peserta</td><td>${data.visitorCount} orang</td></tr>
        <tr><td style="padding:6px 0;font-weight:bold;">Tujuan</td><td>${escapeHtml(data.purpose)}</td></tr>
        <tr><td style="padding:6px 0;font-weight:bold;">Catatan</td><td>${escapeHtml(data.notes || '-')}</td></tr>
      </table>
    </div>
  `.trim();

  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: process.env.MAIL_FROM || `Eduwisata Polinator <onboarding@resend.dev>`,
        to: [recipient],
        reply_to: data.email || undefined,
        subject,
        text: textBody,
        html: htmlBody,
      }),
    });
    if (!res.ok) {
      const errText = await res.text();
      return { sent: false, recipient, reason: `Resend ${res.status}: ${errText}` };
    }
    return { sent: true, recipient };
  }

  const smtpPass = process.env.SMTP_PASS;
  if (smtpPass) {
    const smtpUser = process.env.SMTP_USER || recipient;
    const port = Number(process.env.SMTP_PORT || 587);
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port,
      secure: port === 465,
      auth: { user: smtpUser, pass: smtpPass },
    });
    await transporter.sendMail({
      from: process.env.MAIL_FROM || `Eduwisata Polinator <${smtpUser}>`,
      to: recipient,
      replyTo: data.email || undefined,
      subject,
      text: textBody,
      html: htmlBody,
    });
    return { sent: true, recipient };
  }

  return {
    sent: false,
    recipient,
    reason: 'SMTP_PASS atau RESEND_API_KEY belum dikonfigurasi pada environment',
  };
}
