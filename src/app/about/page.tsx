'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useAppStore } from '@/lib/store';
import { Button } from '@/components/ui/Button';
import { 
  Building2, 
  ShieldCheck, 
  Globe2, 
  Truck, 
  MapPin, 
  Phone, 
  Mail, 
  ArrowRight,
  Target,
  Sparkles
} from 'lucide-react';

export default function AboutPage() {
  const { language, cmsContent } = useAppStore();

  return (
    <div className="bg-white min-h-screen pb-24">
      
      {/* Banner */}
      <div className="relative bg-vcc-slate-900 text-white py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <Image
            src={cmsContent?.aboutImage || '/assets/images/hero/hero_about_banner.webp'}
            alt="About Vietcold Chain"
            fill
            priority
            className="object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="inline-block px-3 py-1 rounded-full bg-vcc-orange-600/30 border border-vcc-orange-500/50 text-vcc-orange-300 text-xs font-semibold tracking-wide">
            {language === 'vi' ? 'Hồ sơ Năng lực Doanh nghiệp' : 'Corporate Capability Profile'}
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            {language === 'vi'
              ? cmsContent?.aboutTitleVi || 'Về Chúng Tôi – Vietcold Chain (VCC)'
              : cmsContent?.aboutTitleEn || 'About Vietcold Chain (VCC)'}
          </h1>
          <p className="text-sm sm:text-base text-vcc-slate-300 max-w-2xl leading-relaxed">
            {language === 'vi'
              ? cmsContent?.aboutSubtitleVi ||
                'Đơn vị sản xuất nông sản sấy thăng hoa xuất khẩu và cung cấp hạ tầng chuỗi cung ứng lạnh công nghiệp tại Việt Nam.'
              : cmsContent?.aboutSubtitleEn ||
                'Producer of export-standard freeze-dried agricultural goods and industrial cold chain infrastructure in Vietnam.'}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 space-y-16">
        
        {/* Core Mission & Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-4">
            <span className="text-xs font-bold text-vcc-orange-700 uppercase tracking-widest block">
              {language === 'vi' ? 'Năng lực cốt lõi' : 'Core Competencies'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-vcc-slate-900">
              {language === 'vi' 
                ? 'Chế Biến Nông Sản Sấy Thăng Hoa & Tự Chủ Hạ Tầng Chuỗi Lạnh' 
                : 'Precision Freeze-Drying & Integrated Cold Chain Infrastructure'}
            </h2>
            <p className="text-sm text-vcc-slate-600 leading-relaxed">
              {language === 'vi'
                ? (cmsContent?.aboutStoryP1Vi || 'Vietcold Chain (VCC) ứng dụng công nghệ sấy thăng hoa chân không ở nhiệt độ âm sâu (-40°C) để chế biến các loại nông sản nhiệt đới như sầu riêng Ri6, xoài Cát Chu, thanh long ruột đỏ và chuối Cavendish. Phương pháp sấy thăng hoa giúp bảo tồn nguyên vẹn cấu trúc tế bào, hương vị và các hoạt chất sinh học tự nhiên.')
                : (cmsContent?.aboutStoryP1En || 'Vietcold Chain (VCC) utilizes low-temperature (-40°C) vacuum freeze-drying to process tropical produce including Ri6 durian, Cat Chu mango, red dragon fruit, and Cavendish bananas, fully preserving natural cellular integrity, nutrients, and aroma.')}
            </p>
            <p className="text-sm text-vcc-slate-600 leading-relaxed">
              {language === 'vi'
                ? (cmsContent?.aboutStoryP2Vi || 'Với hệ thống kho lạnh công nghiệp quy mô 15.000m² tại Cụm Công nghiệp Hải Sơn Đức Hòa Đông (Xã Mỹ Hạnh, Tỉnh Tây Ninh), chúng tôi duy trì quy trình khép kín: tiếp nhận nguyên liệu, sơ chế phòng sạch Class 100.000, cấp đông sâu, sấy thăng hoa chân không và bảo quản lạnh trước khi bốc dỡ lên container xuất khẩu.')
                : (cmsContent?.aboutStoryP2En || 'Backed by a 15,000m² industrial cold storage facility at Hai Son Duc Hoa Dong Industrial Cluster (My Hanh Commune, Tay Ninh Province), we manage an uninterrupted cold chain: raw produce intake, Class 100k cleanroom prep, rapid freezing, vacuum freeze-drying, and cold warehousing prior to reefer export dispatch.')}
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-vcc-slate-50 border border-vcc-slate-200 space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center text-vcc-orange-600 shrink-0">
                <Target className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-vcc-slate-900">
                  {language === 'vi' ? 'Thị Trường & Kênh Phân Phối' : 'Market & Commercial Channels'}
                </h3>
                <p className="text-xs text-vcc-slate-600 leading-relaxed">
                  {language === 'vi'
                    ? 'Cung cấp sản phẩm theo hình thức sỉ thùng carton (Bulk) hoặc gia công đóng gói nhãn riêng (OEM/ODM) cho đối tác phân phối tại Mỹ, Châu Âu, Nhật Bản và Trung Đông.'
                    : 'Supplying bulk export cartons and custom private-label (OEM/ODM) packaging for distributors across the Americas, Europe, Japan, and the Middle East.'}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-vcc-slate-900">
                  {language === 'vi' ? 'Tiêu Chuẩn Kiểm Định Chất Lượng' : 'Quality Standards & Compliance'}
                </h3>
                <p className="text-xs text-vcc-slate-600 leading-relaxed">
                  {language === 'vi'
                    ? 'Đạt chứng nhận FDA (Mỹ), HACCP Codex, ISO 22000:2018 và HALAL. Từng lô hàng đều được kiểm nghiệm độc lập và cung cấp chứng thư phân tích (COA).'
                    : 'Certified under FDA, HACCP Codex, ISO 22000:2018, and HALAL. Every export shipment is verified with an independent Certificate of Analysis (COA).'}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-sky-100 flex items-center justify-center text-sky-600 shrink-0">
                <Building2 className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-vcc-slate-900">
                  {language === 'vi' ? 'Vị Trí & Kết Nối Logistics' : 'Strategic Location & Logistics'}
                </h3>
                <p className="text-xs text-vcc-slate-600 leading-relaxed">
                  {language === 'vi'
                    ? (cmsContent?.aboutLocationVi || 'Nhà máy và kho lưu trữ tọa lạc tại Cụm Công nghiệp Hải Sơn Đức Hòa Đông (Xã Mỹ Hạnh, Tỉnh Tây Ninh), kết nối trực tiếp các tuyến vận tải đến Cảng Cát Lái và cụm Cảng Hiệp Phước.')
                    : (cmsContent?.aboutLocationEn || 'Located at Hai Son Duc Hoa Dong Industrial Cluster (My Hanh Commune, Tay Ninh Province), providing direct logistics connectivity to Cat Lai and Hiep Phuoc container ports.')}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Factory Visit CTA */}
        <div className="p-8 sm:p-12 rounded-2xl bg-vcc-slate-900 text-white flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h3 className="text-xl sm:text-2xl font-bold">
              {language === 'vi' ? 'Khảo Sát Thực Tế Nhà Máy & Kho Lạnh' : 'Factory & Cold Storage Visit'}
            </h3>
            <p className="text-xs sm:text-sm text-vcc-slate-400 leading-relaxed">
              {language === 'vi'
                ? 'Chúng tôi tiếp đón các đại diện thu mua và đối tác thương mại đến khảo sát buồng sấy chân không, phòng sạch sơ chế và kho bảo quản lạnh.'
                : 'We welcome commercial buyers and procurement auditors to inspect our cleanrooms, vacuum freeze-drying lines, and cold storage facilities.'}
            </p>
          </div>
          <Link href="/contact" className="shrink-0">
            <Button variant="primary" size="lg">
              <span>{language === 'vi' ? 'Đặt lịch khảo sát' : 'Schedule a Visit'}</span>
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </Button>
          </Link>
        </div>

      </div>

    </div>
  );
}
