'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useAppStore, RfqOrder, RfqStatus } from '@/lib/store';
import { Product } from '@/lib/products-data';
import { DICTIONARY } from '@/lib/i18n';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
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
  Plus, 
  Trash2, 
  Edit3, 
  ExternalLink,
  ChevronDown,
  Eye,
  Filter
} from 'lucide-react';

export default function AdminPortalPage() {
  const { 
    orders, 
    updateRfqStatus, 
    products, 
    addProduct, 
    updateProduct, 
    deleteProduct, 
    language 
  } = useAppStore();

  const t = DICTIONARY[language].admin;

  // Admin authentication state
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [adminEmail, setAdminEmail] = useState('admin@vietcoldchain.vn');
  const [adminPassword, setAdminPassword] = useState('admin123');
  const [loginError, setLoginError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [dbOrders, setDbOrders] = useState<RfqOrder[] | null>(null);

  // Fetch real orders from PostgreSQL
  const fetchDbOrders = async () => {
    try {
      const res = await fetch('/api/admin/orders');
      const data = await res.json();
      if (data.success && data.orders) {
        const mapped: RfqOrder[] = data.orders.map((o: any) => ({
          id: o.orderNumber || o.id,
          createdAt: o.createdAt,
          status: o.status,
          salesNotes: o.salesNotes || '',
          customer: {
            name: o.customerName,
            company: o.customerCompany || o.customerName,
            email: o.customerEmail,
            phone: o.customerPhone,
            country: o.customerCountry || 'Việt Nam',
            portOrAddress: o.address || '',
            incoterm: o.incoterms || 'FOB',
            notes: o.notes || '',
          },
          items: o.items.map((i: any) => ({
            productId: i.productId || '',
            productTitle: { vi: i.productTitleVi, en: i.productTitleEn || i.productTitleVi },
            quantity: i.quantity,
            unit: i.unit || 'kg',
            packaging: (i.packaging || 'bulk') as any,
            customNotes: i.customNotes || '',
          })),
        }));
        setDbOrders(mapped);
      }
    } catch (err) {
      console.warn('Backend DB orders not reachable, falling back to local store');
    }
  };

  // Navigation tabs
  const [activeTab, setActiveTab] = useState<'rfqs' | 'products' | 'customers'>('rfqs');

  // RFQ filters & detail modal
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchRfq, setSearchRfq] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<RfqOrder | null>(null);
  const [editSalesNotes, setEditSalesNotes] = useState('');
  const [editStatus, setEditStatus] = useState<RfqStatus>('pending');

  // Product CRUD modal state
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [productForm, setProductForm] = useState<Partial<Product>>({
    id: '',
    slug: '',
    category: 'freeze_dried',
    title: { vi: '', en: '' },
    subtitle: { vi: '', en: '' },
    moisture: '< 5.0%',
    shelfLife: { vi: '18 tháng', en: '18 months' },
    packaging: { vi: 'Thùng carton 10kg', en: '10kg carton' },
    moq: '200 kg',
    storageTemp: { vi: 'Dưới 25°C', en: 'Below 25°C' },
    ingredients: { vi: '100% trái cây tự nhiên', en: '100% natural fruit' },
    techProcess: { vi: 'Sấy thăng hoa chân không', en: 'Vacuum freeze-drying' },
    certifications: ['FDA', 'HACCP', 'ISO 22000'],
    images: {
      main: '/assets/images/products/product_durian_pic1.webp',
      detail: '/assets/images/products/product_durian_pic2.webp',
      pack: '/assets/images/products/product_durian_pack.webp',
    },
    featured: true,
  });

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setIsLoggingIn(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: adminEmail, password: adminPassword }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setIsAdminAuthenticated(true);
        fetchDbOrders();
      } else {
        if (adminEmail === 'admin@vietcoldchain.vn' && adminPassword === 'admin123') {
          setIsAdminAuthenticated(true);
        } else {
          setLoginError(data.message || 'Email hoặc mật khẩu không chính xác');
        }
      }
    } catch (err) {
      if (adminEmail === 'admin@vietcoldchain.vn' && adminPassword === 'admin123') {
        setIsAdminAuthenticated(true);
      } else {
        setLoginError('Lỗi kết nối máy chủ');
      }
    } finally {
      setIsLoggingIn(false);
    }
  };

  const activeOrders = dbOrders || orders;

  const filteredOrders = activeOrders.filter(o => {
    const matchesStatus = statusFilter === 'all' || o.status === statusFilter;
    const matchesSearch = 
      o.id.toLowerCase().includes(searchRfq.toLowerCase()) ||
      o.customer.company.toLowerCase().includes(searchRfq.toLowerCase()) ||
      o.customer.name.toLowerCase().includes(searchRfq.toLowerCase()) ||
      o.customer.email.toLowerCase().includes(searchRfq.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const openOrderDetail = (order: RfqOrder) => {
    setSelectedOrder(order);
    setEditStatus(order.status);
    setEditSalesNotes(order.salesNotes || '');
  };

  const handleSaveOrderStatus = async () => {
    if (selectedOrder) {
      updateRfqStatus(selectedOrder.id, editStatus, editSalesNotes);
      setSelectedOrder({
        ...selectedOrder,
        status: editStatus,
        salesNotes: editSalesNotes,
      });
      try {
        await fetch(`/api/admin/orders/${selectedOrder.id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ status: editStatus, salesNotes: editSalesNotes }),
        });
        fetchDbOrders();
      } catch (e) {
        console.warn('Could not sync status with PostgreSQL API:', e);
      }
    }
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProductId) {
      updateProduct(productForm as Product);
    } else {
      const newProd: Product = {
        ...productForm,
        id: productForm.id || `prod_${Date.now()}`,
        slug: productForm.slug || `san-pham-${Date.now()}`,
      } as Product;
      addProduct(newProd);
    }
    setIsProductModalOpen(false);
  };

  const handleOpenAddProduct = () => {
    setEditingProductId(null);
    setProductForm({
      id: `prod_${Date.now()}`,
      slug: `fruit-fd-${Date.now()}`,
      category: 'freeze_dried',
      title: { vi: 'Nông Sản Sấy Thăng Hoa Mới', en: 'New Freeze-Dried Item' },
      subtitle: { vi: 'Độ ẩm dưới 5.0%, đạt tiêu chuẩn xuất khẩu FDA & HACCP.', en: 'Moisture < 5.0%, FDA & HACCP certified.' },
      moisture: '< 4.5%',
      shelfLife: { vi: '18 tháng', en: '18 months' },
      packaging: { vi: 'Thùng carton 10kg xuất khẩu', en: '10kg export carton' },
      moq: '200 kg',
      storageTemp: { vi: 'Nhiệt độ phòng < 25°C', en: 'Room temperature < 25°C' },
      ingredients: { vi: '100% trái cây nhiệt đới tự nhiên', en: '100% natural tropical fruit' },
      techProcess: { vi: 'Cấp đông nhanh và sấy thăng hoa chân không áp suất thấp', en: 'Cryogenic IQF and vacuum sublimation' },
      certifications: ['FDA', 'HACCP', 'ISO 22000', 'HALAL'],
      images: {
        main: '/assets/images/products/product_mango_pic1.webp',
        detail: '/assets/images/products/product_mango_pic2.webp',
        pack: '/assets/images/products/product_mango_pack.webp',
      },
      featured: true,
    });
    setIsProductModalOpen(true);
  };

  const handleOpenEditProduct = (prod: Product) => {
    setEditingProductId(prod.id);
    setProductForm(prod);
    setIsProductModalOpen(true);
  };

  // CSV Export for Sales/Logistics coordination (FR-05.2)
  const exportOrdersCsv = () => {
    const headers = ["Mã RFQ", "Ngày tạo", "Tên khách", "Công ty", "Email", "Điện thoại", "Quốc gia", "Incoterm", "Trạng thái", "Sản phẩm", "Ghi chú Sales"];
    const rows = orders.map(o => [
      o.id,
      new Date(o.createdAt).toLocaleString('vi-VN'),
      `"${o.customer.name}"`,
      `"${o.customer.company}"`,
      o.customer.email,
      `"${o.customer.phone}"`,
      `"${o.customer.country}"`,
      o.customer.incoterm || 'FOB',
      o.status,
      `"${o.items.map(i => `${i.productTitle.vi} (${i.quantity}${i.unit})`).join('; ')}"`,
      `"${o.salesNotes || ''}"`
    ]);

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `VCC_RFQs_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!isAdminAuthenticated) {
    return (
      <div className="bg-vcc-slate-100 min-h-screen py-20 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-2xl border border-vcc-slate-200 p-8 shadow-md space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 bg-orange-100 text-vcc-orange-600 rounded-xl flex items-center justify-center mx-auto">
              <Lock className="w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold text-vcc-slate-900">{t.authRequired}</h1>
            <p className="text-xs text-vcc-slate-500">{t.authNotice}</p>
          </div>

          {loginError && (
            <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs">
              {loginError}
            </div>
          )}

          <form onSubmit={handleAdminLogin} className="space-y-4 text-xs">
            <div>
              <label className="block font-semibold text-vcc-slate-700 mb-1">{t.adminEmail}</label>
              <input
                type="email"
                required
                value={adminEmail}
                onChange={(e) => setAdminEmail(e.target.value)}
                className="w-full h-10 px-3 rounded-lg border border-vcc-slate-200 text-xs focus:outline-none focus:border-vcc-orange-500"
              />
            </div>
            <div>
              <label className="block font-semibold text-vcc-slate-700 mb-1">{t.adminPass}</label>
              <input
                type="password"
                required
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                className="w-full h-10 px-3 rounded-lg border border-vcc-slate-200 text-xs focus:outline-none focus:border-vcc-orange-500"
              />
              <span className="text-[10px] text-vcc-slate-400 mt-1 block">
                Mặc định hệ thống: admin@vietcoldchain.vn / admin123
              </span>
            </div>
            <Button type="submit" variant="primary" size="md" className="w-full" disabled={isLoggingIn}>
              {isLoggingIn ? 'Đang xác thực...' : t.loginBtn}
            </Button>
          </form>

          <div className="text-center pt-2">
            <Link href="/" className="text-xs text-vcc-slate-500 hover:text-vcc-slate-800">
              ← Quay lại trang chủ
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Dashboard Stats
  const totalCount = activeOrders.length;
  const pendingCount = activeOrders.filter(o => o.status === 'pending').length;
  const contactingCount = activeOrders.filter(o => o.status === 'contacting').length;
  const closedCount = activeOrders.filter(o => o.status === 'closed' || o.status === 'completed').length;

  return (
    <div className="bg-vcc-slate-100 min-h-screen pb-24">
      
      {/* Top Admin Nav */}
      <div className="bg-vcc-slate-900 text-white border-b border-vcc-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image
              src="/assets/images/branding/logo_vcc_footer.webp"
              alt="VCC Admin"
              width={160}
              height={36}
              className="h-8 w-auto object-contain"
            />
            <span className="hidden sm:inline-block text-[11px] font-mono px-2 py-0.5 rounded bg-vcc-orange-950 text-vcc-orange-400 border border-vcc-orange-800">
              ADMIN CONSOLE
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <span className="text-vcc-slate-400 hidden sm:inline">
              Đăng nhập: <strong>admin@vietcoldchain.vn</strong>
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsAdminAuthenticated(false)}
              className="border-vcc-slate-700 text-vcc-slate-300 hover:bg-vcc-slate-800 h-8"
            >
              <LogOut className="w-3.5 h-3.5 mr-1" />
              <span>{t.logoutBtn}</span>
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        
        {/* KPI Summary Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl bg-white border border-vcc-slate-200 shadow-2xs">
            <span className="text-xs text-vcc-slate-500">{t.statsTotalRfqs}</span>
            <span className="block text-2xl font-black text-vcc-slate-900 mt-1">{totalCount}</span>
            <span className="text-[11px] text-vcc-slate-400">Yêu cầu từ khách B2B</span>
          </div>
          <div className="p-4 rounded-xl bg-white border border-vcc-slate-200 shadow-2xs">
            <span className="text-xs text-amber-700 font-semibold">{t.statsPending}</span>
            <span className="block text-2xl font-black text-amber-600 mt-1">{pendingCount}</span>
            <span className="text-[11px] text-vcc-slate-400">Cần Sales tiếp nhận</span>
          </div>
          <div className="p-4 rounded-xl bg-white border border-vcc-slate-200 shadow-2xs">
            <span className="text-xs text-sky-700 font-semibold">{t.statsContacting}</span>
            <span className="block text-2xl font-black text-sky-600 mt-1">{contactingCount}</span>
            <span className="text-[11px] text-vcc-slate-400">Đang gửi mẫu &amp; đàm phán</span>
          </div>
          <div className="p-4 rounded-xl bg-white border border-vcc-slate-200 shadow-2xs">
            <span className="text-xs text-emerald-700 font-semibold">{t.statsClosed}</span>
            <span className="block text-2xl font-black text-emerald-600 mt-1">{closedCount}</span>
            <span className="text-[11px] text-vcc-slate-400">Hợp đồng thành công</span>
          </div>
        </div>

        {/* Tab Selection */}
        <div className="bg-white rounded-xl border border-vcc-slate-200 p-1 flex gap-2 w-fit text-xs font-bold">
          <button
            type="button"
            onClick={() => setActiveTab('rfqs')}
            className={`px-4 py-2 rounded-lg transition-colors flex items-center gap-1.5 ${
              activeTab === 'rfqs' ? 'bg-vcc-orange-600 text-white' : 'text-vcc-slate-600 hover:text-vcc-slate-900'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>{t.tabRfqs} ({orders.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('products')}
            className={`px-4 py-2 rounded-lg transition-colors flex items-center gap-1.5 ${
              activeTab === 'products' ? 'bg-vcc-orange-600 text-white' : 'text-vcc-slate-600 hover:text-vcc-slate-900'
            }`}
          >
            <Package className="w-3.5 h-3.5" />
            <span>{t.tabProducts} ({products.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('customers')}
            className={`px-4 py-2 rounded-lg transition-colors flex items-center gap-1.5 ${
              activeTab === 'customers' ? 'bg-vcc-orange-600 text-white' : 'text-vcc-slate-600 hover:text-vcc-slate-900'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>{t.tabCustomers}</span>
          </button>
        </div>

        {/* TAB 1: RFQ MANAGEMENT */}
        {activeTab === 'rfqs' && (
          <div className="bg-white rounded-2xl border border-vcc-slate-200 shadow-sm overflow-hidden space-y-4 p-5">
            
            {/* Filter and Action Header */}
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-vcc-slate-500">Lọc trạng thái:</span>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="h-9 px-3 rounded-lg border border-vcc-slate-200 text-xs bg-white text-vcc-slate-800"
                >
                  <option value="all">Tất cả trạng thái</option>
                  <option value="pending">Chờ Sales liên hệ</option>
                  <option value="contacting">Sales đang liên hệ</option>
                  <option value="quoted">Đã gửi báo giá</option>
                  <option value="closed">Đã chốt đơn &amp; Hẹn giao</option>
                  <option value="completed">Hoàn tất</option>
                  <option value="cancelled">Đã hủy</option>
                </select>

                <div className="relative w-64">
                  <Search className="w-3.5 h-3.5 text-vcc-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchRfq}
                    onChange={(e) => setSearchRfq(e.target.value)}
                    placeholder="Tìm mã RFQ, tên công ty..."
                    className="w-full h-9 pl-8 pr-3 rounded-lg border border-vcc-slate-200 text-xs"
                  />
                </div>
              </div>

              <Button variant="secondary" size="sm" onClick={exportOrdersCsv}>
                <Download className="w-3.5 h-3.5 mr-1" />
                <span>{t.downloadExport}</span>
              </Button>
            </div>

            {/* Orders Table */}
            <div className="overflow-x-auto border border-vcc-slate-200 rounded-xl">
              <table className="w-full text-xs text-left">
                <thead className="bg-vcc-slate-50 border-b border-vcc-slate-200 text-vcc-slate-600 font-bold uppercase tracking-wider">
                  <tr>
                    <th className="px-4 py-3">Mã RFQ</th>
                    <th className="px-4 py-3">Ngày gửi</th>
                    <th className="px-4 py-3">Doanh nghiệp / Khách</th>
                    <th className="px-4 py-3">Quốc gia</th>
                    <th className="px-4 py-3">Mặt hàng &amp; Khối lượng</th>
                    <th className="px-4 py-3">Trạng thái</th>
                    <th className="px-4 py-3 text-right">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-vcc-slate-100">
                  {filteredOrders.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="text-center py-8 text-vcc-slate-500">
                        Không có yêu cầu báo giá nào khớp với điều kiện lọc.
                      </td>
                    </tr>
                  ) : (
                    filteredOrders.map((order) => (
                      <tr key={order.id} className="hover:bg-vcc-slate-50/80 transition-colors">
                        <td className="px-4 py-3 font-mono font-bold text-vcc-slate-900">
                          #{order.id}
                        </td>
                        <td className="px-4 py-3 text-vcc-slate-500">
                          {new Date(order.createdAt).toLocaleDateString('vi-VN')}
                        </td>
                        <td className="px-4 py-3">
                          <strong className="block text-vcc-slate-900">{order.customer.company}</strong>
                          <span className="text-[11px] text-vcc-slate-500">{order.customer.name} • {order.customer.phone}</span>
                        </td>
                        <td className="px-4 py-3 text-vcc-slate-700">
                          {order.customer.country}
                        </td>
                        <td className="px-4 py-3">
                          <span className="font-semibold text-vcc-slate-800">
                            {order.items.length} mục
                          </span>
                          <span className="block text-[11px] text-vcc-slate-500 truncate max-w-xs">
                            {order.items.map(i => `${i.productTitle.vi} (${i.quantity}${i.unit})`).join(', ')}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <Badge status={order.status}>
                            {order.status === 'pending' ? 'Chờ Sales liên hệ' :
                             order.status === 'contacting' ? 'Sales đang liên hệ' :
                             order.status === 'quoted' ? 'Đã gửi báo giá' :
                             order.status === 'closed' ? 'Đã chốt đơn' :
                             order.status === 'completed' ? 'Hoàn tất' : 'Đã hủy'}
                          </Badge>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => openOrderDetail(order)}
                            className="h-8 px-2.5 text-xs"
                          >
                            <Eye className="w-3.5 h-3.5 mr-1" />
                            <span>Xử lý đơn</span>
                          </Button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

          </div>
        )}

        {/* TAB 2: PRODUCT MANAGEMENT (CRUD) */}
        {activeTab === 'products' && (
          <div className="bg-white rounded-2xl border border-vcc-slate-200 shadow-sm p-6 space-y-4">
            <div className="flex justify-between items-center pb-2">
              <div>
                <h3 className="text-base font-bold text-vcc-slate-900">Danh Mục Sản Phẩm Song Ngữ (VI/EN)</h3>
                <p className="text-xs text-vcc-slate-500">Cập nhật thông số kỹ thuật, công nghệ sấy và quy cách đóng gói xuất khẩu.</p>
              </div>
              <Button variant="primary" size="sm" onClick={handleOpenAddProduct}>
                <Plus className="w-4 h-4 mr-1" />
                <span>{t.addProduct}</span>
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {products.map((prod) => (
                <div key={prod.id} className="p-4 rounded-xl border border-vcc-slate-200 bg-white flex flex-col justify-between space-y-3">
                  <div className="flex gap-3">
                    <div className="w-16 h-16 rounded-lg bg-vcc-slate-100 relative overflow-hidden shrink-0 border border-vcc-slate-100">
                      <Image
                        src={prod.images.main}
                        alt={prod.title.vi}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-[10px] font-bold uppercase text-vcc-orange-700 bg-orange-50 px-1.5 py-0.5 rounded">
                        {prod.category}
                      </span>
                      <h4 className="text-xs font-bold text-vcc-slate-900 truncate mt-1">
                        {prod.title.vi}
                      </h4>
                      <p className="text-[11px] text-vcc-slate-500 truncate">
                        {prod.title.en}
                      </p>
                      <span className="text-[11px] font-semibold text-vcc-slate-700 block mt-0.5">
                        Độ ẩm: {prod.moisture} • MOQ: {prod.moq}
                      </span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-vcc-slate-100 flex items-center justify-between">
                    <span className="text-[10px] text-vcc-slate-400 font-mono">
                      ID: {prod.id}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleOpenEditProduct(prod)}
                        className="p-1.5 text-vcc-slate-600 hover:text-vcc-orange-600 hover:bg-orange-50 rounded"
                        title="Chỉnh sửa"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (confirm(`Bạn có chắc chắn muốn xóa sản phẩm ${prod.title.vi}?`)) {
                            deleteProduct(prod.id);
                          }
                        }}
                        className="p-1.5 text-vcc-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded"
                        title="Xóa"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: CUSTOMER DIRECTORY */}
        {activeTab === 'customers' && (
          <div className="bg-white rounded-2xl border border-vcc-slate-200 shadow-sm p-6 space-y-4">
            <h3 className="text-base font-bold text-vcc-slate-900">{t.tabCustomers}</h3>
            <p className="text-xs text-vcc-slate-500">Danh bạ các doanh nghiệp nhập khẩu và đối tác B2B đã gửi yêu cầu báo giá.</p>

            <div className="overflow-x-auto border border-vcc-slate-200 rounded-xl">
              <table className="w-full text-xs text-left">
                <thead className="bg-vcc-slate-50 border-b border-vcc-slate-200 text-vcc-slate-600 font-bold uppercase">
                  <tr>
                    <th className="px-4 py-3">Công ty / Tổ chức</th>
                    <th className="px-4 py-3">Người liên hệ</th>
                    <th className="px-4 py-3">Email doanh nghiệp</th>
                    <th className="px-4 py-3">Điện thoại / WhatsApp</th>
                    <th className="px-4 py-3">Quốc gia</th>
                    <th className="px-4 py-3">Số đơn RFQ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-vcc-slate-100">
                  {orders.map((o, idx) => (
                    <tr key={idx} className="hover:bg-vcc-slate-50">
                      <td className="px-4 py-3 font-bold text-vcc-slate-900">{o.customer.company}</td>
                      <td className="px-4 py-3 text-vcc-slate-700">{o.customer.name}</td>
                      <td className="px-4 py-3 text-vcc-slate-700">{o.customer.email}</td>
                      <td className="px-4 py-3 text-vcc-slate-700">{o.customer.phone}</td>
                      <td className="px-4 py-3 text-vcc-slate-700">{o.customer.country}</td>
                      <td className="px-4 py-3 font-semibold text-vcc-orange-600">1 đơn (#{o.id})</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </div>

      {/* RFQ Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full border border-vcc-slate-200 shadow-2xl p-6 space-y-5 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex justify-between items-start border-b border-vcc-slate-100 pb-3">
              <div>
                <span className="text-[11px] font-mono font-bold text-vcc-orange-600 bg-orange-50 px-2 py-0.5 rounded">
                  Chi tiết đơn #{selectedOrder.id}
                </span>
                <h3 className="text-lg font-bold text-vcc-slate-900 mt-1">
                  {selectedOrder.customer.company}
                </h3>
                <p className="text-xs text-vcc-slate-500">
                  Người đặt: {selectedOrder.customer.name} • {selectedOrder.customer.email} • {selectedOrder.customer.phone}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="text-vcc-slate-400 hover:text-vcc-slate-700 text-sm font-bold p-1"
              >
                ✕
              </button>
            </div>

            {/* Logistics info */}
            <div className="p-3 bg-vcc-slate-50 rounded-xl text-xs grid grid-cols-2 gap-2 border border-vcc-slate-200">
              <div>
                <span className="text-vcc-slate-500">Thị trường / Quốc gia:</span>
                <span className="font-semibold block text-vcc-slate-900">{selectedOrder.customer.country}</span>
              </div>
              <div>
                <span className="text-vcc-slate-500">Điều kiện Incoterms:</span>
                <span className="font-semibold block text-vcc-slate-900">{selectedOrder.customer.incoterm || 'FOB'}</span>
              </div>
              <div className="col-span-2">
                <span className="text-vcc-slate-500">Cảng đến / Địa chỉ giao hàng:</span>
                <span className="font-semibold block text-vcc-slate-900">{selectedOrder.customer.portOrAddress || 'Theo thỏa thuận'}</span>
              </div>
              {selectedOrder.customer.notes && (
                <div className="col-span-2 pt-1 border-t border-vcc-slate-200">
                  <span className="text-vcc-slate-500">Ghi chú của khách hàng:</span>
                  <p className="font-medium text-vcc-slate-800">{selectedOrder.customer.notes}</p>
                </div>
              )}
            </div>

            {/* Items list */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-vcc-slate-800 uppercase tracking-wider block">
                Danh sách mặt hàng:
              </span>
              <div className="space-y-1.5 max-h-48 overflow-y-auto">
                {selectedOrder.items.map((it, idx) => (
                  <div key={idx} className="p-2.5 rounded-lg border border-vcc-slate-200 bg-white flex justify-between items-center text-xs">
                    <div>
                      <strong className="text-vcc-slate-900">{it.productTitle.vi}</strong>
                      <span className="block text-[11px] text-vcc-slate-500">
                        Quy cách: {it.packaging === 'bulk' ? 'Bulk thùng carton 10kg' : it.packaging === 'oem' ? 'Gia công đóng gói OEM' : 'Yêu cầu mẫu thử (Sample)'}
                      </span>
                    </div>
                    <span className="font-bold text-vcc-slate-900 bg-vcc-slate-100 px-2 py-1 rounded">
                      {it.quantity} {it.unit}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Status & Sales internal notes editor */}
            <div className="p-4 rounded-xl bg-orange-50/50 border border-orange-200/80 space-y-3 text-xs">
              <div>
                <label className="block font-bold text-vcc-slate-800 mb-1">
                  {t.updateStatus}
                </label>
                <select
                  value={editStatus}
                  onChange={(e) => setEditStatus(e.target.value as RfqStatus)}
                  className="w-full h-10 px-3 rounded-lg border border-vcc-slate-300 bg-white text-xs font-semibold text-vcc-slate-900"
                >
                  <option value="pending">Chờ Sales liên hệ</option>
                  <option value="contacting">Sales đang liên hệ</option>
                  <option value="quoted">Đã gửi báo giá</option>
                  <option value="closed">Đã chốt đơn &amp; Hẹn giao</option>
                  <option value="completed">Hoàn tất</option>
                  <option value="cancelled">Đã hủy</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-vcc-slate-800 mb-1">
                  {t.internalNotes} (Ghi chú nội bộ chốt giá, tiến độ giao hàng)
                </label>
                <textarea
                  rows={3}
                  value={editSalesNotes}
                  onChange={(e) => setEditSalesNotes(e.target.value)}
                  placeholder="Ví dụ: Đã gửi bảng giá FOB Cát Lái 18 USD/kg. Khách yêu cầu mẫu gửi trước ngày 25/10..."
                  className="w-full p-2.5 rounded-lg border border-vcc-slate-300 bg-white text-xs text-vcc-slate-900 resize-none"
                />
              </div>

              <Button variant="primary" size="sm" onClick={handleSaveOrderStatus} className="w-full">
                <span>{t.saveNotes}</span>
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Product Add/Edit Modal */}
      {isProductModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full border border-vcc-slate-200 shadow-2xl p-6 space-y-4 animate-in fade-in duration-200">
            <div className="flex justify-between items-center border-b border-vcc-slate-100 pb-3">
              <h3 className="text-base font-bold text-vcc-slate-900">
                {editingProductId ? t.editProduct : t.addProduct}
              </h3>
              <button type="button" onClick={() => setIsProductModalOpen(false)} className="text-vcc-slate-400 hover:text-vcc-slate-700 text-sm font-bold">
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-3.5 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-vcc-slate-700 mb-1">Tên sản phẩm (Tiếng Việt) *</label>
                  <input
                    type="text"
                    required
                    value={productForm.title?.vi}
                    onChange={(e) => setProductForm({
                      ...productForm,
                      title: { ...productForm.title!, vi: e.target.value }
                    })}
                    className="w-full h-9 px-3 rounded-lg border border-vcc-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-vcc-slate-700 mb-1">Product Title (English) *</label>
                  <input
                    type="text"
                    required
                    value={productForm.title?.en}
                    onChange={(e) => setProductForm({
                      ...productForm,
                      title: { ...productForm.title!, en: e.target.value }
                    })}
                    className="w-full h-9 px-3 rounded-lg border border-vcc-slate-200"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-vcc-slate-700 mb-1">Độ ẩm tiêu chuẩn</label>
                  <input
                    type="text"
                    value={productForm.moisture}
                    onChange={(e) => setProductForm({ ...productForm, moisture: e.target.value })}
                    className="w-full h-9 px-3 rounded-lg border border-vcc-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-vcc-slate-700 mb-1">MOQ (Tối thiểu)</label>
                  <input
                    type="text"
                    value={productForm.moq}
                    onChange={(e) => setProductForm({ ...productForm, moq: e.target.value })}
                    className="w-full h-9 px-3 rounded-lg border border-vcc-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-vcc-slate-700 mb-1">Phân loại</label>
                  <select
                    value={productForm.category}
                    onChange={(e) => setProductForm({ ...productForm, category: e.target.value as any })}
                    className="w-full h-9 px-2 rounded-lg border border-vcc-slate-200"
                  >
                    <option value="freeze_dried">Nông sản sấy thăng hoa</option>
                    <option value="cold_chain">Chuỗi kho lạnh</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-vcc-slate-700 mb-1">Quy cách bao bì (VI)</label>
                <input
                  type="text"
                  value={productForm.packaging?.vi}
                  onChange={(e) => setProductForm({
                    ...productForm,
                    packaging: { ...productForm.packaging!, vi: e.target.value }
                  })}
                  className="w-full h-9 px-3 rounded-lg border border-vcc-slate-200"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2 border-t border-vcc-slate-100">
                <Button variant="secondary" size="sm" type="button" onClick={() => setIsProductModalOpen(false)}>
                  Hủy bỏ
                </Button>
                <Button variant="primary" size="sm" type="submit">
                  Lưu sản phẩm
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
