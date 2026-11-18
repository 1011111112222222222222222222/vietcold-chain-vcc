'use client';

import React, { useEffect, useCallback } from 'react';
import { usePathname } from 'next/navigation';
import { useAppStore } from '@/lib/store';

export function ContentSyncProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { updateCmsContent, setProducts } = useAppStore();

  const syncFromHostServer = useCallback(() => {
    // Do not overwrite form state while SuperAdmin is actively editing inside /admin
    if (pathname === '/admin') return;

    fetch('/api/admin/content', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => {
        if (data && data.success && data.data) {
          updateCmsContent(data.data);
        }
      })
      .catch(() => {});

    fetch('/api/admin/products', { cache: 'no-store' })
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
    syncFromHostServer();

    // 2. Sync when window regains focus
    const onFocus = () => syncFromHostServer();
    window.addEventListener('focus', onFocus);

    // 3. Real-time LAN polling every 5 seconds for live multi-device demos
    const interval = setInterval(() => {
      if (typeof document !== 'undefined' && document.visibilityState === 'visible') {
        syncFromHostServer();
      }
    }, 5000);

    return () => {
      window.removeEventListener('focus', onFocus);
      clearInterval(interval);
    };
  }, [syncFromHostServer]);

  return <>{children}</>;
}
