'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useAppStore } from '@/lib/store';
import { useRetailStore, RetailCartItem } from '@/lib/retail-store';
import { RETAIL_PRODUCTS, RetailProduct } from '@/lib/retail-products';
import { Button } from '@/components/ui/Button';
import { BulkOrderModal } from '@/components/products/BulkOrderModal';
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
  const { products, language } = useAppStore();
  const { 
    cart: retailCart, 
    isCartOpen, 
    toggleCart, 
    addToCart, 
    removeFromCart, 
    updateQuantity, 
    placeOrder 
  } = useRetailStore();

  // Category & Search State
  const [activeCategory, setActiveCategory] = useState<'all' | 'retail_pack' | 'bulk_export' | 'cold_chain'>('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Selected Option Index per Retail Product
  const [selectedRetailOptions, setSelectedRetailOptions] = useState<Record<string, number>>({});

  // Bulk Order Modal State (Nhu cầu đặt số lượng lớn)
  const [isBulkModalOpen, setIsBulkModalOpen] = useState(false);
  const [bulkProductTitle, setBulkProductTitle] = useState('Sầu Riêng Sấy Thăng Hoa Nguyên Múi');
  const [bulkProductId, setBulkProductId] = useState('durian-fd');

  // Retail Checkout Modal State
  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<'cod' | 'vietqr' | 'shopee'>('cod');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [customerCity, setCustomerCity] = useState('TP. Hồ Chí Minh');
  const [customerNote, setCustomerNote] = useState('');
  const [orderSuccess, setOrderSuccess] = useState<any>(null);

  // Toast feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const formatVND = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
  };

  // Open Bulk Order Modal for a specific product
  const handleOpenBulkOrder = (title: string, id: string) => {
    setBulkProductTitle(title);
    setBulkProductId(id);
    setIsBulkModalOpen(true);
  };

  // Handle Retail Order Submit
  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone || !customerAddress) {
      alert('Vui lòng điền đầy đủ họ tên, số điện thoại và địa chỉ nhận hàng!');
      return;
    }

    const order = placeOrder(
      {
        fullName: customerName,
        phone: customerPhone,
        address: customerAddress,
        city: customerCity,
        note: customerNote,
      },
      selectedPayment
    );

    // Persist to PostgreSQL backend
    try {
      const payload = {
        customerName,
        customerPhone,
        customerEmail: '',
        address: `${customerAddress}, ${customerCity}`,
        notes: customerNote || undefined,
        subtotal: order.subtotal,
        shippingFee: order.shippingFee,
        discount: order.discount,
        total: order.total,
        paymentMethod: selectedPayment,
        items: order.items.map((i) => ({
          productId: i.productId,
          productTitleVi: i.title,
          productTitleEn: '',
          optionLabel: i.optionLabel,
          quantity: i.quantity,
          price: i.price,
        })),
      };

      const res = await fetch('/api/shop/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.success && data.data?.orderNumber) {
        order.orderId = data.data.orderNumber;
      }
    } catch (err) {
      console.warn('Could not sync retail order with PostgreSQL:', err);
    }

    setOrderSuccess(order);
  };

  // Cart Totals
  const cartItemsWithDetails = useMemo(() => {
    return retailCart.map((cartItem) => {
      const prod = RETAIL_PRODUCTS.find((p) => p.id === cartItem.productId);
      const option = prod?.options[cartItem.optionIndex] || prod?.options[0] || { label: 'Gói tiêu chuẩn', price: 95000, weight: '50g' };
      return {
        ...cartItem,
        product: prod,
        option,
        totalItemPrice: option.price * cartItem.quantity,
      };
    });
  }, [retailCart]);

  const subtotalCart = cartItemsWithDetails.reduce((sum, item) => sum + item.totalItemPrice, 0);
  const shippingFee = subtotalCart >= 200000 || subtotalCart === 0 ? 0 : 25000;
  const totalCart = subtotalCart + shippingFee;
  const totalItemCount = retailCart.reduce((sum, i) => sum + i.quantity, 0);

  // Filtered Products (combining B2B Catalog and Retail Products)
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // Category filter
      if (activeCategory === 'cold_chain' && p.category !== 'cold_chain') return false;
      if (activeCategory === 'retail_pack' && p.category === 'cold_chain') return false;
      if (activeCategory === 'bulk_export' && p.category !== 'freeze_dried') return false;

      // Search
      if (searchTerm.trim()) {
        const q = searchTerm.toLowerCase().trim();
        const titleMatch = p.title.vi.toLowerCase().includes(q) || p.title.en.toLowerCase().includes(q);
        const subMatch = p.subtitle.vi.toLowerCase().includes(q) || p.subtitle.en.toLowerCase().includes(q);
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
              <span>Mua Lẻ Giao Tận Nơi • Đặt Sỉ Container &amp; OEM Toàn Cầu</span>
            </span>
          </div>

          <div className="max-w-3xl space-y-3">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
              Sản Phẩm Nông Sản Sấy &amp; Cửa Hàng Trực Tuyến
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
              Nông sản sấy thăng hoa chân không ở -40°C bảo toàn 98% dinh dưỡng tự nhiên. Phục vụ cả <strong>khách hàng mua lẻ dùng thử</strong> và <strong>đối tác doanh nghiệp đặt số lượng lớn (B2B Bulk &amp; OEM)</strong>.
            </p>
          </div>

          {/* TWO PRIMARY ACTIONS: BULK ORDER vs RETAIL CART */}
          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
            {/* Primary Orange Button: ĐẶT SỐ LƯỢNG LỚN */}
            <button
              type="button"
              onClick={() => handleOpenBulkOrder('Sầu Riêng Sấy Thăng Hoa Nguyên Múi', 'durian-fd')}
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-black text-sm flex items-center justify-center gap-2.5 shadow-lg shadow-orange-950/40 transition-all transform hover:-translate-y-0.5"
            >
              <Package className="w-5 h-5 text-amber-200" />
              <span>ĐẶT HÀNG SỐ LƯỢNG LỚN (GIÁ SỈ)</span>
              <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded-full uppercase tracking-wider font-bold">
                Ưu tiên
              </span>
            </button>

            {/* Secondary Button: GIỎ HÀNG BÁN LẺ */}
            <button
              type="button"
              onClick={() => toggleCart(true)}
              className="px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold text-sm flex items-center justify-center gap-2.5 transition-colors backdrop-blur-xs"
            >
              <ShoppingBag className="w-5 h-5 text-orange-400" />
              <span>Giỏ hàng bán lẻ</span>
              {totalItemCount > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-orange-600 text-white font-black text-xs">
                  {totalItemCount}
                </span>
              )}
            </button>
          </div>

        </div>
      </div>

      {/* 2. STICKY FILTER & SEARCH TOOLBAR */}
      <div className="sticky top-[81px] lg:top-[132px] z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          
          {/* Category Tabs */}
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
              <span>Tất cả sản phẩm &amp; Dịch vụ</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveCategory('retail_pack')}
              className={`px-3.5 py-2 rounded-xl transition-all whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                activeCategory === 'retail_pack'
                  ? 'bg-orange-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Bán lẻ ăn liền (50g, 100g...)</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveCategory('bulk_export')}
              className={`px-3.5 py-2 rounded-xl transition-all whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                activeCategory === 'bulk_export'
                  ? 'bg-orange-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <Package className="w-3.5 h-3.5" />
              <span>Bán sỉ &amp; Xuất khẩu (Thùng 10kg)</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveCategory('cold_chain')}
              className={`px-3.5 py-2 rounded-xl transition-all whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                activeCategory === 'cold_chain'
                  ? 'bg-orange-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <Factory className="w-3.5 h-3.5" />
              <span>Hạ tầng kho lạnh công nghiệp</span>
            </button>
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
              Danh Mục Sản Phẩm Chế Biến Sâu
            </h2>
            <p className="text-xs text-slate-500">
              Hiển thị {filteredProducts.length} sản phẩm theo tiêu chuẩn quốc tế
            </p>
          </div>

          {/* Top Quick Bulk CTA button */}
          <button
            type="button"
            onClick={() => handleOpenBulkOrder('Tất cả sản phẩm theo danh mục', 'general-bulk')}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-orange-50 border border-orange-200 text-orange-700 hover:bg-orange-100 text-xs font-bold transition-colors"
          >
            <Package className="w-4 h-4 text-orange-600" />
            <span>Điền form đặt số lượng lớn</span>
          </button>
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
              // Match with retail product info if available
              const retailInfo = RETAIL_PRODUCTS.find(
                (r) => r.slug.includes(product.slug) || product.id.includes(r.id.replace('retail-', ''))
              );

              const selectedOptIdx = selectedRetailOptions[product.id] || 0;
              const currentRetailOption = retailInfo?.options[selectedOptIdx] || retailInfo?.options[0];

              const isColdChain = product.category === 'cold_chain';

              return (
                <div
                  key={product.id}
                  className="rounded-2xl border border-slate-200 bg-white hover:border-slate-300 hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden group"
                >
                  {/* Image Container */}
                  <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                    <Image
                      src={product.images.main}
                      alt={product.title.vi}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      <span className="px-2.5 py-1 rounded-md bg-slate-900/85 backdrop-blur-xs text-[10px] font-bold text-white uppercase tracking-wider">
                        {isColdChain ? 'Chuỗi kho lạnh' : 'Sấy thăng hoa'}
                      </span>
                    </div>

                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-white/95 backdrop-blur-xs text-[11px] font-black text-slate-900 border border-slate-200 shadow-xs">
                      {product.moisture}
                    </div>

                    {/* Certifications Bottom Tag */}
                    <div className="absolute bottom-3 left-3 right-3 flex items-center gap-1.5 overflow-hidden">
                      {product.certifications.map((cert) => (
                        <span 
                          key={cert} 
                          className="px-2 py-0.5 rounded bg-black/60 backdrop-blur-xs text-[9px] font-semibold text-white uppercase tracking-wide border border-white/20"
                        >
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    
                    <div className="space-y-2">
                      <Link href={`/products/${product.id}`} className="block">
                        <h3 className="text-base font-bold text-slate-900 group-hover:text-orange-600 transition-colors leading-snug">
                          {product.title.vi}
                        </h3>
                      </Link>
                      <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                        {product.subtitle.vi}
                      </p>
                    </div>

                    {/* Specs Preview Box */}
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5 text-xs text-slate-600">
                      <div className="flex justify-between">
                        <span className="text-slate-400">Quy cách đóng gói:</span>
                        <span className="font-semibold text-slate-800">
                          {product.moq} {!isColdChain && '(Thùng 10kg)'}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Hạn sử dụng:</span>
                        <span className="font-semibold text-slate-800">{product.shelfLife.vi}</span>
                      </div>
                    </div>

                    {/* RETAIL PURCHASE CONTROLS (If product has retail pack options) */}
                    {retailInfo && currentRetailOption && (
                      <div className="p-3 rounded-xl bg-orange-50/60 border border-orange-200/60 space-y-2.5">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-bold text-orange-950 uppercase tracking-wide flex items-center gap-1">
                            <ShoppingBag className="w-3 h-3 text-orange-600" />
                            <span>Mua Lẻ Ăn Liền:</span>
                          </span>

                          <div className="text-right">
                            <span className="text-sm font-black text-orange-600">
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
                              className={`px-2 py-1 rounded-md text-[10.5px] font-bold border transition-colors ${
                                selectedOptIdx === idx
                                  ? 'bg-orange-600 text-white border-orange-600 shadow-2xs'
                                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                              }`}
                            >
                              {opt.weight} ({formatVND(opt.price)})
                            </button>
                          ))}
                        </div>

                        {/* Add to Retail Cart Button */}
                        <button
                          type="button"
                          onClick={() => {
                            addToCart(retailInfo.id, selectedOptIdx, 1);
                            showToast(`Đã thêm ${product.title.vi} (${currentRetailOption.weight}) vào giỏ hàng`);
                          }}
                          className="w-full h-9 rounded-lg bg-white border border-orange-300 hover:bg-orange-600 hover:text-white text-orange-700 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors shadow-2xs"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>Thêm vào giỏ hàng ({currentRetailOption.weight})</span>
                        </button>
                      </div>
                    )}

                    {/* DUAL ACTION BUTTONS (BULK ORDER & SPECS) */}
                    <div className="pt-2 border-t border-slate-100 flex flex-col sm:flex-row items-center gap-2">
                      
                      {/* BUTTON ĐẶT SỐ LƯỢNG LỚN (CORE REQUEST FROM USER) */}
                      <button
                        type="button"
                        onClick={() => handleOpenBulkOrder(product.title.vi, product.id)}
                        className="w-full flex-1 h-10 px-3.5 rounded-xl bg-slate-900 hover:bg-orange-600 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-xs group/btn"
                      >
                        <Package className="w-4 h-4 text-orange-400 group-hover/btn:text-white" />
                        <span>{isColdChain ? 'Đặt Dịch Vụ / Báo Giá' : 'Đặt Số Lượng Lớn (Sỉ)'}</span>
                        <ChevronRight className="w-3.5 h-3.5 ml-auto opacity-70" />
                      </button>

                      {/* Technical Specs Link */}
                      <Link
                        href={`/products/${product.id}`}
                        className="w-full sm:w-auto h-10 px-3.5 rounded-xl border border-slate-200 hover:border-slate-400 bg-white text-slate-700 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors shrink-0"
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

      {/* 5. POPUP FORM ĐẶT SỐ LƯỢNG LỚN (BULK ORDER MODAL) */}
      <BulkOrderModal
        isOpen={isBulkModalOpen}
        onClose={() => setIsBulkModalOpen(false)}
        initialProductTitle={bulkProductTitle}
        initialProductId={bulkProductId}
      />

      {/* 6. RETAIL CART SLIDE-OVER DRAWER */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/60 backdrop-blur-xs flex justify-end">
          <div 
            className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Cart Header */}
            <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-orange-600" />
                <h3 className="font-black text-slate-900 text-sm">
                  Giỏ Hàng Mua Lẻ ({totalItemCount})
                </h3>
              </div>
              <button
                type="button"
                onClick={() => toggleCart(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-200/60"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="p-4 flex-1 overflow-y-auto space-y-3 divide-y divide-slate-100">
              {cartItemsWithDetails.length === 0 ? (
                <div className="text-center py-20 space-y-3">
                  <ShoppingBag className="w-12 h-12 text-slate-300 mx-auto" />
                  <p className="text-sm font-bold text-slate-700">Giỏ hàng của bạn đang trống</p>
                  <p className="text-xs text-slate-400 max-w-xs mx-auto">
                    Hãy chọn các sản phẩm sấy thăng hoa gói ăn liền để trải nghiệm hương vị tự nhiên.
                  </p>
                </div>
              ) : (
                cartItemsWithDetails.map((item, idx) => (
                  <div key={idx} className="pt-3 first:pt-0 flex items-center gap-3">
                    <div className="w-14 h-14 rounded-xl bg-slate-100 relative overflow-hidden shrink-0">
                      {item.product?.image && (
                        <Image
                          src={item.product.image}
                          alt={item.product.name.vi}
                          fill
                          className="object-cover"
                        />
                      )}
                    </div>

                    <div className="flex-1 min-w-0 space-y-0.5">
                      <h4 className="text-xs font-bold text-slate-900 truncate">
                        {item.product?.name.vi}
                      </h4>
                      <p className="text-[11px] text-slate-500 font-medium">
                        Quy cách: {item.option.label}
                      </p>
                      <span className="text-xs font-bold text-orange-600 block">
                        {formatVND(item.option.price)}
                      </span>
                    </div>

                    {/* Quantity controls */}
                    <div className="flex items-center gap-1.5 border border-slate-200 rounded-lg p-0.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.productId, item.optionIndex, item.quantity - 1)}
                        className="w-6 h-6 flex items-center justify-center rounded hover:bg-slate-100 text-slate-600"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-bold w-5 text-center">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.productId, item.optionIndex, item.quantity + 1)}
                        className="w-6 h-6 flex items-center justify-center rounded hover:bg-slate-100 text-slate-600"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.productId, item.optionIndex)}
                      className="p-1 text-slate-400 hover:text-rose-600 shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Cart Footer / Checkout CTA */}
            {cartItemsWithDetails.length > 0 && (
              <div className="p-4 border-t border-slate-200 bg-slate-50 space-y-3">
                {/* Subtotal Calculation */}
                <div className="space-y-1.5 text-xs text-slate-600">
                  <div className="flex justify-between">
                    <span>Tạm tính:</span>
                    <span className="font-bold text-slate-900">{formatVND(subtotalCart)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Phí vận chuyển:</span>
                    <span>{shippingFee === 0 ? <strong className="text-emerald-600">Miễn phí</strong> : formatVND(shippingFee)}</span>
                  </div>
                  <div className="flex justify-between text-sm font-black text-slate-900 pt-2 border-t border-slate-200">
                    <span>Tổng thanh toán:</span>
                    <span className="text-orange-600">{formatVND(totalCart)}</span>
                  </div>
                </div>

                <Button
                  variant="primary"
                  size="md"
                  onClick={() => {
                    toggleCart(false);
                    setCheckoutModalOpen(true);
                  }}
                  className="w-full h-11 text-xs font-bold"
                >
                  Tiến Hành Đặt Hàng ({formatVND(totalCart)})
                </Button>
              </div>
            )}

          </div>
        </div>
      )}

      {/* 7. RETAIL CHECKOUT MODAL */}
      {checkoutModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div 
            className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-slate-200 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-orange-400 font-bold uppercase tracking-wider block">Giao hàng tận nơi</span>
                <h3 className="text-base font-bold text-white">Xác Nhận Đơn Hàng Mua Lẻ</h3>
              </div>
              <button
                type="button"
                onClick={() => setCheckoutModalOpen(false)}
                className="text-slate-400 hover:text-white p-1"
              >
                ✕
              </button>
            </div>

            {orderSuccess ? (
              <div className="p-6 text-center space-y-4">
                <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 inline-block">
                    Mã Đơn: #{orderSuccess.orderId}
                  </span>
                  <h4 className="text-lg font-bold text-slate-900">Đặt Hàng Thành Công!</h4>
                  <p className="text-xs text-slate-600 leading-relaxed max-w-sm mx-auto">
                    Cảm ơn bạn đã tin dùng sản phẩm sấy thăng hoa VCC. Đơn hàng sẽ được đóng gói và giao đến <strong>{orderSuccess.customer.address}</strong> trong 24h - 48h.
                  </p>
                </div>
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => {
                    setOrderSuccess(null);
                    setCheckoutModalOpen(false);
                  }}
                  className="px-6"
                >
                  Hoàn tất &amp; Tiếp tục mua sắm
                </Button>
              </div>
            ) : (
              <form onSubmit={handleCheckoutSubmit} className="p-6 space-y-4 text-xs">
                
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Họ và tên người nhận <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Nguyễn Văn A"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-slate-200 focus:outline-none focus:border-orange-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">
                      Số điện thoại <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="0912 345 678"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full h-10 px-3 rounded-lg border border-slate-200 focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">
                      Tỉnh / Thành phố
                    </label>
                    <select
                      value={customerCity}
                      onChange={(e) => setCustomerCity(e.target.value)}
                      className="w-full h-10 px-2 rounded-lg border border-slate-200 bg-white"
                    >
                      <option value="TP. Hồ Chí Minh">TP. Hồ Chí Minh</option>
                      <option value="Hà Nội">Hà Nội</option>
                      <option value="Đà Nẵng">Đà Nẵng</option>
                      <option value="Bình Dương">Bình Dương</option>
                      <option value="Long An">Long An</option>
                      <option value="Tỉnh thành khác">Tỉnh thành khác</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Địa chỉ nhận hàng chi tiết <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Số nhà, tên đường, phường/xã, quận/huyện..."
                    value={customerAddress}
                    onChange={(e) => setCustomerAddress(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-slate-200 focus:outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Phương thức thanh toán
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <label className={`p-3 rounded-xl border flex items-center gap-2 cursor-pointer transition-all ${
                      selectedPayment === 'cod' ? 'border-orange-500 bg-orange-50/50 text-orange-950 font-bold' : 'border-slate-200'
                    }`}>
                      <input
                        type="radio"
                        name="pay"
                        checked={selectedPayment === 'cod'}
                        onChange={() => setSelectedPayment('cod')}
                        className="text-orange-600"
                      />
                      <span>Thanh toán COD (Khi nhận)</span>
                    </label>

                    <label className={`p-3 rounded-xl border flex items-center gap-2 cursor-pointer transition-all ${
                      selectedPayment === 'vietqr' ? 'border-orange-500 bg-orange-50/50 text-orange-950 font-bold' : 'border-slate-200'
                    }`}>
                      <input
                        type="radio"
                        name="pay"
                        checked={selectedPayment === 'vietqr'}
                        onChange={() => setSelectedPayment('vietqr')}
                        className="text-orange-600"
                      />
                      <span>Chuyển khoản VietQR</span>
                    </label>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex justify-between items-center text-xs">
                  <span className="font-semibold text-slate-600">Tổng tiền thanh toán:</span>
                  <span className="text-base font-black text-orange-600">{formatVND(totalCart)}</span>
                </div>

                <div className="pt-2 flex justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setCheckoutModalOpen(false)}
                    className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-semibold"
                  >
                    Hủy
                  </button>
                  <Button type="submit" variant="primary" size="md" className="flex-1">
                    Xác Nhận Đặt Đơn Ngay
                  </Button>
                </div>

              </form>
            )}
          </div>
        </div>
      )}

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
