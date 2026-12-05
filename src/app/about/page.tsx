'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useAppStore } from '@/lib/store';
import { Button } from '@/components/ui/Button';
import {
  Building2,
  ShieldCheck,
  ArrowRight,
  Target,
  FileCheck2,
  PackageCheck,
} from 'lucide-react';

export default function AboutPage() {
  const { language, cmsContent } = useAppStore();
  const isVi = language === 'vi';

  const pageTitle = isVi
    ? cmsContent?.aboutTitleVi || 'Về Chúng Tôi – Vietcold Chain (VCC)'
    : cmsContent?.aboutTitleEn || 'About Vietcold Chain (VCC)';

  const pageSubtitle = isVi
    ? cmsContent?.aboutSubtitleVi ||
      'Đơn vị sản xuất nông sản sấy thăng hoa xuất khẩu và cung cấp hạ tầng chuỗi cung ứng lạnh công nghiệp tại Việt Nam.'
    : cmsContent?.aboutSubtitleEn ||
      'Producer of export-standard freeze-dried agricultural goods and industrial cold chain infrastructure in Vietnam.';

  const coreHeading = isVi
    ? 'Chế Biến Nông Sản Sấy Thăng Hoa & Tự Chủ Hạ Tầng Chuỗi Lạnh'
    : 'Precision Freeze-Drying & Integrated Cold Chain Infrastructure';

  const storyP1 = isVi
    ? cmsContent?.aboutStoryP1Vi ||
      'Vietcold Chain (VCC) ứng dụng công nghệ sấy thăng hoa chân không ở nhiệt độ âm sâu (-40°C) để chế biến các loại nông sản nhiệt đới như sầu riêng Ri6, xoài Cát Chu, thanh long ruột đỏ và chuối Cavendish. Phương pháp sấy thăng hoa giúp bảo tồn nguyên vẹn cấu trúc tế bào, hương vị và các hoạt chất sinh học tự nhiên.'
    : cmsContent?.aboutStoryP1En ||
      'Vietcold Chain (VCC) utilizes low-temperature (-40°C) vacuum freeze-drying to process tropical produce including Ri6 durian, Cat Chu mango, red dragon fruit, and Cavendish bananas, fully preserving natural cellular integrity, nutrients, and aroma.';

  const storyP2 = isVi
    ? cmsContent?.aboutStoryP2Vi ||
      'Với hệ thống kho lạnh công nghiệp quy mô 15.000m² tại Cụm Công nghiệp Hải Sơn Đức Hòa Đông (Xã Mỹ Hạnh, Tỉnh Tây Ninh), chúng tôi duy trì quy trình khép kín: tiếp nhận nguyên liệu, sơ chế phòng sạch Class 100.000, cấp đông sâu, sấy thăng hoa chân không và bảo quản lạnh trước khi bốc dỡ lên container xuất khẩu.'
    : cmsContent?.aboutStoryP2En ||
      'Backed by a 15,000m² industrial cold storage facility at Hai Son Duc Hoa Dong Industrial Cluster (My Hanh Commune, Tay Ninh Province), we manage an uninterrupted cold chain: raw produce intake, Class 100k cleanroom prep, rapid freezing, vacuum freeze-drying, and cold warehousing prior to reefer export dispatch.';

  const locationText = isVi
    ? cmsContent?.aboutLocationVi ||
      'Nhà máy và kho lưu trữ tọa lạc tại Cụm Công nghiệp Hải Sơn Đức Hòa Đông (Xã Mỹ Hạnh, Tỉnh Tây Ninh), kết nối trực tiếp các tuyến vận tải đến Cảng Cát Lái và cụm Cảng Hiệp Phước.'
    : cmsContent?.aboutLocationEn ||
      'Located at Hai Son Duc Hoa Dong Industrial Cluster (My Hanh Commune, Tay Ninh Province), providing direct logistics connectivity to Cat Lai and Hiep Phuoc container ports.';

  // Dữ liệu có cấu trúc (JSON-LD) giúp SEO B2B xuất khẩu & Local Search rõ ràng hơn
  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Vietcold Chain (VCC)',
    description: pageSubtitle,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Hai Son Duc Hoa Dong Industrial Cluster, My Hanh Commune',
      addressRegion: 'Tay Ninh Province',
      addressCountry: 'VN',
    },
    knowsAbout: [
      'Freeze-dried tropical fruit',
      'Vacuum freeze-drying (-40°C)',
      'Industrial cold storage',
      'OEM/ODM agricultural export',
      'HACCP Codex',
      'ISO 22000:2018',
      'FDA compliance',
      'HALAL certification',
    ],
  };

  const highlights = [
    {
      value: '15.000m²',
      label: isVi ? 'Hạ tầng kho lạnh công nghiệp' : 'Industrial cold storage area',
    },
    {
      value: '-40°C',
      label: isVi ? 'Sấy thăng hoa chân không sâu' : 'Deep vacuum freeze-drying',
    },
    {
      value: 'Class 100.000',
      label: isVi ? 'Phòng sạch sơ chế đạt chuẩn' : 'Cleanroom preparation standard',
    },
    {
      value: 'Bulk & OEM',
      label: isVi ? 'Cung ứng sỉ & nhãn riêng xuất khẩu' : 'Bulk cartons & private label',
    },
  ];

  return (
    <main
      className="bg-white min-h-screen pb-20"
      aria-labelledby="about-page-heading"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />

      {/* Banner (ẩn gọn hoặc giữ khi cần; trên desktop bám sát bố cục ảnh tham chiếu) */}
      <header className="relative bg-vcc-slate-900 text-white py-14 lg:py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <Image
            src={cmsContent?.aboutImage || '/assets/images/hero/hero_about_banner.webp'}
            alt={
              isVi
                ? 'Nhà máy sấy thăng hoa và kho lạnh Vietcold Chain (VCC) tại Tây Ninh'
                : 'Vietcold Chain (VCC) freeze-drying plant and cold storage in Tay Ninh'
            }
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="inline-block px-3 py-1 rounded-full bg-vcc-orange-600/30 border border-vcc-orange-500/50 text-vcc-orange-300 text-xs font-semibold tracking-wide">
            {isVi ? 'Hồ sơ Năng lực Doanh nghiệp' : 'Corporate Capability Profile'}
          </span>
          <h1
            id="about-page-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight"
          >
            {pageTitle}
          </h1>
          <p className="text-sm sm:text-base text-vcc-slate-300 max-w-2xl leading-relaxed">
            {pageSubtitle}
          </p>

          {/* Nút hành động kinh doanh nhanh ngay tại hero */}
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <Link href="/contact?inquiry=quotation">
              <Button variant="primary" size="md">
                <span>{isVi ? 'Nhận báo giá sỉ / OEM' : 'Request Bulk / OEM Quote'}</span>
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </Button>
            </Link>
            <Link href="/products">
              <Button
                variant="outline"
                size="md"
                className="border-white/25 text-white hover:bg-white/10"
              >
                <PackageCheck className="w-4 h-4 mr-1.5" />
                <span>{isVi ? 'Danh mục sản phẩm' : 'Product Catalog'}</span>
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 lg:pt-16 space-y-14">
        {/* Core Capabilities + Right Summary Card (khớp bố cục ảnh) */}
        <section
          aria-labelledby="core-competencies-heading"
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
        >
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-bold text-vcc-orange-700 uppercase tracking-widest block">
              {isVi ? 'Năng lực cốt lõi' : 'Core Competencies'}
            </span>
            <h2
              id="core-competencies-heading"
              className="text-2xl sm:text-3xl lg:text-[32px] font-extrabold text-vcc-slate-900 leading-tight"
            >
              {coreHeading}
            </h2>
            <p className="text-sm sm:text-[15px] text-vcc-slate-600 leading-relaxed">
              {storyP1}
            </p>
            <p className="text-sm sm:text-[15px] text-vcc-slate-600 leading-relaxed">
              {storyP2}
            </p>

            {/* Chỉ số năng lực giúp tăng độ tin cậy thương mại */}
            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
              {highlights.map((item) => (
                <div
                  key={item.label}
                  className="p-3.5 rounded-xl bg-vcc-slate-50 border border-vcc-slate-200/80"
                >
                  <dt className="text-[11px] font-medium text-vcc-slate-500 leading-snug">
                    {item.label}
                  </dt>
                  <dd className="text-sm sm:text-base font-extrabold text-vcc-slate-900 mt-1">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <aside
            aria-label={isVi ? 'Thông tin thương mại & tiêu chuẩn' : 'Commercial & compliance overview'}
            className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-vcc-slate-50 border border-vcc-slate-200 space-y-6"
          >
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center text-vcc-orange-600 shrink-0">
                <Target className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-vcc-slate-900">
                  {isVi ? 'Thị Trường & Kênh Phân Phối' : 'Market & Commercial Channels'}
                </h3>
                <p className="text-xs text-vcc-slate-600 leading-relaxed">
                  {isVi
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
                  {isVi ? 'Tiêu Chuẩn Kiểm Định Chất Lượng' : 'Quality Standards & Compliance'}
                </h3>
                <p className="text-xs text-vcc-slate-600 leading-relaxed">
                  {isVi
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
                  {isVi ? 'Vị Trí & Kết Nối Logistics' : 'Strategic Location & Logistics'}
                </h3>
                <p className="text-xs text-vcc-slate-600 leading-relaxed">
                  {locationText}
                </p>
              </div>
            </div>

            <div className="pt-2 border-t border-vcc-slate-200/80 flex items-center justify-between gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 text-vcc-slate-600 font-medium">
                <FileCheck2 className="w-4 h-4 text-vcc-orange-600 shrink-0" />
                {isVi ? 'Hỗ trợ hồ sơ xuất khẩu & COA theo lô' : 'Batch COA & export documentation'}
              </span>
              <Link
                href="/contact?inquiry=sample"
                className="font-semibold text-vcc-orange-700 hover:text-vcc-orange-800 whitespace-nowrap"
              >
                {isVi ? 'Yêu cầu mẫu →' : 'Request sample →'}
              </Link>
            </div>
          </aside>
        </section>

        {/* Factory Visit CTA (khớp dải ngang tối màu ở ảnh) */}
        <section
          aria-labelledby="factory-visit-heading"
          className="p-8 sm:p-10 lg:px-12 rounded-2xl bg-vcc-slate-900 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        >
          <div className="space-y-2 max-w-2xl">
            <h2
              id="factory-visit-heading"
              className="text-xl sm:text-2xl font-bold"
            >
              {isVi ? 'Khảo Sát Thực Tế Nhà Máy & Kho Lạnh' : 'Factory & Cold Storage Visit'}
            </h2>
            <p className="text-xs sm:text-sm text-vcc-slate-400 leading-relaxed">
              {isVi
                ? 'Chúng tôi tiếp đón các đại diện thu mua và đối tác thương mại đến khảo sát buồng sấy chân không, phòng sạch sơ chế và kho bảo quản lạnh.'
                : 'We welcome commercial buyers and procurement auditors to inspect our cleanrooms, vacuum freeze-drying lines, and cold storage facilities.'}
            </p>
          </div>
          <Link href="/contact?inquiry=factory-visit" className="shrink-0">
            <Button variant=  "primary" size="lg">
              <span>{isVi ? 'Đặt lịch khảo sát' : 'Schedule a Visit'}</span>
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </Button>
          </Link>
        </section>
      </div>
    </main>
  );
}