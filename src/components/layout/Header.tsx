'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useAppStore } from '@/lib/store';
import { DICTIONARY } from '@/lib/i18n';
import { 
  PhoneCall, 
  ShoppingBag, 
  User, 
  Menu, 
  X, 
  Globe, 
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import { Button } from '../ui/Button';

export function Header() {
  const pathname = usePathname();
  const { language, setLanguage, cart, toggleDrawer, currentUser } = useAppStore();
  const t = DICTIONARY[language].nav;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const navLinks = [
    { href: '/', label: t.home },
    { 
      href: '/products', 
      label: language === 'vi' ? 'Sản phẩm & Bán hàng' : 'Products & Sales',
      badge: language === 'vi' ? 'Sỉ & Lẻ' : 'All',
    },
    { href: '/infrastructure', label: t.infrastructure },
    { href: '/about', label: t.about },
    { href: '/contact', label: t.contact },
  ];

  return (
    <header 
      className={`sticky top-0 z-40 w-full transition-all duration-200 border-b ${
        scrolled 
          ? 'bg-white/95 backdrop-blur-md border-vcc-slate-200 shadow-sm shadow-slate-900/5' 
          : 'bg-white border-vcc-slate-100'
      }`}
    >
      {/* Top utility sub-bar */}
      <div className="hidden lg:block bg-vcc-slate-50 border-b border-vcc-slate-100 py-1.5 text-xs text-vcc-slate-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-emerald-700 font-medium">
              <ShieldCheck className="w-3.5 h-3.5" />
              {language === 'vi' ? 'Nhà máy đạt chuẩn FDA • HACCP • ISO 22000 • HALAL' : 'Certified Facility: FDA • HACCP • ISO 22000 • HALAL'}
            </span>
            <span className="text-vcc-slate-300">|</span>
            <span>{language === 'vi' ? 'Cụm CN Hải Sơn, Long An • TP. Hồ Chí Minh' : 'Hai Son Industrial Cluster, Long An'}</span>
          </div>

          <div className="flex items-center gap-5">
            <a 
              href="tel:0968508816" 
              className="flex items-center gap-1.5 text-vcc-slate-700 hover:text-vcc-orange-600 font-medium transition-colors"
            >
              <PhoneCall className="w-3 h-3 text-vcc-orange-600" />
              <span>{t.hotlineLabel}</span>
              <strong className="text-vcc-slate-900">{t.hotlineNumber}</strong>
            </a>

            <div className="flex items-center gap-1 border-l border-vcc-slate-200 pl-4">
              <Globe className="w-3.5 h-3.5 text-vcc-slate-500" />
              <button
                type="button"
                onClick={() => setLanguage('vi')}
                className={`px-1.5 py-0.5 rounded font-semibold transition-colors ${
                  language === 'vi' ? 'text-vcc-orange-600 bg-orange-50' : 'text-vcc-slate-500 hover:text-vcc-slate-900'
                }`}
              >
                VI
              </button>
              <span className="text-vcc-slate-300">/</span>
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-1.5 py-0.5 rounded font-semibold transition-colors ${
                  language === 'en' ? 'text-vcc-orange-600 bg-orange-50' : 'text-vcc-slate-500 hover:text-vcc-slate-900'
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center shrink-0 focus:outline-none">
            <Image
              src="/assets/images/branding/logo_vcc_header.webp"
              alt="Vietcold Chain (VCC)"
              width={210}
              height={50}
              priority
              className="h-11 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative text-sm font-medium transition-colors py-2 flex items-center gap-1.5 ${
                    isActive 
                      ? 'text-vcc-orange-600 font-semibold' 
                      : 'text-vcc-slate-700 hover:text-vcc-slate-950'
                  }`}
                >
                  <span>{link.label}</span>
                  {link.badge && (
                    <span className="px-1.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-orange-500 text-white shadow-xs whitespace-nowrap leading-none shrink-0">
                      {link.badge}
                    </span>
                  )}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-vcc-orange-600 rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Account Link */}
            <Link 
              href="/account"
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-vcc-slate-700 hover:text-vcc-slate-950 rounded-lg hover:bg-vcc-slate-100 transition-colors"
            >
              <User className="w-4 h-4 text-vcc-slate-500" />
              <span>{currentUser ? currentUser.company || currentUser.name : t.account}</span>
            </Link>

            {/* RFQ Quote Basket Button */}
            <button
              type="button"
              onClick={() => toggleDrawer(true)}
              className="relative inline-flex items-center gap-2 h-11 px-4 rounded-lg bg-vcc-slate-900 hover:bg-vcc-slate-800 text-white text-xs font-medium transition-colors shadow-sm"
              aria-label={t.quoteBasket}
            >
              <ShoppingBag className="w-4 h-4 text-vcc-orange-400" />
              <span>{t.basket}</span>
              {cart.length > 0 && (
                <span className="flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-vcc-orange-600 text-white text-[11px] font-bold">
                  {cart.length}
                </span>
              )}
            </button>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex lg:hidden items-center gap-2">
            {/* Language toggle mobile */}
            <button
              type="button"
              onClick={() => setLanguage(language === 'vi' ? 'en' : 'vi')}
              className="px-2 py-1 text-xs font-semibold rounded bg-vcc-slate-100 text-vcc-slate-800 border border-vcc-slate-200"
            >
              {language.toUpperCase()}
            </button>

            {/* Mobile Basket trigger */}
            <button
              type="button"
              onClick={() => toggleDrawer(true)}
              className="relative p-2.5 rounded-lg text-vcc-slate-800 bg-vcc-slate-100 hover:bg-vcc-slate-200"
              aria-label={t.quoteBasket}
            >
              <ShoppingBag className="w-5 h-5 text-vcc-orange-600" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 flex items-center justify-center w-5 h-5 rounded-full bg-vcc-orange-600 text-white text-[10px] font-bold">
                  {cart.length}
                </span>
              )}
            </button>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-lg text-vcc-slate-800 hover:bg-vcc-slate-100"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-vcc-slate-200 px-4 pt-2 pb-6 space-y-3 animate-in fade-in slide-in-from-top-2 duration-150">
          <nav className="flex flex-col space-y-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium ${
                    isActive 
                      ? 'bg-orange-50 text-vcc-orange-600 font-semibold' 
                      : 'text-vcc-slate-800 hover:bg-vcc-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span>{link.label}</span>
                    {link.badge && (
                      <span className="px-1.5 py-0.5 rounded-full text-[9px] font-bold uppercase bg-orange-500 text-white whitespace-nowrap leading-none shrink-0">
                        {link.badge}
                      </span>
                    )}
                  </div>
                  <ChevronRight className="w-4 h-4 text-vcc-slate-400" />
                </Link>
              );
            })}
          </nav>

          <div className="pt-3 border-t border-vcc-slate-100 flex flex-col gap-2">
            <Link
              href="/account"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-2 text-sm text-vcc-slate-700 hover:bg-vcc-slate-50 rounded-lg"
            >
              <User className="w-4 h-4 text-vcc-slate-500" />
              <span>{currentUser ? currentUser.company || currentUser.name : t.account}</span>
            </Link>

            <a
              href="tel:0968508816"
              className="flex items-center justify-center gap-2 h-11 rounded-lg bg-vcc-slate-100 text-vcc-slate-900 font-medium text-sm"
            >
              <PhoneCall className="w-4 h-4 text-vcc-orange-600" />
              <span>{t.hotlineLabel} {t.hotlineNumber}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
