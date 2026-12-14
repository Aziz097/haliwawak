import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Masuk Admin - Eduwisata Polinator Pugung Raharjo',
  robots: { index: false, follow: false },
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return children;
}
