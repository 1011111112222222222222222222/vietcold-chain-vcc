'use client';

import React, { useState, useEffect } from 'react';
import { useAppStore } from '@/lib/store';
import { useRetailStore } from '@/lib/retail-store';
import { 
  PhoneCall, 
  MessageCircle, 
  X, 
  Copy, 
  Check, 
  ExternalLink,
  QrCode
} from 'lucide-react';

export function FloatingContactWidget() {
  const { language, cmsContent, isDrawerOpen } = useAppStore();
  const { isCartOpen } = useRetailStore();
  const [isWeChatOpen, setIsWeChatOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const hotline = cmsContent?.hotline || '0963543039';
  const hotlineCall = cmsContent?.hotlineCall || '0963543039';
  const wechatId = cmsContent?.wechatId || 'vietcoldchain';
  const facebookUrl = cmsContent?.facebookUrl || 'https://www.facebook.com/vietcoldchain.vn';
  const tiktokUrl = cmsContent?.tiktokUrl || 'https://www.tiktok.com/@vietcoldchain';
  const whatsappNumber = cmsContent?.whatsappNumber || '84963543039';

  const handleCopyWeChat = async () => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(wechatId);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = wechatId;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.warn('Could not copy WeChat ID:', err);
    }
  };

  if (!mounted || isDrawerOpen || isCartOpen) return null;

  return (
    <>
      {/* Compact Floating Contact Buttons (Bottom-Right Corner) */}
      <aside 
        aria-label="Quick contact links"
        className="fixed right-3 sm:right-4 bottom-20 lg:bottom-5 z-40 flex flex-col gap-2 items-end select-none pointer-events-auto"
      >
        {/* 1. Facebook Button */}
        <a
          href={facebookUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#1877F2] text-white shadow-md hover:shadow-lg hover:scale-110 active:scale-95 transition-all duration-200"
          aria-label="Facebook Fanpage"
        >
          {/* Custom Facebook 'F' */}
          <span className="font-bold text-base sm:text-lg font-sans leading-none select-none">
            f
          </span>

          {/* Hover Tooltip (Left Side) */}
          <span className="absolute right-full mr-2.5 px-2 py-1 rounded-md bg-slate-900 text-white text-[11px] font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-150 shadow-md">
            {language === 'vi' ? 'Facebook Official' : 'Facebook Page'}
          </span>
        </a>

        {/* 2. TikTok Button */}
        <a
          href={tiktokUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-slate-950 text-white border border-white/15 shadow-md hover:shadow-lg hover:scale-110 active:scale-95 transition-all duration-200"
          aria-label="TikTok Official"
        >
          {/* TikTok SVG Icon */}
          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
            <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
          </svg>

          {/* Hover Tooltip */}
          <span className="absolute right-full mr-2.5 px-2 py-1 rounded-md bg-slate-900 text-white text-[11px] font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-150 shadow-md">
            TikTok
          </span>
        </a>

        {/* 3. WhatsApp Button */}
        <a
          href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
            language === 'vi' 
              ? 'Xin chào Vietcold Chain, tôi cần tư vấn nông sản.' 
              : 'Hello Vietcold Chain, I am interested in your products.'
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#25D366] text-white shadow-md hover:shadow-lg hover:scale-110 active:scale-95 transition-all duration-200"
          aria-label="WhatsApp Direct"
        >
          {/* WhatsApp SVG Icon */}
          <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24">
            <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.007c.106.005.249-.04.39.299.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.2 1.053.938 1.488 1.042 1.705 1.144.217.101.347.087.476-.058.13-.145.563-.651.722-.882.159-.231.318-.188.535-.101.217.087 1.372.647 1.603.762.231.116.386.173.442.27.058.098.058.564-.086.969z" />
          </svg>

          {/* Hover Tooltip */}
          <span className="absolute right-full mr-2.5 px-2 py-1 rounded-md bg-slate-900 text-white text-[11px] font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-150 shadow-md">
            WhatsApp (+84 963 543 039)
          </span>
        </a>

        {/* 4. WeChat Button (Opens WeChat ID / QR Modal) */}
        <button
          type="button"
          onClick={() => setIsWeChatOpen(true)}
          className="group relative flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#07C160] text-white shadow-md hover:shadow-lg hover:scale-110 active:scale-95 transition-all duration-200"
          aria-label="WeChat Contact"
        >
          {/* WeChat SVG Icon */}
          <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24">
            <path d="M8.5 14.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm6 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm6.5-4.5c0-4.42-4.03-8-9-8s-9 3.58-9 8c0 2.5 1.3 4.74 3.34 6.2-.21.75-.82 2.38-.85 2.5-.06.2.03.4.21.46.07.02.15.02.22 0 .34-.09 2.55-1.5 3.03-1.83.95.27 1.98.42 3.05.42 4.97 0 9-3.58 9-8zm-2 0c0 3.31-3.13 6-7 6-.86 0-1.68-.13-2.45-.37-.15-.05-.32-.02-.45.07-.3.21-1.39.97-1.89 1.3.15-.55.43-1.42.54-1.83.05-.18 0-.37-.13-.5C3.86 13.52 3 11.88 3 10c0-3.31 3.13-6 7-6s7 2.69 7 6z" />
          </svg>

          {/* Hover Tooltip */}
          <span className="absolute right-full mr-2.5 px-2 py-1 rounded-md bg-slate-900 text-white text-[11px] font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-150 shadow-md">
            WeChat (微信)
          </span>
        </button>

        {/* 5. Hotline Call Button */}
        <a
          href={`tel:${hotlineCall}`}
          className="group relative flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-orange-600 text-white shadow-md hover:shadow-lg hover:scale-110 active:scale-95 transition-all duration-200"
          aria-label={`Hotline ${hotline}`}
        >
          {/* Subtle pulse ring */}
          <span className="absolute -inset-0.5 rounded-full bg-orange-500/35 animate-ping pointer-events-none" />
          <PhoneCall className="w-4 h-4 relative z-10" />

          {/* Hover Tooltip */}
          <span className="absolute right-full mr-2.5 px-2 py-1 rounded-md bg-slate-900 text-white text-[11px] font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-150 shadow-md">
            Hotline: {hotline}
          </span>
        </a>
      </aside>

      {/* WeChat Modal Dialog */}
      {isWeChatOpen && (
        <div 
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setIsWeChatOpen(false)}
        >
          <div 
            className="relative w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl text-slate-900 border border-slate-200 space-y-4 animate-in zoom-in-95 duration-150"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[#07C160] text-white flex items-center justify-center">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M8.5 14.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm6 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm6.5-4.5c0-4.42-4.03-8-9-8s-9 3.58-9 8c0 2.5 1.3 4.74 3.34 6.2-.21.75-.82 2.38-.85 2.5-.06.2.03.4.21.46.07.02.15.02.22 0 .34-.09 2.55-1.5 3.03-1.83.95.27 1.98.42 3.05.42 4.97 0 9-3.58 9-8zm-2 0c0 3.31-3.13 6-7 6-.86 0-1.68-.13-2.45-.37-.15-.05-.32-.02-.45.07-.3.21-1.39.97-1.89 1.3.15-.55.43-1.42.54-1.83.05-.18 0-.37-.13-.5C3.86 13.52 3 11.88 3 10c0-3.31 3.13-6 7-6s7 2.69 7 6z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Vietcold Chain WeChat</h3>
                  <p className="text-[11px] text-slate-500">Official WeChat B2B Contact</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsWeChatOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Simulated QR Code Canvas */}
            <div className="flex flex-col items-center justify-center p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="w-44 h-44 bg-white rounded-xl p-3 border border-slate-200 shadow-inner flex flex-col items-center justify-center relative">
                {/* Visual QR Pattern representation */}
                <QrCode className="w-36 h-36 text-slate-900" />
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-10 h-10 rounded-lg bg-white border border-slate-300 flex items-center justify-center shadow-xs">
                    <span className="font-black text-xs text-orange-600">VCC</span>
                  </div>
                </div>
              </div>
              <span className="text-[11px] text-slate-500 mt-2 font-medium">
                {language === 'vi' ? 'Quét mã QR trong ứng dụng WeChat' : 'Scan QR code in WeChat app'}
              </span>
            </div>

            {/* WeChat ID & One-click Copy */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">
                WeChat ID / 微信号
              </label>
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-100 border border-slate-200">
                <span className="font-mono font-bold text-sm text-slate-800">
                  {wechatId}
                </span>
                <button
                  type="button"
                  onClick={handleCopyWeChat}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    copied
                      ? 'bg-emerald-600 text-white'
                      : 'bg-white hover:bg-slate-200 text-slate-700 border border-slate-300'
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>{language === 'vi' ? 'Đã chép' : 'Copied'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{language === 'vi' ? 'Sao chép' : 'Copy ID'}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Quick guidance note */}
            <p className="text-[11px] text-slate-500 leading-normal text-center">
              {language === 'vi'
                ? 'Đội ngũ chuyên viên thương mại quốc tế VCC hỗ trợ tiếng Trung và tiếng Anh 24/7.'
                : 'VCC international export team provides 24/7 support in Chinese & English.'}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
