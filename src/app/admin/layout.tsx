import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { eq } from 'drizzle-orm';
import { db } from '@/db';
import { accounts } from '@/db/schema';
import AdminSidebar from '@/components/admin/sidebar';
import ToastContainer from '@/components/shared/toast';

export const metadata: Metadata = {
  title: 'Panel Admin - Eduwisata Polinator Pugung Raharjo',
  robots: { index: false, follow: false },
};

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const userId = cookieStore.get('auth_session')?.value;
  if (!userId) redirect('/login');

  const user = await db
    .select({ name: accounts.name, role: accounts.role })
    .from(accounts)
    .where(eq(accounts.id, Number(userId)))
    .limit(1)
    .then((r) => r[0]);

  return (
    <div className="min-h-screen flex bg-brand-bg">
      <AdminSidebar user={user} />
      <div className="min-h-screen min-w-0 flex-1 pt-14 transition-[margin] duration-300 md:ml-[260px] md:pt-0 md:peer-data-[collapsed=true]:ml-[72px]">
        <main className="mx-auto max-w-[1200px] p-3 text-brand-ink md:p-8">{children}</main>
      </div>
      <ToastContainer />
    </div>
  );
}
