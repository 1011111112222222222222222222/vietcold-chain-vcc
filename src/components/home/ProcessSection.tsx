'use client';

import React from 'react';
import { useAppStore } from '@/lib/store';
import { DICTIONARY } from '@/lib/i18n';
import { ClipboardList, MessageSquareText, FileCheck2, Ship } from 'lucide-react';

export function ProcessSection() {
  const { language } = useAppStore();
  const t = DICTIONARY[language].processSection;

  const steps = [
    {
      num: '01',
      title: t.step1_title,
      desc: t.step1_desc,
      icon: ClipboardList,
      tag: language === 'vi' ? 'Tiếp nhận RFQ' : 'Inquiry Intake',
    },
    {
      num: '02',
      title: t.step2_title,
      desc: t.step2_desc,
      icon: MessageSquareText,
      tag: language === 'vi' ? 'Phản hồi 24-48h' : '24-48h Response',
    },
    {
      num: '03',
      title: t.step3_title,
      desc: t.step3_desc,
      icon: FileCheck2,
      tag: language === 'vi' ? 'Hợp đồng & OEM' : 'Contract & OEM',
    },
    {
      num: '04',
      title: t.step4_title,
      desc: t.step4_desc,
      icon: Ship,
      tag: language === 'vi' ? 'Giao nhận container' : 'Reefer Dispatch',
    },
  ];

  return (
    <section className="bg-slate-50 py-16 lg:py-24 border-b border-slate-200/60">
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

        {/* 4 Process Step Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className="group bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-7 shadow-sm hover:shadow-xl hover:border-orange-300 transition-all flex flex-col justify-between space-y-5"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-xl bg-orange-50 border border-orange-200 text-orange-600 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-2xl font-black text-orange-500">
                      {step.num}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-orange-600 transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono font-bold text-slate-400 uppercase tracking-wider">
                  <span>{step.tag}</span>
                  <span className="text-orange-500 group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
