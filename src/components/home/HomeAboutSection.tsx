'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useAppStore } from '@/lib/store';
import { ShieldCheck, ArrowRight, Building2, MapPin, CheckCircle2 } from 'lucide-react';

export function HomeAboutSection() {
  const { language, cmsContent } = useAppStore();

  return (
    <section id="about-us" className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading (Matches Sketch: Centered About Us) */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-xs font-bold uppercase tracking-widest">
            <Building2 className="w-3.5 h-3.5" />
            <span>{language === 'vi' ? 'Hồ Sơ Năng Lực Doanh Nghiệp' : 'Corporate Capability'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            {language === 'vi' 
              ? (cmsContent?.aboutTitleVi || 'Về Chúng Tôi (About Us)') 
              : (cmsContent?.aboutTitleEn || 'About Vietcold Chain (VCC)')}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            {language === 'vi'
              ? (cmsContent?.aboutSubtitleVi || 'Tổ Hợp Chế Biến Nông Sản Cấp Đông, Sấy Thăng Hoa & Kho Lạnh')
              : (cmsContent?.aboutSubtitleEn || 'Precision Freeze-Drying, IQF Freezing & Cold Logistics Hub')}
          </p>
        </div>

        {/* 2-Column Layout (Matches Sketch: Left Image, Right Text) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Image */}
          <div className="lg:col-span-6 relative">
            <div className="relative w-full h-80 sm:h-96 lg:h-[420px] rounded-3xl overflow-hidden border border-slate-200 shadow-xl group">
              <Image
                src={cmsContent?.aboutImage || '/assets/images/facilities/facility_cold_storage_01.webp'}
                alt="Nhà máy Vietcold Chain"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none" />

              {/* Floating Stat Badge */}
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-lg flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">
                    Quy mô kho lạnh công nghiệp
                  </span>
                  <span className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                    {cmsContent?.metric1Val || '15.000 m²'}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">
                    Dải nhiệt độ
                  </span>
                  <span className="text-sm sm:text-base font-black text-orange-600">
                    -25°C đến +15°C
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Text Content */}
          <div className="lg:col-span-6 space-y-5">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
              {language === 'vi'
                ? 'Dây Chuyền Khép Kín Từ Sơ Chế, Cấp Đông IQF Đến Sấy Thăng Hoa Chân Không'
                : 'Integrated Cold Chain: Cleanroom Intake, IQF Freezing & Cryogenic Freeze-Drying'}
            </h3>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {language === 'vi'
                ? (cmsContent?.aboutStoryP1Vi || 'Vietcold Chain (VCC) ứng dụng công nghệ sấy thăng hoa chân không ở nhiệt độ âm sâu (-40°C) kết hợp dây chuyền cấp đông nhanh IQF (-18°C) để chế biến các loại nông sản nhiệt đới như sầu riêng Ri6, xoài Cát Chu, thanh long ruột đỏ và chuối Cavendish.')
                : (cmsContent?.aboutStoryP1En || 'Vietcold Chain operates low-temperature (-40°C) vacuum freeze-drying and rapid IQF freezing (-18°C) lines for tropical produce including Ri6 durian, Cat Chu mango, and red dragon fruit.')}
            </p>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {language === 'vi'
                ? (cmsContent?.aboutStoryP2Vi || 'Với hệ thống kho lạnh công nghiệp quy mô 15.000m² tại Cụm Công nghiệp Hải Sơn Đức Hòa Đông (Xã Mỹ Hạnh, Tỉnh Tây Ninh), chúng tôi duy trì quy trình khép kín: tiếp nhận nguyên liệu, sơ chế phòng sạch Class 100.000, cấp đông sâu, sấy thăng hoa chân không và bảo quản lạnh trước khi bốc dỡ lên container xuất khẩu.')
                : (cmsContent?.aboutStoryP2En || 'Backed by a 15,000m² cold storage hub at Hai Son Duc Hoa Dong Industrial Cluster (Tay Ninh Province), we maintain an unbroken cold chain from Class 100k cleanroom prep to reefer container dispatch.')}
            </p>

            {/* Strategic highlights checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 text-xs">
              <div className="flex items-center gap-2 text-slate-700 font-semibold">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Phòng sạch Class 100.000</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700 font-semibold">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>12 cửa xuất container 24/7</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700 font-semibold">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Kết nối Cảng Cát Lái & Hiệp Phước</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700 font-semibold">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Chứng nhận FDA, ISO, HACCP, HALAL</span>
              </div>
            </div>

            {/* CTA Link */}
            <div className="pt-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm shadow-md transition-all hover:gap-3"
              >
                <span>{language === 'vi' ? 'Xem Chi Tiết Năng Lực Nhà Máy' : 'Explore Detailed Facility Profile'}</span>
                <ArrowRight className="w-4 h-4 text-orange-400" />
              </Link>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
