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
  const { language } = useAppStore();

  return (
    <div className="bg-white min-h-screen pb-24">
      
      {/* Banner */}
      <div className="relative bg-vcc-slate-900 text-white py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <Image
            src="/assets/images/hero/hero_about_banner.webp"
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
            {language === 'vi' ? 'Về Chúng Tôi – Vietcold Chain (VCC)' : 'About Vietcold Chain (VCC)'}
          </h1>
          <p className="text-sm sm:text-base text-vcc-slate-300 max-w-2xl leading-relaxed">
            {language === 'vi'
              ? 'Đơn vị sản xuất chuyên sâu về nông sản sấy thăng hoa xuất khẩu và vận hành chuỗi cung ứng lạnh công nghiệp tại Việt Nam.'
              : 'Specialized manufacturer of export-standard freeze-dried produce and industrial cold chain logistics in Vietnam.'}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 space-y-16">
        
        {/* Core Mission & Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-4">
            <span className="text-xs font-bold text-vcc-orange-700 uppercase tracking-widest block">
              {language === 'vi' ? 'Sứ mệnh & Năng lực cốt lõi' : 'Mission & Core Competencies'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-vcc-slate-900">
              {language === 'vi' 
                ? 'Nâng Cao Giá Trị Nông Sản Việt Bằng Công Nghệ Sấy Thăng Hoa' 
                : 'Elevating Vietnamese Agriculture Through Precision Freeze-Drying'}
            </h2>
            <p className="text-sm text-vcc-slate-600 leading-relaxed">
              {language === 'vi'
                ? 'Vietcold Chain (VCC) giải quyết bài toán hao hụt sau thu hoạch và nâng cao giá trị thặng dư của các loại trái cây nhiệt đới đặc sản như sầu riêng Ri6, xoài Cát Chu, thanh long ruột đỏ bằng công nghệ sấy thăng hoa chân không ở nhiệt độ âm sâu.'
                : 'Vietcold Chain resolves post-harvest loss and captures high value-added export margins for tropical fruits like Ri6 durian, Cat Chu mango, and red-flesh dragon fruit through ultra-low vacuum freeze-drying.'}
            </p>
            <p className="text-sm text-vcc-slate-600 leading-relaxed">
              {language === 'vi'
                ? 'Nhờ sở hữu trung tâm kho lạnh 15.000m² tại Khu Công Nghiệp Hiệp Phước (Nhà Bè, TP.HCM), chúng tôi chủ động 100% trong việc cấp đông, bảo quản nguyên liệu và duy trì nhiệt độ khép kín trước khi giao hàng vào container lạnh xuất khẩu.'
                : 'Backed by our own 15,000m² cold storage facility at Hiep Phuoc IP in Ho Chi Minh City, we maintain complete control over raw material cryo-freezing, low-temp storage, and reefer container dispatch.'}
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-vcc-slate-50 border border-vcc-slate-200 space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center text-vcc-orange-600 shrink-0">
                <Target className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-vcc-slate-900">
                  {language === 'vi' ? 'Định vị Thương mại Quốc tế' : 'International Trade Footprint'}
                </h3>
                <p className="text-xs text-vcc-slate-600 leading-relaxed">
                  {language === 'vi'
                    ? 'Cung cấp sản phẩm cho các nhà nhập khẩu, chuỗi siêu thị và đối tác gia công đóng gói OEM/ODM tại Hoa Kỳ, Châu Âu, Nhật Bản và Trung Đông.'
                    : 'Supplying international importers, supermarket chains, and private-label OEM partners across the Americas, Europe, and Asia.'}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-vcc-slate-900">
                  {language === 'vi' ? 'Tiêu chuẩn Kiểm định Khắt khe' : 'Stringent Quality Verification'}
                </h3>
                <p className="text-xs text-vcc-slate-600 leading-relaxed">
                  {language === 'vi'
                    ? 'Sở hữu đầy đủ chứng chỉ FDA (Hoa Kỳ), HACCP, ISO 22000 và HALAL. Từng lô hàng đều có bảng phân tích thành phần COA độc lập.'
                    : 'Fully accredited with FDA, HACCP, ISO 22000, and HALAL. Every export container is supported by third-party laboratory Certificate of Analysis (COA).'}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-sky-100 flex items-center justify-center text-sky-600 shrink-0">
                <Building2 className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-vcc-slate-900">
                  {language === 'vi' ? 'Hạ tầng Nhà máy Tập trung' : 'Centralized Processing Facility'}
                </h3>
                <p className="text-xs text-vcc-slate-600 leading-relaxed">
                  {language === 'vi'
                    ? 'Khuôn viên nhà máy và kho lạnh tọa lạc tại KCN Hiệp Phước, cách cảng biển quốc tế Cát Lái và SP-PSA chưa đầy 30 phút di chuyển.'
                    : 'Located at Hiep Phuoc IP, within 30 minutes of Cat Lai and deep-water container terminals.'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Factory Visit CTA */}
        <div className="p-8 sm:p-12 rounded-2xl bg-vcc-slate-900 text-white flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h3 className="text-xl sm:text-2xl font-bold">
              {language === 'vi' ? 'Khảo Sát Thực Tế Nhà Máy & Kho Lạnh VCC' : 'Schedule an On-Site Factory Tour'}
            </h3>
            <p className="text-xs sm:text-sm text-vcc-slate-400 leading-relaxed">
              {language === 'vi'
                ? 'Chúng tôi sẵn sàng đón tiếp các phái đoàn thu mua, đại diện thương mại quốc tế đến tham quan buồng sấy chân không, phòng sạch và kho bảo quản.'
                : 'We welcome commercial buyers and international procurement delegations to audit our cleanrooms, vacuum chambers, and warehouse operations.'}
            </p>
          </div>
          <Link href="/contact" className="shrink-0">
            <Button variant="primary" size="lg">
              <span>{language === 'vi' ? 'Đặt lịch hẹn khảo sát' : 'Schedule a Visit'}</span>
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </Button>
          </Link>
        </div>

      </div>

    </div>
  );
}
