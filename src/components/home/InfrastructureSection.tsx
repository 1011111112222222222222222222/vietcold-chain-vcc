'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useAppStore } from '@/lib/store';
import { DICTIONARY } from '@/lib/i18n';
import { 
  Warehouse, 
  Sparkles, 
  Cpu, 
  Truck, 
  ArrowRight, 
  CheckCircle2 
} from 'lucide-react';

export function InfrastructureSection() {
  const { language } = useAppStore();
  const t = DICTIONARY[language].infrastructureSection;

  const facilities = [
    {
      title: t.point1_title,
      desc: t.point1_desc,
      img: '/assets/images/facilities/facility_cold_storage_01.webp',
      icon: Warehouse,
      tag: '-25°C to +15°C',
    },
    {
      title: t.point2_title,
      desc: t.point2_desc,
      img: '/assets/images/facilities/facility_cleanroom_01.webp',
      icon: Sparkles,
      tag: 'Class 100,000',
    },
    {
      title: t.point3_title,
      desc: t.point3_desc,
      img: '/assets/images/facilities/facility_cold_storage_02.webp',
      icon: Cpu,
      tag: 'Vacuum 20 Pa',
    },
    {
      title: t.point4_title,
      desc: t.point4_desc,
      img: '/assets/images/facilities/facility_loading_dock_01.webp',
      icon: Truck,
      tag: 'Sealed Reefer Docks',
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

        {/* Facilities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {facilities.map((fac, idx) => {
            const Icon = fac.icon;
            return (
              <div 
                key={idx}
                className="group rounded-2xl border border-slate-200/80 bg-white hover:border-orange-400 hover:shadow-xl hover:shadow-orange-500/10 transition-all duration-300 flex flex-col overflow-hidden shadow-sm"
              >
                {/* 1. Image Field (aspect 16/10) */}
                <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
                  <Image
                    src={fac.img}
                    alt={fac.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-md bg-slate-900/80 backdrop-blur-xs text-[10px] font-mono font-bold text-white shadow-xs">
                    {fac.tag}
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-orange-50 border border-orange-200 flex items-center justify-center text-orange-600 shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold text-slate-900 group-hover:text-orange-600 transition-colors line-clamp-1">
                        {fac.title}
                      </h3>
                    </div>
                    
                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                      {fac.desc}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-100 flex items-center gap-1.5 text-[11px] font-semibold text-emerald-600">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>Tiêu chuẩn ISO &amp; HACCP</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA to Full Infrastructure */}
        <div className="text-center mt-12">
          <Link href="/infrastructure" className="inline-block">
            <button
              type="button"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white hover:bg-orange-50 border border-slate-200 hover:border-orange-300 text-slate-800 hover:text-orange-600 font-semibold text-sm shadow-sm transition-all group"
            >
              <span>{language === 'vi' ? 'Xem chi tiết thông số kho lạnh & phòng sạch' : 'Explore Full Cold Chain Specifications'}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>
        </div>

      </div>
    </section>
  );
}
