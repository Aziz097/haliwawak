'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import {
  BarChart3,
  Eye,
  Users,
  FileText,
  Globe,
  MapPin,
  Share2,
  Smartphone,
  ExternalLink,
  Bug,
} from 'lucide-react';

interface AnalyticsPayload {
  days: number;
  summary: {
    totalViews: number;
    uniqueVisitors: number;
    articleViews: number;
    pageViewsCount: number;
    speciesViews: number;
  };
  dailyTrend: Array<{ date: string; views: number; uniqueVisitors: number }>;
  topArticles: Array<{
    path: string;
    slug: string | null;
    title: string | null;
    category: string | null;
    views: number;
    uniqueVisitors: number;
  }>;
  topPages: Array<{
    path: string;
    label: string;
    views: number;
    uniqueVisitors: number;
  }>;
  topSpecies: Array<{
    path: string;
    slug: string | null;
    commonName: string | null;
    views: number;
    uniqueVisitors: number;
  }>;
  locations: Array<{
    city: string;
    region: string;
    country: string;
    views: number;
    uniqueVisitors: number;
  }>;
  sources: Array<{
    label: string;
    referrer: string;
    utmSource: string | null;
    views: number;
    uniqueVisitors: number;
  }>;
  devices: Array<{ device: string; views: number }>;
}

const RANGES = [7, 30, 90] as const;

