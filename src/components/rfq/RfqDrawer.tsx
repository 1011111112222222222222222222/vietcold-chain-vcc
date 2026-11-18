'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter, usePathname } from 'next/navigation';
import { useAppStore } from '@/lib/store';
import { useRetailStore } from '@/lib/retail-store';
import { RETAIL_PRODUCTS, findRetailProductForCatalog } from '@/lib/retail-products';
import {
  X,
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  CheckCircle2,
  ArrowRight,
  Truck,
} from 'lucide-react';
import { Button } from '../ui/Button';
import { verifyFormAntiSpam, sanitizeTextInput } from '@/lib/anti-spam';

export function RfqDrawer() {
  const router = useRouter();
  const pathname = usePathname();
  const { isDrawerOpen, toggleDrawer, products, language, submitRfq, cmsContent } = useAppStore();
  const {
    cart: retailCart,
    isCartOpen,
    toggleCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    placeOrder,
  } = useRetailStore();

  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<'cod' | 'vietqr'>('cod');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [customerCity, setCustomerCity] = useState('TP. Hồ Chí Minh');
  const [customerNote, setCustomerNote] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [formLoadedAt, setFormLoadedAt] = useState<number>(() => Date.now());
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [orderSuccess, setOrderSuccess] = useState<any>(null);

  const formatVND = (amount: number) =>
    new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);

  const cartItemsWithDetails = useMemo(() => {
    return retailCart.map((cartItem) => {
      const catalogProd = products.find(
        (p) =>
          `retail-${p.id}` === cartItem.productId ||
          p.id === cartItem.productId ||
          (p.slug && `retail-${p.slug}` === cartItem.productId) ||
          (p.slug && p.slug === cartItem.productId)
      );
      let prod = catalogProd ? findRetailProductForCatalog(catalogProd) : undefined;
      if (!prod) {
        prod = RETAIL_PRODUCTS.find((p) => p.id === cartItem.productId);
      }
      const option = prod?.options[cartItem.optionIndex] ||
        prod?.options[0] || { label: 'Gói tiêu chuẩn', price: 79000, weight: '50g', originalPrice: 0 };
      return {
        ...cartItem,
        product: prod,
        option,
        totalItemPrice: option.price * cartItem.quantity,
      };
    });
  }, [retailCart, products]);

  const subtotalCart = cartItemsWithDetails.reduce((sum, item) => sum + item.totalItemPrice, 0);
  const configuredShippingFee =
    cmsContent?.shippingFee !== undefined ? Number(cmsContent.shippingFee) : 25000;
  const configuredFreeThreshold =
    cmsContent?.freeShippingThreshold !== undefined ? Number(cmsContent.freeShippingThreshold) : 200000;
  const shippingFee =
    subtotalCart === 0
      ? 0
      : configuredFreeThreshold > 0 && subtotalCart >= configuredFreeThreshold
      ? 0
      : Math.max(0, configuredShippingFee);
  const totalCart = subtotalCart + shippingFee;
  const totalItemCount = retailCart.reduce((sum, i) => sum + i.quantity, 0);

  const isOpen = isCartOpen || isDrawerOpen;

  const closeAll = () => {
    toggleCart(false);
    toggleDrawer(false);
  };

  // Avoid duplicate drawer when on /products if /products renders its own, or let this global drawer handle all pages
  if (!isOpen && !checkoutModalOpen) return null;
  if (pathname === '/admin' || pathname === '/manager') return null;

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutError(null);

    if (!customerName.trim() || !customerPhone.trim() || !customerAddress.trim()) {
      setCheckoutError('Vui lòng điền đầy đủ họ tên, số điện thoại và địa chỉ nhận hàng!');
      return;
    }

    const spamCheck = verifyFormAntiSpam({
      honeypot,
      formLoadedAt,
      texts: [customerName, customerAddress, customerNote],
    });
    if (!spamCheck.allowed) {
      setCheckoutError(spamCheck.message || 'Yêu cầu không hợp lệ.');
      return;
    }

    const cleanName = sanitizeTextInput(customerName, 150);
    const cleanPhone = sanitizeTextInput(customerPhone, 25);
    const cleanAddress = sanitizeTextInput(customerAddress, 400);
    const cleanNote = sanitizeTextInput(customerNote, 1500);

    const resolvedItemsForOrder = cartItemsWithDetails.map((item) => ({
      productId: item.productId,
      title: item.product?.name?.vi || item.productId,
      optionLabel: item.option.label,
      price: item.option.price,
      quantity: item.quantity,
    }));

    const order = placeOrder(
      {
        fullName: cleanName,
        phone: cleanPhone,
        address: cleanAddress,
        city: customerCity,
        note: cleanNote,
      },
      selectedPayment,
      shippingFee,
      resolvedItemsForOrder
    );

    // Sync to local admin order list as well
    submitRfq(
      {
        name: cleanName,
        company: 'Khách mua lẻ Online',
        email: 'retail@vietcoldchain.vn',
        phone: cleanPhone,
        country: 'Việt Nam',
        portOrAddress: `${cleanAddress}, ${customerCity}`,
        incoterm: selectedPayment.toUpperCase(),
        notes: cleanNote || `Đơn bán lẻ (${formatVND(order.total)})`,
      },
      order.items.map((i) => ({
        productId: i.productId,
        productTitle: { vi: `${i.title} (${i.optionLabel})`, en: `${i.title} (${i.optionLabel})` },
        quantity: i.quantity,
        unit: 'gói',
        packaging: 'bulk',
      }))
    );

    try {
      const payload = {
        customerName: cleanName,
        customerPhone: cleanPhone,
        customerEmail: '',
        address: `${cleanAddress}, ${customerCity}`,
        notes: cleanNote || undefined,
        subtotal: order.subtotal,
        shippingFee: order.shippingFee,
        discount: order.discount,
        total: order.total,
        paymentMethod: selectedPayment,
        honeypot: honeypot || undefined,
        formLoadedAt,
        items: order.items.map((i) => ({
          productId: i.productId,
          productTitleVi: i.title,
          productTitleEn: '',
          optionLabel: i.optionLabel,
          quantity: i.quantity,
          price: i.price,
        })),
      };

      const res = await fetch('/api/shop/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.success && data.data?.orderNumber) {
        order.orderId = data.data.orderNumber;
      }
    } catch (err) {
      console.warn('Could not sync retail order with PostgreSQL:', err);
    }

    setOrderSuccess(order);
  };

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/50 backdrop-blur-xs flex justify-end">
          <div className="fixed inset-0" onClick={closeAll} />
          <div
            className="relative z-10 w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-orange-100/70 rounded-lg text-orange-600">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    {language === 'vi' ? 'Giỏ Hàng Của Bạn' : 'Your Shopping Cart'}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {totalItemCount} {language === 'vi' ? 'sản phẩm' : 'items'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeAll}
                className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 rounded-lg transition-colors"
                aria-label="Close cart"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-5 flex-1 overflow-y-auto space-y-3 divide-y divide-slate-100">
              {cartItemsWithDetails.length === 0 ? (
                <div className="text-center py-16 space-y-4">
                  <ShoppingBag className="w-12 h-12 text-slate-300 mx-auto" />
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-slate-800">
                      {language === 'vi' ? 'Giỏ hàng của bạn đang trống' : 'Your cart is empty'}
                    </p>
                    <p className="text-xs text-slate-500 max-w-xs mx-auto">
                      {language === 'vi'
                        ? 'Hãy chọn các sản phẩm trái cây cấp đông hoặc sấy thăng hoa để đặt hàng.'
                        : 'Select our freeze-dried or IQF frozen fruits to start shopping.'}
                    </p>
                  </div>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => {
                      closeAll();
                      router.push('/products');
                    }}
                  >
                    {language === 'vi' ? 'Xem danh mục sản phẩm' : 'Browse Products'}
                  </Button>
                </div>
              ) : (
                <>
                  <div className="flex justify-between items-center pb-1">
                    <span className="text-xs font-semibold text-slate-500">
                      {language === 'vi' ? 'Chi tiết giỏ hàng' : 'Cart Items'}
                    </span>
                    <button
                      type="button"
                      onClick={clearCart}
                      className="text-xs text-slate-400 hover:text-rose-600 transition-colors"
                    >
                      {language === 'vi' ? 'Xóa tất cả' : 'Clear all'}
                    </button>
                  </div>

                  {cartItemsWithDetails.map((item, idx) => (
                    <div key={idx} className="pt-3 flex items-center gap-3">
                      <div className="w-14 h-14 rounded-xl bg-slate-100 relative overflow-hidden shrink-0 border border-slate-200">
                        {item.product?.image && (
                          <Image
                            src={item.product.image}
                            alt={item.product.name?.[language] || item.product.name?.vi || 'Product'}
                            fill
                            sizes="56px"
                            className="object-cover"
                          />
                        )}
                      </div>

                      <div className="flex-1 min-w-0 space-y-0.5">
                        <h4 className="text-xs font-bold text-slate-900 truncate">
                          {item.product?.name?.[language] || item.product?.name?.vi || item.productId}
                        </h4>
                        <p className="text-[11px] text-slate-500 font-medium">
                          {item.option.label}
                        </p>
                        <span className="text-xs font-bold text-orange-600 block">
                          {formatVND(item.option.price)}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 border border-slate-200 rounded-lg p-0.5 shrink-0 bg-slate-50">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.productId, item.optionIndex, item.quantity - 1)}
                          className="w-6 h-6 flex items-center justify-center rounded hover:bg-white text-slate-600"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold w-5 text-center">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.productId, item.optionIndex, item.quantity + 1)}
                          className="w-6 h-6 flex items-center justify-center rounded hover:bg-white text-slate-600"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.productId, item.optionIndex)}
                        className="p-1 text-slate-400 hover:text-rose-600 shrink-0"
                        title="Xóa"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </>
              )}
            </div>

            {/* Footer */}
            {cartItemsWithDetails.length > 0 && (
              <div className="p-5 border-t border-slate-200 bg-slate-50 space-y-3">
                <div className="space-y-1.5 text-xs text-slate-600">
                  <div className="flex justify-between">
                    <span>{language === 'vi' ? 'Tạm tính:' : 'Subtotal:'}</span>
                    <span className="font-bold text-slate-900">{formatVND(subtotalCart)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{language === 'vi' ? 'Phí vận chuyển:' : 'Shipping:'}</span>
                    <span>
                      {shippingFee === 0 ? (
                        <strong className="text-emerald-600">
                          {language === 'vi' ? 'Miễn phí' : 'Free'}
                        </strong>
                      ) : (
                        formatVND(shippingFee)
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm font-black text-slate-900 pt-2 border-t border-slate-200">
                    <span>{language === 'vi' ? 'Tổng thanh toán:' : 'Total:'}</span>
                    <span className="text-orange-600">{formatVND(totalCart)}</span>
                  </div>
                </div>

                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => {
                    closeAll();
                    setCheckoutError(null);
                    setFormLoadedAt(Date.now());
                    setCheckoutModalOpen(true);
                  }}
                  className="w-full shadow-md"
                >
                  <span>
                    {language === 'vi'
                      ? `Tiến Hành Đặt Hàng (${formatVND(totalCart)})`
                      : `Proceed to Checkout (${formatVND(totalCart)})`}
                  </span>
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </Button>

                <div className="text-center pt-1">
                  <Link
                    href="/contact"
                    onClick={closeAll}
                    className="text-[11px] text-slate-500 hover:text-orange-600 underline underline-offset-2"
                  >
                    {language === 'vi'
                      ? 'Cần mua sỉ / hợp tác đại lý? Gửi thông tin tại trang Liên hệ'
                      : 'Need wholesale / agency partnership? Contact us here'}
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Global Retail Checkout Modal */}
      {checkoutModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div
            className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-slate-200 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-orange-400 font-bold uppercase tracking-wider flex items-center gap-1">
                  <Truck className="w-3 h-3" />
                  <span>Giao hàng tận nơi toàn quốc</span>
                </span>
                <h3 className="text-base font-bold text-white mt-0.5">Xác Nhận Đơn Đặt Hàng</h3>
              </div>
              <button
                type="button"
                onClick={() => setCheckoutModalOpen(false)}
                className="text-slate-400 hover:text-white p-1"
              >
                ✕
              </button>
            </div>

            {orderSuccess ? (
              <div className="p-6 text-center space-y-4">
                <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 inline-block">
                    Mã Đơn: #{orderSuccess.orderId}
                  </span>
                  <h4 className="text-lg font-bold text-slate-900">Đặt Hàng Thành Công!</h4>
                  <p className="text-xs text-slate-600 leading-relaxed max-w-sm mx-auto">
                    Cảm ơn bạn đã đặt mua sản phẩm Vietcold Chain. Đơn hàng sẽ được giao đến{' '}
                    <strong>{orderSuccess.customer.address}</strong> trong 24h - 48h.
                  </p>
                </div>
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => {
                    setOrderSuccess(null);
                    setCheckoutModalOpen(false);
                  }}
                  className="px-6"
                >
                  Hoàn tất &amp; Tiếp tục mua sắm
                </Button>
              </div>
            ) : (
              <form onSubmit={handleCheckoutSubmit} className="p-6 space-y-4 text-xs">
                {/* Honeypot field: hidden from real users */}
                <input
                  type="text"
                  name="website_url"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />

                {checkoutError && (
                  <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-medium">
                    {checkoutError}
                  </div>
                )}

                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Họ và tên người nhận <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Nguyễn Văn A"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-slate-200 focus:outline-none focus:border-orange-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">
                      Số điện thoại <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="0912 345 678"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full h-10 px-3 rounded-lg border border-slate-200 focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Tỉnh / Thành phố</label>
                    <select
                      value={customerCity}
                      onChange={(e) => setCustomerCity(e.target.value)}
                      className="w-full h-10 px-2 rounded-lg border border-slate-200 bg-white"
                    >
                      <option value="TP. Hồ Chí Minh">TP. Hồ Chí Minh</option>
                      <option value="Hà Nội">Hà Nội</option>
                      <option value="Đà Nẵng">Đà Nẵng</option>
                      <option value="Bình Dương">Bình Dương</option>
                      <option value="Long An">Long An</option>
                      <option value="Tây Ninh">Tây Ninh</option>
                      <option value="Tỉnh thành khác">Tỉnh thành khác</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Địa chỉ nhận hàng chi tiết <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Số nhà, tên đường, phường/xã, quận/huyện..."
                    value={customerAddress}
                    onChange={(e) => setCustomerAddress(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-slate-200 focus:outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Ghi chú giao hàng (Tùy chọn)</label>
                  <input
                    type="text"
                    placeholder="Giao giờ hành chính, gọi trước khi giao..."
                    value={customerNote}
                    onChange={(e) => setCustomerNote(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-slate-200 focus:outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Phương thức thanh toán</label>
                  <div className="grid grid-cols-2 gap-2">
                    <label
                      className={`p-3 rounded-xl border flex items-center gap-2 cursor-pointer transition-all ${
                        selectedPayment === 'cod'
                          ? 'border-orange-500 bg-orange-50/50 text-orange-950 font-bold'
                          : 'border-slate-200'
                      }`}
                    >
                      <input
                        type="radio"
                        name="pay_global"
                        checked={selectedPayment === 'cod'}
                        onChange={() => setSelectedPayment('cod')}
                        className="text-orange-600"
                      />
                      <span>Thanh toán COD (Khi nhận)</span>
                    </label>

                    <label
                      className={`p-3 rounded-xl border flex items-center gap-2 cursor-pointer transition-all ${
                        selectedPayment === 'vietqr'
                          ? 'border-orange-500 bg-orange-50/50 text-orange-950 font-bold'
                          : 'border-slate-200'
                      }`}
                    >
                      <input
                        type="radio"
                        name="pay_global"
                        checked={selectedPayment === 'vietqr'}
                        onChange={() => setSelectedPayment('vietqr')}
                        className="text-orange-600"
                      />
                      <span>Chuyển khoản VietQR</span>
                    </label>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex justify-between items-center text-xs">
                  <span className="font-semibold text-slate-600">Tổng tiền thanh toán:</span>
                  <span className="text-base font-black text-orange-600">{formatVND(totalCart)}</span>
                </div>

                <div className="pt-2 flex justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setCheckoutModalOpen(false)}
                    className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-semibold"
                  >
                    Hủy
                  </button>
                  <Button type="submit" variant="primary" size="md" className="flex-1">
                    Xác Nhận Đặt Hàng Ngay
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
