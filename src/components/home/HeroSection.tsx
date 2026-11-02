'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useAppStore } from '@/lib/store';
import { DICTIONARY } from '@/lib/i18n';
import { 
  ArrowRight, 
  Sparkles, 
  ChevronLeft, 
  ChevronRight, 
  Building2,
  Plus
} from 'lucide-react';

// Swiper and Modules
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Navigation } from 'swiper/modules';

// Swiper CSS styles
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/navigation';

export function HeroSection() {
  const { language, addToCart } = useAppStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // 11 scenes showcasing facilities and products
  const scenes = [
    {
      id: 'scene-0',
      title: { vi: 'Kho lạnh công nghiệp 15.000m²', en: '15,000m² industrial cold storage' },
      subtitle: { vi: 'Dải nhiệt -25°C đến +15°C, quản lý tự động WMS', en: 'Temp -25°C to +15°C, automated WMS' },
      img: '/assets/images/facilities/facility_cold_storage_01.webp',
      badge: language === 'vi' ? 'Kho lạnh' : 'Cold storage',
      link: '/infrastructure',
      productId: 'cold-storage-facility',
      isAgri: false,
    },
    {
      id: 'scene-1',
      title: { vi: '12 cửa xuất container lạnh khép kín', en: '12 sealed reefer docks' },
      subtitle: { vi: 'Đệm bạt bơm hơi kín khí, sàn nâng thủy lực', en: 'Inflatable dock seals & hydraulic levelers' },
      img: '/assets/images/facilities/facility_loading_dock_01.webp',
      badge: language === 'vi' ? 'Hạ tầng' : 'Dock bay',
      link: '/infrastructure',
      productId: 'cold-storage-facility',
      isAgri: false,
    },
    {
      id: 'scene-2',
      title: { vi: 'Hệ thống giá kệ pallet tiêu chuẩn', en: '20,000 pallet heavy racking' },
      subtitle: { vi: 'Sức chứa 20.000 vị trí pallet, chuẩn ISO', en: 'High-bay selective & drive-in system' },
      img: '/assets/images/facilities/facility_cold_storage_02.webp',
      badge: language === 'vi' ? 'Hạ tầng' : 'Racking',
      link: '/infrastructure',
      productId: 'cold-storage-facility',
      isAgri: false,
    },
    {
      id: 'scene-3',
      title: { vi: 'Phòng sạch sơ chế chuẩn HACCP', en: 'HACCP cleanroom slicing' },
      subtitle: { vi: 'Môi trường áp dương Class 100.000 kiểm soát vi sinh', en: 'Class 100k positive pressure cleanroom' },
      img: '/assets/images/facilities/facility_cleanroom_01.webp',
      badge: language === 'vi' ? 'Sơ chế' : 'Prep room',
      link: '/infrastructure',
      productId: 'cold-storage-facility',
      isAgri: false,
    },
    {
      id: 'scene-4',
      title: { vi: 'Kết nối logistics cảng quốc tế', en: 'Seaport cold logistics hub' },
      subtitle: { vi: 'Kết nối trực tiếp Cảng Hiệp Phước và Cát Lái', en: 'Adjacent to international container terminals' },
      img: '/assets/images/hero/hero_home_desktop.webp',
      badge: language === 'vi' ? 'Logistics' : 'Logistics',
      link: '/infrastructure',
      productId: 'cold-storage-facility',
      isAgri: false,
    },
    {
      id: 'scene-5',
      title: { vi: 'Dây chuyền sấy thăng hoa chân không', en: 'Industrial vacuum freeze dryers' },
      subtitle: { vi: 'Buồng âm sâu 20 Pa, công nghệ thăng hoa chuẩn FDA', en: 'Deep cryogenic 20 Pa sublimation chambers' },
      img: '/assets/images/hero/hero_about_banner.webp',
      badge: language === 'vi' ? 'Công nghệ' : 'Technology',
      link: '/about',
      productId: 'durian-fd',
      isAgri: false,
    },
    {
      id: 'scene-6',
      title: { vi: 'Sầu riêng Ri6 sấy thăng hoa', en: 'Freeze-dried Ri6 durian' },
      subtitle: { vi: 'Độ ẩm < 4.5%, nguyên múi giòn xốp, không chiên dầu', en: 'Moisture < 4.5%, 100% pure crispy chunks' },
      img: '/assets/images/products/product_durian_pic1.webp',
      badge: language === 'vi' ? 'Nông sản' : 'Agri food',
      link: '/products/durian-fd',
      productId: 'durian-fd',
      isAgri: true,
    },
    {
      id: 'scene-7',
      title: { vi: 'Xoài Cát Chu sấy cắt lát', en: 'Freeze-dried mango slices' },
      subtitle: { vi: 'Lát cắt 7mm đồng nhất, độ ẩm < 5.0%, giàu Vitamin C', en: 'Uniform 7mm crispy slices, zero additives' },
      img: '/assets/images/products/product_mango_pic1.webp',
      badge: language === 'vi' ? 'Nông sản' : 'Agri food',
      link: '/products/mango-fd',
      productId: 'mango-fd',
      isAgri: true,
    },
    {
      id: 'scene-8',
      title: { vi: 'Thanh long đỏ sấy cắt lát', en: 'Freeze-dried red dragonfruit' },
      subtitle: { vi: 'Giữ sắc tố Betacyanin tự nhiên và hạt giòn, độ ẩm < 4.8%', en: 'Preserves Betacyanin pigments & natural crunch' },
      img: '/assets/images/products/product_dragonfruit_pic1.webp',
      badge: language === 'vi' ? 'Nông sản' : 'Agri food',
      link: '/products/dragonfruit-fd',
      productId: 'dragonfruit-fd',
      isAgri: true,
    },
    {
      id: 'scene-9',
      title: { vi: 'Viên sữa chua sấy probiotics', en: 'Probiotic yogurt cubes' },
      subtitle: { vi: 'Bảo tồn trên 1 tỷ CFU lợi khuẩn sống trong mỗi 100g', en: '> 1 Billion Active CFU per 100g serving' },
      img: '/assets/images/products/product_yogurt_cube_pic1.webp',
      badge: language === 'vi' ? 'Chế biến sâu' : 'Deep processed',
      link: '/products/yogurt-cube-fd',
      productId: 'yogurt-cube-fd',
      isAgri: true,
    },
    {
      id: 'scene-10',
      title: { vi: 'Chuối Cavendish sấy cắt lát', en: 'Freeze-dried banana crisps' },
      subtitle: { vi: 'Không chiên dầu, độ ẩm < 4.0%, giàu Kali tự nhiên', en: 'Non-fried, moisture < 4.0%, natural energy' },
      img: '/assets/images/products/product_banana_pic1.webp',
      badge: language === 'vi' ? 'Nông sản' : 'Agri food',
      link: '/products/banana-fd',
      productId: 'banana-fd',
      isAgri: true,
    },
  ];

  return (
    <section id="hero-showcase-section" className="relative pt-10 pb-16 lg:pt-14 lg:pb-20 overflow-hidden bg-slate-50 border-b border-slate-200/60 text-slate-900">
      
      {/* 1. LUMINOUS AMBIENT BACKDROP (SEAMLESS FLOW FROM TOP WHITE BANNER) */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-slate-50/80 to-slate-50" />
        
        {/* Soft warm luminous glow spots for depth and showroom feel */}
        <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-orange-500/5 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[250px] bg-amber-400/5 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* SINGLE-LINE STYLIZED HEADLINE */}
        <div className="text-center max-w-5xl mx-auto mb-5 sm:mb-7 pt-2 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{language === 'vi' ? 'NĂNG LỰC SẢN XUẤT & DANH MỤC HẠ TẦNG' : 'FACILITIES & PRODUCT PORTFOLIO'}</span>
          </div>
          <h2 className="font-display font-bold tracking-tight text-slate-900 text-3xl sm:text-4xl md:text-5xl lg:text-[44px] xl:text-[48px] leading-tight">
            {language === 'vi' ? (
              <>
                <span className="text-orange-600 italic">Nông sản sấy thăng hoa</span> &amp; Chuỗi lạnh khép kín
              </>
            ) : (
              <>
                <span className="text-orange-600 italic">Freeze-dried produce</span> &amp; Integrated cold chain
              </>
            )}
          </h2>
        </div>

        {/* 2. COVERFLOW CAROUSEL */}
        <div className="relative w-full overflow-hidden my-3 sm:my-6 py-2">
          
          {/* Left Arrow Button */}
          <button
            id="hero-coverflow-prev"
            type="button"
            className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-white/95 backdrop-blur-md border border-slate-200 text-slate-800 shadow-lg flex items-center justify-center hover:bg-orange-600 hover:text-white hover:border-orange-500 hover:scale-105 active:scale-95 transition-all opacity-95 hover:opacity-100 cursor-pointer"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Right Arrow Button */}
          <button
            id="hero-coverflow-next"
            type="button"
            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-white/95 backdrop-blur-md border border-slate-200 text-slate-800 shadow-lg flex items-center justify-center hover:bg-orange-600 hover:text-white hover:border-orange-500 hover:scale-105 active:scale-95 transition-all opacity-95 hover:opacity-100 cursor-pointer"
            aria-label="Next slide"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Swiper Coverflow Component */}
          {mounted && (
            <Swiper
              effect={'coverflow'}
              grabCursor={true}
              centeredSlides={true}
              slidesPerView={'auto'}
              initialSlide={5}
              slideToClickedSlide={true}
              speed={500}
              coverflowEffect={{
                rotate: 0,
                stretch: 0,
                depth: 90,
                modifier: 1,
                slideShadows: false,
              }}
              navigation={{
                prevEl: '#hero-coverflow-prev',
                nextEl: '#hero-coverflow-next',
              }}
              modules={[EffectCoverflow, Navigation]}
              className="w-full !overflow-visible py-6 px-4"
            >
              {scenes.map((scene) => (
                <SwiperSlide
                  key={scene.id}
                  className="!w-[290px] sm:!w-[340px] md:!w-[380px] !h-[330px] sm:!h-[360px] md:!h-[380px] select-none"
                >
                  {({ isActive }) => (
                    <div
                      className={`relative w-full h-full rounded-3xl overflow-hidden transition-[transform,opacity,box-shadow] duration-400 ease-out flex flex-col justify-end ${
                        isActive
                          ? 'scale-100 sm:scale-105 opacity-100 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.7)] z-30 cursor-default ring-1 ring-white/40'
                          : 'scale-[0.85] opacity-65 hover:opacity-90 shadow-xl shadow-black/40 z-10 cursor-pointer'
                      } bg-slate-900/80 backdrop-blur-md`}
                    >
                      {/* Photographic Image */}
                      <Image
                        src={scene.img}
                        alt={scene.title[language]}
                        fill
                        priority={isActive}
                        sizes="(max-width: 640px) 280px, 360px"
                        className="object-cover transition-transform duration-700 ease-out"
                      />

                      {/* Cinematic depth scrim */}
                      <div
                        className={`absolute inset-0 bg-gradient-to-t transition-opacity duration-300 ${
                          isActive
                            ? 'from-slate-950/95 via-slate-950/40 to-transparent opacity-95'
                            : 'from-slate-950/85 via-slate-950/25 to-transparent opacity-85'
                        }`}
                      />

                      {/* Top Category Badge */}
                      <div className="absolute top-4 left-4 z-20">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold tracking-wide backdrop-blur-md transition-all duration-300 ${
                            isActive
                              ? 'bg-vcc-orange-600 text-white shadow-md'
                              : 'bg-black/55 text-white/95 border border-white/25'
                          }`}
                        >
                          {scene.badge}
                        </span>
                      </div>

                      {/* Card Content (Title, Description, CTA) */}
                      <div className="relative z-20 p-5 sm:p-6 space-y-2 text-white">
                        
                        {/* Title - clean sentence capitalization */}
                        <h3
                          className={`font-semibold leading-snug drop-shadow-md transition-all duration-300 ${
                            isActive
                              ? 'text-base sm:text-lg text-white font-display'
                              : 'text-xs sm:text-sm text-white/95 line-clamp-1'
                          }`}
                        >
                          {scene.title[language]}
                        </h3>

                        {/* Description with fixed min-height to prevent jumping */}
                        <p
                          className={`text-xs text-slate-200 leading-relaxed min-h-[2.5rem] transition-all duration-300 ${
                            isActive ? 'line-clamp-2' : 'line-clamp-1 opacity-80'
                          }`}
                        >
                          {scene.subtitle[language]}
                        </p>

                        {/* Action Buttons & Hint in a persistent height container to eliminate layout shift */}
                        <div className="relative pt-2 h-11 flex items-center">
                          {/* Active state buttons */}
                          <div
                            className={`w-full flex items-center gap-2 transition-all duration-300 ease-out ${
                              isActive
                                ? 'opacity-100 translate-y-0 pointer-events-auto'
                                : 'opacity-0 translate-y-2 pointer-events-none absolute inset-x-0'
                            }`}
                          >
                            <Link
                              href={scene.link}
                              className="flex-1 h-9 rounded-xl bg-vcc-orange-600 hover:bg-vcc-orange-500 text-white text-xs font-semibold flex items-center justify-center gap-1.5 shadow-lg shadow-orange-600/30 active:scale-95 transition-all"
                            >
                              <span>{language === 'vi' ? 'Xem chi tiết' : 'View specs'}</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>

                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                addToCart({
                                  productId: scene.productId,
                                  quantity: scene.isAgri ? 100 : 20,
                                  packaging: 'bulk',
                                  unit: scene.isAgri ? 'kg' : 'pallet',
                                });
                              }}
                              className="h-9 px-3 rounded-xl bg-white/20 hover:bg-white/30 backdrop-blur-md text-white text-xs font-semibold flex items-center gap-1 shadow-sm active:scale-95 transition-all border border-white/30"
                              title={language === 'vi' ? 'Thêm vào RFQ' : 'Add to RFQ'}
                            >
                              <Plus className="w-3.5 h-3.5" />
                              <span className="hidden sm:inline">RFQ</span>
                            </button>
                          </div>

                          {/* Inactive state hint */}
                          <div
                            className={`transition-all duration-300 ease-out ${
                              !isActive
                                ? 'opacity-100 translate-y-0'
                                : 'opacity-0 -translate-y-2 pointer-events-none absolute inset-x-0'
                            } text-[11px] text-orange-300 font-medium flex items-center gap-1`}
                          >
                            <span>{language === 'vi' ? 'Nhấn để xem' : 'Click to center'}</span>
                            <ArrowRight className="w-3 h-3" />
                          </div>
                        </div>

                      </div>

                    </div>
                  )}
                </SwiperSlide>
              ))}
            </Swiper>
          )}

        </div>

        {/* 3. BOTTOM TRUST & COMPLIANCE BADGES STRIP */}
        <div className="mt-8 sm:mt-12 pt-6 border-t border-slate-200">
          <p className="text-center text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-6">
            {language === 'vi' 
              ? 'Tiêu chuẩn an toàn thực phẩm xuất khẩu & Giám sát IoT 24/7' 
              : 'Export Food Safety Compliance & 24/7 Automated IoT Monitoring'}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 md:gap-16">
            
            {/* FDA Certification Badge */}
            <div className="flex items-center gap-2.5 opacity-90 hover:opacity-100 transition-all">
              <div className="relative w-8 h-8 shrink-0 bg-white rounded-full p-1 border border-slate-200 shadow-xs">
                <Image 
                  src="/assets/images/certifications/cert_fda.webp" 
                  alt="FDA Food Facility" 
                  fill 
                  className="object-contain" 
                />
              </div>
              <div className="text-left">
                <div className="text-[11.5px] font-bold text-slate-900 leading-none">FDA REGISTERED</div>
                <div className="text-[9.5px] text-slate-500">No. 17823948210</div>
              </div>
            </div>

            {/* HACCP Codex Badge */}
            <div className="flex items-center gap-2.5 opacity-90 hover:opacity-100 transition-all">
              <div className="relative w-8 h-8 shrink-0 bg-white rounded-full p-1 border border-slate-200 shadow-xs">
                <Image 
                  src="/assets/images/certifications/cert_haccp.webp" 
                  alt="HACCP Codex Alimentarius" 
                  fill 
                  className="object-contain" 
                />
              </div>
              <div className="text-left">
                <div className="text-[11.5px] font-bold text-slate-900 leading-none">HACCP CODEX</div>
                <div className="text-[9.5px] text-slate-500">Alimentarius Standard</div>
              </div>
            </div>

            {/* ISO 22000 Badge */}
            <div className="flex items-center gap-2.5 opacity-90 hover:opacity-100 transition-all">
              <div className="relative w-8 h-8 shrink-0 bg-white rounded-full p-1 border border-slate-200 shadow-xs">
                <Image 
                  src="/assets/images/certifications/cert_iso_22000.webp" 
                  alt="ISO 22000:2018" 
                  fill 
                  className="object-contain" 
                />
              </div>
              <div className="text-left">
                <div className="text-[11.5px] font-bold text-slate-900 leading-none">ISO 22000:2018</div>
                <div className="text-[9.5px] text-slate-500">Food Safety Mgmt</div>
              </div>
            </div>

            {/* HALAL Certified Badge */}
            <div className="flex items-center gap-2.5 opacity-90 hover:opacity-100 transition-all">
              <div className="relative w-8 h-8 shrink-0 bg-white rounded-full p-1 border border-slate-200 shadow-xs">
                <Image 
                  src="/assets/images/certifications/cert_halal.webp" 
                  alt="Global HALAL Certified" 
                  fill 
                  className="object-contain" 
                />
              </div>
              <div className="text-left">
                <div className="text-[11.5px] font-bold text-slate-900 leading-none">GLOBAL HALAL</div>
                <div className="text-[9.5px] text-slate-500">GCC &amp; JAKIM Compliant</div>
              </div>
            </div>

            {/* Industrial Hub Location */}
            <div className="flex items-center gap-2.5 opacity-90 hover:opacity-100 transition-all">
              <div className="w-8 h-8 rounded-full bg-orange-50 border border-orange-200 flex items-center justify-center shrink-0 text-orange-600 shadow-xs">
                <Building2 className="w-4 h-4" />
              </div>
              <div className="text-left">
                <div className="text-[11.5px] font-bold text-slate-900 leading-none">KCN HIỆP PHƯỚC</div>
                <div className="text-[9.5px] text-slate-500">TP. Hồ Chí Minh</div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}