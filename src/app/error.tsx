'use client';

import React, { useEffect } from 'react';
import { Button } from '@/components/ui/Button';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';
import Link from 'next/link';

export default function GlobalErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Next.js Page Error Caught:', error);
  }, [error]);

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl border border-slate-200 shadow-xl p-8 text-center space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-600 flex items-center justify-center mx-auto shadow-inner">
          <AlertTriangle className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <h1 className="text-xl font-black text-slate-900 tracking-tight">
            Đã có sự cố xảy ra khi hiển thị trang
          </h1>
          <p className="text-xs text-slate-500 leading-relaxed">
            Hệ thống đã ghi nhận lỗi và ngăn chặn màn hình trắng. Bạn có thể nhấn nút bên dưới để tải lại hoặc quay về trang chủ.
          </p>
          {error?.message && (
            <div className="p-3 rounded-lg bg-slate-100 text-[11px] text-slate-600 font-mono text-left overflow-x-auto max-h-24">
              {error.message}
            </div>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <Button
            variant="primary"
            size="md"
            onClick={() => reset()}
            className="flex-1 bg-orange-600 hover:bg-orange-700"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            <span>Thử lại ngay</span>
          </Button>

          <Link href="/" className="flex-1">
            <Button variant="secondary" size="md" className="w-full">
              <Home className="w-4 h-4 mr-2" />
              <span>Về Trang Chủ</span>
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
