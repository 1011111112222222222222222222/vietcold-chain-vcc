'use client';

import React, { useState } from 'react';
import { useAppStore } from '@/lib/store';
import { DICTIONARY } from '@/lib/i18n';
import { Button } from '../ui/Button';
import { 
  Send, 
  CheckCircle2, 
  AlertTriangle, 
  Lock, 
  RefreshCw 
} from 'lucide-react';

export function QuickRfqSection() {
  const { language, products, submitRfq } = useAppStore();
  const t = DICTIONARY[language].quickRfq;

  // Form states
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    productId: products[0]?.id || 'durian-fd',
    quantity: '200',
    packaging: 'bulk' as 'bulk' | 'oem' | 'sample',
    notes: '',
    company_fax_number: '', // Honeypot
  });

  const [isLoading, setIsLoading] = useState(false);
  const [submittedOrder, setSubmittedOrder] = useState<{ id: string } | null>(null);
  const [rateLimitExceeded, setRateLimitExceeded] = useState(false);
  const [debounceLocked, setDebounceLocked] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Anti-spam debounce
    if (debounceLocked) return;
    setDebounceLocked(true);

    // Spam honeypot check
    if (formData.company_fax_number) {
      setTimeout(() => {
        setIsLoading(false);
        setSubmittedOrder({ id: 'RFQ-' + Math.floor(100000 + Math.random() * 900000) });
      }, 1000);
      return;
    }

    setIsLoading(true);

    // Simulated async submission
    setTimeout(() => {
      setIsLoading(false);
      setSubmittedOrder({ id: 'RFQ-' + Math.floor(100000 + Math.random() * 900000) });

      // Unlock debounce after 5 seconds
      setTimeout(() => {
        setDebounceLocked(false);
      }, 5000);
    }, 1200);
  };

  return (
    <section id="quick-rfq" className="bg-white py-16 lg:py-24 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-bold text-orange-600 uppercase tracking-widest block">
            {t.tag}
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight">
            {t.title}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed mx-auto line-length-b2b">
            {t.description}
          </p>
        </div>

        {/* Content Box */}
        <div className="max-w-4xl mx-auto rounded-2xl p-6 sm:p-10 bg-slate-50 border border-slate-200/80 shadow-sm">
          
          {/* Rate Limit HTTP 429 UI Warning */}
          {rateLimitExceeded && (
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs sm:text-sm flex items-start gap-3 mb-6">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-bold">
                  {language === 'vi' 
                    ? 'HTTP 429: Giới hạn tần suất gửi yêu cầu' 
                    : 'HTTP 429: Too Many Requests'}
                </p>
                <p className="text-amber-800 leading-relaxed">
                  {language === 'vi'
                    ? 'Bạn đã gửi 3 yêu cầu trong 10 phút vừa qua. Vui lòng liên hệ trực tiếp Hotline/WhatsApp: 0968.508.816.'
                    : 'You have submitted 3 RFQs recently. Please contact our export hotline: +84 968.508.816.'}
                </p>
                <button
                  type="button"
                  onClick={() => setRateLimitExceeded(false)}
                  className="text-xs underline font-semibold mt-1 inline-block text-amber-900"
                >
                  {language === 'vi' ? 'Đóng thông báo' : 'Dismiss notice'}
                </button>
              </div>
            </div>
          )}

          {/* Success State / Message Queue Feedback */}
          {submittedOrder ? (
            <div className="text-center py-10 space-y-5 animate-in fade-in zoom-in-95 duration-300">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-600 shadow-xs">
                <CheckCircle2 className="w-9 h-9" />
              </div>

              <div className="space-y-2">
                <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-mono font-bold border border-emerald-200">
                  Mã RFQ: #{submittedOrder.id}
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900">
                  {language === 'vi' 
                    ? 'Yêu cầu Báo giá đã được Tiếp nhận thành công' 
                    : 'Your RFQ has been Successfully Received'}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 max-w-lg mx-auto leading-relaxed">
                  {language === 'vi'
                    ? `Cảm ơn đối tác ${formData.company || formData.name}. Bộ phận kinh doanh quốc tế của Vietcold Chain sẽ gửi bảng giá chi tiết kèm chứng thư COA trong vòng 24 - 48 giờ làm việc.`
                    : `Thank you, ${formData.company || formData.name}. Our export team will contact you within 24 - 48 hours with technical specifications and commercial terms.`}
                </p>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
                <Button
                  variant="secondary"
                  size="md"
                  onClick={() => {
                    setSubmittedOrder(null);
                    setFormData(prev => ({ ...prev, name: '', company: '', email: '', phone: '', notes: '' }));
                  }}
                  className="bg-white text-slate-800 hover:bg-slate-100 border border-slate-200"
                >
                  <RefreshCw className="w-4 h-4 mr-1.5" />
                  <span>{language === 'vi' ? 'Gửi yêu cầu sản phẩm khác' : 'Submit Another RFQ'}</span>
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Invisible Honeypot Field */}
              <input
                type="text"
                name="company_fax_number"
                value={formData.company_fax_number}
                onChange={(e) => setFormData({ ...formData, company_fax_number: e.target.value })}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full name */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {t.name} <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder={language === 'vi' ? 'Ví dụ: Nguyễn Văn A' : 'e.g., John Smith'}
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-colors"
                  />
                </div>

                {/* Company */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {t.company} <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder={language === 'vi' ? 'Công ty TNHH / Doanh nghiệp XNK' : 'Company Name / Import LLC'}
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-colors"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {t.email} <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="procurement@company.com"
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-colors"
                  />
                </div>

                {/* Phone / WhatsApp */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {t.phone} <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+84 968 508 816"
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-colors"
                  />
                </div>

                {/* Product Select */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {t.productSelect}
                  </label>
                  <select
                    value={formData.productId}
                    onChange={(e) => setFormData({ ...formData, productId: e.target.value })}
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 focus:outline-none focus:border-orange-500 transition-colors"
                  >
                    {products.map(p => (
                      <option key={p.id} value={p.id}>
                        {p.title[language]}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Quantity + Packaging */}
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      {t.quantity}
                    </label>
                    <input
                      type="number"
                      min="10"
                      value={formData.quantity}
                      onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                      className="w-full h-11 px-3.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 focus:outline-none focus:border-orange-500 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      {t.packaging}
                    </label>
                    <select
                      value={formData.packaging}
                      onChange={(e) => setFormData({ ...formData, packaging: e.target.value as any })}
                      className="w-full h-11 px-2.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-900 focus:outline-none focus:border-orange-500 transition-colors"
                    >
                      <option value="bulk">{t.packagingOptions.bulk}</option>
                      <option value="oem">{t.packagingOptions.oem}</option>
                      <option value="sample">{t.packagingOptions.sample}</option>
                    </select>
                  </div>
                </div>

              </div>

              {/* Notes */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {t.notes}
                </label>
                <textarea
                  rows={3}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder={language === 'vi' ? 'Quy cách đóng bao bì, cảng đích CIF/FOB hoặc yêu cầu phân tích chỉ tiêu vi sinh...' : 'Target delivery port, Incoterms, OEM labeling requirements...'}
                  className="w-full p-3.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 resize-none transition-colors"
                />
              </div>

              {/* Security & Submit */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-200">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <Lock className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{t.securityNote}</span>
                </div>

                <button
                  type="submit"
                  disabled={isLoading || debounceLocked}
                  className="w-full sm:w-auto min-w-[220px] h-12 px-6 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm shadow-md shadow-orange-500/20 active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>{isLoading ? t.submitting : t.submitBtn}</span>
                </button>
              </div>

            </form>
          )}

        </div>

      </div>
    </section>
  );
}
