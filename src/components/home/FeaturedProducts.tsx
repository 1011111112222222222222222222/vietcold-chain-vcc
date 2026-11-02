'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useAppStore } from '@/lib/store';
import { DICTIONARY } from '@/lib/i18n';
import { ArrowRight } from 'lucide-react';

export function FeaturedProducts() {
  const { products, language } = useAppStore();
  const t = DICTIONARY[language].productsSection;

  // Filter freeze-dried products
  const displayProducts = products.filter(p => p.category === 'freeze_dried').slice(0, 4);

  return (
    <section className="bg-white py-16 lg:py-24 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-bold text-orange-600 uppercase tracking-widest block">
              {t.tag}
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight">
              {t.title}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed line-length-b2b">
              {t.description}
            </p>
          </div>

          <Link href="/products" className="shrink-0">
            <button
              type="button"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-orange-200 bg-orange-50 hover:bg-orange-100 text-orange-700 font-semibold text-xs sm:text-sm transition-all group"
            >
              <span>{t.viewAll}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>
        </div>

        {/* 4 Cards Grid - White & Orange Theme */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayProducts.map((product) => {
            return (
              <div
                key={product.id}
                className="group rounded-2xl border border-slate-200/80 bg-white hover:border-orange-400 hover:shadow-xl hover:shadow-orange-500/10 transition-all duration-300 flex flex-col overflow-hidden shadow-sm"
              >
                {/* 1. Image Field (aspect 4/3, fixed ratio) */}
                <Link href={`/products/${product.id}`} className="block relative aspect-[4/3] bg-slate-100 overflow-hidden">
                  <Image
                    src={product.images.main}
                    alt={product.title[language]}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-md bg-slate-900/80 backdrop-blur-xs text-[11px] font-bold text-white shadow-xs">
                    Độ ẩm {product.moisture}
                  </div>
                </Link>

                {/* Card Content: Title + 1 Spec line + Button */}
                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-1.5">
                    {/* 2. Title Field */}
                    <Link href={`/products/${product.id}`}>
                      <h3 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-orange-600 transition-colors line-clamp-1">
                        {product.title[language]}
                      </h3>
                    </Link>

                    {/* 3. Summary Spec Line */}
                    <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                      {product.subtitle[language]}
                    </p>
                  </div>

                  <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-medium text-slate-500">
                      MOQ: <strong className="text-slate-900">{product.moq}</strong>
                    </span>

                    {/* View Details Link */}
                    <Link
                      href={`/products/${product.id}`}
                      className="h-8 px-3.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 bg-orange-500 hover:bg-orange-600 text-white shadow-xs transition-all"
                    >
                      <span>{t.viewDetails}</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
