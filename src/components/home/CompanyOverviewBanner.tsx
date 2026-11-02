'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useAppStore } from '@/lib/store';
import { 
  ArrowRight, 
  ShieldCheck, 
  Snowflake
} from 'lucide-react';

export function CompanyOverviewBanner() {
  const { language } = useAppStore();

  const handleScrollToShowcase = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const elem = document.getElementById('hero-showcase-section');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative w-full min-h-[580px] sm:min-h-[640px] lg:min-h-[700px] flex items-center overflow-hidden bg-white">
      
      {/* 1. ẢNH NỀN TOÀN CẢNH TRÌNH CHIẾU VỚI LỚP PHỦ MỜ TRẮNG VỪA PHẢI */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/assets/images/hero/company_panoramic.webp"
          alt="Toàn cảnh nhà máy Vietcold Chain"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center contrast-[1.03] brightness-[0.98]"
        />
        
        {/* Lớp phủ mờ tự nhiên vừa phải: chữ dễ đọc mà phong cảnh nhà máy vẫn rõ nét, không bị chói trắng */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/85 via-white/60 md:via-white/35 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/40 via-transparent to-white/70" />
        
        {/* Lớp chuyển màu nhẹ nhàng xuống dưới */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white via-white/40 to-transparent pointer-events-none" />
      </div>

      {/* 2. TỆP CHỮ ĐÈ TRỰC TIẾP LÊN NỀN ẢNH VỚI THEME TRẮNG & CAM */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
        <div className="max-w-3xl space-y-6">
          
          {/* Nhãn thể loại (Category tag với icon lá / hoa tuyết màu cam) */}
          <div className="inline-flex items-center gap-2 text-orange-600 font-bold text-xs sm:text-sm tracking-wide bg-white/90 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-orange-200 shadow-xs w-fit">
            <Snowflake className="w-4 h-4 text-orange-600" />
            <span className="uppercase tracking-wider">
              {language === 'vi' ? 'Nông Sản Sấy Thăng Hoa & Chuỗi Kho Lạnh' : 'Freeze-Dried Produce & Cold Chain'}
            </span>
          </div>

          {/* Tiêu đề trình chiếu lớn, sắc nét, tông chữ đen/slate và cam */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[52px] font-black tracking-tight text-slate-950 leading-[1.15] drop-shadow-[0_1px_3px_rgba(255,255,255,0.8)]">
            {language === 'vi' ? (
              <>
                Nông Sản Sấy Thăng Hoa &amp; <br />
                <span className="text-orange-600">Chuỗi Kho Lạnh</span> Khép Kín
              </>
            ) : (
              <>
                Premium Quality <br />
                <span className="text-orange-600">Freeze-Dried Produce</span>
              </>
            )}
          </h1>

          {/* Đoạn mô tả súc tích đè trực tiếp trên nền mờ trắng */}
          <p className="text-sm sm:text-base text-slate-800 font-semibold leading-relaxed max-w-xl drop-shadow-[0_1px_2px_rgba(255,255,255,0.8)]">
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

          {/* Cặp nút bấm dạng viên thuốc bo tròn kèm icon mũi tên tròn */}
          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            
            {/* Nút 1: Cam thương hiệu có vòng tròn trắng mũi tên */}
            <Link
              href="/products"
              className="group inline-flex items-center justify-between sm:justify-start gap-4 pl-6 pr-2 py-2 rounded-full bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs sm:text-sm shadow-lg shadow-orange-500/25 hover:scale-105 active:scale-95 transition-all"
            >
              <span>{language === 'vi' ? 'Xem Danh Mục Sản Phẩm' : 'Explore Products'}</span>
              <span className="w-8 h-8 rounded-full bg-white text-orange-600 flex items-center justify-center group-hover:translate-x-0.5 transition-transform shadow-xs shrink-0">
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>

            {/* Nút 2: Trắng sang trọng có vòng tròn cam mũi tên */}
            <a
              href="#hero-showcase-section"
              onClick={handleScrollToShowcase}
              className="group inline-flex items-center justify-between sm:justify-start gap-4 pl-6 pr-2 py-2 rounded-full bg-white hover:bg-slate-50 text-slate-900 font-bold text-xs sm:text-sm border border-slate-300 shadow-sm hover:scale-105 active:scale-95 transition-all"
            >
              <span>{language === 'vi' ? 'Xem Năng Lực Vận Hành' : 'View Operations'}</span>
              <span className="w-8 h-8 rounded-full bg-orange-600 text-white flex items-center justify-center group-hover:translate-x-0.5 transition-transform shadow-xs shrink-0">
                <ArrowRight className="w-4 h-4" />
              </span>
            </a>

          </div>

        </div>
      </div>

      {/* 3. KHỐI HUY HIỆU GÓC DƯỚI PHẢI (THEME TRẮNG FROSTED) */}
      <div className="hidden lg:block absolute bottom-0 right-8 xl:right-16 z-20">
        <div className="bg-white/90 backdrop-blur-md text-slate-900 rounded-t-3xl px-7 py-4.5 border-t border-x border-slate-200/80 shadow-xl flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-orange-50 border border-orange-200 flex items-center justify-center text-orange-600 shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <div className="text-sm font-bold text-slate-900 tracking-tight">
              {language === 'vi' ? 'Tiêu Chuẩn Kiểm Chuẩn Quốc Tế' : 'Certified International Compliance'}
            </div>
            <div className="text-xs text-slate-500 font-medium">
              {language === 'vi' ? 'FDA • ISO 22000 • HACCP • HALAL' : 'FDA • ISO 22000 • HACCP • HALAL'}
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
