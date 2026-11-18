'use client';

import React, { useState, useEffect } from 'react';
import { 
  X, 
  Package, 
  Send, 
  CheckCircle2, 
  PhoneCall, 
  Building, 
  Mail, 
  User, 
  FileText, 
  Truck,
  Sparkles,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { INITIAL_PRODUCTS } from '@/lib/products-data';
import { useAppStore } from '@/lib/store';

const SPECIAL_BULK_OPTIONS: Record<string, string> = {
  custom_mix: 'Hỗn hợp trái cây sấy thăng hoa (Custom Mix)',
  oem_request: 'Gia công theo công thức yêu cầu riêng (OEM)',
  cold_chain_service: 'Dịch vụ cho thuê kho lạnh / Cấp đông IQF',
  'general-bulk': 'Tất cả sản phẩm theo danh mục xuất khẩu',
};

interface BulkOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialProductTitle?: string;
  initialProductId?: string;
}

export function BulkOrderModal({
  isOpen,
  onClose,
  initialProductTitle,
  initialProductId,
}: BulkOrderModalProps) {
  const { products, submitRfq } = useAppStore();
  const catalogProducts = products && products.length > 0 ? products : INITIAL_PRODUCTS;

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    company: '',
    productId: initialProductId || 'durian-fd',
    productTitle: initialProductTitle || 'Sầu Riêng Sấy Thăng Hoa Nguyên Múi',
    quantity: '200',
    unit: 'kg',
    packaging: 'bulk' as 'bulk' | 'oem' | 'sample',
    incoterms: 'FOB',
    notes: '',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successOrder, setSuccessOrder] = useState<{ orderNumber: string } | null>(null);

  useEffect(() => {
    if (initialProductTitle) {
      setFormData((prev) => ({
        ...prev,
        productTitle: initialProductTitle,
        productId: initialProductId || prev.productId,
      }));
    }
  }, [initialProductTitle, initialProductId]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.name.trim() || !formData.phone.trim()) {
      setErrorMsg('Vui lòng điền họ tên và số điện thoại liên hệ');
      return;
    }

    setIsLoading(true);

    try {
      const payload = {
        customerName: formData.name.trim(),
        customerPhone: formData.phone.trim(),
        customerEmail: formData.email.trim() || 'inquiry@vietcoldchain.vn',
        customerCompany: formData.company.trim() || undefined,
        customerCountry: 'Vietnam',
        address: formData.incoterms ? `Điều kiện: ${formData.incoterms}` : undefined,
        incoterms: formData.incoterms,
        notes: `[ĐẶT SỐ LƯỢNG LỚN TẠI WEB] Sản phẩm: ${formData.productTitle}. Số lượng: ${formData.quantity} ${formData.unit}. Quy cách: ${formData.packaging}. ${formData.notes ? 'Ghi chú: ' + formData.notes : ''}`,
        items: [
          {
            productId: formData.productId,
            productTitleVi: formData.productTitle,
            productTitleEn: formData.productTitle,
            quantity: Math.max(1, parseInt(formData.quantity, 10) || 100),
            unit: formData.unit,
            packaging: formData.packaging,
            customNotes: `Quy cách: ${formData.packaging.toUpperCase()} - Số lượng: ${formData.quantity} ${formData.unit}`,
          },
        ],
      };

      const res = await fetch('/api/rfq', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      // Sync to local store so it also reflects immediately in client/admin views
      const localOrder = submitRfq(
        {
          name: formData.name.trim(),
          company: formData.company.trim() || formData.name.trim(),
          email: formData.email.trim() || 'inquiry@vietcoldchain.vn',
          phone: formData.phone.trim(),
          country: 'Việt Nam',
          portOrAddress: formData.incoterms ? `Điều kiện: ${formData.incoterms}` : 'Theo thỏa thuận',
          incoterm: formData.incoterms,
          notes: formData.notes,
        },
        [
          {
            productId: formData.productId,
            productTitle: { vi: formData.productTitle, en: formData.productTitle },
            quantity: Math.max(1, parseInt(formData.quantity, 10) || 100),
            unit: formData.unit,
            packaging: formData.packaging,
            customNotes: formData.notes,
          },
        ]
      );

      if (res.ok && data.success) {
        setSuccessOrder({ orderNumber: data.data?.orderNumber || localOrder.id });
      } else {
        setSuccessOrder({ orderNumber: localOrder.id });
      }
    } catch (err: any) {
      console.error('Error submitting bulk order:', err);
      setErrorMsg('Không thể kết nối đến máy chủ. Vui lòng thử lại sau.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetAndClose = () => {
    setSuccessOrder(null);
    setErrorMsg('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div 
        className="relative bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-orange-950 text-white px-6 py-5 flex items-start justify-between">
          <div className="space-y-1 pr-6">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-orange-500/20 border border-orange-400/30 text-orange-300 text-[11px] font-semibold">
              <Sparkles className="w-3 h-3 text-orange-400" />
              <span>Yêu Cầu Báo Giá Sỉ &amp; OEM</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white">
              Đăng Ký Báo Giá Số Lượng Lớn
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed">
              Áp dụng cho đơn hàng sỉ (Bulk), xuất khẩu theo container hoặc gia công đóng gói nhãn riêng (OEM/ODM).
            </p>
          </div>

          <button
            type="button"
            onClick={handleResetAndClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8">
          {successOrder ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <div className="space-y-1.5">
                <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 font-mono font-bold text-xs border border-emerald-200">
                  Mã Yêu Cầu: #{successOrder.orderNumber}
                </span>
                <h3 className="text-xl font-bold text-slate-900">
                  Tiếp Nhận Yêu Cầu Báo Giá Thành Công
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                  Thông tin đã được lưu vào hệ thống. Bộ phận kinh doanh sẽ liên hệ qua số điện thoại <strong>{formData.phone}</strong> và gửi bảng giá chi tiết trong vòng 24 - 48 giờ làm việc.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-left max-w-md mx-auto space-y-1.5 text-slate-700">
                <div className="flex justify-between">
                  <span className="text-slate-500">Khách hàng:</span>
                  <span className="font-semibold text-slate-900">{formData.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Sản phẩm quan tâm:</span>
                  <span className="font-semibold text-slate-900">{formData.productTitle}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Số lượng dự kiến:</span>
                  <span className="font-semibold text-orange-600">{formData.quantity} {formData.unit}</span>
                </div>
              </div>

              <div className="pt-2">
                <Button variant="primary" size="md" onClick={handleResetAndClose} className="px-8">
                  Đóng cửa sổ
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {errorMsg && (
                <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2.5">
                  <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Grid: Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Họ và tên người liên hệ <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      placeholder="Nguyễn Văn A"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full h-10 pl-9 pr-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Số điện thoại / Zalo <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <PhoneCall className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      required
                      placeholder="0912 345 678"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full h-10 pl-9 pr-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                    />
                  </div>
                </div>
              </div>

              {/* Grid: Email & Company */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Email nhận bảng báo giá
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      placeholder="dai-ly@congty.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full h-10 pl-9 pr-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Tên công ty / Cửa hàng / Đơn vị
                  </label>
                  <div className="relative">
                    <Building className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Công ty TNHH Thực Phẩm Toàn Cầu"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full h-10 pl-9 pr-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                    />
                  </div>
                </div>
              </div>

              {/* Product Selection */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Mặt hàng bạn quan tâm
                </label>
                <select
                  value={formData.productId}
                  onChange={(e) => {
                    const val = e.target.value;
                    const selected = catalogProducts.find((p) => p.id === val);
                    setFormData({
                      ...formData,
                      productId: val,
                      productTitle: selected?.title?.vi || SPECIAL_BULK_OPTIONS[val] || val,
                    });
                  }}
                  className="w-full h-10 px-3 rounded-lg border border-slate-200 text-xs bg-white text-slate-800 focus:outline-none focus:border-orange-500"
                >
                  {catalogProducts.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.title?.vi || p.id} (MOQ: {p.moq || '200 kg'})
                    </option>
                  ))}
                  <option value="general-bulk">Tất cả sản phẩm theo danh mục xuất khẩu</option>
                  <option value="custom_mix">Hỗn hợp trái cây sấy thăng hoa (Custom Mix)</option>
                  <option value="oem_request">Gia công theo công thức yêu cầu riêng (OEM)</option>
                  <option value="cold_chain_service">Dịch vụ cho thuê kho lạnh / Cấp đông IQF</option>
                </select>
              </div>

              {/* Quantity, Unit & Packaging */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Số lượng dự kiến
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                    className="w-full h-10 px-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Đơn vị tính
                  </label>
                  <select
                    value={formData.unit}
                    onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                    className="w-full h-10 px-3 rounded-lg border border-slate-200 text-xs bg-white focus:outline-none focus:border-orange-500"
                  >
                    <option value="kg">Kilogram (kg)</option>
                    <option value="thùng (10kg)">Thùng carton (10kg)</option>
                    <option value="tấn">Tấn (Metric Ton)</option>
                    <option value="gói/hũ OEM">Gói / Hũ lẻ OEM</option>
                    <option value="pallet">Pallet kho lạnh</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Hình thức hợp tác
                  </label>
                  <select
                    value={formData.packaging}
                    onChange={(e) => setFormData({ ...formData, packaging: e.target.value as any })}
                    className="w-full h-10 px-3 rounded-lg border border-slate-200 text-xs bg-white focus:outline-none focus:border-orange-500"
                  >
                    <option value="bulk">Thùng xá Bulk 10kg xuất khẩu</option>
                    <option value="oem">Gia công nhãn riêng OEM/ODM</option>
                    <option value="sample">Yêu cầu gửi mẫu thử (Sample)</option>
                  </select>
                </div>
              </div>

              {/* Incoterms & Notes */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Ghi chú yêu cầu đặc biệt (Cảng đến, Incoterms, Chứng từ...)
                </label>
                <textarea
                  rows={2}
                  placeholder="Ví dụ: Báo giá CIF cảng Singapore, hoặc giao tại kho Hà Nội; cần mẫu thử 100g trước khi chốt hợp đồng..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full p-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-orange-500"
                />
              </div>

              <div className="pt-2 flex items-center justify-between border-t border-slate-100 gap-3">
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="px-4 py-2.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-semibold"
                >
                  Hủy bỏ
                </button>

                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  disabled={isLoading}
                  className="flex items-center gap-2 px-6"
                >
                  <Send className="w-4 h-4" />
                  <span>{isLoading ? 'Đang gửi form...' : 'Gửi Yêu Cầu Báo Giá Sỉ'}</span>
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
