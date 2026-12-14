'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Plus, Edit, Trash2, Search, Bug, ChevronLeft, ChevronRight } from 'lucide-react';
import IucnBadge from '@/components/shared/iucn-badge';
import { toast } from '@/components/shared/toast';

const PAGE_SIZE = 20;

interface SpeciesListItem {
  id: number;
  commonName: string;
  scientificName: string;
  family: string;
  iucnStatus: string | null;
  isPublished: boolean;
  primaryPhotoUrl: string | null;
}

export default function AdminPostsPage() {
  const [posts, setPosts] = useState<SpeciesListItem[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [bulkBusy, setBulkBusy] = useState(false);

  const fetchPosts = () => {
    fetch('/api/posts')
      .then((r) => r.json())
      .then((data) => {
        setPosts(Array.isArray(data) ? (data as SpeciesListItem[]) : []);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm('Hapus spesies ini?')) return;
    await fetch(`/api/posts/${id}`, { method: 'DELETE' });
    setSelectedIds((prev) => prev.filter((item) => item !== id));
    toast.success('Spesies dihapus');
    fetchPosts();
  };

  const handleBulkAction = async (action: 'publish' | 'archive' | 'delete') => {
    if (selectedIds.length === 0) return;
    if (action === 'delete' && !confirm(`Hapus ${selectedIds.length} spesies terpilih?`)) return;
    setBulkBusy(true);
    try {
      const res = await fetch('/api/posts/bulk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, ids: selectedIds }),
      });
      if (!res.ok) throw new Error('Gagal memproses aksi massal');
      const labels = {
        publish: 'Spesies terpilih dipublikasikan',
        archive: 'Spesies terpilih dijadikan draft',
        delete: 'Spesies terpilih dihapus',
      };
      toast.success(labels[action]);
      setSelectedIds([]);
      fetchPosts();
    } catch {
      toast.error('Gagal memproses perubahan massal');
    } finally {
      setBulkBusy(false);
    }
  };

  const filtered = posts.filter(
    (p) =>
      !search ||
      p.commonName?.toLowerCase().includes(search.toLowerCase()) ||
      p.scientificName?.toLowerCase().includes(search.toLowerCase()),
  );

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  useEffect(() => {
    setPage(1);
  }, [search]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="flex items-center gap-3 text-brand-ink-muted">
          <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
              fill="none"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
          <span className="text-sm font-medium">Memuat data spesies...</span>
        </div>
      </div>
    );
  }

  const allOnPageSelected =
    paginated.length > 0 && paginated.every((p) => selectedIds.includes(p.id));

  const toggleSelectAll = () => {
    if (allOnPageSelected) {
      const pageSet = new Set(paginated.map((p) => p.id));
      setSelectedIds((prev) => prev.filter((id) => !pageSet.has(id)));
    } else {
      setSelectedIds((prev) => Array.from(new Set([...prev, ...paginated.map((p) => p.id)])));
    }
  };

  const toggleSelectOne = (id: number) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <p className="text-xs font-bold text-brand-orange-600 uppercase tracking-wider mb-1">
          Ringkasan Sistem
        </p>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-heading text-2xl font-bold text-brand-ink">Spesies</h1>
            <p className="text-sm text-brand-ink-muted mt-1">{filtered.length} spesies terdaftar</p>
          </div>
          <Link
            href="/admin/posts/new"
            className="inline-flex items-center gap-2 bg-brand-orange-600 hover:bg-brand-orange-700 text-white px-4 py-2.5 rounded-[1rem] text-sm font-semibold transition-colors shadow-sm"
          >
            <Plus className="w-4 h-4" />
            Tambah Spesies
          </Link>
        </div>
      </div>

      {/* Search */}
      <search aria-label="Cari spesies">
        <div className="relative">
          <Search
            aria-hidden="true"
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-ink-muted"
          />
          <input
            type="search"
            aria-label="Cari spesies berdasarkan nama umum atau ilmiah"
            placeholder="Cari berdasarkan nama umum atau nama ilmiah..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-[1rem] border border-brand-orange-100 bg-brand-bg text-brand-ink text-sm placeholder:text-brand-ink-muted focus:outline-none focus:border-brand-orange-600 focus:ring-1 focus:ring-brand-orange-600 transition-colors"
          />
        </div>
      </search>

      {/* Bulk Action Bar */}
      {selectedIds.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[1rem] border border-brand-orange-200 bg-brand-orange-50 px-4 py-3 text-sm">
          <span className="font-semibold text-brand-ink">
            {selectedIds.length} spesies dipilih
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={bulkBusy}
              onClick={() => handleBulkAction('publish')}
              className="rounded-lg bg-success px-3 py-1.5 text-xs font-semibold text-white hover:opacity-90 disabled:opacity-50"
            >
              Publikasikan
            </button>
            <button
              type="button"
              disabled={bulkBusy}
              onClick={() => handleBulkAction('archive')}
              className="rounded-lg border border-brand-orange-200 bg-white px-3 py-1.5 text-xs font-semibold text-brand-ink hover:bg-brand-bg disabled:opacity-50"
            >
              Jadikan Draft
            </button>
            <button
              type="button"
              disabled={bulkBusy}
              onClick={() => handleBulkAction('delete')}
              className="rounded-lg bg-danger px-3 py-1.5 text-xs font-semibold text-white hover:opacity-90 disabled:opacity-50"
            >
              Hapus Terpilih
            </button>
            <button
              type="button"
              onClick={() => setSelectedIds([])}
              className="px-2 py-1.5 text-xs text-brand-ink-muted hover:text-brand-ink"
            >
              Batal
            </button>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="bg-white border border-brand-orange-100 rounded-[1.618rem] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-brand-bg border-b border-brand-orange-100">
              <tr>
                <th className="w-10 px-4 py-3 text-left">
                  <input
                    type="checkbox"
                    checked={allOnPageSelected}
                    onChange={toggleSelectAll}
                    aria-label="Pilih semua spesies pada halaman ini"
                    className="size-4 accent-brand-orange-600 rounded"
                  />
                </th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-brand-ink-muted uppercase tracking-wider">
                  Foto
                </th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-brand-ink-muted uppercase tracking-wider">
                  Nama Umum
                </th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-brand-ink-muted uppercase tracking-wider">
                  Nama Ilmiah
                </th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-brand-ink-muted uppercase tracking-wider">
                  Famili
                </th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-brand-ink-muted uppercase tracking-wider">
                  Status IUCN
                </th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-brand-ink-muted uppercase tracking-wider">
                  Status
                </th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-brand-ink-muted uppercase tracking-wider">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-orange-100">
              {paginated.map((p) => (
                <tr key={p.id} className="hover:bg-brand-bg transition-colors">
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selectedIds.includes(p.id)}
                      onChange={() => toggleSelectOne(p.id)}
                      aria-label={`Pilih ${p.commonName}`}
                      className="size-4 accent-brand-orange-600 rounded"
                    />
                  </td>
                  <td className="px-4 py-3">
                    {p.primaryPhotoUrl ? (
                      <img
                        src={p.primaryPhotoUrl}
                        alt={p.commonName}
                        className="w-8 h-8 rounded-full object-cover border border-brand-orange-100"
                      />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-brand-bg border border-brand-orange-100 flex items-center justify-center">
                        <Bug className="w-4 h-4 text-brand-ink-muted" />
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3 font-medium text-brand-ink">{p.commonName}</td>
                  <td className="px-4 py-3 text-brand-ink-muted italic">{p.scientificName}</td>
                  <td className="px-4 py-3 text-brand-ink-muted">{p.family}</td>
                  <td className="px-4 py-3">
                    <IucnBadge status={p.iucnStatus} />
                  </td>
                  <td className="px-4 py-3">
                    {p.isPublished ? (
                      <span className="text-xs font-semibold px-2.5 py-1 rounded-full text-success bg-success/10 border border-success/30">
                        Published
                      </span>
                    ) : (
                      <span className="text-xs font-semibold px-2.5 py-1 rounded-full text-brand-ink-muted bg-brand-orange-100">
                        Draft
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/admin/posts/${p.id}/edit`}
                        aria-label={`Edit ${p.commonName}`}
                        className="p-2 border border-brand-orange-100 rounded-[0.618rem] text-brand-ink-muted hover:text-brand-orange-600 hover:border-brand-orange-600/50 transition-colors"
                      >
                        <Edit aria-hidden="true" className="w-4 h-4" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleDelete(p.id)}
                        aria-label={`Hapus ${p.commonName}`}
                        className="p-2 border border-brand-orange-100 rounded-[0.618rem] text-brand-ink-muted hover:text-danger hover:border-danger/50 hover:bg-danger/10 transition-colors"
                      >
                        <Trash2 aria-hidden="true" className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-brand-ink-muted">
            <Bug className="w-10 h-10 mb-3" />
            <p className="text-sm font-medium">Tidak ada data ditemukan</p>
          </div>
        )}

        {totalPages > 1 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-brand-orange-100 bg-brand-bg">
            <p className="text-xs text-brand-ink-muted">
              Menampilkan {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)}{' '}
              dari {filtered.length} spesies
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Halaman sebelumnya"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="p-2 border border-brand-orange-100 rounded-[0.618rem] text-brand-ink-muted hover:text-brand-orange-600 hover:border-brand-orange-600/50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft aria-hidden="true" className="w-4 h-4" />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  type="button"
                  aria-current={n === page ? 'page' : undefined}
                  aria-label={`Halaman ${n}`}
                  onClick={() => setPage(n)}
                  className={`w-8 h-8 rounded-[0.618rem] text-xs font-semibold transition-colors ${
                    n === page
                      ? 'bg-brand-orange-600 text-white'
                      : 'text-brand-ink-muted hover:bg-brand-orange-50 hover:text-brand-orange-600'
                  }`}
                >
                  {n}
                </button>
              ))}
              <button
                type="button"
                aria-label="Halaman berikutnya"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="p-2 border border-brand-orange-100 rounded-[0.618rem] text-brand-ink-muted hover:text-brand-orange-600 hover:border-brand-orange-600/50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight aria-hidden="true" className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
