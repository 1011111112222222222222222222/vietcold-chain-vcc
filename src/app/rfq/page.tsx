'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useAppStore, RfqOrder } from '@/lib/store';
import { INITIAL_PRODUCTS } from '@/lib/products-data';
import { DICTIONARY } from '@/lib/i18n';
import { Button } from '@/components/ui/Button';
import { 
  ShoppingBag, 
  Trash2, 
  Plus, 
  Minus, 
  ShieldCheck, 
  Lock, 
  Send, 
  CheckCircle2, 
  AlertTriangle,
  FileCheck2,
  ArrowRight,
  RefreshCw
} from 'lucide-react';
import { verifyFormAntiSpam } from '@/lib/anti-spam';

export default function RfqCheckoutPage() {
  const router = useRouter();
  const { cart, products, updateCartItem, removeFromCart, clearCart, submitRfq, language, currentUser } = useAppStore();
  const t = DICTIONARY[language].rfq;

  const [formLoadedAt] = useState<number>(() => Date.now());
  const [spamError, setSpamError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: currentUser?.name || '',
    company: currentUser?.company || '',
    email: currentUser?.email || '',
    phone: currentUser?.phone || '',
    country: currentUser?.country || 'Việt Nam',
    portOrAddress: currentUser?.address || '',
    incoterm: 'FOB',
    notes: '',
    // Honeypot
    company_fax_number: '',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [debounceLocked, setDebounceLocked] = useState(false);
  const [rateLimitExceeded, setRateLimitExceeded] = useState(false);
  const [submittedOrder, setSubmittedOrder] = useState<RfqOrder | null>(null);

  const checkRateLimit = () => {
    const key = 'vcc_rfq_timestamps';
    const raw = sessionStorage.getItem(key);
    const now = Date.now();
    const timestamps: number[] = raw ? JSON.parse(raw) : [];
    const valid = timestamps.filter(ts => now - ts < 600000);
    if (valid.length >= 3) {
      return false;
    }
    valid.push(now);
    sessionStorage.setItem(key, JSON.stringify(valid));
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // 1. Honeypot check
    if (formData.company_fax_number) {
      console.warn("Honeypot trap triggered");
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        setSubmittedOrder({
          id: 'RFQ-SEC-TRAP',
          createdAt: new Date().toISOString(),
          customer: formData as any,
          items: [],
          status: 'pending',
        });
      }, 1500);
      return;
    }

    // 2. Anti-spam checks (Form fill speed < 1.2s, disposable email, spam links)
    setSpamError(null);
    const spamCheck = verifyFormAntiSpam({
      honeypot: formData.company_fax_number,
      formLoadedAt,
      email: formData.email,
      texts: [formData.name, formData.company, formData.portOrAddress, formData.notes],
    });
    if (!spamCheck.allowed) {
      setSpamError(spamCheck.message || 'Yêu cầu bị từ chối bởi bộ lọc chống spam.');
      return;
    }

    // 3. Debounce
    if (debounceLocked || isLoading) return;

    // 4. Rate limiting
    if (!checkRateLimit()) {
      setRateLimitExceeded(true);
      return;
    }

    setIsLoading(true);
    setDebounceLocked(true);

    try {
      const rfqPayload = {
        customerName: formData.name,
        customerEmail: formData.email,
        customerPhone: formData.phone,
        customerCompany: formData.company || undefined,
        customerCountry: formData.country || 'Vietnam',
        address: formData.portOrAddress || undefined,
        incoterms: formData.incoterm || undefined,
        notes: formData.notes || undefined,
        honeypot: formData.company_fax_number || undefined,
        formLoadedAt,
        items: cart.map((item) => {
          const prod = products.find((p) => p.id === item.productId);
          return {
            productId: item.productId,
            productTitleVi: prod?.title.vi || item.productId,
            productTitleEn: prod?.title.en || item.productId,
            quantity: item.quantity,
            unit: item.unit || 'kg',
            packaging: item.packaging || 'bulk',
            customNotes: item.customNotes,
          };
        }),
      };

      const res = await fetch('/api/rfq', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(rfqPayload),
      });

      const json = await res.json();
      const localOrder = submitRfq({
        name: formData.name,
        company: formData.company,
        email: formData.email,
        phone: formData.phone,
        country: formData.country,
        portOrAddress: formData.portOrAddress,
        incoterm: formData.incoterm,
        notes: formData.notes,
      });

      if (json.success && json.data) {
        setSubmittedOrder({
          ...localOrder,
          id: json.data.orderNumber || localOrder.id,
        });
      } else {
        setSubmittedOrder(localOrder);
      }
    } catch (err) {
      console.warn('API error, saving locally in store:', err);
      const localOrder = submitRfq({
        name: formData.name,
        company: formData.company,
        email: formData.email,
        phone: formData.phone,
        country: formData.country,
        portOrAddress: formData.portOrAddress,
        incoterm: formData.incoterm,
        notes: formData.notes,
      });
      setSubmittedOrder(localOrder);
    } finally {
      setIsLoading(false);
      setTimeout(() => {
        setDebounceLocked(false);
      }, 5000);
    }
  };

  return (
    <div className="bg-white min-h-screen pb-24">
      
      {/* Header */}
      <div className="bg-vcc-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2">
          <span className="text-xs text-vcc-orange-400 font-bold uppercase tracking-wider block">
            {language === 'vi' ? 'Quy trình Thương mại B2B Không Thu Phí Trực Tuyến' : 'No-Payment B2B Inquiry Procedure'}
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {t.checkoutTitle}
          </h1>
          <p className="text-xs sm:text-sm text-vcc-slate-300 max-w-xl">
            {t.noPaymentNotice}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        
        {/* Rate Limit Notice */}
        {rateLimitExceeded && (
          <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs sm:text-sm flex items-start gap-3 mb-8">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-bold">
                {language === 'vi' ? 'HTTP 429: Vượt quá tần suất gửi yêu cầu' : 'HTTP 429: Rate Limit Exceeded'}
              </p>
              <p className="text-amber-800">
                {language === 'vi'
                  ? 'Bạn đã gửi 3 yêu cầu trong 10 phút vừa qua. Vui lòng thử lại sau hoặc liên hệ Hotline: 0963.543.039.'
                  : 'You have submitted 3 requests in the last 10 minutes. Please wait before retrying or call +84 963.543.039.'}
              </p>
              <button
                type="button"
                onClick={() => setRateLimitExceeded(false)}
                className="text-xs font-semibold underline mt-1"
              >
                {language === 'vi' ? 'Đóng' : 'Close'}
              </button>
            </div>
          </div>
        )}

        {/* Confirmation Screen / Message Queue Feedback */}
        {submittedOrder ? (
          <div className="max-w-2xl mx-auto text-center py-12 px-6 rounded-2xl border border-vcc-slate-200 bg-vcc-slate-50 space-y-6 animate-in fade-in zoom-in-95 duration-300">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-600 shadow-sm">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <div className="space-y-2">
              <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 font-mono font-bold text-xs border border-emerald-200">
                Mã RFQ: #{submittedOrder.id}
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-vcc-slate-900">
                {language === 'vi' 
                  ? 'Tiếp Nhận Yêu Cầu Báo Giá Thành Công' 
                  : 'RFQ Successfully Received'}
              </h2>
              <p className="text-xs sm:text-sm text-vcc-slate-600 max-w-lg mx-auto leading-relaxed">
                {language === 'vi'
                  ? `Thông tin đã được ghi nhận và gửi xác nhận đến ${formData.email}. Bộ phận kinh doanh sẽ phản hồi bảng giá chi tiết kèm COA trong vòng 24 - 48 giờ làm việc.`
                  : `Inquiry recorded and confirmation dispatched to ${formData.email}. Our trade team will respond with formal quotation and COA within 24 - 48 business hours.`}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white border border-vcc-slate-200 text-xs text-left space-y-2">
              <div className="flex justify-between border-b border-vcc-slate-100 pb-1.5">
                <span className="text-vcc-slate-500">{language === 'vi' ? 'Doanh nghiệp:' : 'Company:'}</span>
                <span className="font-semibold text-vcc-slate-900">{formData.company || formData.name}</span>
              </div>
              <div className="flex justify-between border-b border-vcc-slate-100 pb-1.5">
                <span className="text-vcc-slate-500">{language === 'vi' ? 'Trạng thái ban đầu:' : 'Status:'}</span>
                <span className="font-bold text-amber-700">{language === 'vi' ? 'Chờ Sales tiếp nhận' : 'Awaiting Sales Contact'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-vcc-slate-500">{language === 'vi' ? 'Số mặt hàng:' : 'Total Items:'}</span>
                <span className="font-semibold text-vcc-slate-900">{submittedOrder.items.length} {language === 'vi' ? 'sản phẩm' : 'items'}</span>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row justify-center gap-3">
              <Link href="/products">
                <Button variant="primary" size="md">
                  <span>{language === 'vi' ? 'Tiếp tục khám phá sản phẩm' : 'Explore More Products'}</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </Link>
              <Link href="/">
                <Button variant="secondary" size="md">
                  <span>{language === 'vi' ? 'Về trang chủ' : 'Back to Home'}</span>
                </Button>
              </Link>
            </div>
          </div>
        ) : cart.length === 0 ? (
          <div className="text-center py-20 bg-vcc-slate-50 rounded-2xl border border-vcc-slate-200 max-w-xl mx-auto space-y-4">
            <ShoppingBag className="w-12 h-12 text-vcc-slate-400 mx-auto" />
            <div className="space-y-1">
              <h3 className="text-base font-bold text-vcc-slate-900">{t.emptyTitle}</h3>
              <p className="text-xs text-vcc-slate-500 max-w-sm mx-auto">{t.emptyDesc}</p>
            </div>
            <Link href="/products">
              <Button variant="primary" size="md">
                {t.exploreBtn}
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Left: Cart Items Review (5 cols) */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex justify-between items-center pb-2 border-b border-vcc-slate-200">
                <h3 className="text-sm font-bold text-vcc-slate-900">
                  {language === 'vi' ? 'Danh sách mặt hàng đã chọn' : 'Selected Quotation Items'} ({cart.length})
                </h3>
                <button
                  type="button"
                  onClick={clearCart}
                  className="text-xs text-vcc-slate-500 hover:text-rose-600"
                >
                  {t.clearAll}
                </button>
              </div>

              <div className="space-y-3">
                {cart.map((item) => {
                  const product = products.find(p => p.id === item.productId)
                    || INITIAL_PRODUCTS.find(p => p.id === item.productId);
                  if (!product) return null;

                  return (
                    <div 
                      key={item.productId}
                      className="p-3.5 rounded-xl border border-vcc-slate-200 bg-white space-y-3"
                    >
                      <div className="flex gap-3">
                        <div className="w-14 h-14 rounded-lg overflow-hidden bg-vcc-slate-100 relative shrink-0">
                          <Image
                            src={product.images?.main || '/assets/images/products/product_durian_pic1.webp'}
                            alt={product.title?.[language] || product.title?.vi || 'Product'}
                            fill
                            sizes="56px"
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-xs font-bold text-vcc-slate-900 truncate">
                            {product.title?.[language] || product.title?.vi || item.productId}
                          </h4>
                          <span className="text-[11px] text-vcc-slate-500 block mt-0.5">
                            Độ ẩm: {product.moisture || '-'} • MOQ: {product.moq || '500 kg'}
                          </span>
                          <span className="inline-block mt-1 text-[10px] uppercase font-bold text-vcc-orange-700 bg-orange-50 px-1.5 py-0.5 rounded">
                            {item.packaging === 'bulk' ? 'Bulk Export' : item.packaging === 'oem' ? 'OEM Private Label' : 'Sample'}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.productId)}
                          className="p-1 text-vcc-slate-400 hover:text-rose-600 rounded self-start"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="pt-2 border-t border-vcc-slate-100 flex items-center justify-between">
                        <span className="text-[11px] font-medium text-vcc-slate-600">
                          {t.quantity}
                        </span>
                        <div className="flex items-center gap-2 border border-vcc-slate-200 rounded p-0.5 bg-vcc-slate-50">
                          <button
                            type="button"
                            onClick={() => {
                              const nextQty = Math.max(10, item.quantity - (item.unit === 'pallet' ? 5 : 50));
                              updateCartItem(item.productId, { quantity: nextQty });
                            }}
                            className="w-6 h-6 flex items-center justify-center text-vcc-slate-600 hover:bg-white rounded"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold text-vcc-slate-900 min-w-[50px] text-center">
                            {item.quantity} {item.unit}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              const nextQty = item.quantity + (item.unit === 'pallet' ? 5 : 50);
                              updateCartItem(item.productId, { quantity: nextQty });
                            }}
                            className="w-6 h-6 flex items-center justify-center text-vcc-slate-600 hover:bg-white rounded"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="p-4 rounded-xl bg-orange-50 border border-orange-200 text-xs text-vcc-slate-700 flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-vcc-orange-600 shrink-0 mt-0.5" />
                <span>{t.noPaymentNotice}</span>
              </div>
            </div>

            {/* Right: Partner Submission Form (7 cols) */}
            <div className="lg:col-span-7">
              <div className="bg-vcc-slate-50 border border-vcc-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
                <h3 className="text-base font-bold text-vcc-slate-900 mb-1">
                  {language === 'vi' ? 'Thông tin Đối tác & Cảng giao nhận' : 'Buyer Profile & Shipping Logistics'}
                </h3>
                <p className="text-xs text-vcc-slate-500 mb-6">
                  {language === 'vi'
                    ? 'Thông tin này được dùng để lập hợp đồng nguyên tắc, tính toán giá FOB/CIF và gửi tài liệu COA.'
                    : 'Used to formulate formal commercial terms, Incoterms calculations, and export COA.'}
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Invisible Honeypot Field */}
                  <input
                    type="text"
                    name="company_fax_number"
                    value={formData.company_fax_number}
                    onChange={(e) => setFormData({ ...formData, company_fax_number: e.target.value })}
                    className="hidden"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                  />

                  {spamError && (
                    <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                      <span>{spamError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-vcc-slate-700 mb-1">
                        {language === 'vi' ? 'Họ tên người liên hệ' : 'Contact Person'} *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full h-10 px-3 rounded-lg border border-vcc-slate-200 bg-white text-xs text-vcc-slate-900 focus:outline-none focus:border-vcc-orange-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-vcc-slate-700 mb-1">
                        {language === 'vi' ? 'Tên công ty / Doanh nghiệp' : 'Company Name'} *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full h-10 px-3 rounded-lg border border-vcc-slate-200 bg-white text-xs text-vcc-slate-900 focus:outline-none focus:border-vcc-orange-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-vcc-slate-700 mb-1">
                        {language === 'vi' ? 'Email doanh nghiệp' : 'Corporate Email'} *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full h-10 px-3 rounded-lg border border-vcc-slate-200 bg-white text-xs text-vcc-slate-900 focus:outline-none focus:border-vcc-orange-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-vcc-slate-700 mb-1">
                        {language === 'vi' ? 'Số điện thoại / WhatsApp / WeChat' : 'Phone / WhatsApp / WeChat'} *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full h-10 px-3 rounded-lg border border-vcc-slate-200 bg-white text-xs text-vcc-slate-900 focus:outline-none focus:border-vcc-orange-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-vcc-slate-700 mb-1">
                        {language === 'vi' ? 'Quốc gia / Thị trường' : 'Country'} *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.country}
                        onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                        className="w-full h-10 px-3 rounded-lg border border-vcc-slate-200 bg-white text-xs text-vcc-slate-900 focus:outline-none focus:border-vcc-orange-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-vcc-slate-700 mb-1">
                        {language === 'vi' ? 'Điều kiện Incoterms' : 'Incoterms'}
                      </label>
                      <select
                        value={formData.incoterm}
                        onChange={(e) => setFormData({ ...formData, incoterm: e.target.value })}
                        className="w-full h-10 px-2 rounded-lg border border-vcc-slate-200 bg-white text-xs text-vcc-slate-900 focus:outline-none focus:border-vcc-orange-500"
                      >
                        <option value="FOB">FOB (Cát Lái Port, Vietnam)</option>
                        <option value="CIF">CIF (Destination Seaport)</option>
                        <option value="EXW">EXW (VCC Factory Gate)</option>
                        <option value="CFR">CFR (Cost &amp; Freight)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-vcc-slate-700 mb-1">
                        {language === 'vi' ? 'Cảng đến / Địa chỉ' : 'Destination Port / Hub'}
                      </label>
                      <input
                        type="text"
                        value={formData.portOrAddress}
                        onChange={(e) => setFormData({ ...formData, portOrAddress: e.target.value })}
                        placeholder="e.g. Rotterdam / Los Angeles"
                        className="w-full h-10 px-3 rounded-lg border border-vcc-slate-200 bg-white text-xs text-vcc-slate-900 focus:outline-none focus:border-vcc-orange-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-vcc-slate-700 mb-1">
                      {language === 'vi' ? 'Yêu cầu kỹ thuật hoặc chứng từ đặc biệt' : 'Special Technical or Packaging Notes'}
                    </label>
                    <textarea
                      rows={3}
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      placeholder={language === 'vi' ? 'Yêu cầu chứng thư kiểm dịch thực vật, tiêu chuẩn vi sinh đặc thù, bao bì túi thiếc OEM...' : 'Custom vacuum pouch sizing, phytosanitary requirements, batch testing parameters...'}
                      className="w-full p-3 rounded-lg border border-vcc-slate-200 bg-white text-xs text-vcc-slate-900 focus:outline-none focus:border-vcc-orange-500 resize-none"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-vcc-slate-200">
                    <div className="flex items-center gap-2 text-xs text-vcc-slate-500">
                      <Lock className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{language === 'vi' ? 'Bảo mật thông tin thương mại' : 'Commercial NDA Protection'}</span>
                    </div>

                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      isLoading={isLoading}
                      disabled={debounceLocked}
                      className="w-full sm:w-auto min-w-[240px]"
                    >
                      <Send className="w-4 h-4 mr-2" />
                      <span>{isLoading ? (language === 'vi' ? 'Đang mã hóa & gửi...' : 'Queueing Request...') : (language === 'vi' ? 'Gửi Yêu Cầu Báo Giá B2B' : 'Submit RFQ Inquiry')}</span>
                    </Button>
                  </div>
                </form>

              </div>
            </div>

          </div>
        )}

      </div>

    </div>
  );
}
