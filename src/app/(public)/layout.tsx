import Navbar from '@/components/landing/navbar';
import Footer from '@/components/landing/footer';

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Langsung ke konten utama
      </a>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}