export default function AdminAnalyticsPage() {
  const [days, setDays] = useState<number>(30);
  const [data, setData] = useState<AnalyticsPayload | null>(null);
  const [loading, setLoading] = useState(true);

  const loadAnalytics = useCallback(async (rangeDays: number) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/analytics?days=${rangeDays}`);
      if (res.ok) {
        setData(await res.json());
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadAnalytics(days);
  }, [days, loadAnalytics]);

  const maxDaily = Math.max(1, ...(data?.dailyTrend.map((d) => d.views) ?? [1]));

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-xs font-bold text-brand-orange-600 uppercase tracking-wider mb-1">
            Hybrid Analytics
          </p>
          <h1 className="font-heading text-2xl md:text-3xl font-bold text-brand-ink">
            Statistik Pengunjung Artikel &amp; Halaman
          </h1>
          <p className="text-sm text-brand-ink-muted mt-1">
            Indeks kunjungan first-party (kebal ad-blocker) lengkap dengan asal wilayah dan sumber trafik.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-[1rem] border border-brand-orange-100 bg-white p-1">
            {RANGES.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setDays(r)}
                aria-pressed={days === r}
                className={`rounded-[0.75rem] px-3 py-1.5 text-xs font-bold transition-colors ${
                  days === r
                    ? 'bg-brand-orange-600 text-white'
                    : 'text-brand-ink-muted hover:bg-brand-bg'
                }`}
              >
                {r} Hari
              </button>
            ))}
          </div>

          <a
            href="https://analytics.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-[1rem] border border-brand-orange-200 bg-white px-3.5 py-2 text-xs font-semibold text-brand-orange-700 hover:bg-brand-orange-50 transition-colors"
          >
            Buka GA4 (PKM BIMA) <ExternalLink className="size-3.5" />
          </a>
        </div>
      </div>

      {loading ? (
        <div className="rounded-[1.618rem] border border-brand-orange-100 bg-white p-12 text-center text-sm text-brand-ink-muted">
          Memuat indeks analitik pengunjung...
        </div>
      ) : !data ? (
        <div className="rounded-[1.618rem] border border-brand-orange-100 bg-white p-12 text-center text-sm text-brand-ink-muted">
          Data analitik belum tersedia.
        </div>
      ) : (
        <>
          {/* Summary KPI */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: Eye, label: 'Total Tayangan', value: data.summary.totalViews },
              { icon: Users, label: 'Pengunjung Unik', value: data.summary.uniqueVisitors },
              { icon: FileText, label: 'Pembaca Artikel', value: data.summary.articleViews },
              { icon: Globe, label: 'Kunjungan Halaman', value: data.summary.pageViewsCount },
            ].map((kpi) => (
              <div
                key={kpi.label}
                className="rounded-[1.618rem] border border-brand-orange-100 bg-white p-5 flex items-start gap-3"
              >
                <div className="size-10 rounded-[1rem] bg-brand-orange-50 text-brand-orange-600 flex items-center justify-center shrink-0">
                  <kpi.icon className="size-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-brand-ink leading-none">{kpi.value}</p>
                  <p className="text-xs font-medium text-brand-orange-600 mt-1">{kpi.label}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Daily Trend Chart */}
          <section className="rounded-[1.618rem] border border-brand-orange-100 bg-white p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <BarChart3 className="size-4 text-brand-orange-600" />
                <h2 className="text-sm font-bold text-brand-ink">
                  Tren Kunjungan Harian ({data.days} Hari Terakhir)
                </h2>
              </div>
              <span className="text-xs text-brand-ink-muted">
                {data.dailyTrend.length} hari tercatat
              </span>
            </div>

            {data.dailyTrend.length === 0 ? (
              <p className="py-8 text-center text-sm text-brand-ink-muted">
                Belum ada rekaman kunjungan pada rentang waktu ini.
              </p>
            ) : (
              <div className="flex items-end gap-1.5 h-44 pt-4 overflow-x-auto">
                {data.dailyTrend.map((d) => {
                  const pct = Math.max(8, Math.round((d.views / maxDaily) * 100));
                  return (
                    <div
                      key={d.date}
                      className="flex-1 min-w-[26px] flex flex-col items-center gap-1.5 group"
                      title={`${d.date}: ${d.views} tayangan (${d.uniqueVisitors} unik)`}
                    >
                      <span className="text-[10px] font-semibold text-brand-ink-muted">
                        {d.views}
                      </span>
                      <div className="w-full h-28 flex items-end justify-center">
                        <div
                          className="w-full max-w-[32px] rounded-t-md bg-brand-orange-500 group-hover:bg-brand-orange-600 transition-colors"
                          style={{ height: `${pct}%` }}
                        />
                      </div>
                      <span className="text-[10px] text-brand-ink-muted">
                        {d.date.slice(5)}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Articles & Pages Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Top Articles */}
            <section className="rounded-[1.618rem] border border-brand-orange-100 bg-white p-6">
              <div className="flex items-center gap-2 mb-4">
                <FileText className="size-4 text-brand-orange-600" />
                <h2 className="text-sm font-bold text-brand-ink">Artikel Paling Banyak Dibaca</h2>
              </div>
              {data.topArticles.length === 0 ? (
                <p className="py-8 text-center text-sm text-brand-ink-muted">
                  Belum ada data pembaca artikel.
                </p>
              ) : (
                <div className="divide-y divide-brand-orange-100">
                  {data.topArticles.map((art) => (
                    <div key={art.path} className="py-3 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <Link
                          href={art.path}
                          target="_blank"
                          className="text-sm font-semibold text-brand-ink hover:text-brand-orange-600 truncate block"
                        >
                          {art.title || art.slug || art.path}
                        </Link>
                        <p className="text-xs text-brand-ink-muted truncate">
                          {art.category ? `${art.category} • ` : ''}
                          {art.path}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-sm font-bold text-brand-ink">{art.views} views</p>
                        <p className="text-[11px] text-brand-ink-muted">
                          {art.uniqueVisitors} unik
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Top Pages */}
            <section className="rounded-[1.618rem] border border-brand-orange-100 bg-white p-6">
              <div className="flex items-center gap-2 mb-4">
                <Globe className="size-4 text-brand-orange-600" />
                <h2 className="text-sm font-bold text-brand-ink">Halaman Website Terpopuler</h2>
              </div>
              {data.topPages.length === 0 ? (
                <p className="py-8 text-center text-sm text-brand-ink-muted">
                  Belum ada data kunjungan halaman.
                </p>
              ) : (
                <div className="divide-y divide-brand-orange-100">
                  {data.topPages.map((pg) => (
                    <div key={pg.path} className="py-3 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-brand-ink truncate">{pg.label}</p>
                        <p className="text-xs text-brand-ink-muted truncate">{pg.path}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-sm font-bold text-brand-ink">{pg.views} views</p>
                        <p className="text-[11px] text-brand-ink-muted">
                          {pg.uniqueVisitors} unik
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>

          {/* Locations, Traffic Sources & Devices/Species */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Geographic Origins */}
            <section className="rounded-[1.618rem] border border-brand-orange-100 bg-white p-6">
              <div className="flex items-center gap-2 mb-4">
                <MapPin className="size-4 text-brand-orange-600" />
                <h2 className="text-sm font-bold text-brand-ink">Asal Kota &amp; Wilayah</h2>
              </div>
              {data.locations.length === 0 ? (
                <p className="py-6 text-center text-sm text-brand-ink-muted">
                  Belum ada data lokasi.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {data.locations.map((loc, idx) => (
                    <div
                      key={`${loc.city}-${loc.region}-${loc.country}-${idx}`}
                      className="flex items-center justify-between text-sm"
                    >
                      <div className="min-w-0">
                        <p className="font-medium text-brand-ink truncate">{loc.city}</p>
                        <p className="text-xs text-brand-ink-muted">
                          {[loc.region, loc.country].filter(Boolean).join(', ')}
                        </p>
                      </div>
                      <span className="font-bold text-brand-ink shrink-0">{loc.views}</span>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Traffic Sources */}
            <section className="rounded-[1.618rem] border border-brand-orange-100 bg-white p-6">
              <div className="flex items-center gap-2 mb-4">
                <Share2 className="size-4 text-brand-orange-600" />
                <h2 className="text-sm font-bold text-brand-ink">Sumber Trafik &amp; UTM</h2>
              </div>
              {data.sources.length === 0 ? (
                <p className="py-6 text-center text-sm text-brand-ink-muted">
                  Belum ada data sumber trafik.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {data.sources.map((src, idx) => (
                    <div
                      key={`${src.label}-${src.referrer}-${idx}`}
                      className="flex items-center justify-between text-sm"
                    >
                      <div className="min-w-0">
                        <p className="font-medium text-brand-ink truncate">{src.label}</p>
                        {src.utmSource && (
                          <p className="text-xs text-brand-ink-muted truncate">
                            Referrer: {src.referrer}
                          </p>
                        )}
                      </div>
                      <span className="font-bold text-brand-ink shrink-0">{src.views}</span>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Devices & Top Species */}
            <section className="rounded-[1.618rem] border border-brand-orange-100 bg-white p-6 space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Smartphone className="size-4 text-brand-orange-600" />
                  <h2 className="text-sm font-bold text-brand-ink">Perangkat Pengunjung</h2>
                </div>
                {data.devices.length === 0 ? (
                  <p className="text-sm text-brand-ink-muted">Belum ada data perangkat.</p>
                ) : (
                  <div className="space-y-2">
                    {data.devices.map((dev) => (
                      <div
                        key={dev.device}
                        className="flex items-center justify-between rounded-lg bg-brand-bg px-3 py-2 text-sm"
                      >
                        <span className="capitalize font-medium text-brand-ink">{dev.device}</span>
                        <span className="font-bold text-brand-orange-700">{dev.views}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Bug className="size-4 text-brand-orange-600" />
                  <h2 className="text-sm font-bold text-brand-ink">Spesies Paling Dilihat</h2>
                </div>
                {data.topSpecies.length === 0 ? (
                  <p className="text-sm text-brand-ink-muted">Belum ada kunjungan detail spesies.</p>
                ) : (
                  <div className="space-y-1.5">
                    {data.topSpecies.slice(0, 5).map((sp) => (
                      <div
                        key={sp.path}
                        className="flex items-center justify-between text-xs text-brand-ink"
                      >
                        <span className="truncate font-medium">
                          {sp.commonName || sp.slug || sp.path}
                        </span>
                        <span className="font-bold text-brand-ink-muted shrink-0 ml-2">
                          {sp.views}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>
          </div>
        </>
      )}
    </div>
  );
}
