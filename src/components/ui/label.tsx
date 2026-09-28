import * as React from 'react';
import { cn } from '@/lib/utils';

/** Form label. Always pass `htmlFor` matching the control's `id`. */
export function Label({ className, ...props }: React.ComponentProps<'label'>) {
  return (
    <label
      className={cn('mb-1.5 block text-sm font-semibold text-brand-ink', className)}
      {...props}
    />
  );
}
