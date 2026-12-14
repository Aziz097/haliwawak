'use client';

import { useState, useEffect, useCallback } from 'react';
import { Trash2, Save } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';

const CATEGORIES = ['Spesies', 'Kegiatan', 'Fasilitas Situs', 'Artefak', 'Umum'];

interface MediaItem {
  id: number;
  filename: string;
  originalName: string | null;
  url: string | null;
  altText: string | null;
  title?: string | null;
  photographer?: string | null;
  category?: string | null;
  tags?: string[] | null;
  mimeType?: string | null;
  sizeBytes?: number | null;
  width?: number | null;
  height?: number | null;
}

interface MediaEditForm {
  title: string;
  altText: string;
  photographer: string;
  category: string;
  tags: string;
}

export default function AdminMediaPage() {
  const [media, setMedia] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<MediaItem | null>(null);
  const [editForm, setEditForm] = useState<MediaEditForm | null>(null);

  const fetchMedia = useCallback(() => {
    fetch('/api/media')
      .then((r) => r.json())
      .then((data) => {
        setMedia(Array.isArray(data) ? (data as MediaItem[]) : []);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    fetchMedia();
  }, [fetchMedia]);

  const handleDelete = async (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    if (!confirm('Hapus media ini?')) return;
    await fetch(`/api/media/${id}`, { method: 'DELETE' });
    if (selected?.id === id) {
      setSelected(null);
      setEditForm(null);
    }
    fetchMedia();
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('file', file);
    const res = await fetch('/api/upload', { method: 'POST', body: formData });
    const data = await res.json();
    if (data.url) {
      await fetch('/api/media', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          filename: data.filename,
          originalName: file.name,
          url: data.url,
          mimeType: file.type,
          sizeBytes: file.size,
        }),
      });
      fetchMedia();
    }
    e.target.value = '';
  };

  const openDetail = (m: MediaItem) => {
    setSelected(m);
    setEditForm({
      title: m.title || '',
      altText: m.altText || '',
      photographer: m.photographer || '',
      category: m.category || 'Umum',
      tags: Array.isArray(m.tags) ? m.tags.join(', ') : '',
    });
  };

  const handleSave = async () => {
    if (!selected || !editForm) return;
    const tagsArray = editForm.tags
      .split(',')
      .map((t: string) => t.trim())
      .filter(Boolean);
    const res = await fetch(`/api/media/${selected.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: editForm.title,
        altText: editForm.altText,
        photographer: editForm.photographer,
        category: editForm.category,
        tags: tagsArray,
      }),
    });
    const updated = await res.json();
    setMedia((prev) => prev.map((m) => (m.id === selected.id ? { ...m, ...updated } : m)));
    setSelected(null);
    setEditForm(null);
  };

  if (loading) return <p className="text-brand-ink-muted">Memuat...</p>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-heading text-2xl font-bold text-brand-ink">Media</h1>
        <label className="flex items-center gap-2 bg-brand-orange-600 hover:bg-brand-orange-700 text-white px-4 py-2.5 rounded-[1rem] text-sm font-bold transition-all cursor-pointer">
          Upload Media
          <input type="file" accept="image/*" onChange={handleUpload} className="hidden" />
        </label>
      </div>

      {media.length === 0 ? (
        <p className="text-brand-ink-muted text-center py-12">
          Belum ada media. Upload gambar untuk digunakan pada spesies dan artikel.
        </p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {media.map((m) => (
            <div
              key={m.id}
              className="group relative bg-white border border-brand-orange-100 rounded-[1.618rem] overflow-hidden hover:shadow-md hover:border-brand-orange-600/30 transition-all"
            >
              <button
                type="button"
                onClick={() => openDetail(m)}
                aria-label={`Lihat detail media ${m.originalName || m.filename}`}
                className="w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange-600"
              >
                <div className="aspect-square overflow-hidden">
                  {m.url ? (
                    <img
                      src={m.url}
                      alt={m.altText || m.originalName || ''}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-brand-ink-muted text-xs">
                      No preview
                    </div>
                  )}
                </div>
                <p className="text-[11px] text-brand-ink px-2 py-1.5 truncate font-medium">
                  {m.originalName || m.filename}
                </p>
              </button>
              <button
                type="button"
                aria-label={`Hapus media ${m.originalName || m.filename}`}
                onClick={(e) => handleDelete(e, m.id)}
                className="absolute top-2 right-2 p-2 bg-white/95 rounded-full text-danger shadow-sm opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 focus-visible:opacity-100 hover:bg-danger/10 transition-opacity"
              >
                <Trash2 aria-hidden="true" className="w-4 h-4" />
              </button>
              {m.category && m.category !== 'Umum' && (
                <span className="pointer-events-none absolute top-2 left-2 text-[10px] bg-brand-orange-600 text-white px-2 py-0.5 rounded-[1rem] font-medium">
                  {m.category}
                </span>
              )}
            </div>
          ))}
        </div>
      )}

      <Dialog
        open={!!(selected && editForm)}
        onOpenChange={(o) => {
          if (!o) {
            setSelected(null);
            setEditForm(null);
          }
        }}
      >
        <DialogContent className="max-w-2xl p-0">
          {selected && editForm && (
            <>
              <DialogHeader className="mb-0 border-b border-brand-orange-100 p-5">
                <DialogTitle>Detail Media</DialogTitle>
              </DialogHeader>

              <div className="p-5">
                <div className="mb-5 rounded-[1.618rem] overflow-hidden bg-brand-bg border border-brand-orange-100">
                  {selected.url ? (
                    <img
                      src={selected.url}
                      alt={editForm.altText || selected.originalName || ''}
                      className="w-full max-h-80 object-contain"
                    />
                  ) : (
                    <div className="h-48 flex items-center justify-center text-brand-ink-muted">
                      No preview
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label
                      htmlFor="media2-1"
                      className="block text-sm font-medium text-brand-ink mb-1.5"
                    >
                      Judul
                    </label>
                    <Input
                      id="media2-1"
                      value={editForm.title}
                      onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                      placeholder="Judul media"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="media-1"
                      className="block text-sm font-medium text-brand-ink mb-1.5"
                    >
                      Fotografer
                    </label>
                    <Input
                      id="media-1"
                      value={editForm.photographer}
                      onChange={(e) => setEditForm({ ...editForm, photographer: e.target.value })}
                      placeholder="Nama fotografer"
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <label
                    htmlFor="media-2"
                    className="block text-sm font-medium text-brand-ink mb-1.5"
                  >
                    Alt Text
                  </label>
                  <Input
                    id="media-2"
                    value={editForm.altText}
                    onChange={(e) => setEditForm({ ...editForm, altText: e.target.value })}
                    placeholder="Deskripsi alternatif gambar"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label
                      htmlFor="media-3"
                      className="block text-sm font-medium text-brand-ink mb-1.5"
                    >
                      Kategori
                    </label>
                    <select
                      id="media-3"
                      value={editForm.category}
                      onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
                      className="w-full px-4 py-2.5 bg-brand-bg border border-brand-orange-100 rounded-[1rem] text-sm focus:outline-none focus:border-brand-orange-600 focus:ring-1 focus:ring-brand-orange-600"
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="media-4"
                      className="block text-sm font-medium text-brand-ink mb-1.5"
                    >
                      Tag
                    </label>
                    <Input
                      id="media-4"
                      value={editForm.tags}
                      onChange={(e) => setEditForm({ ...editForm, tags: e.target.value })}
                      placeholder="Pisahkan dengan koma"
                    />
                  </div>
                </div>

                <div className="bg-brand-bg rounded-[1.618rem] p-4 text-xs text-brand-ink-muted space-y-1 mb-5 border border-brand-orange-100">
                  <p>
                    <span className="font-medium text-brand-ink">File:</span>{' '}
                    {selected.originalName}
                  </p>
                  <p>
                    <span className="font-medium text-brand-ink">Tipe:</span> {selected.mimeType}
                  </p>
                  <p>
                    <span className="font-medium text-brand-ink">Ukuran:</span>{' '}
                    {selected.sizeBytes ? `${(selected.sizeBytes / 1024).toFixed(1)} KB` : '-'}
                  </p>
                  {selected.width && selected.height && (
                    <p>
                      <span className="font-medium text-brand-ink">Dimensi:</span> {selected.width}{' '}
                      × {selected.height}
                    </p>
                  )}
                </div>

                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSelected(null);
                      setEditForm(null);
                    }}
                    className="px-5 py-2.5 rounded-[1rem] text-sm font-medium text-brand-ink-muted hover:bg-brand-bg transition-colors"
                  >
                    Batal
                  </button>
                  <button
                    type="button"
                    onClick={handleSave}
                    className="flex items-center gap-2 bg-brand-orange-600 hover:bg-brand-orange-700 text-white px-5 py-2.5 rounded-[1rem] text-sm font-bold transition-all"
                  >
                    <Save aria-hidden="true" className="w-4 h-4" />
                    Simpan
                  </button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
