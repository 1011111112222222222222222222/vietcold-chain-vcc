'use client';

import React from 'react';
import Image from 'next/image';
import { useAppStore } from '@/lib/store';
import { Snowflake } from 'lucide-react';

export function CompanyOverviewBanner() {
  const { language } = useAppStore();

  return (
    <section className="relative w-full min-h-[580px] sm:min-h-[640px] lg:min-h-[680px] flex items-center overflow-hidden bg-white">
      
      {/* 1. ẢNH NỀN TOÀN CẢNH TRÌNH CHIẾU NGUYÊN BẢN SẮC NÉT */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/assets/images/hero/company_panoramic.webp"
          alt="Toàn cảnh nhà máy Vietcold Chain"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center contrast-[1.02] brightness-100"
        />
        
        {/* LỚP GRADIENT MỀM (CÁCH 1): 
            - Trên Mobile: Gradient từ trên xuống (to-b) đảm bảo toàn bộ văn bản dễ đọc, không bị vân nền bãi xe làm rối mắt
            - Trên Desktop: Gradient từ trái sang phải (to-r) tan biến mượt mà, phô diễn 100% nhà máy bên phải mà KHÔNG có viền hộp che chắn */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/95 via-white/85 to-white/50 sm:bg-gradient-to-r sm:from-white sm:via-white/95 sm:via-35% sm:to-transparent w-full lg:w-[62%] pointer-events-none" />
      </div>

      {/* 2. KHỐI NỘI DUNG TỰ NHIÊN TRÊN NỀN GRADIENT (KHÔNG CÒN HỘP TRẮNG CHE ẢNH) */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-20">
        <div className="max-w-[500px] lg:max-w-[530px] space-y-5 sm:space-y-6 lg:space-y-7">
          
          {/* Nhãn thể loại (Category tag) */}
          <div className="inline-flex items-center gap-2 text-orange-600 font-bold text-xs sm:text-sm tracking-wide bg-orange-50/95 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full border border-orange-200/90 w-fit shadow-xs">
            <Snowflake className="w-4 h-4 text-orange-600 shrink-0" />
            <span className="uppercase tracking-wider">
              {language === 'vi' ? 'Nông Sản Sấy Thăng Hoa & Chuỗi Kho Lạnh' : 'Freeze-Dried Produce & Cold Chain'}
            </span>
          </div>

          {/* Tiêu đề chính sắc nét, giãn dòng chuẩn tiếng Việt không bị dính dấu (~ ở chữ Chuỗi không đè Nông) */}
          <h1 className="text-[25px] sm:text-3xl lg:text-[42px] font-black text-slate-950 leading-[1.32] tracking-tight">
            {language === 'vi' ? (
              <>
                <span className="block mb-1 sm:mb-1.5 sm:whitespace-nowrap">Nông Sản Sấy Thăng Hoa &amp;</span>
                <span className="block sm:whitespace-nowrap">
                  <span className="text-orange-600">Chuỗi Kho Lạnh</span> Khép Kín
                </span>
              </>
            ) : (
              <>
                <span className="block mb-1 sm:mb-1.5 sm:whitespace-nowrap">Premium Quality</span>
                <span className="text-orange-600 block sm:whitespace-nowrap">Freeze-Dried Produce</span>
              </>
            )}
          </h1>

          {/* Đoạn mô tả súc tích, độ tương phản cao, dễ đọc */}
          <p className="text-sm sm:text-base lg:text-[16px] text-slate-750 font-normal leading-relaxed">
            {language === 'vi' ? (
              <>
                Tổ hợp chế biến nông sản bằng công nghệ sấy thăng hoa chân không ở nhiệt độ âm sâu (-40°C), kết hợp hệ thống kho lạnh công nghiệp 15.000m² tại Long An và TP.HCM. Cơ sở sản xuất và sản phẩm đạt tiêu chuẩn chứng nhận <strong className="text-slate-950 font-bold">FDA, ISO 22000, HACCP và HALAL</strong>.
              </>
            ) : (
              <>
                Industrial processing hub operating -40°C cryogenic vacuum freeze-drying lines alongside a 15,000m² cold storage facility. Fully certified under <strong className="text-slate-950 font-bold">FDA, ISO 22000, HACCP, and HALAL</strong>.
              </>
            )}
          </p>

          {/* Hàng thông số then chốt (Key Specs Chips) */}
          <div className="pt-2 flex flex-wrap items-center gap-2.5 sm:gap-3 text-xs sm:text-sm font-semibold text-slate-800">
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/95 backdrop-blur-sm border border-slate-200/90 shadow-xs">
              <span className="w-2.5 h-2.5 rounded-full bg-orange-500 shrink-0" />
              <span>{language === 'vi' ? 'Nhiệt độ sấy -40°C' : 'Cryogenic -40°C'}</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/95 backdrop-blur-sm border border-slate-200/90 shadow-xs">
              <span className="w-2.5 h-2.5 rounded-full bg-orange-500 shrink-0" />
              <span>{language === 'vi' ? 'Quy mô kho 15.000m²' : '15,000m² Facility'}</span>
            </div>
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/95 backdrop-blur-sm border border-slate-200/90 shadow-xs">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 shrink-0" />
              <span>{language === 'vi' ? 'Độ ẩm chuẩn < 5%' : 'Moisture < 5%'}</span>
            </div>
          </div>

        </div>
      </div>

    </section>
  );
}
