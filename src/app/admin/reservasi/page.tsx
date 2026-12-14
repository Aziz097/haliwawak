'use client';

import { useEffect, useState, useCallback } from 'react';
import {
  Search,
  Filter,
  CheckCircle,
  XCircle,
  Clock,
  Trash2,
  Users,
  Phone,
  Mail,
  RefreshCw,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Reservation {
  id: number;
  groupName: string;
  institution: string | null;
  leaderName: string;
  phone: string;
  email: string | null;
  visitDate: string;
  visitTime: string;
  visitorCount: number;
  purpose: string;
  notes: string | null;
  status: string;
  createdAt: string;
}

export default function AdminReservasiPage() {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [updatingId, setUpdatingId] = useState<number | null>(null);

  const fetchReservations = useCallback(async () => {
    setLoading(true);
    try {
      const url =
        filterStatus !== 'all'
          ? `/api/reservations?status=${filterStatus}`
          : '/api/reservations';
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        setReservations(Array.isArray(data) ? data : []);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [filterStatus]);

  useEffect(() => {
    fetchReservations();
  }, [fetchReservations]);

  const updateStatus = async (id: number, newStatus: string) => {
    setUpdatingId(id);
    try {
      const res = await fetch(`/api/reservations/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        setReservations((prev) =>
          prev.map((r) => (r.id === id ? { ...r, status: newStatus } : r)),
        );
      }
    } catch (e) {
      console.error(e);
    } finally {
      setUpdatingId(null);
    }
  };

  const deleteReservation = async (id: number) => {
    if (!confirm('Apakah Anda yakin ingin menghapus catatan reservasi ini?')) return;
    setUpdatingId(id);
    try {
      const res = await fetch(`/api/reservations/${id}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        setReservations((prev) => prev.filter((r) => r.id !== id));
      }
    } catch (e) {
      console.error(e);
    } finally {
      setUpdatingId(null);
    }
  };

  const filtered = reservations.filter((r) => {
    const q = search.toLowerCase();
    return (
      r.groupName.toLowerCase().includes(q) ||
      r.leaderName.toLowerCase().includes(q) ||
      r.phone.toLowerCase().includes(q) ||
      (r.institution && r.institution.toLowerCase().includes(q))
    );
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'confirmed':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-semibold text-green-800">
            <CheckCircle className="size-3" /> Dikonfirmasi
          </span>
        );
      case 'completed':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-semibold text-blue-800">
            <CheckCircle className="size-3" /> Selesai Kunjungan
          </span>
        );
      case 'cancelled':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-semibold text-red-800">
            <XCircle className="size-3" /> Dibatalkan
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
            <Clock className="size-3" /> Menunggu Konfirmasi
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-brand-ink">
            Manajemen Reservasi Kunjungan
          </h1>
          <p className="text-sm text-brand-ink-muted">
            Daftar permohonan kunjungan rombongan, sekolah, dan penelitian ke Situs Pugung Raharjo.
          </p>
        </div>
        <Button
          type="button"
          onClick={fetchReservations}
          variant="outline"
          className="flex items-center gap-2"
        >
          <RefreshCw className={`size-4 ${loading ? 'animate-spin' : ''}`} /> Muat Ulang
        </Button>
      </div>

      {/* Filter and Search Bar */}
      <search
        aria-label="Cari dan filter reservasi"
        className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 bg-white p-4 rounded-xl border border-brand-surface-tint"
      >
        <div className="relative flex-1">
          <Search
            aria-hidden="true"
            className="absolute left-3 top-2.5 size-4 text-brand-ink-muted"
          />
          <input
            type="search"
            aria-label="Cari reservasi berdasarkan nama rombongan, koordinator, atau no HP"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nama rombongan, koordinator, no HP..."
            className="w-full pl-9 pr-4 py-2 text-sm rounded-lg border border-brand-orange-200 focus:outline-none focus:ring-2 focus:ring-brand-orange-400"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter aria-hidden="true" className="size-4 text-brand-ink-muted shrink-0" />
          <select
            aria-label="Filter status reservasi"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="text-sm rounded-lg border border-brand-orange-200 bg-white px-3 py-2 text-brand-ink focus:outline-none focus:ring-2 focus:ring-brand-orange-400"
          >
            <option value="all">Semua Status</option>
            <option value="pending">Menunggu Konfirmasi</option>
            <option value="confirmed">Dikonfirmasi</option>
            <option value="completed">Selesai Kunjungan</option>
            <option value="cancelled">Dibatalkan</option>
          </select>
        </div>
      </search>

      {/* Reservation Table */}
      <div className="overflow-x-auto rounded-xl border border-brand-surface-tint bg-white shadow-xs">
        <table className="w-full text-left text-sm">
          <thead className="bg-brand-surface-tint/40 text-xs uppercase tracking-wider text-brand-ink-muted border-b border-brand-surface-tint">
            <tr>
              <th className="px-4 py-3.5">Tanggal &amp; Waktu</th>
              <th className="px-4 py-3.5">Rombongan / Instansi</th>
              <th className="px-4 py-3.5">Koordinator &amp; Kontak</th>
              <th className="px-4 py-3.5 text-center">Jumlah</th>
              <th className="px-4 py-3.5">Tujuan &amp; Catatan</th>
              <th className="px-4 py-3.5">Status</th>
              <th className="px-4 py-3.5 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-surface-tint">
            {loading ? (
              <tr>
                <td colSpan={7} className="px-4 py-12 text-center text-brand-ink-muted">
                  Memuat data reservasi...
                </td>
              </tr>
            ) : filtered.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-12 text-center text-brand-ink-muted">
                  Belum ada data reservasi kunjungan yang sesuai.
                </td>
              </tr>
            ) : (
              filtered.map((item) => (
                <tr key={item.id} className="hover:bg-brand-bg/40 transition-colors">
                  <td className="px-4 py-3.5 whitespace-nowrap">
                    <p className="font-bold text-brand-ink">{item.visitDate}</p>
                    <p className="text-xs text-brand-ink-muted">Pukul {item.visitTime} WIB</p>
                  </td>
                  <td className="px-4 py-3.5">
                    <p className="font-semibold text-brand-ink">{item.groupName}</p>
                    {item.institution && (
                      <p className="text-xs text-brand-ink-muted">{item.institution}</p>
                    )}
                  </td>
                  <td className="px-4 py-3.5">
                    <p className="font-medium text-brand-ink">{item.leaderName}</p>
                    <p className="text-xs text-brand-orange-700 flex items-center gap-1 mt-0.5">
                      <Phone className="size-3" /> {item.phone}
                    </p>
                    {item.email && (
                      <a
                        href={`mailto:${item.email}`}
                        className="text-xs text-brand-ink-muted hover:text-brand-orange-700 flex items-center gap-1 underline-offset-2 hover:underline"
                        title={`Kirim email ke ${item.email}`}
                      >
                        <Mail className="size-3" /> {item.email}
                      </a>
                    )}
                  </td>
                  <td className="px-4 py-3.5 text-center whitespace-nowrap">
                    <span className="inline-flex items-center gap-1 font-bold text-brand-ink bg-brand-surface-tint/50 px-2 py-1 rounded-md text-xs">
                      <Users className="size-3" /> {item.visitorCount} org
                    </span>
                  </td>
                  <td className="px-4 py-3.5 max-w-xs">
                    <p className="font-medium text-xs text-brand-ink">{item.purpose}</p>
                    {item.notes && (
                      <p className="text-xs text-brand-ink-muted/80 truncate mt-0.5" title={item.notes}>
                        &ldquo;{item.notes}&rdquo;
                      </p>
                    )}
                  </td>
                  <td className="px-4 py-3.5 whitespace-nowrap">{getStatusBadge(item.status)}</td>
                  <td className="px-4 py-3.5 text-right whitespace-nowrap">
                    <div className="flex items-center justify-end gap-1.5">
                      {item.status === 'pending' && (
                        <Button
                          size="sm"
                          disabled={updatingId === item.id}
                          onClick={() => updateStatus(item.id, 'confirmed')}
                          className="bg-green-600 hover:bg-green-700 text-white text-xs h-8 px-2.5"
                        >
                          Konfirmasi
                        </Button>
                      )}
                      {item.status === 'confirmed' && (
                        <Button
                          size="sm"
                          disabled={updatingId === item.id}
                          onClick={() => updateStatus(item.id, 'completed')}
                          className="bg-blue-600 hover:bg-blue-700 text-white text-xs h-8 px-2.5"
                        >
                          Selesai
                        </Button>
                      )}
                      {item.status !== 'cancelled' && item.status !== 'completed' && (
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={updatingId === item.id}
                          onClick={() => updateStatus(item.id, 'cancelled')}
                          className="text-red-600 hover:bg-red-50 text-xs h-8 px-2"
                        >
                          Batal
                        </Button>
                      )}
                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        disabled={updatingId === item.id}
                        onClick={() => deleteReservation(item.id)}
                        aria-label={`Hapus reservasi ${item.groupName}`}
                        className="text-gray-400 hover:text-red-600 hover:bg-red-50 text-xs h-8 px-2"
                      >
                        <Trash2 aria-hidden="true" className="size-3.5" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
