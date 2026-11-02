'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  ShieldCheck, 
  Lock, 
  LogOut, 
  FileText, 
  Package, 
  Users, 
  CheckCircle, 
  Clock, 
  Search, 
  Download, 
  PhoneCall, 
  ExternalLink,
  RefreshCw,
  Filter,
  Eye,
  AlertCircle,
  Truck,
  Mail,
  Building,
  CheckCircle2,
  XCircle,
  MessageSquare,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { AppOrder, OrderStatus } from '@/types/order';

export default function ManagerPortalPage() {
  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState<{ name: string; email: string; role: string } | null>(null);
  const [email, setEmail] = useState('manager@vietcoldchain.vn');
  const [password, setPassword] = useState('manager123');
  const [loginError, setLoginError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Orders State
  const [orders, setOrders] = useState<AppOrder[]>([]);
  const [isLoadingOrders, setIsLoadingOrders] = useState(false);
  const [activeTab, setActiveTab] = useState<'all' | 'bulk' | 'retail'>('bulk');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Selected Order for Detail & Status Update Modal
  const [selectedOrder, setSelectedOrder] = useState<AppOrder | null>(null);
  const [editStatus, setEditStatus] = useState<OrderStatus>('pending');
  const [editSalesNotes, setEditSalesNotes] = useState('');
  const [isSavingStatus, setIsSavingStatus] = useState(false);
  const [saveSuccessMsg, setSaveSuccessMsg] = useState('');

  // Check initial session
  useEffect(() => {
    checkCurrentSession();
  }, []);

  const checkCurrentSession = async () => {
    try {
      const res = await fetch('/api/auth/me');
      const data = await res.json();
      if (data.authenticated && data.user && ['ADMIN', 'MANAGER', 'SALE'].includes(data.user.role)) {
        setIsAuthenticated(true);
        setCurrentUser(data.user);
        fetchOrders();
      }
    } catch {
      // Not logged in
    }
  };

  const fetchOrders = async () => {
    setIsLoadingOrders(true);
    try {
      const res = await fetch('/api/admin/orders?limit=100');
      const data = await res.json();
      if (data.success && data.orders) {
        setOrders(data.orders);
      }
    } catch (err) {
      console.error('Failed to fetch orders:', err);
    } finally {
      setIsLoadingOrders(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setIsLoggingIn(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password: password.trim() }),
      });
      const data = await res.json();

      if (res.ok && data.success && data.user) {
        if (!['ADMIN', 'MANAGER', 'SALE'].includes(data.user.role)) {
          setLoginError('Tài khoản của bạn không có quyền truy cập cổng Quản lý/Sales.');
          return;
        }
        setIsAuthenticated(true);
        setCurrentUser(data.user);
        fetchOrders();
      } else {
        setLoginError(data.message || 'Email hoặc mật khẩu không chính xác');
      }
    } catch (err) {
      console.error('Login error:', err);
      setLoginError('Lỗi kết nối máy chủ');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } finally {
      setIsAuthenticated(false);
      setCurrentUser(null);
      setOrders([]);
    }
  };

  const openOrderDetail = (order: AppOrder) => {
    setSelectedOrder(order);
    setEditStatus(order.status);
    setEditSalesNotes(order.salesNotes || '');
    setSaveSuccessMsg('');
  };

  const handleSaveOrderStatus = async () => {
    if (!selectedOrder) return;
    setIsSavingStatus(true);
    setSaveSuccessMsg('');

    try {
      const res = await fetch(`/api/admin/orders/${selectedOrder.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: editStatus,
          salesNotes: editSalesNotes,
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setSaveSuccessMsg('Đã cập nhật trạng thái đơn thành công vào cơ sở dữ liệu!');
        setSelectedOrder((prev) => prev ? { ...prev, status: editStatus, salesNotes: editSalesNotes } : null);
        fetchOrders();
      } else {
        alert(data.message || 'Lỗi cập nhật đơn hàng');
      }
    } catch (err) {
      console.error('Error saving order status:', err);
      alert('Không thể lưu vào database');
    } finally {
      setIsSavingStatus(false);
    }
  };

  // Filtered orders list
  const filteredOrders = useMemo(() => {
    return orders.filter((o) => {
      // Tab filter
      if (activeTab === 'bulk' && o.orderType !== 'B2B_RFQ') return false;
      if (activeTab === 'retail' && o.orderType !== 'B2C_RETAIL') return false;

      // Status filter
      if (statusFilter !== 'all' && o.status !== statusFilter) return false;

      // Search filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const numMatch = o.orderNumber?.toLowerCase().includes(q);
        const nameMatch = o.customerName?.toLowerCase().includes(q);
        const phoneMatch = o.customerPhone?.toLowerCase().includes(q);
        const emailMatch = o.customerEmail?.toLowerCase().includes(q);
        const companyMatch = o.customerCompany?.toLowerCase().includes(q);
        return Boolean(numMatch || nameMatch || phoneMatch || emailMatch || companyMatch);
      }

      return true;
    });
  }, [orders, activeTab, statusFilter, searchQuery]);

  // Summary counts
  const totalOrdersCount = orders.length;
  const bulkOrdersCount = orders.filter((o) => o.orderType === 'B2B_RFQ').length;
  const retailOrdersCount = orders.filter((o) => o.orderType === 'B2C_RETAIL').length;
  const pendingOrdersCount = orders.filter((o) => o.status === 'pending').length;
  const closedOrdersCount = orders.filter((o) => o.status === 'closed' || o.status === 'completed').length;

  // CSV Export for Sales/Logistics
  const exportCsv = () => {
    const headers = [
      'Mã Đơn',
      'Loại Đơn',
      'Ngày Đặt',
      'Khách Hàng',
      'Công Ty',
      'Số Điện Thoại',
      'Email',
      'Trạng Thái',
      'Mặt Hàng & Số Lượng',
      'Tổng Tiền / Incoterms',
      'Ghi Chú Khách',
      'Ghi Chú Sales',
    ];

    const rows = filteredOrders.map((o) => [
      `"${o.orderNumber}"`,
      o.orderType === 'B2B_RFQ' ? '"SỈ B2B (ĐẶT LỚN)"' : '"MUA LẺ ONLINE"',
      `"${new Date(o.createdAt).toLocaleString('vi-VN')}"`,
      `"${o.customerName}"`,
      `"${o.customerCompany || ''}"`,
      `"${o.customerPhone}"`,
      `"${o.customerEmail}"`,
      `"${o.status.toUpperCase()}"`,
      `"${o.items?.map((i) => `${i.productTitleVi} (${i.quantity} ${i.unit || 'gói'})`).join('; ') || ''}"`,
      o.orderType === 'B2B_RFQ' ? `"${o.incoterms || 'FOB'}"` : `"${o.total.toLocaleString('vi-VN')} đ"`,
      `"${(o.notes || '').replace(/"/g, '""')}"`,
      `"${(o.salesNotes || '').replace(/"/g, '""')}"`,
    ]);

    const csvContent = '\uFEFF' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `VCC_Danh_Sach_Don_Hang_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Status Badge Helper
  const renderStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case 'pending':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-50 text-amber-800 border border-amber-200">
            <Clock className="w-3 h-3 text-amber-600" />
            <span>Mới tiếp nhận / Chờ gọi</span>
          </span>
        );
      case 'contacting':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-sky-50 text-sky-800 border border-sky-200">
            <PhoneCall className="w-3 h-3 text-sky-600" />
            <span>Đang liên hệ / Gửi mẫu</span>
          </span>
        );
      case 'quoted':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-purple-50 text-purple-800 border border-purple-200">
            <FileText className="w-3 h-3 text-purple-600" />
            <span>Đã gửi bảng báo giá</span>
          </span>
        );
      case 'closed':
      case 'completed':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
            <span>Đã chốt hợp đồng / Hoàn tất</span>
          </span>
        );
      case 'cancelled':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-rose-50 text-rose-800 border border-rose-200">
            <XCircle className="w-3 h-3 text-rose-600" />
            <span>Đã hủy</span>
          </span>
        );
      default:
        return <span>{status}</span>;
    }
  };

  // 1. LOGIN SCREEN
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-200 p-8 space-y-6">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-orange-500/10 text-orange-600 flex items-center justify-center mx-auto border border-orange-500/20">
              <Lock className="w-7 h-7" />
            </div>
            <div className="inline-block px-3 py-1 rounded-full bg-orange-50 text-orange-800 font-bold text-xs uppercase tracking-wider">
              Hệ Thống Nội Bộ Vietcold Chain
            </div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              Cổng Điều Hành Bán Hàng
            </h1>
            <p className="text-xs text-slate-500">
              Dành riêng cho Ban Quản lý, Giám sát và Đội ngũ Sales tiếp nhận, xử lý đơn đặt hàng.
            </p>
          </div>

          {loginError && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4 text-xs">
            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Email Quản lý / Sales
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="manager@vietcoldchain.vn"
                  className="w-full h-11 pl-9 pr-3 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Mật khẩu
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full h-11 pl-9 pr-3 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                />
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="md"
              disabled={isLoggingIn}
              className="w-full h-11 text-xs font-bold"
            >
              {isLoggingIn ? 'Đang xác thực bảo mật...' : 'Đăng Nhập Cổng Điều Hành'}
            </Button>
          </form>

          {/* Quick Credential Hints for Convenience */}
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-600 space-y-1.5">
            <span className="font-bold text-slate-800 block">Tài khoản được cấp quyền:</span>
            <div className="flex justify-between items-center text-slate-600">
              <span>👤 <strong>Quản lý:</strong> manager@vietcoldchain.vn</span>
              <code className="text-orange-700 bg-orange-50 px-1.5 py-0.5 rounded">manager123</code>
            </div>
            <div className="flex justify-between items-center text-slate-600">
              <span>👤 <strong>Sales:</strong> sale@vietcoldchain.vn</span>
              <code className="text-orange-700 bg-orange-50 px-1.5 py-0.5 rounded">sale123</code>
            </div>
            <div className="flex justify-between items-center text-slate-600">
              <span>👤 <strong>Admin:</strong> admin@vietcoldchain.vn</span>
              <code className="text-orange-700 bg-orange-50 px-1.5 py-0.5 rounded">admin123</code>
            </div>
          </div>

          <div className="text-center pt-2">
            <Link href="/" className="text-xs text-slate-500 hover:text-slate-800 font-medium">
              ← Quay lại trang chủ Vietcold Chain
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // 2. MAIN DASHBOARD SCREEN
  return (
    <div className="min-h-screen bg-slate-100 font-sans pb-28">
      
      {/* Top Navbar */}
      <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-30 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-lg font-black tracking-tight text-white">
                VIETCOLD <span className="text-orange-500">CHAIN</span>
              </span>
            </Link>
            <span className="hidden sm:inline-block px-2.5 py-1 rounded bg-orange-500/20 text-orange-400 text-xs font-mono font-bold border border-orange-500/30">
              SALES &amp; MANAGER PORTAL
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <div className="hidden md:flex flex-col text-right">
              <span className="font-bold text-white">{currentUser?.name || 'Quản lý bán hàng'}</span>
              <span className="text-slate-400 text-[11px]">{currentUser?.email} ({currentUser?.role})</span>
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={handleLogout}
              className="border-slate-700 text-slate-300 hover:bg-slate-800 h-9"
            >
              <LogOut className="w-3.5 h-3.5 mr-1.5" />
              <span>Đăng xuất</span>
            </Button>
          </div>

        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-6">
        
        {/* Page Title & Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Bảng Điều Hành Đơn Hàng &amp; Yêu Cầu Đặt Sỉ
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Theo dõi danh sách khách đặt mua số lượng lớn (B2B) và đơn hàng mua lẻ trực tuyến thời gian thực từ cơ sở dữ liệu.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={fetchOrders}
              disabled={isLoadingOrders}
              className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:text-slate-900 hover:border-slate-300 text-xs font-semibold flex items-center gap-1.5 shadow-2xs transition-colors"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoadingOrders ? 'animate-spin' : ''}`} />
              <span>{isLoadingOrders ? 'Đang tải...' : 'Làm mới dữ liệu'}</span>
            </button>

            <button
              type="button"
              onClick={exportCsv}
              className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Xuất Excel / CSV</span>
            </button>
          </div>
        </div>

        {/* 4 Summary Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-1">
            <span className="text-xs font-semibold text-slate-500">Tổng toàn bộ đơn</span>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-black text-slate-900">{totalOrdersCount}</span>
              <span className="text-xs text-slate-400">đơn</span>
            </div>
            <span className="text-[11px] text-slate-500 block pt-1 border-t border-slate-100">
              Bao gồm cả B2B và B2C
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-1">
            <span className="text-xs font-bold text-amber-700">Đơn mới cần gọi ngay</span>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-black text-amber-600">{pendingOrdersCount}</span>
              <span className="text-xs text-amber-600/70">chờ liên hệ</span>
            </div>
            <span className="text-[11px] text-amber-700/80 block pt-1 border-t border-slate-100">
              Ưu tiên phản hồi trong 24h
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-1">
            <span className="text-xs font-bold text-orange-700">Yêu cầu đặt sỉ số lượng lớn</span>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-black text-orange-600">{bulkOrdersCount}</span>
              <span className="text-xs text-orange-600/70">hợp đồng B2B</span>
            </div>
            <span className="text-[11px] text-orange-700/80 block pt-1 border-t border-slate-100">
              Xuất khẩu &amp; Đại lý phân phối
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-1">
            <span className="text-xs font-bold text-emerald-700">Đơn đã chốt / Hoàn tất</span>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-black text-emerald-600">{closedOrdersCount}</span>
              <span className="text-xs text-emerald-600/70">thành công</span>
            </div>
            <span className="text-[11px] text-emerald-700/80 block pt-1 border-t border-slate-100">
              Hiệu suất bán hàng tích cực
            </span>
          </div>
        </div>

        {/* Tab Selection & Filter Bar */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-4 shadow-2xs">
          
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            
            {/* Tabs */}
            <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl text-xs font-bold w-fit">
              <button
                type="button"
                onClick={() => setActiveTab('bulk')}
                className={`px-4 py-2 rounded-lg transition-all flex items-center gap-2 ${
                  activeTab === 'bulk'
                    ? 'bg-orange-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Package className="w-3.5 h-3.5" />
                <span>ĐẶT SỐ LƯỢNG LỚN (B2B)</span>
                <span className="ml-1 px-1.5 py-0.2 rounded-full text-[10px] bg-white/20">
                  {bulkOrdersCount}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('retail')}
                className={`px-4 py-2 rounded-lg transition-all flex items-center gap-2 ${
                  activeTab === 'retail'
                    ? 'bg-orange-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Truck className="w-3.5 h-3.5" />
                <span>ĐƠN MUA LẺ ONLINE</span>
                <span className="ml-1 px-1.5 py-0.2 rounded-full text-[10px] bg-white/20">
                  {retailOrdersCount}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('all')}
                className={`px-4 py-2 rounded-lg transition-all flex items-center gap-2 ${
                  activeTab === 'all'
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <span>Tất cả ({totalOrdersCount})</span>
              </button>
            </div>

            {/* Status Filter Dropdown */}
            <div className="flex items-center gap-2">
              <Filter className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-xs font-semibold text-slate-600">Trạng thái:</span>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="h-9 px-3 rounded-xl border border-slate-200 text-xs bg-white text-slate-800 font-semibold focus:outline-none focus:border-orange-500"
              >
                <option value="all">Tất cả trạng thái</option>
                <option value="pending">Chờ xử lý / Mới nhận</option>
                <option value="contacting">Đang liên hệ / Gửi mẫu</option>
                <option value="quoted">Đã báo giá</option>
                <option value="closed">Đã chốt hợp đồng</option>
                <option value="completed">Hoàn tất giao hàng</option>
                <option value="cancelled">Đã hủy</option>
              </select>
            </div>

          </div>

          {/* Search Box */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Tìm kiếm theo mã đơn, họ tên khách hàng, công ty, số điện thoại hoặc email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-10 pl-10 pr-4 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
            />
          </div>

        </div>

        {/* Table of Orders */}
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs">
          
          <div className="p-4 border-b border-slate-100 flex items-center justify-between text-xs">
            <span className="font-bold text-slate-800">
              Kết quả hiển thị: <strong>{filteredOrders.length}</strong> đơn hàng
            </span>
            <span className="text-slate-400">
              Dữ liệu đồng bộ trực tiếp từ Database PostgreSQL
            </span>
          </div>

          {filteredOrders.length === 0 ? (
            <div className="text-center py-20 space-y-3">
              <FileText className="w-12 h-12 text-slate-300 mx-auto" />
              <p className="text-base font-bold text-slate-800">
                Chưa có đơn hàng nào phù hợp với bộ lọc
              </p>
              <p className="text-xs text-slate-500">
                Hãy thử đổi trạng thái hoặc xóa từ khóa tìm kiếm để xem các đơn khác.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200 uppercase tracking-wider text-[11px]">
                  <tr>
                    <th className="py-3.5 px-4">Mã đơn &amp; Ngày đặt</th>
                    <th className="py-3.5 px-4">Khách hàng &amp; Công ty</th>
                    <th className="py-3.5 px-4">Liên hệ nhanh</th>
                    <th className="py-3.5 px-4">Mặt hàng &amp; Số lượng</th>
                    <th className="py-3.5 px-4">Trạng thái xử lý</th>
                    <th className="py-3.5 px-4">Ghi chú Sales</th>
                    <th className="py-3.5 px-4 text-right">Thao tác</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {filteredOrders.map((order) => {
                    return (
                      <tr key={order.id} className="hover:bg-slate-50/80 transition-colors">
                        
                        {/* Order Code & Type */}
                        <td className="py-4 px-4 align-top">
                          <div className="space-y-1">
                            <span className="font-mono font-bold text-slate-900 block">
                              #{order.orderNumber}
                            </span>
                            <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold ${
                              order.orderType === 'B2B_RFQ' 
                                ? 'bg-orange-100 text-orange-800' 
                                : 'bg-emerald-100 text-emerald-800'
                            }`}>
                              {order.orderType === 'B2B_RFQ' ? 'SỈ B2B (ĐẶT LỚN)' : 'MUA LẺ'}
                            </span>
                            <span className="text-[11px] text-slate-400 block">
                              {new Date(order.createdAt).toLocaleString('vi-VN')}
                            </span>
                          </div>
                        </td>

                        {/* Customer Info */}
                        <td className="py-4 px-4 align-top">
                          <div className="space-y-1">
                            <span className="font-bold text-slate-900 block text-xs">
                              {order.customerName}
                            </span>
                            {order.customerCompany && (
                              <span className="text-[11px] text-slate-600 flex items-center gap-1 font-medium">
                                <Building className="w-3 h-3 text-slate-400 shrink-0" />
                                {order.customerCompany}
                              </span>
                            )}
                            {order.customerCountry && order.customerCountry !== 'Vietnam' && (
                              <span className="text-[10px] text-indigo-700 bg-indigo-50 px-1.5 py-0.2 rounded font-semibold inline-block">
                                🌍 {order.customerCountry}
                              </span>
                            )}
                          </div>
                        </td>

                        {/* Quick Contact Buttons */}
                        <td className="py-4 px-4 align-top">
                          <div className="space-y-1.5">
                            <a
                              href={`tel:${order.customerPhone}`}
                              className="inline-flex items-center gap-1 text-xs font-bold text-orange-600 hover:text-orange-700 hover:underline"
                            >
                              <PhoneCall className="w-3.5 h-3.5" />
                              <span>{order.customerPhone}</span>
                            </a>

                            <div className="flex items-center gap-2">
                              <a
                                href={`https://zalo.me/${order.customerPhone.replace(/[^0-9]/g, '')}`}
                                target="_blank"
                                rel="noreferrer"
                                className="text-[10.5px] px-2 py-0.5 rounded bg-blue-50 text-blue-700 font-semibold hover:bg-blue-100 border border-blue-200"
                              >
                                Nhắn Zalo
                              </a>

                              {order.customerEmail && order.customerEmail !== 'inquiry@vietcoldchain.vn' && (
                                <a
                                  href={`mailto:${order.customerEmail}`}
                                  className="text-[10.5px] px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-medium hover:bg-slate-200"
                                >
                                  Gửi Email
                                </a>
                              )}
                            </div>
                          </div>
                        </td>

                        {/* Products Requested */}
                        <td className="py-4 px-4 align-top max-w-xs">
                          <div className="space-y-1.5">
                            {order.items && order.items.length > 0 ? (
                              order.items.map((item, idx) => (
                                <div key={idx} className="text-xs">
                                  <span className="font-semibold text-slate-800">
                                    • {item.productTitleVi}
                                  </span>
                                  <span className="text-orange-600 font-bold ml-1">
                                    x{item.quantity} {item.unit || (order.orderType === 'B2B_RFQ' ? 'kg' : 'gói')}
                                  </span>
                                  {item.packaging && (
                                    <span className="text-[10px] text-slate-400 block pl-2.5">
                                      Quy cách: {item.packaging.toUpperCase()}
                                    </span>
                                  )}
                                </div>
                              ))
                            ) : (
                              <span className="text-slate-400 italic">Chi tiết theo form yêu cầu</span>
                            )}

                            {order.total > 0 && (
                              <div className="pt-1 text-[11px] font-bold text-slate-900 border-t border-slate-100">
                                Tổng tiền: <strong className="text-emerald-600">{order.total.toLocaleString('vi-VN')} đ</strong>
                              </div>
                            )}
                          </div>
                        </td>

                        {/* Status */}
                        <td className="py-4 px-4 align-top">
                          {renderStatusBadge(order.status)}
                        </td>

                        {/* Sales Notes Preview */}
                        <td className="py-4 px-4 align-top max-w-[200px]">
                          {order.salesNotes ? (
                            <p className="text-[11px] text-slate-600 line-clamp-2 bg-slate-50 p-1.5 rounded border border-slate-100">
                              💬 {order.salesNotes}
                            </p>
                          ) : (
                            <span className="text-[11px] text-slate-400 italic">Chưa có ghi chú</span>
                          )}
                        </td>

                        {/* Action: Open Modal */}
                        <td className="py-4 px-4 align-top text-right">
                          <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => openOrderDetail(order)}
                            className="text-xs h-8 px-3"
                          >
                            <Eye className="w-3.5 h-3.5 mr-1" />
                            <span>Xử lý đơn</span>
                          </Button>
                        </td>

                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

        </div>

      </div>

      {/* DETAIL & UPDATE STATUS MODAL */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div 
            className="relative bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between">
              <div>
                <span className="text-[11px] font-mono font-bold text-orange-400 block uppercase">
                  Chi tiết đơn hàng #{selectedOrder.orderNumber}
                </span>
                <h3 className="text-lg font-bold text-white">
                  Xử Lý &amp; Cập Nhật Trạng Thái
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/10"
              >
                ✕
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-5 text-xs max-h-[75vh] overflow-y-auto">
              
              {saveSuccessMsg && (
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{saveSuccessMsg}</span>
                </div>
              )}

              {/* Customer Box */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <span className="font-bold text-slate-800 uppercase tracking-wide text-[11px] block">
                  Thông tin đối tác / Khách hàng
                </span>
                <div className="grid grid-cols-2 gap-3 text-slate-700">
                  <div>
                    <span className="text-slate-400 block">Họ và tên:</span>
                    <strong className="text-slate-900">{selectedOrder.customerName}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Số điện thoại:</span>
                    <a href={`tel:${selectedOrder.customerPhone}`} className="text-orange-600 font-bold hover:underline">
                      {selectedOrder.customerPhone}
                    </a>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Email:</span>
                    <span>{selectedOrder.customerEmail}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Công ty:</span>
                    <span>{selectedOrder.customerCompany || 'Khách lẻ / Không ghi'}</span>
                  </div>
                  {selectedOrder.address && (
                    <div className="col-span-2">
                      <span className="text-slate-400 block">Địa chỉ nhận hàng / Incoterms:</span>
                      <span className="font-medium">{selectedOrder.address}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Items Table */}
              <div className="space-y-2">
                <span className="font-bold text-slate-800 uppercase tracking-wide text-[11px] block">
                  Danh sách mặt hàng yêu cầu
                </span>
                <div className="border border-slate-200 rounded-xl overflow-hidden">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-100 text-slate-600 font-bold">
                      <tr>
                        <th className="py-2.5 px-3">Tên sản phẩm</th>
                        <th className="py-2.5 px-3">Số lượng</th>
                        <th className="py-2.5 px-3">Quy cách đóng gói</th>
                        <th className="py-2.5 px-3 text-right">Đơn giá / Ghi chú</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {selectedOrder.items?.map((item, idx) => (
                        <tr key={idx}>
                          <td className="py-2.5 px-3 font-semibold text-slate-900">{item.productTitleVi}</td>
                          <td className="py-2.5 px-3 font-bold text-orange-600">{item.quantity} {item.unit || 'kg'}</td>
                          <td className="py-2.5 px-3 text-slate-600">{item.packaging || 'Bulk thùng 10kg'}</td>
                          <td className="py-2.5 px-3 text-right text-slate-500">
                            {item.price > 0 ? `${item.price.toLocaleString('vi-VN')} đ` : (item.customNotes || 'Báo giá theo MOQ')}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Customer Notes */}
              {selectedOrder.notes && (
                <div className="p-3.5 rounded-xl bg-amber-50/60 border border-amber-200/80 text-amber-900 space-y-1">
                  <span className="font-bold text-[11px] block">Ghi chú của khách hàng khi đặt:</span>
                  <p className="leading-relaxed">{selectedOrder.notes}</p>
                </div>
              )}

              {/* Status & Sales Notes Update Area */}
              <div className="border-t border-slate-200 pt-4 space-y-4">
                <span className="font-bold text-slate-900 uppercase tracking-wide text-[11px] block">
                  Cập nhật tiến độ xử lý (Sales &amp; Manager)
                </span>

                <div>
                  <label className="block font-bold text-slate-700 mb-1.5">
                    Trạng thái đơn hàng
                  </label>
                  <select
                    value={editStatus}
                    onChange={(e) => setEditStatus(e.target.value as OrderStatus)}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-xs font-semibold bg-white text-slate-900 focus:outline-none focus:border-orange-500"
                  >
                    <option value="pending">⏳ Mới tiếp nhận / Chờ Sales liên hệ</option>
                    <option value="contacting">📞 Sales đang liên hệ / Tư vấn mẫu thử</option>
                    <option value="quoted">📄 Đã gửi bảng báo giá chi tiết</option>
                    <option value="closed">🤝 Đã chốt đơn hàng / Ký hợp đồng</option>
                    <option value="completed">✅ Hoàn tất giao nhận &amp; Thanh toán</option>
                    <option value="cancelled">❌ Đã hủy đơn</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1.5">
                    Ghi chú nội bộ của Sales (Lưu vết cuộc gọi, hẹn gửi mẫu, điều khoản giá...)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Ví dụ: Đã gọi khách lúc 10h, khách cần 500kg sầu riêng sấy xuất khẩu CIF Cát Lái, hẹn gửi COA qua email thứ 6..."
                    value={editSalesNotes}
                    onChange={(e) => setEditSalesNotes(e.target.value)}
                    className="w-full p-3 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-orange-500"
                  />
                </div>
              </div>

            </div>

            {/* Modal Footer */}
            <div className="bg-slate-50 px-6 py-4 flex items-center justify-between border-t border-slate-100">
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs font-semibold"
              >
                Đóng
              </button>

              <Button
                variant="primary"
                size="md"
                disabled={isSavingStatus}
                onClick={handleSaveOrderStatus}
                className="px-6"
              >
                {isSavingStatus ? 'Đang lưu vào Database...' : 'Lưu Trạng Thái & Ghi Chú'}
              </Button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
