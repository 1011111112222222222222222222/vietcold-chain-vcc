'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useAppStore } from '@/lib/store';
import { DICTIONARY } from '@/lib/i18n';
import { Button } from '@/components/ui/Button';
import { 
  Warehouse, 
  ThermometerSnowflake, 
  Sparkles, 
  Truck, 
  ShieldCheck, 
  CheckCircle2,
  ArrowRight,
  Gauge,
  Activity
} from 'lucide-react';

export default function InfrastructurePage() {
  const { language, addToCart } = useAppStore();

  return (
    <div className="bg-white min-h-screen pb-24">
      
      {/* Hero Banner */}
      <div className="relative bg-vcc-slate-900 text-white py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <Image
            src="/assets/images/facilities/facility_cold_storage_01.webp"
            alt="Cold Chain Infrastructure"
            fill
            priority
            className="object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="inline-block px-3 py-1 rounded-full bg-vcc-orange-600/30 border border-vcc-orange-500/50 text-vcc-orange-300 text-xs font-semibold tracking-wide">
            {language === 'vi' ? 'Hạ tầng Chuỗi Cung ứng Lạnh Công nghiệp' : 'Industrial Cold Chain Infrastructure'}
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            {language === 'vi' 
              ? 'Hệ Thống Kho Lạnh 15.000m² & Phòng Sạch Chế Biến Khép Kín' 
              : '15,000m² Cold Storage & Closed-Loop Cleanroom Processing'}
          </h1>
          <p className="text-sm sm:text-base text-vcc-slate-300 max-w-2xl leading-relaxed">
            {language === 'vi'
              ? 'Tọa lạc tại Cụm Công nghiệp Hải Sơn (Đức Hòa, Long An) và kết nối cụm cảng quốc tế Hiệp Phước. Vietcold Chain cung cấp giải pháp lưu trữ dải nhiệt từ -25°C đến +15°C, hệ thống quản lý kho WMS tự động và dây chuyền sấy thăng hoa chân không xuất khẩu.'
              : 'Located at Hai Son Industrial Cluster with direct access to deep-water seaports. VCC offers temperature-controlled storage from -25°C to +15°C, automated WMS warehouse management, and export freeze-drying lines.'}
          </p>
        </div>
      </div>

      {/* 4 Quantitative Pillars */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-xl bg-white border border-vcc-slate-200 shadow-sm space-y-1">
            <span className="text-xs text-vcc-slate-500">{language === 'vi' ? 'Diện tích sàn' : 'Total Floor Area'}</span>
            <span className="block text-2xl font-black text-vcc-slate-900">15.000 m²</span>
            <span className="text-[11px] text-vcc-orange-600 font-semibold">{language === 'vi' ? 'Sức chứa 20.000 pallet' : '20,000 Pallet Capacity'}</span>
          </div>
          <div className="p-5 rounded-xl bg-white border border-vcc-slate-200 shadow-sm space-y-1">
            <span className="text-xs text-vcc-slate-500">{language === 'vi' ? 'Dải nhiệt độ' : 'Temperature Zones'}</span>
            <span className="block text-2xl font-black text-vcc-slate-900">-25°C ~ +15°C</span>
            <span className="text-[11px] text-sky-600 font-semibold">{language === 'vi' ? 'Kiểm soát IoT 24/7' : '24/7 Automated IoT'}</span>
          </div>
          <div className="p-5 rounded-xl bg-white border border-vcc-slate-200 shadow-sm space-y-1">
            <span className="text-xs text-vcc-slate-500">{language === 'vi' ? 'Cấp sạch phòng chế biến' : 'Cleanroom Standard'}</span>
            <span className="block text-2xl font-black text-vcc-slate-900">Class 100k</span>
            <span className="text-[11px] text-emerald-600 font-semibold">{language === 'vi' ? 'Đạt chuẩn HACCP quốc tế' : 'HACCP Micro-Filtered'}</span>
          </div>
          <div className="p-5 rounded-xl bg-white border border-vcc-slate-200 shadow-sm space-y-1">
            <span className="text-xs text-vcc-slate-500">{language === 'vi' ? 'Cửa xuất nhập hàng' : 'Loading Docks'}</span>
            <span className="block text-2xl font-black text-vcc-slate-900">12 Docks</span>
            <span className="text-[11px] text-indigo-600 font-semibold">{language === 'vi' ? 'Đệm dock chống thất thoát nhiệt' : 'Airtight Inflatable Seals'}</span>
          </div>
        </div>
      </div>

      {/* Facilities Breakdown with Real Photos */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 space-y-20">
        
        {/* Facility 1: Kho lạnh công nghiệp */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-vcc-slate-200 shadow-sm">
            <Image
              src="/assets/images/facilities/facility_cold_storage_01.webp"
              alt="Industrial Cold Storage VCC"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="space-y-4">
            <span className="text-xs font-bold text-vcc-orange-700 uppercase tracking-widest block">
              {language === 'vi' ? 'Phân khu lưu trữ công nghiệp' : 'Industrial Storage Hub'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-vcc-slate-900">
              {language === 'vi' 
                ? 'Hệ Thống Kho Lạnh Đa Tầng Nhiệt Độ' 
                : 'Multi-Zone Controlled Temperature Storage'}
            </h2>
            <p className="text-sm text-vcc-slate-600 leading-relaxed">
              {language === 'vi'
                ? 'Hệ thống kho của Vietcold Chain được trang bị kệ chứa hàng Drive-in và Selective chuẩn ISO, chiều cao tĩnh 12m, vận hành bởi đội xe nâng điện Reach Truck không khí thải. Dải nhiệt độ được cấu hình linh hoạt theo từng phòng: phòng trữ đông sâu (-18°C đến -25°C) cho nông thủy sản và phòng mát (+0°C đến +15°C) cho trái cây tươi nguyên liệu.'
                : 'Equipped with Drive-in and Selective racking standing 12 meters tall, operated by zero-emission electric reach trucks. Temperature configurations are partitioned across deep-frozen rooms (-18°C to -25°C) and chilled rooms (+0°C to +15°C) for fresh fruit raw material buffering.'}
            </p>
            <ul className="space-y-2 text-xs text-vcc-slate-700">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>{language === 'vi' ? 'Hệ thống giám sát cảm biến nhiệt ẩm IoT gửi dữ liệu realtime' : 'Continuous IoT temperature sensors logging records every 60 seconds'}</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>{language === 'vi' ? 'Máy phát điện dự phòng 100% công suất hoạt động liên tục' : '100% capacity backup power generators guaranteeing zero downtime'}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Facility 2: Phòng sạch chế biến */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center lg:flex-row-reverse">
          <div className="space-y-4 order-2 lg:order-1">
            <span className="text-xs font-bold text-vcc-orange-700 uppercase tracking-widest block">
              {language === 'vi' ? 'Kiểm soát vi sinh phòng sạch' : 'Microbial Cleanroom Control'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-vcc-slate-900">
              {language === 'vi' 
                ? 'Phòng Sạch Sơ Chế & Cắt Lát Đạt Chuẩn HACCP' 
                : 'HACCP-Grade Prep & Slicing Cleanrooms'}
            </h2>
            <p className="text-sm text-vcc-slate-600 leading-relaxed">
              {language === 'vi'
                ? 'Tất cả nông sản sau khi tập kết tại kho được chuyển vào phòng sạch cấp độ Class 100.000 để bóc tách múi sầu riêng, gọt vỏ xoài và cắt lát thanh long. Áp suất dương giúp ngăn chặn bụi bẩn và bào tử vi nấm từ bên ngoài xâm nhập.'
                : 'Raw tropical harvest is processed inside Class 100,000 cleanrooms with positive air pressure filtration, eliminating airborne spores and cross-contamination during durian pulp separation and mango slicing.'}
            </p>
            <ul className="space-y-2 text-xs text-vcc-slate-700">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>{language === 'vi' ? 'Hệ thống lọc khí HEPA và đèn khử khuẩn UV' : 'HEPA filtration combined with inline UV germicidal disinfection'}</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>{language === 'vi' ? 'Dây chuyền cắt lát tự động kiểm soát độ dày đồng nhất từ 6 - 8mm' : 'Automated precision slicers maintaining 6-8mm slice uniformity'}</span>
              </li>
            </ul>
          </div>
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-vcc-slate-200 shadow-sm order-1 lg:order-2">
            <Image
              src="/assets/images/facilities/facility_cleanroom_01.webp"
              alt="Cleanroom processing at VCC"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Facility 3: Cửa xuất nhập container lạnh */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-vcc-slate-200 shadow-sm">
            <Image
              src="/assets/images/facilities/facility_loading_dock_01.webp"
              alt="Sealed Reefer Docks at VCC"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="space-y-4">
            <span className="text-xs font-bold text-vcc-orange-700 uppercase tracking-widest block">
              {language === 'vi' ? 'Chuỗi lạnh không gián đoạn' : 'Unbroken Cold Chain'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-vcc-slate-900">
              {language === 'vi' 
                ? 'Hệ Thống Cửa Xuất Container Lạnh Kín Khí' 
                : 'Airtight Reefer Container Inflatable Docks'}
            </h2>
            <p className="text-sm text-vcc-slate-600 leading-relaxed">
              {language === 'vi'
                ? 'Khu vực bốc dỡ hàng xuất khẩu được trang bị 12 cửa dock bạt bơm hơi (Inflatable Dock Seals). Khi xe container lùi vào, đệm khí tự động ôm sát thành xe, ngăn chặn hiện tượng sốc nhiệt và đọng ẩm cho hàng hóa sấy thăng hoa.'
                : '12 container loading bays equipped with inflatable dock shelters. Containers dock flush with the facility, preventing thermal shock and moisture condensation during export loading.'}
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => addToCart({
                  productId: 'cold-storage-facility',
                  quantity: 50,
                  packaging: 'bulk',
                  unit: 'pallet'
                })}
                className="inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-vcc-orange-600 hover:bg-vcc-orange-700 text-white text-xs font-bold shadow-sm"
              >
                <span>{language === 'vi' ? 'Thêm dịch vụ kho lạnh vào RFQ' : 'Add Cold Storage to RFQ'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
