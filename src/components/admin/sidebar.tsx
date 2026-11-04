'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Bug,
  FileText,
  Image,
  Users,
  Settings,
  LogOut,
  LayoutList,
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const NAV = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard, group: 'Menu Utama' },
  { href: '/admin/posts', label: 'Spesies', icon: Bug, group: 'Menu Utama' },
  { href: '/admin/konten', label: 'Konten', icon: FileText, group: 'Menu Utama' },
  { href: '/admin/reservasi', label: 'Reservasi', icon: CalendarCheck, group: 'Menu Utama' },
  { href: '/admin/pages', label: 'Halaman Statis', icon: LayoutList, group: 'Menu Utama' },
  { href: '/admin/media', label: 'Media', icon: Image, group: 'Menu Utama' },
  { href: '/admin/users', label: 'Pengguna', icon: Users, group: 'Sistem' },
  { href: '/admin/settings', label: 'Pengaturan', icon: Settings, group: 'Sistem' },
];

const GROUPS = ['Menu Utama', 'Sistem'];

const ROLE_LABEL: Record<string, string> = {
  super_admin: 'Super Admin',
  admin: 'Admin',
  editor: 'Editor',
};

/**
 * Admin navigation.
 *
 * - Desktop (md+): fixed rail, collapsible 260px ⇄ 72px. The content column in
 *   `admin/layout.tsx` is the next sibling and reads the state through
 *   `peer-data-[collapsed=true]`, so the margin follows the rail with no shared
 *   state or context.
 * - Mobile: off-canvas drawer behind a hamburger button, with an overlay.
 *   Collapse does not apply there; the drawer is always full width.
 */
export default function AdminSidebar({ user }: { user?: { name: string; role: string } }) {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [open, setOpen] = useState(false);

  // Rail is icon-only only on desktop when collapsed.
  const iconOnly = collapsed && !open;

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/login');
  };

  return (
    <>
      {/* Mobile top bar with menu button */}
      <div className="fixed inset-x-0 top-0 z-40 flex h-14 items-center gap-3 bg-brand-ink px-3 text-white md:hidden">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Buka menu"
          aria-expanded={open}
          className="flex size-10 items-center justify-center rounded-lg hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange-300"
        >
          <Menu className="size-5" />
        </button>
        <span className="font-heading text-lg font-bold">CMS Pugung</span>
      </div>

      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-brand-ink/50 md:hidden"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        data-collapsed={collapsed}
        className={cn(
          'peer fixed bottom-0 left-0 top-0 z-50 flex w-[260px] flex-col bg-brand-ink text-white transition-all duration-300',
          open ? 'translate-x-0' : '-translate-x-full',
          'md:translate-x-0',
          collapsed && 'md:w-[72px]',
        )}
      >
        <div
          className={cn(
            'flex items-center gap-3 border-b border-white/10 p-5',
            iconOnly && 'md:justify-center md:gap-0',
          )}
        >
          <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-orange-600">
            <Bug className="size-5 text-white" />
          </div>
          <span
            className={cn('font-heading text-lg font-bold tracking-tight', iconOnly && 'md:hidden')}
          >
            CMS Pugung
          </span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Tutup menu"
            className="ml-auto flex size-9 items-center justify-center rounded-lg hover:bg-white/10 md:hidden"
          >
            <X className="size-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto overflow-x-hidden py-4">
          {GROUPS.map((group) => (
            <div key={group} className="mb-4">
              <p
                className={cn(
                  'mb-2 px-5 text-[10px] font-bold uppercase tracking-widest text-white/40',
                  iconOnly && 'md:hidden',
                )}
              >
                {group}
              </p>
              {NAV.filter((n) => n.group === group).map(({ href, label, icon: Icon }) => {
                const isActive =
                  pathname === href || (href !== '/admin' && pathname.startsWith(href));
                return (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setOpen(false)}
                    title={iconOnly ? label : undefined}
                    aria-current={isActive ? 'page' : undefined}
                    className={cn(
                      'flex items-center gap-3 px-5 py-2.5 text-sm font-medium transition-colors',
                      iconOnly && 'md:justify-center md:px-3',
                      isActive
                        ? 'bg-brand-orange-600 font-semibold text-white'
                        : 'text-white/60 hover:bg-white/10 hover:text-white',
                    )}
                  >
                    <Icon className="size-[18px] shrink-0" />
                    <span className={cn(iconOnly && 'md:hidden')}>{label}</span>
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="border-t border-white/10 p-4">
          <div className={cn('mb-3 flex items-center gap-3 px-2', iconOnly && 'md:hidden')}>
            <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-orange-600 text-xs font-bold">
              {(user?.name ?? '?').charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-white">{user?.name ?? 'Pengguna'}</p>
              <p className="truncate text-[11px] text-white/40">
                {ROLE_LABEL[user?.role ?? ''] ?? user?.role ?? '-'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            title={iconOnly ? 'Keluar' : undefined}
            className={cn(
              'flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium text-red-300 transition-colors hover:bg-red-500/10',
              iconOnly && 'md:justify-center md:px-3',
            )}
          >
            <LogOut className="size-[18px] shrink-0" />
            <span className={cn(iconOnly && 'md:hidden')}>Keluar</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setCollapsed(!collapsed)}
          aria-label={collapsed ? 'Perluas sidebar' : 'Ciutkan sidebar'}
          aria-expanded={!collapsed}
          className="absolute -right-3 top-20 z-10 hidden size-6 cursor-pointer items-center justify-center rounded-full bg-brand-orange-600 shadow-lg transition-colors hover:bg-brand-orange-700 md:flex"
        >
          {collapsed ? (
            <ChevronRight className="size-3.5 text-white" />
          ) : (
            <ChevronLeft className="size-3.5 text-white" />
          )}
        </button>
      </aside>
    </>
  );
}
