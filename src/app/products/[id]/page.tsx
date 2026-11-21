'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useAppStore } from '@/lib/store';
import { useRetailStore } from '@/lib/retail-store';
import { findRetailProductForCatalog } from '@/lib/retail-products';
import { DEFAULT_PRODUCT_CATEGORIES } from '@/lib/cms-content';
import {
  Product,
  resolveProductByParam,
} from '@/lib/products-data';
import { Button } from '@/components/ui/Button';
import {
  Plus,
  Minus,
  ShieldCheck,
  ArrowLeft,
  ShoppingBag,
  Sparkles,
  PhoneCall,
  Star,
  Truck,
  CheckCircle2,
  Share2,
  Factory,
  Package,
  Award,
  ChevronRight,
  ChevronLeft,
  Check,
  Info,
  Eye,
} from 'lucide-react';

export default function ProductDetailPage() {
  const params = useParams();
  const { products, setProducts, language, cmsContent } = useAppStore();
  const { addToCart, toggleCart } = useRetailStore();
  const rawId = (params?.id as string) || '';

  const [fetchedServerProducts, setFetchedServerProducts] = useState<Product[] | null>(null);
  const [isLoadingProduct, setIsLoadingProduct] = useState(false);

  // Resolve product from current store, fetched server catalog, or initial defaults
  const matchedProduct = useMemo(() => {
    const fromStore = resolveProductByParam(rawId, products);
    if (fromStore) return fromStore;
    if (fetchedServerProducts) {
      const fromServer = resolveProductByParam(rawId, fetchedServerProducts);
      if (fromServer) return fromServer;
    }
    return undefined;
  }, [rawId, products, fetchedServerProducts]);

  // If user opens a newly added SuperAdmin product URL directly before store hydration, fetch latest catalog
  useEffect(() => {
    if (!matchedProduct && rawId) {
      setIsLoadingProduct(true);
      fetch('/api/admin/products')
        .then((r) => r.json())
        .then((res) => {
          if (res?.success && Array.isArray(res.data)) {
            setFetchedServerProducts(res.data);
            setProducts(res.data);
          }
        })
        .catch(() => {})
        .finally(() => setIsLoadingProduct(false));
    }
  }, [rawId, matchedProduct, setProducts]);

  const matched = matchedProduct || (products || []).find((p) => p.id === rawId || p.slug === rawId);
  const product: Product = matched || {
    id: '',
    slug: '',
    category: 'frozen',
    title: { vi: 'Đang tải...', en: 'Loading...' },
    subtitle: { vi: '', en: '' },
    moisture: '',
    shelfLife: { vi: '', en: '' },
    packaging: { vi: '', en: '' },
    moq: '',
    storageTemp: { vi: '', en: '' },
    ingredients: { vi: '', en: '' },
    techProcess: { vi: '', en: '' },
    certifications: [],
    images: { main: '/assets/images/products/product_durian_pic1.webp' },
    featured: false,
  };
  const isColdChain = product?.category === 'cold_chain';
  const retailInfo = product && !isColdChain ? findRetailProductForCatalog(product) : null;

  const [selectedOptIdx, setSelectedOptIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  const currentOption = retailInfo?.options[selectedOptIdx] || retailInfo?.options[0];

  const formatVND = (amount: number) =>
    new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);

  // Build standardized gallery from main, detail, pack, and any extra gallery images
  const availableImages = useMemo(() => {
    const list: Array<{ key: string; label: string; src: string }> = [];
    const seen = new Set<string>();

    const pushImg = (key: string, label: string, src?: string) => {
      if (!src || !src.trim() || seen.has(src)) return;
      seen.add(src);
      list.push({ key, label, src });
    };

    pushImg(
      'main',
      language === 'vi' ? 'Ảnh chính' : 'Main Photo',
      product?.images?.main || '/assets/images/products/product_durian_pic1.webp'
    );
    pushImg(
      'detail',
      language === 'vi' ? 'Cận cảnh sản phẩm' : 'Close-up Detail',
      product?.images?.detail
    );
    pushImg(
      'pack',
      language === 'vi' ? 'Quy cách bao bì' : 'Packaging',
      product?.images?.pack
    );

    if (product?.images?.gallery && Array.isArray(product.images.gallery)) {
      product.images.gallery.forEach((src, i) => {
        pushImg(`gallery-${i}`, `${language === 'vi' ? 'Góc chụp' : 'Photo'} #${i + 4}`, src);
      });
    }

    if (retailInfo?.images && Array.isArray(retailInfo.images)) {
      retailInfo.images.forEach((src, i) => {
        pushImg(`ret-${i}`, `${language === 'vi' ? 'Hình ảnh' : 'View'} #${list.length + 1}`, src);
      });
    }

    return list;
  }, [product, retailInfo, language]);

  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const activeImage =
    availableImages[activeImgIdx]?.src ||
    availableImages[0]?.src ||
    '/assets/images/products/product_durian_pic1.webp';

  useEffect(() => {
    setActiveImgIdx(0);
    setSelectedOptIdx(0);
    setQuantity(1);
  }, [product?.id]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 2600);
  };

  const handleAddToCart = () => {
    if (!retailInfo || !currentOption) return;
    addToCart(retailInfo.id, selectedOptIdx, Math.max(1, quantity));
    showToast(
      language === 'vi'
        ? `Đã thêm ${quantity} x ${product.title.vi} (${currentOption.label}) vào giỏ hàng!`
        : `Added ${quantity} x ${product.title.en} (${currentOption.label}) to cart!`
    );
  };

  const handleBuyNow = () => {
    if (!retailInfo) return;
    addToCart(retailInfo.id, selectedOptIdx, Math.max(1, quantity));
    toggleCart(true);
  };

  const handleCopyProductLink = () => {
    if (typeof window === 'undefined') return;
    const url = window.location.href;
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopiedLink(true);
    showToast(language === 'vi' ? 'Đã sao chép đường dẫn sản phẩm!' : 'Product link copied!');
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const discountPercent =
    currentOption && currentOption.originalPrice > currentOption.price
      ? Math.round(
          ((currentOption.originalPrice - currentOption.price) / currentOption.originalPrice) * 100
        )
      : 0;

  const configuredShippingFee =
    cmsContent?.shippingFee !== undefined ? Number(cmsContent.shippingFee) : 25000;
  const configuredFreeThreshold =
    cmsContent?.freeShippingThreshold !== undefined ? Number(cmsContent.freeShippingThreshold) : 200000;

  // Related products in the same category
  const relatedProducts = useMemo(() => {
    const pool = products && products.length > 0 ? products : [];
    if (!product) return [];
    const sameCat = pool.filter((p) => p.id !== product.id && p.category === product.category);
    const others = pool.filter((p) => p.id !== product.id && p.category !== product.category && p.category !== 'cold_chain');
    return [...sameCat, ...others].slice(0, 4);
  }, [products, product]);

  // Rich description & highlights with smart defaults for newly added SuperAdmin products
  const richDescription =
    product.description?.[language] ||
    product.description?.vi ||
    retailInfo?.description?.[language] ||
    retailInfo?.description?.vi ||
    `${product.title[language] || product.title.vi} được chế biến trực tiếp tại nhà máy Vietcold Chain (VCC) theo quy trình kiểm soát chất lượng nghiêm ngặt. ${
      product.subtitle[language] || product.subtitle.vi
    } Sản phẩm giữ trọn vẹn hương vị tự nhiên, màu sắc và giá trị dinh dưỡng của nguyên liệu tươi.`;

  const highlightsList =
    product.highlights && product.highlights.length > 0
      ? product.highlights
      : retailInfo?.highlights && retailInfo.highlights.length > 0
      ? retailInfo.highlights
      : [
          `Thành phần: ${product.ingredients?.[language] || product.ingredients?.vi}`,
          `Công nghệ chế biến: ${product.techProcess?.[language] || product.techProcess?.vi}`,
          `Tiêu chuẩn độ ẩm / nhiệt độ: ${product.moisture}`,
          `Đạt chứng nhận quốc tế: ${(product.certifications || []).join(', ')}`,
        ];

  const usageGuideList =
    product.usageGuide && product.usageGuide.length > 0
      ? product.usageGuide
      : [
          product.category === 'frozen'
            ? 'Bảo quản liên tục ở ngăn đông (-18°C). Rã đông tự nhiên ở ngăn mát trước khi dùng trực tiếp, xay sinh tố hoặc chế biến thực phẩm.'
            : 'Dùng ăn trực tiếp ngay sau khi mở bao bì. Kéo kín khóa zip sau mỗi lần sử dụng để giữ độ giòn xốp tự nhiên.',
          `Bảo quản: ${product.storageTemp?.[language] || product.storageTemp?.vi}.`,
          `Hạn sử dụng: ${product.shelfLife?.[language] || product.shelfLife?.vi}. Không sử dụng sản phẩm khi bao bì có dấu hiệu bị hở hoặc hết hạn sử dụng.`,
        ];

  const productCategories =
    cmsContent?.productCategories && cmsContent.productCategories.length > 0
      ? cmsContent.productCategories
      : DEFAULT_PRODUCT_CATEGORIES;
  const matchedCatConfig = productCategories.find((c) => c.id === product.category);

  const categoryName = matchedCatConfig
    ? language === 'vi'
      ? matchedCatConfig.nameVi
      : matchedCatConfig.nameEn || matchedCatConfig.nameVi
    : product.category === 'frozen'
    ? language === 'vi'
      ? 'Nông Sản Cấp Đông IQF'
      : 'IQF Frozen Produce'
    : product.category === 'freeze_dried'
    ? language === 'vi'
      ? 'Sản Phẩm Sấy Thăng Hoa'
      : 'Freeze-Dried Products'
    : language === 'vi'
    ? 'Hạ Tầng Kho Lạnh'
    : 'Cold Chain Service';

  const categoryBadgeText = matchedCatConfig
    ? language === 'vi'
      ? matchedCatConfig.badgeVi || matchedCatConfig.nameVi
      : matchedCatConfig.badgeEn || matchedCatConfig.badgeVi || matchedCatConfig.nameEn
    : product.category === 'frozen'
    ? 'IQF Frozen -18°C'
    : isColdChain
    ? 'Cold Chain'
    : 'Freeze-Dried -40°C';

  const productSku =
    product.sku || `VCC-${(product.id || 'ITEM').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 10)}`;

  if (isLoadingProduct || !matched) {
    if (!matched && !isLoadingProduct) {
      return (
        <div className="min-h-[60vh] flex items-center justify-center bg-slate-50">
          <div className="text-center space-y-4 max-w-md mx-auto p-6">
            <h2 className="text-lg font-bold text-slate-800">Sản phẩm không tồn tại hoặc đã ngừng kinh doanh</h2>
            <p className="text-xs text-slate-500">Mã sản phẩm hoặc liên kết truy cập không tìm thấy trên hệ thống Vietcold Chain.</p>
            <Link href="/products" className="inline-flex items-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-xl text-xs font-semibold">
              Quay lại danh mục sản phẩm
            </Link>
          </div>
        </div>
      );
    }
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-slate-50">
        <div className="text-center space-y-2">
          <div className="w-8 h-8 border-3 border-orange-600 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs font-semibold text-slate-600">Đang tải thông tin sản phẩm...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-100/80 min-h-screen pb-24">
      {/* 1. BREADCRUMB BAR (Shopee E-Commerce Standard) */}
      <div className="bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <nav className="flex items-center flex-wrap gap-1.5">
            <Link href="/" className="hover:text-orange-600 transition-colors">
              {language === 'vi' ? 'Trang chủ' : 'Home'}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <Link href="/products" className="hover:text-orange-600 transition-colors">
              {language === 'vi' ? 'Danh mục sản phẩm' : 'Products'}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <Link
              href={`/products?category=${product.category}`}
              className="hover:text-orange-600 transition-colors font-medium text-slate-600"
            >
              {categoryName}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="font-bold text-slate-900 truncate max-w-[240px] sm:max-w-md">
              {product.title[language] || product.title.vi}
            </span>
          </nav>

          <Link
            href="/products"
            className="inline-flex items-center gap-1 text-slate-600 hover:text-orange-600 font-semibold"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{language === 'vi' ? 'Tất cả sản phẩm' : 'All Products'}</span>
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        {/* 2. MAIN PRODUCT HERO CARD (Shopee Mall 2-Column Format) */}
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            {/* LEFT COLUMN: IMAGE GALLERY (5 cols) */}
            <div className="lg:col-span-5 space-y-3.5">
              <div className="relative aspect-square rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 group">
                <Image
                  src={activeImage}
                  alt={product.title[language] || product.title.vi}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Top Left Category Pill */}
                <div className="absolute top-3 left-3 flex items-center gap-1.5">
                  <span
                    className={`px-2.5 py-1 rounded-md text-[10px] font-bold text-white uppercase tracking-wider shadow-xs ${
                      product.category === 'frozen'
                        ? 'bg-sky-600/95'
                        : isColdChain
                        ? 'bg-slate-900/95'
                        : 'bg-orange-600/95'
                    }`}
                  >
                    {categoryBadgeText}
                  </span>
                </div>

                {/* Top Right Discount Badge (Only if SuperAdmin set originalPrice > price) */}
                {discountPercent > 0 && (
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-rose-600 text-white text-xs font-black shadow-sm">
                    -{discountPercent}%
                  </div>
                )}

                {/* Gallery Prev/Next Controls when multiple images exist */}
                {availableImages.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveImgIdx(
                          (prev) => (prev - 1 + availableImages.length) % availableImages.length
                        )
                      }
                      className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/40 hover:bg-black/65 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      aria-label="Ảnh trước"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveImgIdx((prev) => (prev + 1) % availableImages.length)
                      }
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/40 hover:bg-black/65 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      aria-label="Ảnh tiếp theo"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnail Strip */}
              <div className="grid grid-cols-4 gap-2.5">
                {availableImages.map((img, idx) => (
                  <button
                    key={img.key}
                    type="button"
                    onMouseEnter={() => setActiveImgIdx(idx)}
                    onClick={() => setActiveImgIdx(idx)}
                    className={`p-1 rounded-xl border transition-all text-center ${
                      activeImgIdx === idx
                        ? 'border-orange-600 ring-2 ring-orange-500/20 bg-orange-50/30'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div className="relative aspect-square rounded-lg overflow-hidden bg-slate-100">
                      <Image
                        src={img.src}
                        alt={img.label}
                        fill
                        sizes="96px"
                        className="object-cover"
                      />
                    </div>
                    <span className="block text-[10px] font-medium text-slate-600 truncate mt-1">
                      {img.label}
                    </span>
                  </button>
                ))}
              </div>

              {/* Share & Guarantee Footer under Gallery */}
              <div className="pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 text-xs text-slate-600">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span className="font-semibold text-slate-700">
                    {language === 'vi'
                      ? '100% Chính hãng Vietcold Chain'
                      : '100% Authentic Vietcold Chain'}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleCopyProductLink}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-slate-200 hover:border-orange-300 hover:text-orange-600 bg-slate-50 text-[11px] font-semibold transition-colors"
                >
                  {copiedLink ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-700">Đã sao chép link</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-3.5 h-3.5" />
                      <span>Chia sẻ link sản phẩm</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* RIGHT COLUMN: PRODUCT TITLE, RATING, PRICE, OPTIONS & ACTIONS (7 cols) */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                {/* Title with Official Badge */}
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-orange-600 text-white text-[10px] font-extrabold uppercase tracking-wider">
                      <Award className="w-3 h-3" />
                      <span>Chính Hãng VCC</span>
                    </span>
                    <span className="text-xs font-medium text-slate-500">
                      Mã SKU: <strong className="text-slate-700 font-mono">{productSku}</strong>
                    </span>
                  </div>

                  <h1 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 leading-snug">
                    {product.title[language] || product.title.vi}
                  </h1>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {product.subtitle[language] || product.subtitle.vi}
                  </p>
                </div>

                {/* Real Product Status & Key Spec Summary Bar */}
                <div className="flex flex-wrap items-center gap-4 py-2.5 border-y border-slate-100 text-xs">
                  <div className="inline-flex items-center gap-1.5 text-emerald-700 font-bold">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>
                      {product.stockStatus === 'out_of_stock'
                        ? 'Tạm hết hàng'
                        : language === 'vi'
                        ? 'Còn hàng sẵn kho'
                        : 'In Stock'}
                    </span>
                  </div>

                  {product.moisture && (
                    <>
                      <span className="text-slate-300">|</span>
                      <div className="text-slate-600">
                        {language === 'vi' ? 'Tiêu chuẩn:' : 'Spec:'}{' '}
                        <strong className="text-slate-900">{product.moisture}</strong>
                      </div>
                    </>
                  )}

                  {product.shelfLife?.vi && (
                    <>
                      <span className="text-slate-300 hidden sm:inline">|</span>
                      <div className="text-slate-600">
                        {language === 'vi' ? 'Hạn sử dụng:' : 'Shelf life:'}{' '}
                        <strong className="text-slate-900">
                          {product.shelfLife[language] || product.shelfLife.vi}
                        </strong>
                      </div>
                    </>
                  )}
                </div>

                {/* Price Banner Box (Shopee Gray/Orange Highlight Box) */}
                {retailInfo && currentOption ? (
                  <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-orange-50/90 via-orange-50/40 to-slate-50 border border-orange-200/70 flex flex-wrap items-baseline justify-between gap-3">
                    <div className="flex flex-wrap items-baseline gap-3">
                      {currentOption.originalPrice > currentOption.price && (
                        <span className="text-sm sm:text-base text-slate-400 line-through font-medium">
                          {formatVND(currentOption.originalPrice)}
                        </span>
                      )}
                      <span className="text-2xl sm:text-3xl font-black text-orange-600 tracking-tight">
                        {formatVND(currentOption.price)}
                      </span>
                      {discountPercent > 0 && (
                        <span className="px-2 py-0.5 rounded bg-rose-600 text-white text-[11px] font-extrabold uppercase">
                          Giảm {discountPercent}%
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] font-semibold text-slate-500">
                      Quy cách đang chọn: <strong className="text-slate-800">{currentOption.label}</strong>
                    </span>
                  </div>
                ) : null}

                {/* Standardized Info Rows: Shipping, Certifications, Pack Variant, Quantity */}
                <div className="space-y-4 pt-1 text-xs">
                  {/* Row 1: Vận chuyển */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-start">
                    <span className="sm:col-span-3 text-slate-500 font-semibold pt-0.5">
                      {language === 'vi' ? 'Vận chuyển' : 'Shipping'}
                    </span>
                    <div className="sm:col-span-9 space-y-1 text-slate-700">
                      <div className="flex items-center gap-2 font-semibold text-slate-900">
                        <Truck className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>
                          {configuredFreeThreshold > 0
                            ? `Miễn phí vận chuyển cho đơn hàng từ ${formatVND(configuredFreeThreshold)}`
                            : 'Giao hàng tiêu chuẩn toàn quốc'}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 pl-6">
                        Phí giao hàng cơ bản:{' '}
                        <strong>
                          {configuredShippingFee === 0
                            ? 'Miễn phí (0đ)'
                            : formatVND(configuredShippingFee)}
                        </strong>{' '}
                        • Giao nhanh 24h - 48h từ kho Vietcold Chain.
                      </p>
                    </div>
                  </div>

                  {/* Row 2: Chứng nhận an toàn */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                    <span className="sm:col-span-3 text-slate-500 font-semibold">
                      {language === 'vi' ? 'Chứng nhận' : 'Certifications'}
                    </span>
                    <div className="sm:col-span-9 flex flex-wrap gap-1.5">
                      {(product.certifications || ['FDA', 'HACCP', 'ISO 22000']).map((cert, i) => (
                        <span
                          key={i}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200 text-[11px] font-bold text-slate-800"
                        >
                          <ShieldCheck className="w-3.5 h-3.5 text-orange-600" />
                          <span>{cert}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Row 3: Chọn Phân Loại / Quy Cách Gói */}
                  {retailInfo && retailInfo.options.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-start pt-1">
                      <span className="sm:col-span-3 text-slate-500 font-semibold pt-2">
                        {language === 'vi' ? 'Quy cách đóng gói' : 'Pack Size'}
                      </span>
                      <div className="sm:col-span-9 flex flex-wrap gap-2.5">
                        {retailInfo.options.map((opt, idx) => {
                          const isSelected = selectedOptIdx === idx;
                          return (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => setSelectedOptIdx(idx)}
                              className={`relative px-4 py-2.5 rounded-xl border text-xs font-bold transition-all flex items-center gap-2 ${
                                isSelected
                                  ? 'border-orange-600 bg-orange-50/70 text-orange-700 ring-1 ring-orange-600 shadow-2xs'
                                  : 'border-slate-200 bg-white text-slate-700 hover:border-orange-400'
                              }`}
                            >
                              <span>{opt.label}</span>
                              <span className="text-[11px] font-extrabold text-orange-600">
                                ({formatVND(opt.price)})
                              </span>
                              {isSelected && (
                                <span className="w-4 h-4 rounded-full bg-orange-600 text-white flex items-center justify-center">
                                  <Check className="w-2.5 h-2.5" />
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Row 4: Chọn Số Lượng */}
                  {retailInfo && (
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center pt-1">
                      <span className="sm:col-span-3 text-slate-500 font-semibold">
                        {language === 'vi' ? 'Số lượng' : 'Quantity'}
                      </span>
                      <div className="sm:col-span-9 flex flex-wrap items-center gap-4">
                        <div className="inline-flex items-center border border-slate-300 rounded-xl bg-white overflow-hidden">
                          <button
                            type="button"
                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                            className="w-9 h-9 flex items-center justify-center text-slate-600 hover:bg-slate-100 transition-colors"
                            aria-label="Giảm số lượng"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <input
                            type="number"
                            min={1}
                            max={999}
                            value={quantity}
                            onChange={(e) =>
                              setQuantity(Math.max(1, parseInt(e.target.value, 10) || 1))
                            }
                            className="w-14 h-9 text-center text-xs font-bold text-slate-900 border-x border-slate-200 focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={() => setQuantity(quantity + 1)}
                            className="w-9 h-9 flex items-center justify-center text-slate-600 hover:bg-slate-100 transition-colors"
                            aria-label="Tăng số lượng"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="text-xs text-slate-500">
                          {language === 'vi'
                            ? 'Sản phẩm luôn mới từ nhà máy'
                            : 'Fresh factory batch available'}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons (Shopee Dual CTA: Add to Cart + Buy Now) */}
              <div className="pt-5 border-t border-slate-100 space-y-3">
                {retailInfo && currentOption ? (
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <button
                      type="button"
                      onClick={handleAddToCart}
                      className="flex-1 h-12 px-6 rounded-xl border-2 border-orange-600 bg-orange-50/70 hover:bg-orange-100/80 text-orange-700 font-bold text-sm flex items-center justify-center gap-2 transition-all"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span>{language === 'vi' ? 'Thêm Vào Giỏ Hàng' : 'Add to Cart'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleBuyNow}
                      className="flex-1 h-12 px-6 rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md shadow-orange-600/25 transition-all"
                    >
                      <span>
                        {language === 'vi'
                          ? `Mua Ngay (${formatVND(currentOption.price * quantity)})`
                          : `Buy Now (${formatVND(currentOption.price * quantity)})`}
                      </span>
                    </button>
                  </div>
                ) : (
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <span className="text-sm font-bold text-slate-900 block">
                        {language === 'vi'
                          ? 'Dịch vụ Hạ tầng Kho lạnh Công nghiệp'
                          : 'Industrial Cold Storage Service'}
                      </span>
                      <span className="text-xs text-slate-600">
                        {language === 'vi'
                          ? 'Liên hệ trực tiếp để nhận phương án lưu kho phù hợp.'
                          : 'Contact us directly for storage consultation.'}
                      </span>
                    </div>
                    <Link href="/contact">
                      <Button variant="primary" size="md">
                        <PhoneCall className="w-4 h-4 mr-1.5" />
                        <span>{language === 'vi' ? 'Liên hệ tư vấn' : 'Contact Us'}</span>
                      </Button>
                    </Link>
                  </div>
                )}

                {/* Wholesale / Agency Note */}
                <div className="px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-600 flex flex-wrap items-center justify-between gap-2">
                  <span>
                    {language === 'vi'
                      ? 'Quý khách cần mua sỉ số lượng lớn, hợp tác đại lý hoặc gia công OEM?'
                      : 'Need wholesale bulk pricing, agency partnership, or OEM private label?'}
                  </span>
                  <Link
                    href="/contact"
                    className="font-bold text-orange-600 hover:underline inline-flex items-center gap-1"
                  >
                    <span>{language === 'vi' ? 'Điền form liên hệ sỉ tại đây →' : 'Contact wholesale →'}</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3. OFFICIAL STORE / FACTORY STRIP (Shopee Mall Shop Card) */}
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-slate-900 text-white flex items-center justify-center font-black text-lg shrink-0 shadow-sm border border-orange-500/40">
              VCC
            </div>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-sm sm:text-base font-extrabold text-slate-900">
                  Vietcold Chain (VCC) Official Store
                </h2>
                <span className="px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-bold">
                  Nhà Máy Sản Xuất Trực Tiếp
                </span>
              </div>
              <p className="text-xs text-slate-500">
                {cmsContent?.addressShortVi || 'Cụm CN Hải Sơn Đức Hòa Đông, Xã Mỹ Hạnh, Tây Ninh'} •
                Hotline: <strong className="text-slate-700">{cmsContent?.hotline || '0963.543.039'}</strong>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
            <Link
              href="/products"
              className="flex-1 md:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 hover:border-orange-500 text-xs font-bold text-slate-700 hover:text-orange-600 transition-colors"
            >
              <Package className="w-3.5 h-3.5" />
              <span>Xem tất cả sản phẩm</span>
            </Link>
            <Link
              href="/contact"
              className="flex-1 md:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-orange-600 text-xs font-bold text-white transition-colors"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Liên hệ hợp tác / Khách sỉ</span>
            </Link>
          </div>
        </div>

        {/* 4. STANDARDIZED "CHI TIẾT SẢN PHẨM" & "MÔ TẢ SẢN PHẨM" (Shopee Detail Format) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left 8 cols: Specifications Table + Rich Description */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 sm:p-7 space-y-8">
            {/* Section A: CHI TIẾT SẢN PHẨM */}
            <div className="space-y-4">
              <div className="px-4 py-3 rounded-xl bg-slate-100/90 border border-slate-200/70">
                <h2 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">
                  {language === 'vi' ? 'CHI TIẾT SẢN PHẨM' : 'PRODUCT SPECIFICATIONS'}
                </h2>
              </div>

              <div className="divide-y divide-slate-100 text-xs">
                <div className="py-3 grid grid-cols-12 gap-3">
                  <span className="col-span-5 sm:col-span-4 text-slate-500 font-medium">
                    {language === 'vi' ? 'Danh mục' : 'Category'}
                  </span>
                  <span className="col-span-7 sm:col-span-8 font-bold text-orange-600">
                    {categoryName}
                  </span>
                </div>

                <div className="py-3 grid grid-cols-12 gap-3">
                  <span className="col-span-5 sm:col-span-4 text-slate-500 font-medium">
                    {language === 'vi' ? 'Thương hiệu' : 'Brand'}
                  </span>
                  <span className="col-span-7 sm:col-span-8 font-semibold text-slate-900">
                    Vietcold Chain (VCC)
                  </span>
                </div>

                <div className="py-3 grid grid-cols-12 gap-3">
                  <span className="col-span-5 sm:col-span-4 text-slate-500 font-medium">
                    {language === 'vi' ? 'Xuất xứ' : 'Origin'}
                  </span>
                  <span className="col-span-7 sm:col-span-8 text-slate-800">
                    {product.origin || 'Việt Nam (Nhà máy Vietcold Chain)'}
                  </span>
                </div>

                <div className="py-3 grid grid-cols-12 gap-3">
                  <span className="col-span-5 sm:col-span-4 text-slate-500 font-medium">
                    {language === 'vi' ? 'Thành phần nguyên liệu' : 'Ingredients'}
                  </span>
                  <span className="col-span-7 sm:col-span-8 text-slate-800 font-medium">
                    {product.ingredients?.[language] || product.ingredients?.vi}
                  </span>
                </div>

                <div className="py-3 grid grid-cols-12 gap-3">
                  <span className="col-span-5 sm:col-span-4 text-slate-500 font-medium">
                    {language === 'vi' ? 'Công nghệ chế biến' : 'Processing Technology'}
                  </span>
                  <span className="col-span-7 sm:col-span-8 text-slate-800">
                    {product.techProcess?.[language] || product.techProcess?.vi}
                  </span>
                </div>

                <div className="py-3 grid grid-cols-12 gap-3">
                  <span className="col-span-5 sm:col-span-4 text-slate-500 font-medium">
                    {language === 'vi' ? 'Độ ẩm / Nhiệt độ chuẩn' : 'Moisture / Temperature'}
                  </span>
                  <span className="col-span-7 sm:col-span-8 font-bold text-orange-700">
                    {product.moisture}
                  </span>
                </div>

                <div className="py-3 grid grid-cols-12 gap-3">
                  <span className="col-span-5 sm:col-span-4 text-slate-500 font-medium">
                    {language === 'vi' ? 'Quy cách đóng gói' : 'Packaging'}
                  </span>
                  <span className="col-span-7 sm:col-span-8 text-slate-800">
                    {product.packaging?.[language] || product.packaging?.vi}
                  </span>
                </div>

                <div className="py-3 grid grid-cols-12 gap-3">
                  <span className="col-span-5 sm:col-span-4 text-slate-500 font-medium">
                    {language === 'vi' ? 'Hạn sử dụng' : 'Shelf Life'}
                  </span>
                  <span className="col-span-7 sm:col-span-8 text-slate-800">
                    {product.shelfLife?.[language] || product.shelfLife?.vi}
                  </span>
                </div>

                <div className="py-3 grid grid-cols-12 gap-3">
                  <span className="col-span-5 sm:col-span-4 text-slate-500 font-medium">
                    {language === 'vi' ? 'Hướng dẫn bảo quản' : 'Storage Instructions'}
                  </span>
                  <span className="col-span-7 sm:col-span-8 text-slate-800">
                    {product.storageTemp?.[language] || product.storageTemp?.vi}
                  </span>
                </div>

                <div className="py-3 grid grid-cols-12 gap-3">
                  <span className="col-span-5 sm:col-span-4 text-slate-500 font-medium">
                    {language === 'vi' ? 'Chứng nhận chất lượng' : 'Quality Certifications'}
                  </span>
                  <span className="col-span-7 sm:col-span-8 font-bold text-emerald-700">
                    {(product.certifications || []).join(' • ')}
                  </span>
                </div>
              </div>
            </div>

            {/* Section B: MÔ TẢ SẢN PHẨM */}
            <div className="space-y-4">
              <div className="px-4 py-3 rounded-xl bg-slate-100/90 border border-slate-200/70">
                <h2 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">
                  {language === 'vi' ? 'MÔ TẢ SẢN PHẨM' : 'PRODUCT DESCRIPTION'}
                </h2>
              </div>

              <div className="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
                {richDescription.split('\n').map((para, i) =>
                  para.trim() ? (
                    <p key={i} className="leading-relaxed">
                      {para}
                    </p>
                  ) : null
                )}

                {/* Highlights Box */}
                <div className="p-4 sm:p-5 rounded-xl bg-orange-50/50 border border-orange-200/70 space-y-2.5">
                  <h3 className="text-xs sm:text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-orange-600" />
                    <span>
                      {language === 'vi'
                        ? 'Đặc điểm nổi bật của sản phẩm:'
                        : 'Key Product Highlights:'}
                    </span>
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                    {highlightsList.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Usage & Preservation Guide */}
                <div className="space-y-2 pt-2">
                  <h3 className="text-xs sm:text-sm font-extrabold text-slate-900">
                    {language === 'vi'
                      ? 'Hướng dẫn sử dụng & Bảo quản:'
                      : 'Usage & Storage Instructions:'}
                  </h3>
                  <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-600">
                    {usageGuideList.map((line, idx) => (
                      <li key={idx}>{line}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Right 4 cols: Quality Assurance & Factory Advantages */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 space-y-4">
              <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-2.5">
                {language === 'vi' ? 'Cam Kết Chất Lượng VCC' : 'VCC Quality Assurance'}
              </h3>

              <div className="space-y-3.5 text-xs text-slate-600">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-orange-50 text-orange-600 shrink-0">
                    <Factory className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-slate-900 block">Sản xuất trực tiếp tại nhà máy</strong>
                    <span>
                      Quy trình phòng sạch khép kín tại Cụm CN Hải Sơn Đức Hòa Đông, Tây Ninh.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600 shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-slate-900 block">Chứng nhận quốc tế đầy đủ</strong>
                    <span>
                      Đạt tiêu chuẩn FDA Hoa Kỳ, HACCP, ISO 22000 và HALAL xuất khẩu.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-sky-50 text-sky-600 shrink-0">
                    <Truck className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-slate-900 block">Đóng gói chống ẩm & Bảo quản chuẩn</strong>
                    <span>
                      Giao hàng nhanh toàn quốc, hỗ trợ đổi trả nếu bao bì lỗi do vận chuyển.
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Wholesale Inquiry Box */}
            <div className="bg-slate-900 text-white rounded-2xl p-5 space-y-3 shadow-sm">
              <span className="inline-block px-2.5 py-0.5 rounded bg-orange-600 text-[10px] font-bold uppercase tracking-wider">
                Khách Sỉ / Đại Lý / OEM
              </span>
              <h4 className="text-sm font-bold">
                Cần báo giá sỉ hoặc gia công nhãn riêng (OEM)?
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Vietcold Chain cung ứng số lượng lớn cho hệ thống siêu thị, chuỗi F&amp;B và đối tác
                xuất khẩu. Hãy để lại thông tin tại trang Liên hệ để bộ phận kinh doanh gửi bảng giá sỉ.
              </p>
              <Link
                href="/contact"
                className="w-full h-10 rounded-xl bg-white hover:bg-orange-500 text-slate-900 hover:text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>Gửi Yêu Cầu Báo Giá Sỉ</span>
              </Link>
            </div>
          </div>
        </div>

        {/* 5. RELATED PRODUCTS SECTION ("SẢN PHẨM TƯƠNG TỰ") */}
        {relatedProducts.length > 0 && (
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 sm:p-7 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900 uppercase tracking-tight">
                {language === 'vi' ? 'Sản Phẩm Tương Tự' : 'Related Products'}
              </h2>
              <Link
                href="/products"
                className="text-xs font-bold text-orange-600 hover:underline flex items-center gap-1"
              >
                <span>{language === 'vi' ? 'Xem tất cả' : 'View all'}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {relatedProducts.map((rel) => {
                const relRetail = findRetailProductForCatalog(rel);
                const relOpt = relRetail.options[0];
                return (
                  <div
                    key={rel.id}
                    className="rounded-xl border border-slate-200 hover:border-orange-300 hover:shadow-md transition-all bg-white overflow-hidden flex flex-col justify-between group"
                  >
                    <Link href={`/products/${rel.slug || rel.id}`} className="block">
                      <div className="relative aspect-square bg-slate-50 overflow-hidden">
                        <Image
                          src={rel.images?.main || '/assets/images/products/product_durian_pic1.webp'}
                          alt={rel.title[language] || rel.title.vi}
                          fill
                          sizes="(max-width: 640px) 100vw, 260px"
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="p-3.5 pb-2 space-y-1">
                        <h3 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-orange-600 line-clamp-2 min-h-[38px]">
                          {rel.title[language] || rel.title.vi}
                        </h3>
                        {relOpt && (
                          <div className="flex items-baseline gap-2 pt-1">
                            <span className="text-sm font-black text-orange-600">
                              {formatVND(relOpt.price)}
                            </span>
                            {relOpt.originalPrice > relOpt.price && (
                              <span className="text-[11px] text-slate-400 line-through">
                                {formatVND(relOpt.originalPrice)}
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    </Link>

                    <div className="p-3.5 pt-2 flex items-center gap-2 border-t border-slate-100">
                      <Link
                        href={`/products/${rel.slug || rel.id}`}
                        className="flex-1 h-8 rounded-lg border border-slate-200 hover:border-slate-300 text-[11px] font-semibold text-slate-700 flex items-center justify-center gap-1"
                      >
                        <Eye className="w-3 h-3" />
                        <span>Chi tiết</span>
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          addToCart(relRetail.id, 0, 1);
                          showToast(`Đã thêm ${rel.title.vi} vào giỏ hàng!`);
                        }}
                        className="flex-1 h-8 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-[11px] font-bold flex items-center justify-center gap-1"
                      >
                        <ShoppingBag className="w-3 h-3" />
                        <span>+ Giỏ</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-xl border border-slate-700 text-xs flex items-center gap-2.5 animate-in fade-in slide-in-from-bottom-3 duration-200">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
}
