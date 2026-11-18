'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useAppStore } from '@/lib/store';
import { 
  Snowflake, 
  ArrowRight, 
  Building2 
} from 'lucide-react';

export function CompanyOverviewBanner() {
  const { language, cmsContent } = useAppStore();

  return (
    <section className="relative w-full min-h-[620px] sm:min-h-[660px] lg:min-h-[720px] flex items-center overflow-hidden bg-slate-50">
      
      {/* 1. ẢNH NỀN TOÀN CẢNH TRÌNH CHIẾU SẮC NÉT */}
      <div className="absolute inset-0 z-0">
        <Image
          src={cmsContent?.bannerImage || '/assets/images/hero/company_panoramic.webp'}
          alt="Toàn cảnh nhà máy Vietcold Chain"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center contrast-[1.03] brightness-100"
        />
        
        {/* Lớp gradient hòa trộn cao cấp:
            - Mobile: gradient mờ sáng bảo đảm văn bản luôn rõ nét 100%
            - Desktop: gradient ngang từ trái sang phải, mở rộng dần góc nhìn nhà máy bên phải */}
        <div className="absolute inset-0 bg-gradient-to-b from-white via-white/90 to-white/75 sm:bg-gradient-to-r sm:from-white sm:via-white/95 sm:to-transparent w-full lg:w-[65%] pointer-events-none" />
        
        {/* Điểm nhấn ánh sáng ấm thương hiệu (Subtle Brand Ambient Glow) */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-orange-400/15 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* 2. KHỐI NỘI DUNG SANG TRỌNG & NỔI BẬT */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="max-w-xl lg:max-w-2xl space-y-6 sm:space-y-7">
          
          {/* Nhãn thể loại (Category tag) */}
          <div className="inline-flex items-center gap-2 text-orange-600 font-bold text-xs sm:text-sm tracking-wide bg-orange-50/95 backdrop-blur-md px-4 py-2 rounded-full border border-orange-200/90 shadow-xs w-fit">
            <Snowflake className="w-4 h-4 text-orange-600 shrink-0" />
            <span className="uppercase tracking-wider">
              {language === 'vi' 
                ? (cmsContent?.bannerTagVi || 'Nhà máy sản xuất nông sản cấp đông và sản phẩm sấy') 
                : (cmsContent?.bannerTagEn || 'Frozen Produce & Dried Products Processing Plant')}
            </span>
          </div>

          {/* Tiêu đề chính */}
          <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-black tracking-tight text-slate-950">
            {language === 'vi' ? (
              <div className="flex flex-col gap-3 sm:gap-4">
                <span className="block sm:whitespace-nowrap">
                  {cmsContent?.bannerTitleLine1Vi || 'Nông Sản Sấy Thăng Hoa &'}
                </span>
                <span className="block sm:whitespace-nowrap">
                  <span className="bg-gradient-to-r from-orange-600 via-amber-600 to-orange-500 bg-clip-text text-transparent">
                    {cmsContent?.bannerTitleHighlightVi || 'Chuỗi Kho Lạnh'}
                  </span>{' '}
                  {cmsContent?.bannerTitleLine2Vi || 'Khép Kín'}
                </span>
              </div>
            ) : (
              <div className="flex flex-col gap-3 sm:gap-4">
                <span className="block sm:whitespace-nowrap">
                  {cmsContent?.bannerTitleLine1En || 'Premium Quality'}
                </span>
                <span className="block sm:whitespace-nowrap bg-gradient-to-r from-orange-600 via-amber-600 to-orange-500 bg-clip-text text-transparent">
                  {cmsContent?.bannerTitleHighlightEn || 'Freeze-Dried Produce'}
                </span>
              </div>
            )}
          </h1>

          {/* Đoạn mô tả */}
          <p className="text-sm sm:text-base lg:text-[16px] text-slate-700 font-normal leading-relaxed max-w-xl">
            {language === 'vi' ? (
              cmsContent?.bannerDescVi || 'Tổ hợp chế biến nông sản bằng công nghệ sấy thăng hoa chân không ở nhiệt độ âm sâu (-40°C), kết hợp hệ thống kho lạnh công nghiệp 15.000m² tại Tây Ninh và TP.HCM. Cơ sở sản xuất và sản phẩm đạt tiêu chuẩn chứng nhận FDA, ISO 22000, HACCP và HALAL.'
            ) : (
              cmsContent?.bannerDescEn || 'Industrial processing hub operating -40°C cryogenic vacuum freeze-drying lines alongside a 15,000m² cold storage facility. Fully certified under FDA, ISO 22000, HACCP, and HALAL.'
            )}
          </p>

          {/* Nút bấm hành động Call-To-Action (CTA) nổi bật */}
          <div className="pt-1 flex flex-wrap items-center gap-3.5">
            <Link
              href="/products"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-150"
            >
              <span>{language === 'vi' ? (cmsContent?.bannerCta1Vi || 'Khám Phá Sản Phẩm') : (cmsContent?.bannerCta1En || 'Explore Products')}</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </Link>

            <Link
              href="/infrastructure"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-white/95 hover:bg-white text-slate-800 hover:text-slate-950 font-semibold text-sm border border-slate-200/90 shadow-xs hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all duration-150 backdrop-blur-sm"
            >
              <Building2 className="w-4 h-4 text-orange-600 shrink-0" />
              <span>{language === 'vi' ? (cmsContent?.bannerCta2Vi || 'Hạ Tầng 15.000m²') : (cmsContent?.bannerCta2En || '15,000m² Facility')}</span>
            </Link>
          </div>

        </div>
      </div>

    </section>
  );
}
