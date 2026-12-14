import { Suspense } from 'react';
import Navbar from '@/components/landing/navbar';
import Footer from '@/components/landing/footer';
import PageTracker from '@/components/shared/page-tracker';

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Langsung ke konten utama
      </a>
      <Navbar />
      {children}
      <Footer />
      <Suspense fallback={null}>
        <PageTracker />
      </Suspense>
    </>
  );
}
