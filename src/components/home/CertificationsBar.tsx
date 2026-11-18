'use client';

import React from 'react';
import Image from 'next/image';
import { useAppStore } from '@/lib/store';
import { ShieldCheck, Award, FileCheck2, Globe2, CheckCircle2 } from 'lucide-react';

export function CertificationsBar() {
  const { language, cmsContent } = useAppStore();

  const certs = [
    {
      id: 'fda',
      name: 'FDA',
      sub: language === 'vi' ? 'Tiêu chuẩn Thực phẩm Hoa Kỳ' : 'U.S. Food & Drug Admin',
      code: 'Reg No: 18923481029',
      logo: '/assets/images/certifications/cert_fda.webp',
      scope: language === 'vi' ? 'Xuất khẩu thị trường Hoa Kỳ' : 'U.S. Market Compliance',
      color: 'border-blue-200 bg-blue-50/50 text-blue-900',
    },
    {
      id: 'haccp',
      name: 'HACCP',
      sub: language === 'vi' ? 'Kiểm soát Mối nguy Quốc tế' : 'Hazard Analysis & Critical Control',
      code: 'Codex Alimentarius',
      logo: '/assets/images/certifications/cert_haccp.webp',
      scope: language === 'vi' ? 'Quản lý an toàn thực phẩm' : 'Food Safety System',
      color: 'border-emerald-200 bg-emerald-50/50 text-emerald-900',
    },
    {
      id: 'ctgcc',
      name: 'CTGCC / GACC',
      sub: language === 'vi' ? 'Mã Xuất Khẩu Chính Ngạch TQ' : 'China Customs Export Registered',
      code: 'GACC Code Approved',
      logo: null, // Stylized badge
      scope: language === 'vi' ? 'Sầu riêng & Nông sản sang Trung Quốc' : 'China Official Phytosanitary Clearance',
      color: 'border-red-200 bg-red-50/50 text-red-900',
    },
    {
      id: 'iso',
      name: 'ISO 22000:2018',
      sub: language === 'vi' ? 'Hệ Thống Quản Lý Toàn Cầu' : 'Food Safety Management System',
      code: 'Certified & Audited',
      logo: '/assets/images/certifications/cert_iso_22000.webp',
      scope: language === 'vi' ? 'Tiêu chuẩn châu Âu & Nhật Bản' : 'EU & Global Standard',
      color: 'border-sky-200 bg-sky-50/50 text-sky-900',
    },
    {
      id: 'halal',
      name: 'HALAL',
      sub: language === 'vi' ? 'Chứng Nhận Thị Trường Hồi Giáo' : 'Islamic Export Compliance',
      code: 'JAKIM / GCC Standards',
      logo: '/assets/images/certifications/cert_halal.webp',
      scope: language === 'vi' ? 'Xuất khẩu Trung Đông & Đông Nam Á' : 'Middle East & Global Halal Markets',
      color: 'border-amber-200 bg-amber-50/50 text-amber-900',
    },
  ];

  return (
    <section className="py-12 sm:py-16 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top heading / trust intro */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>
              {language === 'vi' 
                ? 'Hệ Thống Tiêu Chuẩn & Chứng Nhận Quốc Tế' 
                : 'International Export Accreditations'}
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            {cmsContent?.certTitle || 'FDA • HACCP • CTGCC • ISO • HALAL'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            {language === 'vi'
              ? (cmsContent?.certDescVi || 'Tất cả nông sản cấp đông IQF và sản phẩm sấy thăng hoa của Vietcold Chain đáp ứng đầy đủ hồ sơ kiểm nghiệm COA, mã số vùng trồng và chứng nhận xuất khẩu toàn cầu.')
              : (cmsContent?.certDescEn || 'All IQF frozen produce and vacuum freeze-dried goods comply with rigorous international COA testing, plantation origin codes, and customs approvals.')}
          </p>
        </div>

        {/* Badges Grid (Matches Sketch: FDA • HACCP • CTGCC • ISO) */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {certs.map((c) => (
            <div
              key={c.id}
              className={`rounded-2xl p-5 border ${c.color} flex flex-col items-center text-center justify-between shadow-xs hover:shadow-md transition-all duration-200 hover:-translate-y-1 bg-white`}
            >
              {/* Logo / Badge Icon */}
              <div className="w-16 h-16 relative flex items-center justify-center mb-3">
                {c.logo ? (
                  <Image
                    src={c.logo}
                    alt={c.name}
                    width={56}
                    height={56}
                    className="object-contain max-h-14 w-auto drop-shadow-xs"
                  />
                ) : (
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-red-500 to-rose-700 text-white flex flex-col items-center justify-center font-black shadow-sm">
                    <span className="text-[13px] leading-none">CTG</span>
                    <span className="text-[10px] leading-none mt-0.5">CC</span>
                  </div>
                )}
              </div>

              {/* Title & Info */}
              <div className="space-y-1">
                <span className="text-base font-black text-slate-900 block tracking-tight">
                  {c.name}
                </span>
                <span className="text-[11px] font-semibold text-slate-600 block line-clamp-1">
                  {c.sub}
                </span>
                <span className="inline-block px-2 py-0.5 rounded bg-slate-100 text-[10px] font-mono font-medium text-slate-500">
                  {c.code}
                </span>
              </div>

              {/* Scope badge */}
              <div className="mt-3 pt-3 border-t border-slate-100 w-full flex items-center justify-center gap-1 text-[11px] text-emerald-700 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                <span className="text-[10px] leading-tight line-clamp-1">{c.scope}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
