'use client';

import Link from 'next/link';
import { Menu } from 'lucide-react';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

/** Mobile (< md) navigation: the desktop link row is hidden there. */
export default function MobileNav({ links }: { links: { label: string; href: string }[] }) {
  return (
    <Dialog>
      <DialogTrigger
        aria-label="Buka menu navigasi"
        className="flex size-11 items-center justify-center rounded-xl text-brand-ink hover:bg-brand-surface-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange-300 md:hidden"
      >
        <Menu className="size-6" />
      </DialogTrigger>
      <DialogContent className="max-w-sm">
        <DialogTitle className="mb-4">Menu</DialogTitle>
        <nav aria-label="Menu seluler" className="flex flex-col">
          {links.map((link) => (
            <DialogClose asChild key={link.href}>
              <Link
                href={link.href}
                className="rounded-xl px-3 py-3 text-base font-semibold text-brand-ink hover:bg-brand-surface-tint"
              >
                {link.label}
              </Link>
            </DialogClose>
          ))}
        </nav>
      </DialogContent>
    </Dialog>
  );
}
