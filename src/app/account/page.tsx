'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAppStore, RfqOrder } from '@/lib/store';
import { DICTIONARY } from '@/lib/i18n';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { 
  User, 
  Building, 
  FileText, 
  Clock, 
  LogOut, 
  LogIn, 
  ShieldCheck, 
  ArrowRight,
  Package,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

export default function AccountPage() {
  const { 
    currentUser, 
    loginUser, 
    registerUser, 
    logoutUser, 
    orders, 
    language 
  } = useAppStore();

  const t = DICTIONARY[language].account;

  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [accountError, setAccountError] = useState('');
  const [isSubmittingAccount, setIsSubmittingAccount] = useState(false);
  const [activeTab, setActiveTab] = useState<'orders' | 'profile'>('orders');

  const [registerData, setRegisterData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    country: 'Việt Nam',
    taxId: '',
    address: '',
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    loginUser(loginEmail, loginPass);
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setAccountError('');
    setIsSubmittingAccount(true);
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...registerData, password: registerPassword }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Không thể tạo tài khoản');
      registerUser(registerData);
      setRegisterPassword('');
    } catch (error: any) {
      setAccountError(error.message);
    } finally {
      setIsSubmittingAccount(false);
    }
  };

  const userOrders = currentUser 
    ? (orders || []).filter(o => {
        if (!o || !o.customer) return false;
        if (currentUser.isAdmin) return true;
        const custEmail = (o.customer.email || '').toLowerCase();
        const userEmail = (currentUser.email || '').toLowerCase();
        return custEmail === userEmail;
      })
    : (orders || []);

  const getStatusLabel = (status: RfqOrder['status']) => {
    switch (status) {
      case 'pending': return language === 'vi' ? 'Chờ tiếp nhận' : 'Awaiting Review';
      case 'contacting': return language === 'vi' ? 'Đang xử lý' : 'In Progress';
      case 'quoted': return language === 'vi' ? 'Đã gửi báo giá' : 'Quotation Dispatched';
      case 'closed': return language === 'vi' ? 'Đã xác nhận đơn' : 'Order Confirmed';
      case 'completed': return language === 'vi' ? 'Hoàn tất' : 'Completed';
      case 'cancelled': return language === 'vi' ? 'Đã hủy' : 'Cancelled';
    }
  };

  return (
    <div className="bg-white min-h-screen pb-24">
      
      {/* Header */}
      <div className="bg-vcc-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2">
          <span className="text-xs text-vcc-orange-400 font-bold uppercase tracking-wider block">
            {language === 'vi' ? 'Khu Vực Khách Hàng' : 'Customer Portal'}
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {t.title}
          </h1>
          <p className="text-xs sm:text-sm text-vcc-slate-300">
            {t.subtitle}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        {!currentUser ? (
          /* Login / Register Container */
          <div className="max-w-md mx-auto bg-vcc-slate-50 border border-vcc-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
            <div className="text-center mb-6 space-y-1">
              <h2 className="text-lg font-bold text-vcc-slate-900">
                {isRegisterMode ? t.registerTitle : t.loginTitle}
              </h2>
              <p className="text-xs text-vcc-slate-500">
                {language === 'vi' 
                  ? 'Đăng nhập để theo dõi đơn hàng và quản lý thông tin nhận hàng.' 
                  : 'Sign in to track your orders and manage delivery information.'}
              </p>
            </div>

            {isRegisterMode ? (
              <form onSubmit={handleRegister} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-semibold text-vcc-slate-700 mb-1">
                    {language === 'vi' ? 'Họ và tên' : 'Full Name'} *
                  </label>
                  <input
                    type="text"
                    required
                    value={registerData.name}
                    onChange={(e) => setRegisterData({ ...registerData, name: e.target.value })}
                    className="w-full h-10 px-3 rounded-lg border border-vcc-slate-200 bg-white text-xs focus:outline-none focus:border-vcc-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-vcc-slate-700 mb-1">
                    {t.companyName}
                  </label>
                  <input
                    type="text"
                    value={registerData.company}
                    onChange={(e) => setRegisterData({ ...registerData, company: e.target.value })}
                    placeholder={language === 'vi' ? 'Không bắt buộc' : 'Optional'}
                    className="w-full h-10 px-3 rounded-lg border border-vcc-slate-200 bg-white text-xs focus:outline-none focus:border-vcc-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-vcc-slate-700 mb-1">
                    {t.email} *
                  </label>
                  <input
                    type="email"
                    required
                    value={registerData.email}
                    onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                    className="w-full h-10 px-3 rounded-lg border border-vcc-slate-200 bg-white text-xs focus:outline-none focus:border-vcc-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-vcc-slate-700 mb-1">
                    {t.phone} *
                  </label>
                  <input
                    type="tel"
                    required
                    value={registerData.phone}
                    onChange={(e) => setRegisterData({ ...registerData, phone: e.target.value })}
                    className="w-full h-10 px-3 rounded-lg border border-vcc-slate-200 bg-white text-xs focus:outline-none focus:border-vcc-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-vcc-slate-700 mb-1">
                    {language === 'vi' ? 'Mật khẩu' : 'Password'} *
                  </label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={registerPassword}
                    onChange={(e) => setRegisterPassword(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-vcc-slate-200 bg-white text-xs focus:outline-none focus:border-vcc-orange-500"
                  />
                </div>
                {accountError && (
                  <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">{accountError}</div>
                )}
                <Button type="submit" variant="primary" size="md" className="w-full mt-2" disabled={isSubmittingAccount}>
                  {isSubmittingAccount ? (language === 'vi' ? 'Đang tạo tài khoản...' : 'Creating account...') : t.registerBtn}
                </Button>
                <div className="text-center pt-2">
                  <button
                    type="button"
                    onClick={() => setIsRegisterMode(false)}
                    className="text-xs text-vcc-orange-600 font-semibold hover:underline"
                  >
                    {language === 'vi' ? 'Đã có tài khoản? Đăng nhập' : 'Already have account? Sign in'}
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleLogin} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-semibold text-vcc-slate-700 mb-1">
                    {t.email}
                  </label>
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="email@example.com"
                    className="w-full h-10 px-3 rounded-lg border border-vcc-slate-200 bg-white text-xs focus:outline-none focus:border-vcc-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-vcc-slate-700 mb-1">
                    {t.password}
                  </label>
                  <input
                    type="password"
                    required
                    value={loginPass}
                    onChange={(e) => setLoginPass(e.target.value)}
                    placeholder="••••••••"
                    className="w-full h-10 px-3 rounded-lg border border-vcc-slate-200 bg-white text-xs focus:outline-none focus:border-vcc-orange-500"
                  />
                </div>
                <Button type="submit" variant="primary" size="md" className="w-full mt-2">
                  {t.loginBtn}
                </Button>
                <div className="text-center pt-2">
                  <button
                    type="button"
                    onClick={() => setIsRegisterMode(true)}
                    className="text-xs text-vcc-orange-600 font-semibold hover:underline"
                  >
                    {language === 'vi' ? 'Chưa có tài khoản? Đăng ký ngay' : 'New customer? Create an account'}
                  </button>
                </div>
              </form>
            )}
          </div>
        ) : (
          /* Logged In Dashboard */
          <div className="space-y-8">
            
            {/* Top Bar with user info */}
            <div className="p-6 rounded-2xl bg-vcc-slate-50 border border-vcc-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center text-vcc-orange-600 shrink-0 font-bold text-lg">
                  {currentUser.name ? currentUser.name.charAt(0) : (currentUser.company ? currentUser.company.charAt(0) : 'U')}
                </div>
                <div>
                  <h2 className="text-base font-bold text-vcc-slate-900">
                    {currentUser.name || currentUser.company}
                  </h2>
                  <p className="text-xs text-vcc-slate-500">
                    {currentUser.email} • {currentUser.phone} • {currentUser.country}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Link href="/products">
                  <Button variant="secondary" size="sm">
                    <span>{language === 'vi' ? 'Mua sắm ngay' : 'Shop Now'}</span>
                  </Button>
                </Link>
                <Button variant="outline" size="sm" onClick={logoutUser}>
                  <LogOut className="w-3.5 h-3.5 mr-1" />
                  <span>{t.logoutBtn}</span>
                </Button>
              </div>
            </div>

            {/* Tab navigation */}
            <div className="flex border-b border-vcc-slate-200 gap-6 text-sm font-semibold">
              <button
                type="button"
                onClick={() => setActiveTab('orders')}
                className={`pb-3 border-b-2 transition-colors ${
                  activeTab === 'orders'
                    ? 'border-vcc-orange-600 text-vcc-orange-600 font-bold'
                    : 'border-transparent text-vcc-slate-500 hover:text-vcc-slate-800'
                }`}
              >
                {t.tabOrders} ({userOrders.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('profile')}
                className={`pb-3 border-b-2 transition-colors ${
                  activeTab === 'profile'
                    ? 'border-vcc-orange-600 text-vcc-orange-600 font-bold'
                    : 'border-transparent text-vcc-slate-500 hover:text-vcc-slate-800'
                }`}
              >
                {t.tabProfile}
              </button>
            </div>

            {/* Orders Tab */}
            {activeTab === 'orders' && (
              <div className="space-y-4">
                {userOrders.length === 0 ? (
                  <div className="text-center py-16 bg-vcc-slate-50 rounded-xl border border-vcc-slate-200 space-y-2">
                    <FileText className="w-10 h-10 text-vcc-slate-400 mx-auto" />
                    <p className="text-sm font-semibold text-vcc-slate-700">{t.noOrders}</p>
                    <Link href="/products" className="inline-block pt-2">
                      <Button variant="secondary" size="sm">
                        {language === 'vi' ? 'Khám phá sản phẩm sấy' : 'Explore Freeze-Dried Products'}
                      </Button>
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {userOrders.map((order) => (
                      <div
                        key={order.id}
                        className="p-5 rounded-xl border border-vcc-slate-200 bg-white hover:border-vcc-slate-300 transition-all space-y-3"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-vcc-slate-100 pb-3">
                          <div className="flex items-center gap-3">
                            <span className="font-mono font-bold text-sm text-vcc-slate-900 bg-vcc-slate-100 px-2.5 py-1 rounded">
                              #{order.id}
                            </span>
                            <span className="text-xs text-vcc-slate-500">
                              {new Date(order.createdAt).toLocaleDateString('vi-VN')} {new Date(order.createdAt).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            <Badge status={order.status}>
                              {getStatusLabel(order.status)}
                            </Badge>
                          </div>
                        </div>

                        {/* Order Items */}
                        <div className="space-y-2">
                          <span className="text-[11px] font-bold text-vcc-slate-500 uppercase tracking-wider block">
                            {language === 'vi' ? 'Sản phẩm trong đơn hàng:' : 'Ordered Items:'}
                          </span>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {(order.items || []).map((it, idx) => {
                              const title = typeof it.productTitle === 'string'
                                ? it.productTitle
                                : (it.productTitle?.[language] || it.productTitle?.vi || it.productId || 'Sản phẩm');
                              return (
                                <div key={idx} className="p-2.5 rounded-lg bg-vcc-slate-50 border border-vcc-slate-100 text-xs flex justify-between items-center">
                                  <div>
                                    <span className="font-semibold text-vcc-slate-800 block">
                                      {title}
                                    </span>
                                    <span className="text-[11px] text-vcc-slate-500">
                                      {it.packaging === 'bulk' ? (language === 'vi' ? 'Đóng thùng sỉ' : 'Bulk') : it.packaging === 'oem' ? (language === 'vi' ? 'Gia công OEM' : 'OEM') : (language === 'vi' ? 'Mẫu thử' : 'Sample')}
                                    </span>
                                  </div>
                                  <span className="font-bold text-vcc-slate-900 bg-white px-2 py-0.5 rounded border border-vcc-slate-200">
                                    {it.quantity} {it.unit}
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        {/* Sales Notes / Timeline */}
                        {order.salesNotes && (
                          <div className="p-3 rounded-lg bg-sky-50/70 border border-sky-100 text-xs text-sky-900 flex items-start gap-2">
                            <Clock className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                            <div>
                              <strong className="block font-semibold">
                                {language === 'vi' ? 'Thông báo trạng thái đơn hàng:' : 'Order Status Update:'}
                              </strong>
                              <span>{order.salesNotes}</span>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div className="max-w-2xl bg-vcc-slate-50 border border-vcc-slate-200 rounded-2xl p-6 space-y-4">
                <h3 className="text-base font-bold text-vcc-slate-900">
                  {language === 'vi' ? 'Thông Tin Cá Nhân & Tài Khoản' : 'Account & Profile Information'}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block text-vcc-slate-500 mb-1">{t.companyName}</label>
                    <input
                      type="text"
                      disabled
                      value={currentUser.company}
                      className="w-full h-10 px-3 rounded-lg border border-vcc-slate-200 bg-white font-medium text-vcc-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-vcc-slate-500 mb-1">{t.email}</label>
                    <input
                      type="text"
                      disabled
                      value={currentUser.email}
                      className="w-full h-10 px-3 rounded-lg border border-vcc-slate-200 bg-white font-medium text-vcc-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-vcc-slate-500 mb-1">{t.phone}</label>
                    <input
                      type="text"
                      disabled
                      value={currentUser.phone}
                      className="w-full h-10 px-3 rounded-lg border border-vcc-slate-200 bg-white font-medium text-vcc-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-vcc-slate-500 mb-1">{t.country}</label>
                    <input
                      type="text"
                      disabled
                      value={currentUser.country}
                      className="w-full h-10 px-3 rounded-lg border border-vcc-slate-200 bg-white font-medium text-vcc-slate-900"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-vcc-slate-500 mb-1">{t.address}</label>
                    <input
                      type="text"
                      disabled
                      value={currentUser.address || 'KCN Hiệp Phước, TP. Hồ Chí Minh'}
                      className="w-full h-10 px-3 rounded-lg border border-vcc-slate-200 bg-white font-medium text-vcc-slate-900"
                    />
                  </div>
                </div>
              </div>
            )}

          </div>
        )}
      </div>

    </div>
  );
}
