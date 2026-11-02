'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useAppStore } from '@/lib/store';
import { DICTIONARY } from '@/lib/i18n';
import { Button } from '@/components/ui/Button';
import { BulkOrderModal } from '@/components/products/BulkOrderModal';
import { 
  Plus, 
  Minus, 
  ShieldCheck, 
  Check, 
  ArrowLeft, 
  Package, 
  Layers, 
  FileCheck,
  Send,
  Thermometer,
  Clock,
  Sparkles
} from 'lucide-react';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { products, language, addToCart, cart, toggleDrawer } = useAppStore();
  const id = params?.id as string;

  const product = products.find(p => p.id === id) || products[0];

  // Gallery tabs
  const availableImages = [
    { key: 'main', label: language === 'vi' ? 'Ảnh sản phẩm' : 'Product Photo', src: product.images.main },
    ...(product.images.detail ? [{ key: 'detail', label: language === 'vi' ? 'Cận cảnh lát cắt' : 'Close-up Detail', src: product.images.detail }] : []),
    ...(product.images.pack ? [{ key: 'pack', label: language === 'vi' ? 'Quy cách đóng gói' : 'Export Packaging', src: product.images.pack }] : []),
  ];

  const [activeImage, setActiveImage] = useState(availableImages[0].src);
  const [quantity, setQuantity] = useState(product.category === 'cold_chain' ? 20 : 200);
  const [packagingModel, setPackagingModel] = useState<'bulk' | 'oem' | 'sample'>('bulk');
  const [customNote, setCustomNote] = useState('');
  const [isBulkModalOpen, setIsBulkModalOpen] = useState(false);

  const inCart = cart.some(item => item.productId === product.id);

  const handleAddToCart = () => {
    addToCart({
      productId: product.id,
      quantity,
      packaging: packagingModel,
      unit: product.category === 'cold_chain' ? 'pallet' : 'kg',
      customNotes: customNote,
    });
  };

  return (
    <div className="bg-white min-h-screen pb-24">
      
      {/* Breadcrumb Bar */}
      <div className="border-b border-vcc-slate-100 bg-vcc-slate-50/50 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between text-xs text-vcc-slate-500">
          <Link href="/products" className="flex items-center gap-1.5 text-vcc-slate-700 hover:text-vcc-orange-600 font-medium">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{language === 'vi' ? 'Quay lại danh mục' : 'Back to Catalog'}</span>
          </Link>
          <div className="hidden sm:flex items-center gap-2">
            <span>{language === 'vi' ? 'Sản phẩm' : 'Products'}</span>
            <span>/</span>
            <span className="font-semibold text-vcc-slate-800">{product.title[language]}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          
          {/* Left Gallery (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="relative aspect-square rounded-2xl overflow-hidden border border-vcc-slate-200 bg-vcc-slate-50 shadow-sm">
              <Image
                src={activeImage}
                alt={product.title[language]}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 500px"
                className="object-cover"
              />
              <div className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded bg-vcc-slate-900/80 backdrop-blur-xs text-[10px] font-bold text-white uppercase tracking-wider">
                {product.category === 'freeze_dried' ? 'Freeze-Drying Tech' : 'Cold Chain'}
              </div>
            </div>

            {/* Gallery Selector Buttons */}
            <div className="grid grid-cols-3 gap-3">
              {availableImages.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImage(img.src)}
                  className={`p-1.5 rounded-xl border text-left transition-all ${
                    activeImage === img.src
                      ? 'border-vcc-orange-600 ring-2 ring-orange-100 bg-orange-50/20'
                      : 'border-vcc-slate-200 hover:border-vcc-slate-300 bg-white'
                  }`}
                >
                  <div className="relative aspect-square rounded-lg overflow-hidden bg-vcc-slate-100 mb-1">
                    <Image
                      src={img.src}
                      alt={img.label}
                      fill
                      sizes="100px"
                      className="object-cover"
                    />
                  </div>
                  <span className="block text-[10px] font-semibold text-vcc-slate-700 truncate text-center">
                    {img.label}
                  </span>
                </button>
              ))}
            </div>

            {/* Certification Badges */}
            <div className="p-4 rounded-xl border border-vcc-slate-200 bg-vcc-slate-50/80 space-y-2">
              <span className="text-[11px] font-bold text-vcc-slate-500 uppercase tracking-wider block">
                {language === 'vi' ? 'Tiêu chuẩn & Kiểm nghiệm chất lượng' : 'Compliance & Quality Testing'}
              </span>
              <div className="flex flex-wrap gap-2">
                {product.certifications.map((c, i) => (
                  <span key={i} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white border border-vcc-slate-200 text-xs font-bold text-vcc-slate-800 shadow-2xs">
                    <ShieldCheck className="w-3.5 h-3.5 text-vcc-orange-600" />
                    <span>{c}</span>
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* Right Product Details & B2B RFQ Configuration (7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Title & Subtitle */}
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-vcc-orange-700 text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{language === 'vi' ? 'Xuất khẩu chính ngạch • COA theo lô' : 'Formal Export • Batch COA'}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-vcc-slate-900 tracking-tight">
                {product.title[language]}
              </h1>
              <p className="text-sm text-vcc-slate-600 leading-relaxed">
                {product.subtitle[language]}
              </p>
            </div>

            {/* B2B Specification Table */}
            <div className="border border-vcc-slate-200 rounded-xl overflow-hidden bg-white shadow-2xs">
              <div className="px-4 py-3 bg-vcc-slate-50 border-b border-vcc-slate-200 font-bold text-xs text-vcc-slate-800 uppercase tracking-wider">
                {language === 'vi' ? 'Bảng thông số kỹ thuật thương mại B2B' : 'B2B Technical Specifications'}
              </div>
              <table className="w-full text-xs text-left">
                <tbody className="divide-y divide-vcc-slate-100">
                  <tr>
                    <td className="px-4 py-3 font-semibold text-vcc-slate-600 bg-vcc-slate-50/50 w-1/3">
                      {language === 'vi' ? 'Thành phần nguyên liệu' : 'Ingredients'}
                    </td>
                    <td className="px-4 py-3 text-vcc-slate-800">
                      {product.ingredients[language]}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold text-vcc-slate-600 bg-vcc-slate-50/50">
                      {language === 'vi' ? 'Công nghệ chế biến' : 'Process Technology'}
                    </td>
                    <td className="px-4 py-3 text-vcc-slate-800">
                      {product.techProcess[language]}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold text-vcc-slate-600 bg-vcc-slate-50/50">
                      {language === 'vi' ? 'Độ ẩm tiêu chuẩn' : 'Moisture Content'}
                    </td>
                    <td className="px-4 py-3 font-bold text-vcc-orange-700">
                      {product.moisture}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold text-vcc-slate-600 bg-vcc-slate-50/50">
                      {language === 'vi' ? 'Hạn sử dụng' : 'Shelf Life'}
                    </td>
                    <td className="px-4 py-3 text-vcc-slate-800">
                      {product.shelfLife[language]}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold text-vcc-slate-600 bg-vcc-slate-50/50">
                      {language === 'vi' ? 'Quy cách đóng gói xuất khẩu' : 'Packaging Specification'}
                    </td>
                    <td className="px-4 py-3 text-vcc-slate-800">
                      {product.packaging[language]}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold text-vcc-slate-600 bg-vcc-slate-50/50">
                      {language === 'vi' ? 'Số lượng đặt tối thiểu (MOQ)' : 'Minimum Order (MOQ)'}
                    </td>
                    <td className="px-4 py-3 font-semibold text-vcc-slate-900">
                      {product.moq}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold text-vcc-slate-600 bg-vcc-slate-50/50">
                      {language === 'vi' ? 'Nhiệt độ bảo quản' : 'Storage Temperature'}
                    </td>
                    <td className="px-4 py-3 text-vcc-slate-800">
                      {product.storageTemp[language]}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Cooperation Model Selector */}
            <div className="space-y-3 p-5 rounded-2xl border border-vcc-slate-200 bg-vcc-slate-50">
              <h3 className="text-sm font-bold text-vcc-slate-900">
                {language === 'vi' ? 'Chọn hình thức hợp tác & khối lượng' : 'Select Cooperation Model & Quantity'}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <button
                  type="button"
                  onClick={() => setPackagingModel('bulk')}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    packagingModel === 'bulk'
                      ? 'border-vcc-orange-600 bg-white ring-2 ring-orange-100 text-vcc-slate-900 shadow-2xs'
                      : 'border-vcc-slate-200 bg-white/70 text-vcc-slate-700 hover:border-vcc-slate-300'
                  }`}
                >
                  <span className="block text-xs font-bold">{language === 'vi' ? 'Mua sỉ theo thùng (Bulk)' : 'Bulk Cartons'}</span>
                  <span className="block text-[11px] text-vcc-slate-500 mt-0.5">{language === 'vi' ? 'Thùng 10kg xuất khẩu' : '10kg Export Boxes'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPackagingModel('oem')}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    packagingModel === 'oem'
                      ? 'border-vcc-orange-600 bg-white ring-2 ring-orange-100 text-vcc-slate-900 shadow-2xs'
                      : 'border-vcc-slate-200 bg-white/70 text-vcc-slate-700 hover:border-vcc-slate-300'
                  }`}
                >
                  <span className="block text-xs font-bold">{language === 'vi' ? 'Gia công OEM / ODM' : 'OEM Private Label'}</span>
                  <span className="block text-[11px] text-vcc-slate-500 mt-0.5">{language === 'vi' ? 'Đóng gói nhãn riêng' : 'Custom Retail Pouches'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPackagingModel('sample')}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    packagingModel === 'sample'
                      ? 'border-vcc-orange-600 bg-white ring-2 ring-orange-100 text-vcc-slate-900 shadow-2xs'
                      : 'border-vcc-slate-200 bg-white/70 text-vcc-slate-700 hover:border-vcc-slate-300'
                  }`}
                >
                  <span className="block text-xs font-bold">{language === 'vi' ? 'Yêu cầu Mẫu thử' : 'Sample Request'}</span>
                  <span className="block text-[11px] text-vcc-slate-500 mt-0.5">{language === 'vi' ? 'Kiểm nghiệm lab thử' : 'Testing Evaluation'}</span>
                </button>
              </div>

              {/* Quantity Stepper */}
              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <label className="text-xs font-bold text-vcc-slate-700">
                    {language === 'vi' ? 'Khối lượng dự kiến:' : 'Target Volume:'}
                  </label>
                  <div className="flex items-center border border-vcc-slate-300 rounded-lg bg-white p-0.5">
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.max(10, quantity - (product.category === 'cold_chain' ? 5 : 50)))}
                      className="w-8 h-8 flex items-center justify-center text-vcc-slate-600 hover:bg-vcc-slate-100 rounded"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <input
                      type="number"
                      value={quantity}
                      onChange={(e) => setQuantity(parseInt(e.target.value) || 0)}
                      className="w-16 text-center text-xs font-bold text-vcc-slate-900 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setQuantity(quantity + (product.category === 'cold_chain' ? 5 : 50))}
                      className="w-8 h-8 flex items-center justify-center text-vcc-slate-600 hover:bg-vcc-slate-100 rounded"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <span className="text-xs font-semibold text-vcc-slate-600">
                    {product.category === 'cold_chain' ? 'pallet' : 'kg'}
                  </span>
                </div>

                {/* Primary Add to RFQ CTA */}
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <Button
                    variant="primary"
                    size="lg"
                    onClick={handleAddToCart}
                    className="shadow-md flex-1"
                  >
                    {inCart ? (
                      <>
                        <Check className="w-4 h-4 mr-1.5" />
                        <span>{language === 'vi' ? 'Cập nhật giỏ hàng' : 'Update Cart'}</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4 mr-1.5" />
                        <span>{language === 'vi' ? 'Thêm vào giỏ hàng' : 'Add to Cart'}</span>
                      </>
                    )}
                  </Button>

                  <button
                    type="button"
                    onClick={() => setIsBulkModalOpen(true)}
                    className="h-11 px-4 rounded-xl bg-slate-900 hover:bg-vcc-orange-600 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors shadow-sm"
                  >
                    <Package className="w-4 h-4 text-orange-400" />
                    <span>{language === 'vi' ? 'Điền Form Đặt Sỉ' : 'Bulk Order Form'}</span>
                  </button>
                </div>
              </div>

              {/* Special Note Input */}
              <div className="pt-2">
                <input
                  type="text"
                  value={customNote}
                  onChange={(e) => setCustomNote(e.target.value)}
                  placeholder={language === 'vi' ? 'Ghi chú thêm về quy cách đóng gói hoặc cảng giao hàng...' : 'Additional notes for this item (packaging, shipping terms)...'}
                  className="w-full h-10 px-3 rounded-lg border border-vcc-slate-200 bg-white text-xs text-vcc-slate-800 focus:outline-none focus:border-vcc-orange-500"
                />
              </div>

            </div>

            {/* No-Payment Reassurance Note */}
            <div className="p-4 rounded-xl bg-orange-50/70 border border-orange-200/70 text-xs text-vcc-slate-700 flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-vcc-orange-600 shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                {language === 'vi'
                  ? 'Quy trình giao dịch không yêu cầu thanh toán trực tuyến. Sau khi nhận được yêu cầu, chuyên viên kinh doanh của Vietcold Chain sẽ gửi bảng báo giá chính thức theo các điều kiện thương mại quốc tế (FOB/CIF/EXW) và gửi mẫu thử đến địa chỉ của quý khách.'
                  : 'No upfront payment is required. Upon receiving your inquiry, our international export division will formulate a formal commercial quote under your specified Incoterms (FOB/CIF/EXW) and dispatch laboratory sample sets.'}
              </p>
            </div>

          </div>

        </div>
      </div>

      {/* Bulk Order Modal */}
      <BulkOrderModal
        isOpen={isBulkModalOpen}
        onClose={() => setIsBulkModalOpen(false)}
        initialProductTitle={product.title.vi}
        initialProductId={product.id}
      />

    </div>
  );
}
