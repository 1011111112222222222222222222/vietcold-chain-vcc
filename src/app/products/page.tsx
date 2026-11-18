'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useAppStore } from '@/lib/store';
import { useRetailStore } from '@/lib/retail-store';
import { findRetailProductForCatalog } from '@/lib/retail-products';
import { DEFAULT_PRODUCT_CATEGORIES } from '@/lib/cms-content';
import { Button } from '@/components/ui/Button';
import { 
  Search, 
  ArrowRight, 
  FileText, 
  ShieldCheck, 
  Package, 
  CheckCircle2, 
  ShoppingBag, 
  Clock, 
  Factory, 
  PhoneCall, 
  ChevronRight,
  Truck,
  Plus,
  Minus,
  Trash2,
  X,
  Star,
  QrCode,
  Tag,
  HelpCircle
} from 'lucide-react';

export default function UnifiedProductsShopPage() {
  const { products, cmsContent } = useAppStore();
  const { 
    cart: retailCart, 
    toggleCart, 
    addToCart, 
  } = useRetailStore();

  // Dynamic Categories from SuperAdmin CMS
  const productCategories = useMemo(() => {
    return cmsContent?.productCategories && cmsContent.productCategories.length > 0
      ? cmsContent.productCategories
      : DEFAULT_PRODUCT_CATEGORIES;
  }, [cmsContent?.productCategories]);

  // Category & Search State
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const cat = params.get('category');
      if (cat && cat.trim()) {
        setActiveCategory(cat.trim());
      }
    }
  }, []);

  // Selected Option Index per Retail Product
  const [selectedRetailOptions, setSelectedRetailOptions] = useState<Record<string, number>>({});

  // Toast feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const formatVND = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
  };

  const totalItemCount = retailCart.reduce((sum, i) => sum + i.quantity, 0);

  // Filtered Products (supports all built-in + custom SuperAdmin categories)
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      if (activeCategory !== 'all' && p.category !== activeCategory) return false;

      if (searchTerm.trim()) {
        const q = searchTerm.toLowerCase().trim();
        const titleMatch =
          (p.title?.vi || '').toLowerCase().includes(q) ||
          (p.title?.en || '').toLowerCase().includes(q);
        const subMatch =
          (p.subtitle?.vi || '').toLowerCase().includes(q) ||
          (p.subtitle?.en || '').toLowerCase().includes(q);
        return titleMatch || subMatch;
      }

      return true;
    });
  }, [products, activeCategory, searchTerm]);

  return (
    <div className="bg-slate-50 min-h-screen pb-28 font-sans">
      
      {/* 1. TOP DUAL-CAPABILITY HERO BANNER */}
      <div className="relative bg-gradient-to-br from-slate-950 via-slate-900 to-orange-950 text-white py-16 lg:py-20 overflow-hidden border-b border-orange-500/20">
        <div className="absolute inset-0 opacity-15">
          <Image
            src="/assets/images/hero/hero_catalog_banner.webp"
            alt="VCC Products & Shop Hub"
            fill
            priority
            className="object-cover"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-600/30 border border-orange-500/40 text-orange-300 text-xs font-bold tracking-wide">
              <ShieldCheck className="w-4 h-4 text-orange-400" />
              <span>Tiêu chuẩn xuất khẩu: FDA • HACCP • ISO 22000 • HALAL</span>
            </span>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-600/30 border border-emerald-500/40 text-emerald-300 text-xs font-bold">
              <Truck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Giao hàng tận nơi • Cung ứng sỉ &amp; OEM theo yêu cầu</span>
            </span>
          </div>

          <div className="max-w-3xl space-y-3">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
              {cmsContent?.productsHeroTitleVi || 'Danh Mục Sản Phẩm & Kênh Đặt Hàng Trực Tuyến'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
              {cmsContent?.productsHeroDescVi || 'Nông sản sấy thăng hoa chân không ở nhiệt độ âm sâu (-40°C), giữ nguyên dưỡng chất và hương vị tự nhiên. Đáp ứng nhu cầu mua lẻ trải nghiệm và đơn hàng thương mại xuất khẩu số lượng lớn (B2B Bulk & OEM).'}
            </p>
          </div>

          {/* TWO PRIMARY ACTIONS: RETAIL CART vs CONTACT FOR WHOLESALE */}
          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
            <button
              type="button"
              onClick={() => toggleCart(true)}
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-bold text-sm flex items-center justify-center gap-2.5 shadow-lg shadow-orange-950/40 transition-all transform hover:-translate-y-0.5"
            >
              <ShoppingBag className="w-5 h-5 text-amber-100" />
              <span>Xem Giỏ Hàng Đặt Mua</span>
              {totalItemCount > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-white text-orange-700 font-black text-xs">
                  {totalItemCount}
                </span>
              )}
            </button>

            <Link
              href="/contact"
              className="px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold text-sm flex items-center justify-center gap-2.5 transition-colors backdrop-blur-xs"
            >
              <PhoneCall className="w-4 h-4 text-orange-400" />
              <span>Liên hệ hợp tác / Khách sỉ</span>
            </Link>
          </div>

        </div>
      </div>

      {/* 2. STICKY FILTER & SEARCH TOOLBAR */}
      <div className="sticky top-[80px] z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          
          {/* Category Tabs (Dynamic from SuperAdmin CMS) */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 text-xs font-bold scrollbar-none">
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              className={`px-3.5 py-2 rounded-xl transition-all whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                activeCategory === 'all'
                  ? 'bg-orange-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <span>Tất cả</span>
            </button>

            {productCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 py-2 rounded-xl transition-all whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                  activeCategory === cat.id
                    ? cat.id === 'frozen'
                      ? 'bg-sky-600 text-white shadow-xs'
                      : 'bg-orange-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat.id === 'cold_chain' ? (
                  <Factory className="w-3.5 h-3.5" />
                ) : (
                  <Package className="w-3.5 h-3.5" />
                )}
                <span>{cat.nameVi}</span>
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-80 shrink-0">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Tìm kiếm sầu riêng, xoài, thanh long..."
              className="w-full h-10 pl-9 pr-8 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-900 focus:outline-none focus:border-orange-500 focus:bg-white focus:ring-1 focus:ring-orange-500 transition-colors"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5"
                title="Xóa tìm kiếm"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

        </div>
      </div>


      {/* 4. MAIN PRODUCT GRID */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        <div className="flex items-center justify-between mb-6">
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              Danh Mục Sản Phẩm Vietcold Chain
            </h2>
            <p className="text-xs text-slate-500">
              Hiển thị {filteredProducts.length} sản phẩm đạt chuẩn chất lượng
            </p>
          </div>

          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-orange-50 border border-orange-200 text-orange-700 hover:bg-orange-100 text-xs font-bold transition-colors"
          >
            <PhoneCall className="w-4 h-4 text-orange-600" />
            <span>Liên hệ tư vấn / Hợp tác</span>
          </Link>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-slate-200 space-y-3">
            <Package className="w-12 h-12 text-slate-300 mx-auto" />
            <p className="text-base font-bold text-slate-800">Không tìm thấy sản phẩm phù hợp</p>
            <Button variant="secondary" size="sm" onClick={() => { setSearchTerm(''); setActiveCategory('all'); }}>
              Đặt lại bộ lọc
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => {
              const isColdChain = product.category === 'cold_chain';
              const retailInfo = !isColdChain ? findRetailProductForCatalog(product) : null;
              const selectedOptIdx = selectedRetailOptions[product.id] || 0;
              const currentRetailOption = retailInfo?.options[selectedOptIdx] || retailInfo?.options[0];

              return (
                <div
                  key={product.id}
                  className="rounded-2xl border border-slate-200 bg-white hover:border-slate-300 hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden group"
                >
                  {/* Image Container (Clickable to open Product Detail Page) */}
                  <Link
                    href={`/products/${product.slug || product.id}`}
                    className="relative block aspect-[4/3] bg-slate-100 overflow-hidden"
                  >
                    <Image
                      src={product.images?.main || '/assets/images/products/product_durian_pic1.webp'}
                      alt={product.title?.vi || 'Sản phẩm'}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      <span className={`px-2.5 py-1 rounded-md backdrop-blur-xs text-[10px] font-bold text-white uppercase tracking-wider ${
                        product.category === 'frozen'
                          ? 'bg-sky-600/90'
                          : isColdChain
                          ? 'bg-slate-900/90'
                          : 'bg-orange-600/90'
                      }`}>
                        {productCategories.find((c) => c.id === product.category)?.badgeVi ||
                          (product.category === 'frozen'
                            ? 'Cấp đông IQF -18°C'
                            : isColdChain
                            ? 'Dịch vụ kho lạnh'
                            : 'Sấy thăng hoa')}
                      </span>
                    </div>

                    {/* Certifications Bottom Tag */}
                    <div className="absolute bottom-3 left-3 right-3 flex items-center gap-1.5 overflow-hidden">
                      {(product.certifications || []).map((cert) => (
                        <span 
                          key={cert} 
                          className="px-2 py-0.5 rounded bg-black/60 backdrop-blur-xs text-[9px] font-semibold text-white uppercase tracking-wide border border-white/20"
                        >
                          {cert}
                        </span>
                      ))}
                    </div>
                  </Link>

                  {/* Body Content */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    
                    <div className="space-y-2">
                      <Link href={`/products/${product.slug || product.id}`} className="block">
                        <h3 className="text-base font-bold text-slate-900 group-hover:text-orange-600 transition-colors leading-snug">
                          {product.title.vi}
                        </h3>
                      </Link>
                      <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                        {product.subtitle.vi}
                      </p>
                    </div>

                    {/* RETAIL PURCHASE CONTROLS */}
                    {retailInfo && currentRetailOption ? (
                      <div className="p-3.5 rounded-xl bg-orange-50/50 border border-orange-200/60 space-y-3">
                        <div className="flex items-baseline justify-between">
                          <span className="text-xs font-semibold text-slate-600">
                            Giá bán lẻ:
                          </span>
                          <div className="flex items-baseline gap-2">
                            {currentRetailOption.originalPrice > currentRetailOption.price && (
                              <span className="text-xs text-slate-400 line-through">
                                {formatVND(currentRetailOption.originalPrice)}
                              </span>
                            )}
                            <span className="text-base font-black text-orange-600">
                              {formatVND(currentRetailOption.price)}
                            </span>
                          </div>
                        </div>

                        {/* Weight Selection Buttons */}
                        <div className="flex flex-wrap gap-1.5">
                          {retailInfo.options.map((opt, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => setSelectedRetailOptions({ ...selectedRetailOptions, [product.id]: idx })}
                              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors ${
                                selectedOptIdx === idx
                                  ? 'bg-orange-600 text-white border-orange-600 shadow-2xs'
                                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                              }`}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1 text-xs text-slate-600">
                        <div className="flex justify-between">
                          <span className="text-slate-400">Dải nhiệt độ:</span>
                          <span className="font-semibold text-slate-800">{product.storageTemp?.vi}</span>
                        </div>
                      </div>
                    )}

                    {/* ACTION BUTTONS (RETAIL CART & DETAILS) */}
                    <div className="pt-2 border-t border-slate-100 flex items-center gap-2">
                      {retailInfo && currentRetailOption ? (
                        <button
                          type="button"
                          onClick={() => {
                            addToCart(retailInfo.id, selectedOptIdx, 1);
                            showToast(`Đã thêm ${product.title.vi} (${currentRetailOption.label}) vào giỏ hàng`);
                          }}
                          className="flex-1 h-10 px-3.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-xs"
                        >
                          <ShoppingBag className="w-4 h-4" />
                          <span>Thêm vào giỏ</span>
                        </button>
                      ) : (
                        <Link
                          href="/contact"
                          className="flex-1 h-10 px-3.5 rounded-xl bg-slate-900 hover:bg-orange-600 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-xs"
                        >
                          <PhoneCall className="w-3.5 h-3.5" />
                          <span>Liên hệ tư vấn</span>
                        </Link>
                      )}

                      <Link
                        href={`/products/${product.slug || product.id}`}
                        className="h-10 px-3.5 rounded-xl border border-slate-200 hover:border-slate-400 bg-white text-slate-700 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors shrink-0"
                      >
                        <FileText className="w-3.5 h-3.5 text-slate-500" />
                        <span>Xem chi tiết</span>
                      </Link>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>

      {/* Quick Toast Notice */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-xl border border-slate-700 text-xs flex items-center gap-2.5 animate-in fade-in slide-in-from-bottom-3 duration-200">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

    </div>
  );
}
