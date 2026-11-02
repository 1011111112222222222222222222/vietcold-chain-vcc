'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useAppStore } from '@/lib/store';
import { DICTIONARY } from '@/lib/i18n';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  ShieldCheck, 
  ArrowRight,
  ExternalLink
} from 'lucide-react';

export function Footer() {
  const { language } = useAppStore();
  const t = DICTIONARY[language].footer;

  return (
    <footer className="bg-vcc-slate-900 text-vcc-slate-300 border-t border-vcc-slate-800">
      
      {/* 1. SLIM & MINIMALIST DIRECT CONTACT STRIP */}
      <div className="w-full border-b border-vcc-slate-800">
        <div className="grid grid-cols-1 md:grid-cols-3 text-xs sm:text-sm">
          
          {/* Box 1: Teal Email Box */}
          <a
            href="mailto:hello@vietcoldchain.vn"
            className="group bg-[#3d606b] hover:bg-[#34535d] text-white py-3.5 px-4 flex items-center justify-center gap-2.5 transition-colors border-b md:border-b-0 md:border-r border-white/10"
          >
            <svg className="w-4 h-4 shrink-0 text-white group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m22 2-7 20-4-9-9-4Z"/>
              <path d="M22 2 11 13"/>
            </svg>
            <span className="font-medium group-hover:underline underline-offset-2 truncate">
              hello@vietcoldchain.vn
            </span>
          </a>

          {/* Box 2: Orange Hotline Box */}
          <a
            href="tel:0968508816"
            className="group bg-[#e28225] hover:bg-[#cf741e] text-white py-3.5 px-4 flex items-center justify-center gap-2.5 transition-colors border-b md:border-b-0 md:border-r border-white/10"
          >
            <svg className="w-4 h-4 shrink-0 text-white group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect width="14" height="20" x="5" y="2" rx="2" ry="2"/>
              <path d="M12 18h.01"/>
              <path d="M16 4a4 4 0 0 1 4 4" />
              <path d="M18 2a7 7 0 0 1 7 7" />
            </svg>
            <span className="font-bold tracking-wide group-hover:underline underline-offset-2">
              0968.508.816
            </span>
          </a>

          {/* Box 3: Dark Slate Address Box */}
          <a
            href="https://maps.google.com/?q=Lô+K1-K2-K3+Đường+số+10+Cụm+Công+nghiệp+Hải+Sơn,+Đức+Hòa,+Long+An"
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-slate-800 hover:bg-slate-700 text-slate-200 py-3.5 px-4 flex items-center justify-center gap-2.5 transition-colors"
          >
            <svg className="w-4 h-4 shrink-0 text-orange-400 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span className="font-medium group-hover:underline underline-offset-2 truncate">
              Cụm CN Hải Sơn, Đức Hòa, Long An
            </span>
          </a>

        </div>

        {/* 2. COMPACT EMBEDDED GOOGLE MAP */}
        <div className="relative w-full h-48 sm:h-56 bg-slate-950 overflow-hidden">
          <iframe
            title="Bản đồ vị trí Nhà máy Vietcold Chain - Cụm CN Hải Sơn"
            src="https://maps.google.com/maps?q=C%E1%BB%A5m%20C%C3%B4ng%20nghi%E1%BB%87p%20H%E1%BA%A3i%20S%C6%A1n%2C%20%C4%90%E1%BB%A9c%20H%C3%B2a%2C%20Long%20An&t=&z=15&ie=UTF8&iwloc=&output=embed"
            className="w-full h-full border-0 filter invert-[90%] hue-rotate-180 contrast-125 opacity-75"
            loading="lazy"
            allowFullScreen
          />
          {/* Quick Map Action Floating Badge */}
          <div className="absolute top-3 right-3 z-10 flex items-center gap-2">
            <a
              href="https://maps.google.com/?q=Lô+K1-K2-K3+Đường+số+10+Cụm+Công+nghiệp+Hải+Sơn,+Đức+Hòa,+Long+An"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/90 hover:bg-slate-800 text-white text-xs font-semibold shadow-md backdrop-blur-md border border-white/10 active:scale-95 transition-all"
            >
              <MapPin className="w-3.5 h-3.5 text-orange-400" />
              <span>Chỉ đường Google Maps</span>
              <ExternalLink className="w-3 h-3 text-slate-400" />
            </a>
          </div>
        </div>
      </div>

      {/* 3. MAIN CORPORATE FOOTER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 pb-12 border-b border-vcc-slate-800">
          
          {/* Col 1: Brand & Capability Overview */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <Image
                src="/assets/images/branding/logo_vcc_footer.webp"
                alt="Vietcold Chain (VCC)"
                width={220}
                height={52}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="text-xs text-vcc-slate-400 leading-relaxed">
              {t.aboutVcc}
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <span className="inline-flex items-center gap-1 px-2 py-1 rounded bg-vcc-slate-800 text-[11px] font-semibold text-vcc-slate-300 border border-vcc-slate-700">
                <ShieldCheck className="w-3 h-3 text-vcc-orange-500" /> FDA
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-1 rounded bg-vcc-slate-800 text-[11px] font-semibold text-vcc-slate-300 border border-vcc-slate-700">
                <ShieldCheck className="w-3 h-3 text-vcc-orange-500" /> HACCP
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-1 rounded bg-vcc-slate-800 text-[11px] font-semibold text-vcc-slate-300 border border-vcc-slate-700">
                <ShieldCheck className="w-3 h-3 text-vcc-orange-500" /> ISO 22000
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-1 rounded bg-vcc-slate-800 text-[11px] font-semibold text-vcc-slate-300 border border-vcc-slate-700">
                <ShieldCheck className="w-3 h-3 text-vcc-orange-500" /> HALAL
              </span>
            </div>
          </div>

          {/* Col 2: Core Export Products */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              {t.productsGroup}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/products/durian-fd" className="hover:text-vcc-orange-400 transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-vcc-slate-600" />
                  <span>{language === 'vi' ? 'Sầu riêng sấy thăng hoa' : 'Freeze-Dried Durian'}</span>
                </Link>
              </li>
              <li>
                <Link href="/products/mango-fd" className="hover:text-vcc-orange-400 transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-vcc-slate-600" />
                  <span>{language === 'vi' ? 'Xoài sấy thăng hoa lát giòn' : 'Freeze-Dried Mango Slices'}</span>
                </Link>
              </li>
              <li>
                <Link href="/products/dragonfruit-fd" className="hover:text-vcc-orange-400 transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-vcc-slate-600" />
                  <span>{language === 'vi' ? 'Thanh long đỏ sấy thăng hoa' : 'Freeze-Dried Red Dragon Fruit'}</span>
                </Link>
              </li>
              <li>
                <Link href="/products/yogurt-cube-fd" className="hover:text-vcc-orange-400 transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-vcc-slate-600" />
                  <span>{language === 'vi' ? 'Sữa chua sấy thăng hoa Probiotics' : 'Probiotic Yogurt Cubes'}</span>
                </Link>
              </li>
              <li>
                <Link href="/products/banana-fd" className="hover:text-vcc-orange-400 transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-vcc-slate-600" />
                  <span>{language === 'vi' ? 'Chuối sấy thăng hoa lát giòn' : 'Crisp Banana Slices'}</span>
                </Link>
              </li>
              <li>
                <Link href="/infrastructure" className="hover:text-vcc-orange-400 transition-colors flex items-center gap-1.5 text-vcc-orange-400/90 font-medium pt-1">
                  <ArrowRight className="w-3 h-3 text-vcc-orange-500" />
                  <span>{language === 'vi' ? 'Kho lạnh 15.000m² (-25°C đến +15°C)' : '15,000m² Cold Storage'}</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              {t.quickLinks}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/about" className="hover:text-vcc-orange-400 transition-colors">
                  {language === 'vi' ? 'Năng lực nhà máy & Giới thiệu VCC' : 'Company & Facility Profile'}
                </Link>
              </li>
              <li>
                <Link href="/infrastructure" className="hover:text-vcc-orange-400 transition-colors">
                  {language === 'vi' ? 'Hạ tầng chuỗi lạnh & Phòng sạch' : 'Cold Storage & Cleanroom Specs'}
                </Link>
              </li>
              <li>
                <Link href="/rfq" className="hover:text-vcc-orange-400 transition-colors">
                  {language === 'vi' ? 'Quy trình gửi báo giá & Đặt hàng' : 'Order & Quotation Process'}
                </Link>
              </li>
              <li>
                <Link href="/account" className="hover:text-vcc-orange-400 transition-colors">
                  {language === 'vi' ? 'Đơn hàng & Tài khoản của bạn' : 'My Orders & Account'}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-vcc-orange-400 transition-colors">
                  {language === 'vi' ? 'Liên hệ & Khảo sát nhà máy' : 'Contact & Factory Tour'}
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Facility & Contact Info */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              {t.contactInfo}
            </h4>
            <div className="space-y-2.5 text-xs text-vcc-slate-300">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-vcc-orange-500 shrink-0 mt-0.5" />
                <span>{t.companyAddress}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-vcc-orange-500 shrink-0" />
                <a href="tel:0968508816" className="hover:text-white font-medium">
                  {t.hotline}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-vcc-orange-500 shrink-0" />
                <a href="mailto:hello@vietcoldchain.vn" className="hover:text-white">
                  {t.email}
                </a>
              </div>
              <div className="flex items-center gap-2 text-vcc-slate-400 text-[11px] pt-1">
                <Clock className="w-3.5 h-3.5 text-vcc-slate-500 shrink-0" />
                <span>{t.workingHours}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-vcc-slate-500">
          <p>{t.copyright}</p>
          <div className="flex items-center gap-6 text-[11px]">
            <Link href="/about" className="hover:text-vcc-slate-400">
              {t.privacy}
            </Link>
            <span className="text-vcc-slate-700">•</span>
            <Link href="/about" className="hover:text-vcc-slate-400">
              {t.terms}
            </Link>
            <span className="text-vcc-slate-700">•</span>
            <span>No-Payment B2B Inquiry Model</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
