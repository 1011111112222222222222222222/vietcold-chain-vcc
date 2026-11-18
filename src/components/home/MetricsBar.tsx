'use client';

import React from 'react';
import Image from 'next/image';
import { useAppStore } from '@/lib/store';
import { DICTIONARY } from '@/lib/i18n';
import { Warehouse, Gauge, Droplets, ClockCheck } from 'lucide-react';

export function MetricsBar() {
  const { language, cmsContent } = useAppStore();
  const t = DICTIONARY[language].metrics;

  const metricsData = [
    {
      num: cmsContent?.metric1Val || '15.000 m²',
      unit: '',
      prefix: '',
      label: language === 'vi' ? (cmsContent?.metric1LabelVi || t.metric1_label) : (cmsContent?.metric1LabelEn || t.metric1_label),
      tag: language === 'vi' ? 'Quy mô kho lạnh' : 'Cold Storage Scale',
      icon: Warehouse,
    },
    {
      num: cmsContent?.metric2Val || '120 Tấn / tháng',
      unit: '',
      prefix: '',
      label: language === 'vi' ? (cmsContent?.metric2LabelVi || t.metric2_label) : (cmsContent?.metric2LabelEn || t.metric2_label),
      tag: language === 'vi' ? 'Công suất sấy' : 'Freeze-Dry Output',
      icon: Gauge,
    },
    {
      num: cmsContent?.metric3Val || '< 5.0%',
      unit: '',
      prefix: '',
      label: language === 'vi' ? (cmsContent?.metric3LabelVi || t.metric3_label) : (cmsContent?.metric3LabelEn || t.metric3_label),
      tag: language === 'vi' ? 'Độ ẩm kiểm chuẩn' : 'Target Moisture',
      icon: Droplets,
    },
    {
      num: cmsContent?.metric4Val || '24 - 48 Giờ',
      unit: '',
      prefix: '',
      label: language === 'vi' ? (cmsContent?.metric4LabelVi || t.metric4_label) : (cmsContent?.metric4LabelEn || t.metric4_label),
      tag: language === 'vi' ? 'Phản hồi báo giá' : 'RFQ Turnaround',
      icon: ClockCheck,
    },
  ];

  return (
    <section className="relative overflow-hidden py-14 sm:py-16 lg:py-20 text-white border-y border-white/10">
      
      {/* 1. ẢNH NỀN KHO LẠNH THỰC TẾ CÓ ĐỘ MỜ Ở LỚP DƯỚI (COLD STORAGE BLURRED UNDERLAY) */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <Image
          src="/assets/images/facilities/cold_storage_banner.webp"
          alt="Hệ thống kho lạnh công nghiệp Vietcold Chain"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center filter blur-[4px] md:blur-[6px] scale-105 opacity-75 md:opacity-85 brightness-[0.92] contrast-[1.05]"
        />
        {/* Lớp phủ chuyển màu tăng độ tương phản để chữ cam & trắng nổi bật, không bị tối thui */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/40 to-slate-950/80" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-transparent to-slate-950/70" />
      </div>

      {/* 2. CÁC THÔNG SỐ TRÌNH CHIẾU HOÀN TOÀN KHÔNG DÙNG BOX TEXT (UNBOXED TYPOGRAPHY) */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 items-start">
          {metricsData.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={idx}
                className="relative lg:border-r lg:border-white/15 lg:last:border-r-0 lg:pr-8 space-y-2 group"
              >
                {/* Dấu chấm cam + Tag nhận diện KPI */}
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.9)] shrink-0" />
                  <span className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider text-orange-400 drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]">
                    KPI 0{idx + 1} • {item.tag}
                  </span>
                </div>

                {/* Số thông số lớn kết hợp sắc nét: Chữ trắng tinh + Điểm nhấn cam rực rỡ */}
                <div className="flex items-baseline flex-wrap gap-1 pt-1">
                  {item.prefix && (
                    <span className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-orange-400 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
                      {item.prefix}
                    </span>
                  )}
                  <span className="text-3xl sm:text-4xl lg:text-[46px] font-black text-white tracking-tight leading-none drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]">
                    {item.num}
                  </span>
                  {item.unit && (
                    <span className="text-lg sm:text-xl lg:text-2xl font-bold text-orange-400 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
                      {item.unit}
                    </span>
                  )}
                </div>

                {/* Mô tả thông số rõ nét, dễ đọc trên nền ảnh */}
                <p className="text-xs sm:text-sm text-slate-100 font-medium leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] pt-1 max-w-[260px]">
                  {item.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
