'use client';

import React from 'react';
import Image from 'next/image';
import { useAppStore } from '@/lib/store';
import { DICTIONARY } from '@/lib/i18n';
import { CheckCircle2 } from 'lucide-react';

export function CertificationsSection() {
  const { language } = useAppStore();
  const t = DICTIONARY[language].certsSection;

  const certs = [
    {
      name: 'FDA Registration',
      code: 'FDA Reg No: 18492019482',
      img: '/assets/images/certifications/cert_fda.webp',
      scope: language === 'vi' ? 'Tiêu chuẩn xuất khẩu vào thị trường Hoa Kỳ' : 'U.S. Food Facility Registration',
    },
    {
      name: 'HACCP Codex Alimentarius',
      code: 'Cert No: HACCP-VN-2024-88',
      img: '/assets/images/certifications/cert_haccp.webp',
      scope: language === 'vi' ? 'Kiểm soát điểm tới hạn vi sinh và an toàn thực phẩm' : 'Critical Control Points Hazard Analysis',
    },
    {
      name: 'ISO 22000:2018',
      code: 'Cert No: ISO-FSMS-2023-41',
      img: '/assets/images/certifications/cert_iso_22000.webp',
      scope: language === 'vi' ? 'Hệ thống quản lý an toàn thực phẩm toàn chuỗi' : 'Food Safety Management Systems Standard',
    },
    {
      name: 'HALAL Certification',
      code: 'Cert No: HALAL-JAKIM-9921',
      img: '/assets/images/certifications/cert_halal.webp',
      scope: language === 'vi' ? 'Đủ điều kiện xuất khẩu sang Trung Đông & khối Hồi giáo' : 'Middle East & Global Islamic Market Compliance',
    },
  ];

  return (
    <section className="bg-white py-16 lg:py-24 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="text-xs font-bold text-orange-600 uppercase tracking-widest block">
            {t.tag}
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight">
            {t.title}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed mx-auto line-length-b2b">
            {t.description}
          </p>
        </div>

        {/* 4 Certification Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certs.map((cert, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-slate-200/80 p-6 text-center shadow-sm hover:shadow-xl hover:border-orange-300 transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                {/* Certification Logo Seal */}
                <div className="relative w-20 h-20 mx-auto rounded-full bg-slate-50 border border-slate-100 p-2 flex items-center justify-center shadow-xs">
                  <Image
                    src={cert.img}
                    alt={cert.name}
                    width={64}
                    height={64}
                    className="object-contain"
                  />
                </div>

                <div className="space-y-1">
                  <h3 className="text-sm sm:text-base font-bold text-slate-900">
                    {cert.name}
                  </h3>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-600 inline-block border border-slate-200">
                    {cert.code}
                  </span>
                </div>

                <p className="text-xs text-slate-500 leading-relaxed">
                  {cert.scope}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-center gap-1.5 text-xs font-semibold text-emerald-600">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{language === 'vi' ? 'Hiệu lực kiểm định 2026' : 'Audited & Valid 2026'}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
