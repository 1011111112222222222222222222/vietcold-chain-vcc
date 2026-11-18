'use client';

import React, { useState } from 'react';
import { useAppStore } from '@/lib/store';
import { Button } from '@/components/ui/Button';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send, 
  CheckCircle2, 
  MessageSquare,
  Building,
  AlertTriangle,
  ShieldCheck
} from 'lucide-react';
import { verifyFormAntiSpam, sanitizeTextInput } from '@/lib/anti-spam';

export default function ContactPage() {
  const { language, cmsContent, submitRfq } = useAppStore();
  const [submitted, setSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [formLoadedAt, setFormLoadedAt] = useState<number>(() => Date.now());
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    subject: 'Tư vấn sản phẩm & Hợp tác sỉ / đại lý',
    message: '',
    website_url: '', // Honeypot field for bot trap
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    // 1. Frontend Anti-Spam Check (Honeypot + Form Fill Time + Disposable Email + Spam Links)
    const spamCheck = verifyFormAntiSpam({
      honeypot: formData.website_url,
      formLoadedAt,
      email: formData.email,
      texts: [formData.name, formData.company, formData.subject, formData.message],
    });
    if (!spamCheck.allowed) {
      setErrorMessage(spamCheck.message || 'Yêu cầu không hợp lệ.');
      return;
    }

    const cleanName = sanitizeTextInput(formData.name, 150);
    const cleanCompany = sanitizeTextInput(formData.company, 200);
    const cleanEmail = formData.email.trim().toLowerCase();
    const cleanPhone = sanitizeTextInput(formData.phone, 25);
    const cleanSubject = sanitizeTextInput(formData.subject, 200);
    const cleanMessage = sanitizeTextInput(formData.message, 2000);

    setIsSending(true);

    try {
      const res = await fetch('/api/rfq', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: cleanName,
          customerEmail: cleanEmail,
          customerPhone: cleanPhone,
          customerCompany: cleanCompany || undefined,
          customerCountry: 'Vietnam',
          address: cleanSubject,
          incoterms: 'CONTACT',
          notes: `[LIÊN HỆ / SỈ] Chủ đề: ${cleanSubject}. Nội dung: ${cleanMessage}`,
          honeypot: formData.website_url || undefined,
          formLoadedAt,
          items: [
            {
              productId: 'contact-inquiry',
              productTitleVi: cleanSubject,
              productTitleEn: cleanSubject,
              quantity: 1,
              unit: 'yêu cầu',
              packaging: 'bulk',
              customNotes: cleanMessage,
            },
          ],
        }),
      });

      const data = await res.json().catch(() => null);
      if (res.status === 429 || (data && !data.success)) {
        setErrorMessage(
          data?.message ||
            'Bạn đã gửi tối đa 3 lần liên hệ trong 1 giờ. Vui lòng thử lại sau hoặc gọi Hotline 0963.543.039.'
        );
        setIsSending(false);
        return;
      }
    } catch (err) {
      console.warn('Could not sync contact inquiry to DB:', err);
    }

    submitRfq(
      {
        name: cleanName,
        company: cleanCompany || cleanName,
        email: cleanEmail,
        phone: cleanPhone,
        country: 'Việt Nam',
        portOrAddress: cleanSubject,
        incoterm: 'CONTACT',
        notes: cleanMessage,
      },
      [
        {
          productId: 'contact-inquiry',
          productTitle: { vi: cleanSubject, en: cleanSubject },
          quantity: 1,
          unit: 'yêu cầu',
          packaging: 'bulk',
          customNotes: cleanMessage,
        },
      ]
    );

    setIsSending(false);
    setSubmitted(true);
  };

  return (
    <div className="bg-white min-h-screen pb-24">
      
      {/* Page Header */}
      <div className="bg-vcc-slate-900 text-white py-14 lg:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <span className="inline-block px-3 py-1 rounded-full bg-vcc-orange-600/30 text-vcc-orange-300 text-xs font-semibold">
            {language === 'vi' ? 'Kết Nối Giao Thương Quốc Tế' : 'Global Trade Inquiries'}
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            {language === 'vi' ? 'Liên Hệ Vietcold Chain (VCC)' : 'Contact Vietcold Chain'}
          </h1>
          <p className="text-sm sm:text-base text-vcc-slate-300 max-w-xl">
            {language === 'vi'
              ? 'Bộ phận kinh doanh xuất khẩu và kỹ thuật kho lạnh hỗ trợ tiếp nhận thông tin và xử lý yêu cầu báo giá.'
              : 'Our international trade representatives and cold storage engineers are at your disposal.'}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Direct Contact Info (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <h2 className="text-xl font-bold text-vcc-slate-900">
                {language === 'vi' ? 'Trụ Sở Nhà Máy & Kho Lạnh' : 'Factory & Cold Chain Facility'}
              </h2>
              <p className="text-xs sm:text-sm text-vcc-slate-600 leading-relaxed">
                {language === 'vi'
                  ? 'Liên hệ trực tiếp qua hotline hoặc gửi email để nhận bảng giá thương mại và đặt lịch khảo sát nhà máy.'
                  : 'Contact us directly via telephone or email to request commercial quotation and schedule a facility visit.'}
              </p>
            </div>

            <div className="space-y-4 text-xs sm:text-sm text-vcc-slate-700">
              <div className="p-4 rounded-xl border border-vcc-slate-200 bg-vcc-slate-50 flex items-start gap-3">
                <MapPin className="w-5 h-5 text-vcc-orange-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-vcc-slate-900 mb-0.5">
                    {language === 'vi' ? 'Địa chỉ nhà máy:' : 'Facility Address:'}
                  </strong>
                  <span>
                    {language === 'vi' 
                      ? (cmsContent?.companyAddressVi || 'Lô K1-K2-K3, Đường số 10, Cụm Công nghiệp Hải Sơn Đức Hòa Đông, Xã Mỹ Hạnh, Tỉnh Tây Ninh, Việt Nam') 
                      : (cmsContent?.companyAddressEn || 'Lot K1-K2-K3, Road 10, Hai Son Duc Hoa Dong Industrial Cluster, My Hanh Commune, Tay Ninh Province, Vietnam')}
                  </span>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-vcc-slate-200 bg-vcc-slate-50 flex items-start gap-3">
                <Phone className="w-5 h-5 text-vcc-orange-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-vcc-slate-900 mb-0.5">
                    {language === 'vi' ? 'Hotline / WhatsApp / WeChat:' : 'Direct Phone / WhatsApp:'}
                  </strong>
                  <a href={`tel:${cmsContent?.hotlineCall || '0963543039'}`} className="text-vcc-orange-600 font-bold hover:underline">
                    {cmsContent?.hotline || '0963.543.039'}
                  </a>
                  <span className="block text-[11px] text-vcc-slate-500 mt-0.5">
                    {language === 'vi' ? 'Hỗ trợ song ngữ Tiếng Việt & Tiếng Anh' : 'Vietnamese & English Supported'}
                  </span>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-vcc-slate-200 bg-vcc-slate-50 flex items-start gap-3">
                <Mail className="w-5 h-5 text-vcc-orange-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-vcc-slate-900 mb-0.5">
                    {language === 'vi' ? 'Hòm thư điện tử:' : 'Email Inquiries:'}
                  </strong>
                  <a href={`mailto:${cmsContent?.emailContact || 'hello@vietcoldchain.vn'}`} className="text-vcc-slate-900 font-medium hover:text-vcc-orange-600 block">
                    {cmsContent?.emailContact || 'hello@vietcoldchain.vn'}
                  </a>
                  <a href={`mailto:${cmsContent?.emailExport || 'export@vietcoldchain.vn'}`} className="text-vcc-slate-500 hover:text-vcc-orange-600 block">
                    {cmsContent?.emailExport || 'export@vietcoldchain.vn'}
                  </a>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-vcc-slate-200 bg-vcc-slate-50 flex items-start gap-3">
                <Clock className="w-5 h-5 text-vcc-orange-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-vcc-slate-900 mb-0.5">
                    {language === 'vi' ? 'Giờ làm việc vận hành:' : 'Operating Hours:'}
                  </strong>
                  <span>
                    {language === 'vi' 
                      ? (cmsContent?.workingHoursVi || 'Thứ Hai - Thứ Bảy: 08:00 - 17:30 (GMT+7)') 
                      : (cmsContent?.workingHoursEn || 'Monday - Saturday: 08:00 - 17:30 (GMT+7)')}
                  </span>
                  <span className="block text-[11px] text-emerald-700 font-semibold mt-0.5">
                    Kho lạnh xuất nhập hàng container: Hoạt động 24/7
                  </span>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-vcc-slate-200 bg-vcc-slate-50 space-y-2">
                <strong className="block text-vcc-slate-900">
                  {language === 'vi' ? 'Kênh truyền thông chính thức:' : 'Official Social Channels:'}
                </strong>
                <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
                  <a
                    href={cmsContent?.facebookUrl || 'https://www.facebook.com/vietcoldchain.vn'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1877F2] hover:opacity-90 text-white text-xs font-bold transition-opacity"
                  >
                    <span>Facebook: vietcoldchain.vn</span>
                  </a>
                  <a
                    href={cmsContent?.tiktokUrl || 'https://www.tiktok.com/@vietcoldchain'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors"
                  >
                    <span>TikTok: @vietcoldchain</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Inquiry Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-vcc-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
              <h3 className="text-lg font-bold text-vcc-slate-900 mb-1">
                {language === 'vi' ? 'Gửi Yêu Cầu Tư Vấn & Báo Giá Thương Mại' : 'Send Commercial Inquiry'}
              </h3>
              <p className="text-xs text-vcc-slate-500 mb-6">
                {language === 'vi' 
                  ? 'Điền thông tin doanh nghiệp, chúng tôi sẽ phản hồi trong vòng 24 giờ.' 
                  : 'Submit your requirements and our export managers will reply within 24 hours.'}
              </p>

              {submitted ? (
                <div className="text-center py-12 space-y-4 animate-in fade-in duration-300">
                  <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-600">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-lg font-bold text-vcc-slate-900">
                    {language === 'vi' ? 'Thông Tin Đã Được Tiếp Nhận Thành Công' : 'Inquiry Submitted Successfully'}
                  </h4>
                  <p className="text-xs text-vcc-slate-600 max-w-sm mx-auto">
                    {language === 'vi'
                      ? 'Cảm ơn quý khách. Đội ngũ phụ trách thị trường của Vietcold Chain sẽ gửi thông tin phản hồi sớm nhất.'
                      : 'Thank you. Our international sales division will reach out shortly.'}
                  </p>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => {
                      setSubmitted(false);
                      setFormLoadedAt(Date.now());
                    }}
                  >
                    {language === 'vi' ? 'Gửi tin nhắn khác' : 'Send another message'}
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Honeypot field: hidden from real users, traps automated bots */}
                  <input
                    type="text"
                    name="website_url"
                    value={formData.website_url}
                    onChange={(e) => setFormData({ ...formData, website_url: e.target.value })}
                    className="hidden"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                  />

                  {errorMessage && (
                    <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-2.5">
                      <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-vcc-slate-700 mb-1">
                        {language === 'vi' ? 'Họ và tên người liên hệ' : 'Contact Name'} *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full h-10 px-3 rounded-lg border border-vcc-slate-200 text-xs focus:outline-none focus:border-vcc-orange-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-vcc-slate-700 mb-1">
                        {language === 'vi' ? 'Tên công ty / Cửa hàng (nếu có)' : 'Company / Store Name (optional)'}
                      </label>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full h-10 px-3 rounded-lg border border-vcc-slate-200 text-xs focus:outline-none focus:border-vcc-orange-500"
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
                        className="w-full h-10 px-3 rounded-lg border border-vcc-slate-200 text-xs focus:outline-none focus:border-vcc-orange-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-vcc-slate-700 mb-1">
                        {language === 'vi' ? 'Số điện thoại / WhatsApp' : 'Phone / WhatsApp'} *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full h-10 px-3 rounded-lg border border-vcc-slate-200 text-xs focus:outline-none focus:border-vcc-orange-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-vcc-slate-700 mb-1">
                      {language === 'vi' ? 'Chủ đề trao đổi' : 'Inquiry Subject'}
                    </label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full h-10 px-3 rounded-lg border border-vcc-slate-200 text-xs focus:outline-none focus:border-vcc-orange-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-vcc-slate-700 mb-1">
                      {language === 'vi' ? 'Nội dung tin nhắn chi tiết' : 'Detailed Message'} *
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder={language === 'vi' ? 'Khối lượng cần mua, quy cách bao bì, hoặc diện tích kho lạnh cần thuê...' : 'Required volumes, packaging requirements, target shipment schedule...'}
                      className="w-full p-3 rounded-lg border border-vcc-slate-200 text-xs focus:outline-none focus:border-vcc-orange-500 resize-none"
                    />
                  </div>

                  <Button type="submit" variant="primary" size="md" className="w-full" disabled={isSending}>
                    <Send className="w-4 h-4 mr-2" />
                    <span>{isSending ? 'Đang gửi...' : language === 'vi' ? 'Gửi tin nhắn liên hệ' : 'Submit Inquiry'}</span>
                  </Button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
