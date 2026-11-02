'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useAppStore } from '@/lib/store';
import { DICTIONARY } from '@/lib/i18n';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShieldCheck, 
  ArrowRight, 
  ShoppingBag,
  PackageCheck
} from 'lucide-react';
import { Button } from '../ui/Button';

export function RfqDrawer() {
  const router = useRouter();
  const { 
    isDrawerOpen, 
    toggleDrawer, 
    cart, 
    removeFromCart, 
    updateCartItem, 
    clearCart, 
    products, 
    language 
  } = useAppStore();

  const t = DICTIONARY[language].rfq;

  if (!isDrawerOpen) return null;

  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleProceedToCheckout = () => {
    toggleDrawer(false);
    router.push('/rfq');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity duration-300 animate-in fade-in"
        onClick={() => toggleDrawer(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
          
          {/* Header */}
          <div className="p-5 border-b border-vcc-slate-200 flex items-center justify-between bg-vcc-slate-50/50">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-orange-100/60 rounded-lg text-vcc-orange-600">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-vcc-slate-900">
                  {t.title}
                </h3>
                <p className="text-xs text-vcc-slate-500">
                  {cart.length} {t.itemCount}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => toggleDrawer(false)}
              className="p-2 text-vcc-slate-400 hover:text-vcc-slate-700 hover:bg-vcc-slate-100 rounded-lg transition-colors"
              aria-label="Close drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body items list */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {cart.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 bg-vcc-slate-100 rounded-full flex items-center justify-center mx-auto text-vcc-slate-400">
                  <PackageCheck className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <p className="text-base font-semibold text-vcc-slate-900">{t.emptyTitle}</p>
                  <p className="text-xs text-vcc-slate-500 max-w-xs mx-auto leading-relaxed">
                    {t.emptyDesc}
                  </p>
                </div>
                <Button
                  variant="secondary"
                  size="md"
                  onClick={() => {
                    toggleDrawer(false);
                    router.push('/products');
                  }}
                >
                  {t.exploreBtn}
                </Button>
              </div>
            ) : (
              <>
                <div className="flex justify-between items-center pb-1">
                  <span className="text-xs font-medium text-vcc-slate-500 uppercase tracking-wider">
                    {t.itemCount} ({cart.length})
                  </span>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="text-xs text-vcc-slate-500 hover:text-rose-600 transition-colors"
                  >
                    {t.clearAll}
                  </button>
                </div>

                <div className="space-y-3.5">
                  {cart.map((item) => {
                    const product = products.find((p) => p.id === item.productId);
                    if (!product) return null;

                    return (
                      <div 
                        key={item.productId}
                        className="p-3.5 rounded-xl border border-vcc-slate-200 bg-white hover:border-vcc-slate-300 transition-all space-y-3"
                      >
                        <div className="flex gap-3">
                          <div className="w-16 h-16 rounded-lg overflow-hidden bg-vcc-slate-100 shrink-0 relative border border-vcc-slate-100">
                            <Image
                              src={product.images.main}
                              alt={product.title[language]}
                              fill
                              sizes="64px"
                              className="object-cover"
                            />
                          </div>

                          <div className="flex-1 min-w-0">
                            <h4 className="text-sm font-bold text-vcc-slate-900 truncate">
                              {product.title[language]}
                            </h4>
                            <p className="text-xs text-vcc-slate-500 mt-0.5">
                              Độ ẩm: {product.moisture} • MOQ: {product.moq}
                            </p>

                            {/* Packaging model selector */}
                            <div className="mt-2 flex items-center gap-2">
                              <label className="text-[11px] text-vcc-slate-500 shrink-0">
                                {t.packagingType}
                              </label>
                              <select
                                value={item.packaging}
                                onChange={(e) => updateCartItem(item.productId, { packaging: e.target.value as any })}
                                className="text-xs bg-vcc-slate-50 border border-vcc-slate-200 rounded px-2 py-1 text-vcc-slate-800 focus:outline-none focus:border-vcc-orange-500"
                              >
                                <option value="bulk">Bulk Export Carton</option>
                                <option value="oem">OEM / Private Label</option>
                                <option value="sample">Sample Request</option>
                              </select>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeFromCart(item.productId)}
                            className="p-1.5 text-vcc-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded transition-colors self-start"
                            title={t.remove}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        {/* Quantity and notes */}
                        <div className="pt-2 border-t border-vcc-slate-100 flex items-center justify-between">
                          <span className="text-xs text-vcc-slate-600 font-medium">
                            {t.quantity}
                          </span>
                          <div className="flex items-center gap-2 border border-vcc-slate-200 rounded-lg p-0.5 bg-vcc-slate-50">
                            <button
                              type="button"
                              onClick={() => {
                                const nextQty = Math.max(10, item.quantity - (item.unit === 'pallet' ? 5 : 50));
                                updateCartItem(item.productId, { quantity: nextQty });
                              }}
                              className="w-7 h-7 flex items-center justify-center rounded text-vcc-slate-600 hover:bg-white hover:text-vcc-slate-900 transition-colors"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="text-xs font-bold text-vcc-slate-900 px-1 min-w-[50px] text-center">
                              {item.quantity} {item.unit}
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                const nextQty = item.quantity + (item.unit === 'pallet' ? 5 : 50);
                                updateCartItem(item.productId, { quantity: nextQty });
                              }}
                              className="w-7 h-7 flex items-center justify-center rounded text-vcc-slate-600 hover:bg-white hover:text-vcc-slate-900 transition-colors"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </div>

          {/* Footer Controls */}
          {cart.length > 0 && (
            <div className="p-5 border-t border-vcc-slate-200 bg-vcc-slate-50 space-y-3">
              <div className="p-3 rounded-lg bg-orange-50 border border-orange-100 text-[11px] text-vcc-slate-700 flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-vcc-orange-600 shrink-0 mt-0.5" />
                <span>{t.noPaymentNotice}</span>
              </div>

              <Button
                variant="primary"
                size="lg"
                className="w-full shadow-md"
                onClick={handleProceedToCheckout}
              >
                <span>{t.proceedToForm}</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>

              <button
                type="button"
                onClick={() => toggleDrawer(false)}
                className="w-full text-center text-xs text-vcc-slate-500 hover:text-vcc-slate-800 transition-colors py-1"
              >
                {t.continueBrowsing}
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
