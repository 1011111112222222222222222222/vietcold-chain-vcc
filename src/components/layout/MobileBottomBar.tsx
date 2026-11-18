'use client';

import React, { useState, useEffect } from 'react';
import { useAppStore } from '@/lib/store';
import { useRetailStore } from '@/lib/retail-store';
import { PhoneCall, ShoppingBag } from 'lucide-react';

export function MobileBottomBar() {
  const { language, cmsContent } = useAppStore();
  const { cart: retailCart, toggleCart } = useRetailStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const count = mounted ? retailCart.reduce((sum, item) => sum + item.quantity, 0) : 0;

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-vcc-slate-200 px-3 py-2.5 shadow-lg shadow-slate-900/10">
      <div className="flex items-center gap-2 max-w-lg mx-auto">
        {/* Secondary: Hotline/WhatsApp Quick Contact */}
        <a
          href={`tel:${cmsContent?.hotlineCall || '0963543039'}`}
          className="flex-1 flex items-center justify-center gap-1.5 h-11 px-3 rounded-lg border border-vcc-slate-300 bg-white text-vcc-slate-800 text-xs font-semibold active:bg-vcc-slate-100 transition-colors"
        >
          <PhoneCall className="w-4 h-4 text-vcc-orange-600 shrink-0" />
          <span>Hotline {cmsContent?.hotline || '0963.543.039'}</span>
        </a>

        {/* Primary CTA: Retail Shopping Cart & Checkout */}
        <button
          type="button"
          onClick={() => toggleCart(true)}
          className="flex-1 flex items-center justify-center gap-2 h-11 px-4 rounded-lg bg-vcc-orange-600 hover:bg-vcc-orange-700 active:bg-vcc-orange-800 text-white text-xs font-bold shadow-sm shadow-orange-900/20 transition-all"
        >
          <ShoppingBag className="w-4 h-4 shrink-0" />
          <span>
            {language === 'vi' 
              ? `Giỏ hàng (${count})` 
              : `Cart (${count})`}
          </span>
        </button>
      </div>
    </div>
  );
}
