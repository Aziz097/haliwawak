import * as React from 'react';
import { cn } from '@/lib/utils';

/** The one text-input style; replaces the class string repeated 33x across forms. */
export function Input({ className, type = 'text', ...props }: React.ComponentProps<'input'>) {
  return (
    <input
      type={type}
      className={cn(
        'w-full rounded-2xl border border-brand-orange-100 bg-brand-surface px-4 py-2.5 text-sm text-brand-ink transition-colors placeholder:text-brand-ink-muted/60 focus-visible:border-brand-orange-600 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-orange-600 user-invalid:border-danger disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      {...props}
    />
  );
}
