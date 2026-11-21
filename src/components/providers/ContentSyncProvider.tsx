'use client';

import React, { useEffect, useCallback } from 'react';
import { usePathname } from 'next/navigation';
import { useAppStore } from '@/lib/store';

export function ContentSyncProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { updateCmsContent, setProducts } = useAppStore();

  const syncFromPostgres = useCallback(() => {
    // Do not overwrite form state while SuperAdmin is actively editing inside /admin
    if (pathname === '/admin') return;

    // Fetch dynamic CMS content from PostgreSQL
    fetch('/api/content', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => {
        if (data && data.success && data.data) {
          updateCmsContent(data.data);
        }
      })
      .catch(() => {});

    // Fetch dynamic Products from PostgreSQL
    fetch('/api/products', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => {
        if (data && data.success && Array.isArray(data.data) && data.data.length > 0) {
          setProducts(data.data);
        }
      })
      .catch(() => {});
  }, [pathname, updateCmsContent, setProducts]);

  useEffect(() => {
    // 1. Sync immediately on mount & route change
    syncFromPostgres();

    // 2. Sync when window regains focus
    const onFocus = () => syncFromPostgres();
    window.addEventListener('focus', onFocus);

    // 3. Periodic background sync every 15 seconds to keep all users updated with database changes
    const interval = setInterval(() => {
      if (typeof document !== 'undefined' && document.visibilityState === 'visible') {
        syncFromPostgres();
      }
    }, 15000);

    return () => {
      window.removeEventListener('focus', onFocus);
      clearInterval(interval);
    };
  }, [syncFromPostgres]);

  return <>{children}</>;
}
