'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useAppStore } from '@/lib/store';
import { 
  ArrowRight, 
  ChevronLeft, 
  ChevronRight, 
  Snowflake, 
  ShieldCheck, 
  Building2,
  PhoneCall
} from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function HomeHeroSlider() {
  const { language, cmsContent } = useAppStore();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  const slides = [
    {
      id: 'slide-1',
      tag: language === 'vi' 
        ? (cmsContent?.bannerTagVi || 'nhà máy sản xuất nông sản cấp đông và sản phẩm sấy') 
        : (cmsContent?.bannerTagEn || 'Frozen Produce & Dried Products Processing Plant'),
      titleVi: cmsContent?.bannerTitleLine1Vi || 'Nông Sản Sấy Thăng Hoa & Cấp Đông Xuất Khẩu',
      highlightVi: cmsContent?.bannerTitleHighlightVi || 'Chuỗi Kho Lạnh',
      titleSuffixVi: cmsContent?.bannerTitleLine2Vi || 'Khép Kín',
      titleEn: cmsContent?.bannerTitleLine1En || 'Premium Freeze-Dried & IQF Frozen Produce',
      highlightEn: cmsContent?.bannerTitleHighlightEn || 'Integrated Cold Chain',
      descVi: cmsContent?.bannerDescVi || 'Tổ hợp chế biến nông sản bằng công nghệ sấy thăng hoa chân không ở nhiệt độ âm sâu (-40°C), kết hợp hệ thống kho lạnh công nghiệp 15.000m² tại Tây Ninh và TP.HCM. Đạt chuẩn chứng nhận FDA, ISO 22000, HACCP và HALAL.',
      descEn: cmsContent?.bannerDescEn || 'Industrial processing hub operating -40°C cryogenic vacuum freeze-drying lines alongside a 15,000m² cold storage facility. Fully certified under FDA, ISO 22000, HACCP, and HALAL.',
      cta1Text: language === 'vi' ? (cmsContent?.bannerCta1Vi || 'Khám Phá Sản Phẩm') : (cmsContent?.bannerCta1En || 'Explore Products'),
      cta1Link: '/products',
      cta2Text: language === 'vi' ? 'Yêu Cầu Báo Giá B2B' : 'Request B2B RFQ',
      cta2Link: '/rfq',
      image: '/assets/images/hero/company_panoramic.webp',
      badgeLabel: language === 'vi' ? 'Tiêu chuẩn FDA & ISO 22000' : 'FDA & ISO 22000 Certified',
    },
    {
      id: 'slide-2',
      tag: language === 'vi' ? 'CÔNG NGHỆ CẤP ĐÔNG IQF SIÊU TỐC (-18°C)' : 'HIGH-VELOCITY IQF BLAST FREEZING',
      titleVi: 'Nông Sản Cấp Đông Sâu Giữ Trọn Dưỡng Chất',
      highlightVi: 'Công Nghệ IQF',
      titleSuffixVi: 'Chuẩn Xuất Khẩu',
      titleEn: 'IQF Frozen Tropical Produce & Fruit Chunks',
      highlightEn: 'Ultra-Rapid Freezing',
      descVi: 'Sầu riêng Ri6, xoài Cát Chu cắt má và thanh long đỏ cắt hạt lựu được cấp đông nhanh theo công nghệ IQF ở -18°C. Khóa trọn vitamin, hương thơm và độ ngọt tự nhiên cho các thị trường Mỹ, Nhật Bản và Châu Âu.',
      descEn: 'Premium Ri6 durian pulp, Cat Chu mango cheeks, and diced red dragon fruit rapid-frozen at -18°C. Perfectly preserving vitamins, fresh aroma, and color for global export.',
      cta1Text: language === 'vi' ? 'Xem Nông Sản Cấp Đông' : 'Explore Frozen Line',
      cta1Link: '#frozen-products',
      cta2Text: language === 'vi' ? 'Liên Hệ Xuất Khẩu' : 'Contact Export Sales',
      cta2Link: '/contact',
      image: '/assets/images/facilities/facility_cleanroom_01.webp',
      badgeLabel: language === 'vi' ? 'Phòng sạch Class 100.000' : 'Class 100k Cleanroom',
    },
    {
      id: 'slide-3',
      tag: language === 'vi' ? 'HẠ TẦNG KHO LẠNH CÔNG NGHIỆP 15.000M²' : '15,000M² COLD CHAIN INFRASTRUCTURE',
      titleVi: 'Hệ Thống Kho Lạnh Đa Dải Nhiệt & Logistics Cảng',
      highlightVi: 'Kho Lạnh 15.000m²',
      titleSuffixVi: 'Hiện Đại',
      titleEn: 'Integrated High-Bay Cold Storage & Port Logistics',
      highlightEn: '15,000m² Cold Hub',
      descVi: 'Tọa lạc tại Cụm Công nghiệp Hải Sơn Đức Hòa Đông (Xã Mỹ Hạnh, Tỉnh Tây Ninh), kết nối trực tiếp đến các cụm cảng quốc tế Cát Lái và Hiệp Phước. Dải nhiệt bảo quản linh hoạt từ -25°C đến +15°C, quản lý tự động WMS.',
      descEn: 'Located at Hai Son Duc Hoa Dong Cluster (Tay Ninh) with rapid direct access to international seaports. Multi-temperature storage from -25°C to +15°C managed with automated WMS.',
      cta1Text: language === 'vi' ? 'Khảo Sát Nhà Máy' : 'Inspect Facility',
      cta1Link: '/about',
      cta2Text: language === 'vi' ? 'Gọi Hotline Ngay' : 'Call Export Hotline',
      cta2Link: `tel:${cmsContent?.hotlineCall || '0963543039'}`,
      image: '/assets/images/facilities/facility_cold_storage_01.webp',
      badgeLabel: language === 'vi' ? '12 cửa xuất container 24/7' : '12 Reefer Docks 24/7',
    },
  ];

  // Auto slide timer
  useEffect(() => {
    if (!isAutoPlay) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isAutoPlay, slides.length]);

  const handlePrev = () => {
    setIsAutoPlay(false);
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setIsAutoPlay(false);
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const slide = slides[currentSlide];

  return (
    <section 
      className="relative w-full bg-slate-900 overflow-hidden py-10 sm:py-14 lg:py-18"
      onMouseEnter={() => setIsAutoPlay(false)}
      onMouseLeave={() => setIsAutoPlay(true)}
    >
      {/* Background ambient light */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-orange-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-sky-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Card Container (Matches Sketch: Big Border Box with Text on Left, Image on Right) */}
        <div className="relative rounded-3xl bg-slate-950/80 border border-slate-800 shadow-2xl p-6 sm:p-10 lg:p-12 overflow-hidden backdrop-blur-md">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Column: Text Content (7 cols on Desktop) */}
            <div className="lg:col-span-7 space-y-6 text-white animate-in fade-in duration-300">
              
              {/* Category Tag (Ô vuông màu cam trên cùng) */}
              <div className="inline-flex items-center gap-2 text-orange-400 font-bold text-xs tracking-wide bg-orange-500/10 px-3.5 py-1.5 rounded-full border border-orange-500/30 w-fit">
                <Snowflake className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                <span className="uppercase tracking-wider">
                  {slide.tag}
                </span>
              </div>

              {/* Headline */}
              <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-black tracking-tight leading-tight text-white">
                {language === 'vi' ? (
                  <>
                    <span>{slide.titleVi}</span>{' '}
                    <span className="bg-gradient-to-r from-orange-400 via-amber-400 to-orange-500 bg-clip-text text-transparent">
                      {slide.highlightVi}
                    </span>{' '}
                    <span>{slide.titleSuffixVi}</span>
                  </>
                ) : (
                  <>
                    <span>{slide.titleEn}</span>{' '}
                    <span className="bg-gradient-to-r from-orange-400 via-amber-400 to-orange-500 bg-clip-text text-transparent">
                      {slide.highlightEn}
                    </span>
                  </>
                )}
              </h1>

              {/* Description */}
              <p className="text-xs sm:text-sm lg:text-[15px] text-slate-300 leading-relaxed max-w-xl font-normal">
                {language === 'vi' ? slide.descVi : slide.descEn}
              </p>

              {/* CTA Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <Link
                  href={slide.cta1Link}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs sm:text-sm shadow-lg shadow-orange-600/30 hover:-translate-y-0.5 active:translate-y-0 transition-all"
                >
                  <span>{slide.cta1Text}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </Link>

                <Link
                  href={slide.cta2Link}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white font-semibold text-xs sm:text-sm border border-slate-700 hover:-translate-y-0.5 active:translate-y-0 transition-all"
                >
                  <span>{slide.cta2Text}</span>
                </Link>
              </div>

            </div>

            {/* Right Column: Hero Image Showcase (5 cols on Desktop) */}
            <div className="lg:col-span-5 relative">
              <div className="relative w-full h-64 sm:h-80 lg:h-96 rounded-2xl overflow-hidden border border-slate-700/80 shadow-2xl group">
                <Image
                  src={slide.image}
                  alt={slide.titleVi}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />

                {/* Floating Image Badge */}
                <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-slate-950/80 backdrop-blur-md border border-white/10 flex items-center justify-between text-xs text-white">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-orange-400 shrink-0" />
                    <span className="font-semibold text-[11px] sm:text-xs truncate">{slide.badgeLabel}</span>
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono">VIETCOLD CHAIN</span>
                </div>
              </div>
            </div>

          </div>

          {/* Bottom Bar: Dots and Navigation Arrow (Matches Sketch: `o o o` and `->`) */}
          <div className="mt-8 pt-6 border-t border-slate-800/80 flex items-center justify-between">
            
            {/* Pagination Dots `o o o` */}
            <div className="flex items-center gap-2.5">
              {slides.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setIsAutoPlay(false);
                    setCurrentSlide(idx);
                  }}
                  className={`transition-all duration-300 rounded-full ${
                    currentSlide === idx
                      ? 'w-8 h-2.5 bg-orange-500'
                      : 'w-2.5 h-2.5 bg-slate-700 hover:bg-slate-500'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            {/* Navigation Arrows `<-` and `->` */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                className="w-9 h-9 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-white flex items-center justify-center border border-slate-700 transition-colors"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                className="w-9 h-9 rounded-xl bg-orange-600 hover:bg-orange-700 text-white flex items-center justify-center shadow-md shadow-orange-600/30 transition-all hover:scale-105 active:scale-95"
                aria-label="Next slide"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
