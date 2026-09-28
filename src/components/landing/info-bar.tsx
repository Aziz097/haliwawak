import { MapPin, Clock, Ticket } from 'lucide-react';

const ITEMS = [
  { icon: MapPin, label: 'Lokasi', value: 'Lampung Timur, Lampung' },
  { icon: Clock, label: 'Jam Operasional', value: 'Sen–Min, 08.00–16.00 WIB' },
  { icon: Ticket, label: 'Tiket Masuk', value: 'Gratis' },
];

export default function InfoBar() {
  return (
    <section className="bg-brand-surface py-8">
      <div className="page-container">
        <div className="grid grid-cols-1 gap-4 rounded-[2rem] border-2 border-brand-surface-tint bg-brand-bg p-6 sm:grid-cols-3">
          {ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-orange-500/10 text-brand-orange-500">
                  <Icon className="h-5 w-5" strokeWidth={2} />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-ink-muted">
                    {item.label}
                  </p>
                  <p className="font-heading text-lg font-semibold text-brand-ink">{item.value}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
