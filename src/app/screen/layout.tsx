import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Layar Kiosk - Eduwisata Polinator Pugung Raharjo',
};

export default function ScreenLayout({ children }: { children: React.ReactNode }) {
  return children;
}
