'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useAppStore } from '@/lib/store';
import { useRetailStore } from '@/lib/retail-store';
import { findRetailProductForCatalog } from '@/lib/retail-products';
import { INITIAL_PRODUCTS } from '@/lib/products-data';
import { ChevronLeft, ChevronRight, ShoppingBag, Eye, Sparkles, CheckCircle2 } from 'lucide-react';

export function FreezeDriedProductsCarousel() {
  const { products, language, cmsContent } = useAppStore();
  const { addToCart } = useRetailStore();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [addedId, setAddedId] = useState<string | null>(null);

  // Guarantee freeze-dried products always load safely even with legacy localStorage
  const list = products && products.some((p) => p.category === 'freeze_dried') ? products : INITIAL_PRODUCTS;
  const freezeDriedProducts = list.filter((p) => p.category === 'freeze_dried');

  const formatVND = (amount: number) =>
    new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 340;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  const handleAddRetail = (prod: any) => {
    const retailInfo = findRetailProductForCatalog(prod);
    addToCart(retailInfo.id, 0, 1);
    setAddedId(prod.id);
    setTimeout(() => setAddedId(null), 1800);
  };

  const fdCatConfig = cmsContent?.productCategories?.find((c) => c.id === 'freeze_dried');
  if (fdCatConfig && fdCatConfig.showOnHome === false) return null;
  if (freezeDriedProducts.length === 0) return null;

  return (
    <section id="freeze-dried-products" className="py-10 sm:py-12 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Compact Centered Section Header (Only the title, no extra details) */}
        <div className="relative flex items-center justify-center mb-6 sm:mb-8">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight text-center">
            {fdCatConfig?.homeSectionTitle || cmsContent?.freezeDriedSectionTitle || 'Freeze - Dried Product'}
          </h2>

          {/* Carousel Arrows `(<-)` and `(->)` */}
          <div className="absolute right-0 flex items-center gap-2">
            <button
              type="button"
              onClick={() => scroll('left')}
              className="w-9 h-9 rounded-full border border-slate-300 bg-white hover:bg-slate-100 active:scale-95 text-slate-700 flex items-center justify-center shadow-xs transition-all"
              aria-label="Previous freeze-dried product"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scroll('right')}
              className="w-9 h-9 rounded-full bg-slate-900 hover:bg-slate-800 active:scale-95 text-white flex items-center justify-center shadow-md shadow-slate-900/20 transition-all"
              aria-label="Next freeze-dried product"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Carousel Container (Matches Sketch: Image, Tên sản phẩm, [Xem thêm] [RFQ]) */}
        <div
          ref={scrollContainerRef}
          className="flex items-stretch gap-5 overflow-x-auto pb-4 pt-1 snap-x snap-mandatory scrollbar-none scroll-smooth"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {freezeDriedProducts.map((prod) => {
            const retailInfo = findRetailProductForCatalog(prod);
            const firstOpt = retailInfo.options[0];
            return (
            <div
              key={prod.id}
              className="w-[280px] sm:w-[320px] shrink-0 snap-start bg-white rounded-2xl border border-slate-200 shadow-xs hover:shadow-lg transition-all duration-200 flex flex-col justify-between overflow-hidden group"
            >
              <div>
                {/* Product Image: Clickable to open Product Detail Page */}
                <Link
                  href={`/products/${prod.slug || prod.id}`}
                  className="relative block w-full h-64 sm:h-72 bg-slate-50 overflow-hidden"
                >
                  <Image
                    src={prod.images.main}
                    alt={prod.title[language] || prod.title.vi}
                    fill
                    sizes="(max-width: 640px) 280px, 320px"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </Link>

                {/* Content: Tên sản phẩm & Giá bán lẻ */}
                <div className="p-4 sm:p-5 pb-3 space-y-1.5">
                  <Link href={`/products/${prod.slug || prod.id}`} className="block">
                    <h3 className="font-bold text-slate-900 group-hover:text-orange-600 transition-colors text-sm sm:text-base leading-snug line-clamp-2 min-h-[44px]">
                      {prod.title[language] || prod.title.vi}
                    </h3>
                  </Link>
                  {firstOpt && (
                    <div className="flex items-baseline justify-between pt-1">
                      <div className="flex items-baseline gap-2">
                        <span className="text-base font-black text-orange-600">
                          {formatVND(firstOpt.price)}
                        </span>
                        {firstOpt.originalPrice > firstOpt.price && (
                          <span className="text-xs text-slate-400 line-through">
                            {formatVND(firstOpt.originalPrice)}
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] font-medium text-slate-500">
                        {firstOpt.label}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* 2 Buttons: [Xem thêm] and [+ Giỏ hàng] */}
              <div className="p-4 sm:p-5 pt-0 grid grid-cols-2 gap-2 border-t border-slate-100 mt-2">
                <Link
                  href={`/products/${prod.slug || prod.id}`}
                  className="inline-flex items-center justify-center gap-1.5 h-10 px-3 rounded-xl border border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors"
                >
                  <Eye className="w-3.5 h-3.5 text-slate-500" />
                  <span>{language === 'vi' ? 'Xem thêm' : 'Details'}</span>
                </Link>

                <button
                  type="button"
                  onClick={() => handleAddRetail(prod)}
                  className={`inline-flex items-center justify-center gap-1.5 h-10 px-3 rounded-xl text-xs font-bold transition-all ${
                    addedId === prod.id
                      ? 'bg-emerald-600 text-white scale-[1.02] shadow-sm'
                      : 'bg-orange-600 hover:bg-orange-700 active:bg-orange-800 text-white shadow-xs shadow-orange-600/30 hover:scale-[1.02]'
                  }`}
                >
                  {addedId === prod.id ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{language === 'vi' ? 'Đã thêm!' : 'Added!'}</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>{language === 'vi' ? '+ Giỏ hàng' : '+ Add Cart'}</span>
                    </>
                  )}
                </button>
              </div>

            </div>
          );
          })}
        </div>

      </div>
    </section>
  );
}
