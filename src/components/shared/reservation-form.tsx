'use client';

import { useState } from 'react';
import { Calendar, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function ReservationForm() {
  const [formData, setFormData] = useState({
    groupName: '',
    institution: '',
    leaderName: '',
    phone: '',
    email: '',
    visitDate: '',
    visitTime: '09:00',
    visitorCount: '',
    purpose: 'Edukasi & Pengamatan Kupu-kupu',
    notes: '',
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Gagal mengirim formulir reservasi');
      }

      setSuccess(true);
      setFormData({
        groupName: '',
        institution: '',
        leaderName: '',
        phone: '',
        email: '',
        visitDate: '',
        visitTime: '09:00',
        visitorCount: '',
        purpose: 'Edukasi & Pengamatan Kupu-kupu',
        notes: '',
      });
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Terjadi kendala saat mengirim data. Silakan coba lagi.');
      }
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="rounded-2xl border border-green-200 bg-green-50/80 p-8 text-center text-green-900 shadow-sm">
        <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-green-100 text-green-600">
          <CheckCircle2 className="size-8" />
        </div>
        <h3 className="font-heading text-2xl font-bold">Reservasi Berhasil Terkirim!</h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-green-800 leading-relaxed">
          Terima kasih. Permohonan reservasi kunjungan Anda telah masuk ke sistem pengelola Situs Pugung Raharjo.
          Petugas kami akan menghubungi nomor kontak penanggung jawab untuk konfirmasi jadwal kunjungan.
        </p>
        <div className="mt-6">
          <Button
            type="button"
            onClick={() => setSuccess(false)}
            className="bg-green-700 hover:bg-green-800 text-white"
          >
            Kirim Reservasi Lain
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-brand-surface-tint bg-white p-6 sm:p-8 shadow-sm space-y-6"
    >
      <div className="border-b border-brand-surface-tint pb-4">
        <div className="flex items-center gap-2 text-brand-orange-600 font-semibold text-sm">
          <Calendar className="w-4 h-4" /> Formulir Resmi Kunjungan
        </div>
        <h3 className="font-heading text-xl sm:text-2xl font-bold text-brand-ink mt-1">
          Pendaftaran & Reservasi Kunjungan Rombongan
        </h3>
        <p className="text-xs sm:text-sm text-brand-ink-muted mt-1">
          Dianjurkan bagi sekolah, perguruan tinggi, komunitas, atau instansi yang akan berkunjung
          secara berkelompok (lebih dari 5 orang) agar didampingi oleh petugas edukasi situs.
        </p>
      </div>

      {error && (
        <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-xs sm:text-sm text-red-700">
          <AlertCircle className="w-5 h-5 shrink-0 text-red-500 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <Label htmlFor="groupName">Nama Rombongan / Komunitas *</Label>
          <Input
            id="groupName"
            value={formData.groupName}
            onChange={(e) => setFormData({ ...formData, groupName: e.target.value })}
            placeholder="Contoh: SMA Negeri 1 Bandar Lampung"
            required
            className="mt-1.5"
          />
        </div>

        <div>
          <Label htmlFor="institution">Asal Instansi / Sekolah (Opsional)</Label>
          <Input
            id="institution"
            value={formData.institution}
            onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
            placeholder="Contoh: Dinas Pendidikan / Universitas"
            className="mt-1.5"
          />
        </div>

        <div>
          <Label htmlFor="leaderName">Nama Penanggung Jawab / Koordinator *</Label>
          <Input
            id="leaderName"
            value={formData.leaderName}
            onChange={(e) => setFormData({ ...formData, leaderName: e.target.value })}
            placeholder="Nama lengkap pemohon"
            required
            className="mt-1.5"
          />
        </div>

        <div>
          <Label htmlFor="phone">Nomor WhatsApp / HP Aktif *</Label>
          <Input
            id="phone"
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="0812-xxxx-xxxx"
            required
            className="mt-1.5"
          />
        </div>

        <div>
          <Label htmlFor="visitDate">Rencana Tanggal Kunjungan *</Label>
          <Input
            id="visitDate"
            type="date"
            value={formData.visitDate}
            onChange={(e) => setFormData({ ...formData, visitDate: e.target.value })}
            required
            className="mt-1.5"
          />
        </div>

        <div>
          <Label htmlFor="visitTime">Jam Kunjungan (08.00 - 15.00 WIB)</Label>
          <Input
            id="visitTime"
            type="time"
            value={formData.visitTime}
            onChange={(e) => setFormData({ ...formData, visitTime: e.target.value })}
            className="mt-1.5"
          />
        </div>

        <div>
          <Label htmlFor="visitorCount">Jumlah Pengunjung (Orang) *</Label>
          <Input
            id="visitorCount"
            type="number"
            min="1"
            value={formData.visitorCount}
            onChange={(e) => setFormData({ ...formData, visitorCount: e.target.value })}
            placeholder="Perkiraan jumlah orang"
            required
            className="mt-1.5"
          />
        </div>

        <div>
          <Label htmlFor="purpose">Tujuan Kunjungan</Label>
          <select
            id="purpose"
            value={formData.purpose}
            onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-brand-orange-200 bg-white px-3.5 py-2.5 text-sm text-brand-ink focus:border-brand-orange-500 focus:outline-none focus:ring-2 focus:ring-brand-orange-200"
          >
            <option value="Edukasi & Pengamatan Kupu-kupu">Edukasi & Pengamatan Kupu-kupu</option>
            <option value="Studi Lapangan / Penelitian">Studi Lapangan / Penelitian</option>
            <option value="Wisata Sejarah Megalitikum">Wisata Sejarah Megalitikum</option>
            <option value="Kunjungan Lembaga / Instansi">Kunjungan Lembaga / Instansi</option>
            <option value="Lainnya">Lainnya</option>
          </select>
        </div>
      </div>

      <div>
        <Label htmlFor="notes">Catatan Tambahan (Kebutuhan Pemandu / Khusus)</Label>
        <textarea
          id="notes"
          rows={3}
          value={formData.notes}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          placeholder="Tuliskan jika ada kebutuhan khusus atau permohonan pemandu edukasi..."
          className="mt-1.5 w-full rounded-xl border border-brand-orange-200 bg-white p-3 text-sm text-brand-ink focus:border-brand-orange-500 focus:outline-none focus:ring-2 focus:ring-brand-orange-200"
        />
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
        <p className="text-xs text-brand-ink-muted">
          * Konfirmasi resmi akan dikirim melalui WhatsApp atau Telepon oleh staf situs.
        </p>
        <Button
          type="submit"
          disabled={loading}
          className="w-full sm:w-auto min-w-[180px] bg-brand-orange-500 hover:bg-brand-orange-600 text-white font-bold"
        >
          {loading ? (
            'Mengirim...'
          ) : (
            <span className="flex items-center gap-2">
              <Send className="w-4 h-4" /> Ajukan Reservasi
            </span>
          )}
        </Button>
      </div>
    </form>
  );
}
