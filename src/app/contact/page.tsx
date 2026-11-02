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
  Building
} from 'lucide-react';

export default function ContactPage() {
  const { language } = useAppStore();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    subject: 'Báo giá nông sản sấy thăng hoa xuất khẩu',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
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
              ? 'Bộ phận kinh doanh xuất khẩu và tư vấn kỹ thuật kho lạnh sẵn sàng hỗ trợ quý đối tác 24/7.'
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
                  ? 'Quý đối tác có thể liên hệ trực tiếp qua hotline hoặc gửi email yêu cầu bảng giá thương mại và hẹn lịch khảo sát thực địa.'
                  : 'Get in touch directly via telephone, WhatsApp or request a site visit to our manufacturing facility.'}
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
                      ? 'Lô K1-K2-K3 Đường số 10 Cụm Công nghiệp Hải Sơn, Đức Hòa, Long An, Việt Nam' 
                      : 'Lot K1-K2-K3, Road 10, Hai Son Industrial Cluster, Duc Hoa, Long An, Vietnam'}
                  </span>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-vcc-slate-200 bg-vcc-slate-50 flex items-start gap-3">
                <Phone className="w-5 h-5 text-vcc-orange-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-vcc-slate-900 mb-0.5">
                    {language === 'vi' ? 'Hotline / WhatsApp / WeChat:' : 'Direct Phone / WhatsApp:'}
                  </strong>
                  <a href="tel:0968508816" className="text-vcc-orange-600 font-bold hover:underline">
                    0968.508.816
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
                  <a href="mailto:hello@vietcoldchain.vn" className="text-vcc-slate-900 font-medium hover:text-vcc-orange-600 block">
                    hello@vietcoldchain.vn
                  </a>
                  <a href="mailto:export@vietcoldchain.vn" className="text-vcc-slate-500 hover:text-vcc-orange-600 block">
                    export@vietcoldchain.vn
                  </a>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-vcc-slate-200 bg-vcc-slate-50 flex items-start gap-3">
                <Clock className="w-5 h-5 text-vcc-orange-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-vcc-slate-900 mb-0.5">
                    {language === 'vi' ? 'Giờ làm việc vận hành:' : 'Operating Hours:'}
                  </strong>
                  <span>Thứ Hai - Thứ Bảy: 08:00 - 17:30 (GMT+7)</span>
                  <span className="block text-[11px] text-emerald-700 font-semibold mt-0.5">
                    Kho lạnh xuất nhập hàng container: Hoạt động 24/7
                  </span>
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
                  <Button variant="secondary" size="sm" onClick={() => setSubmitted(false)}>
                    {language === 'vi' ? 'Gửi tin nhắn khác' : 'Send another message'}
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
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
                        {language === 'vi' ? 'Tên công ty / Doanh nghiệp' : 'Company Name'} *
                      </label>
                      <input
                        type="text"
                        required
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

                  <Button type="submit" variant="primary" size="md" className="w-full">
                    <Send className="w-4 h-4 mr-2" />
                    <span>{language === 'vi' ? 'Gửi tin nhắn liên hệ' : 'Submit Inquiry'}</span>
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
