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
    { href: '/products', label: t.products },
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
      {/* Main navigation bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center shrink-0 focus:outline-none">
            <Image
              src="/assets/images/branding/logo_vcc_header.webp"
              alt="Vietcold Chain (VCC)"
              width={180}
              height={44}
              priority
              className="h-9 sm:h-10 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-6">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`whitespace-nowrap relative text-sm font-medium transition-colors py-2 flex items-center gap-1.5 ${
                    isActive 
                      ? 'text-vcc-orange-600 font-semibold' 
                      : 'text-vcc-slate-700 hover:text-vcc-slate-950'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-vcc-orange-600 rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden lg:flex items-center gap-3 xl:gap-4 shrink-0">
            {/* Hotline */}
            <a 
              href="tel:0968508816" 
              className="hidden xl:flex items-center gap-1.5 text-xs text-vcc-slate-700 hover:text-vcc-orange-600 font-medium transition-colors whitespace-nowrap"
              title={t.hotlineLabel}
            >
              <PhoneCall className="w-3.5 h-3.5 text-vcc-orange-600" />
              <strong className="text-vcc-slate-900">{t.hotlineNumber}</strong>
            </a>

            {/* Language Switcher */}
            <div className="flex items-center gap-1 text-xs border-l border-vcc-slate-200 pl-3 whitespace-nowrap">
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

            {/* Account Link */}
            <Link 
              href="/account"
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-vcc-slate-700 hover:text-vcc-slate-950 rounded-lg hover:bg-vcc-slate-100 transition-colors whitespace-nowrap"
            >
              <User className="w-4 h-4 text-vcc-slate-500" />
              <span className="max-w-[120px] truncate">
                {currentUser ? currentUser.name || currentUser.company : t.account}
              </span>
            </Link>

            {/* RFQ Quote Basket Button */}
            <button
              type="button"
              onClick={() => toggleDrawer(true)}
              className="relative inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-vcc-slate-900 hover:bg-vcc-slate-800 text-white text-xs font-medium transition-colors shadow-sm whitespace-nowrap"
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
                  <span>{link.label}</span>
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
