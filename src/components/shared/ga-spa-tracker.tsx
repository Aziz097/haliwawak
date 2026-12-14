'use client';

import { useEffect, useRef } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Record<string, unknown>[];
  }
}

export default function GaSpaTracker({
  gaId,
  hasGtm,
}: {
  gaId?: string;
  hasGtm?: boolean;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isFirstMount = useRef(true);

  useEffect(() => {
    // Initial load is handled by gtag('config', ...) / GTM container init.
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }

    const qs = searchParams?.toString();
    const url = qs ? `${pathname}?${qs}` : pathname;

    if (gaId && typeof window.gtag === 'function') {
      window.gtag('config', gaId, { page_path: url });
    } else if (hasGtm && Array.isArray(window.dataLayer)) {
      window.dataLayer.push({ event: 'page_view', page_path: url });
    }
  }, [pathname, searchParams, gaId, hasGtm]);

  return null;
}
