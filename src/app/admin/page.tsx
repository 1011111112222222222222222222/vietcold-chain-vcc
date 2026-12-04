'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useAppStore, RfqOrder, RfqStatus } from '@/lib/store';
import { Product, generateProductSlug, normalizeProductForSave } from '@/lib/products-data';
import { findRetailProductForCatalog } from '@/lib/retail-products';
import {
  SiteCmsContent,
  DEFAULT_CMS_CONTENT,
  DEFAULT_PRODUCT_CATEGORIES,
  ProductCategoryConfig,
} from '@/lib/cms-content';
import { DICTIONARY } from '@/lib/i18n';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { StaffManager } from '@/components/admin/StaffManager';
import { 
  ShieldCheck, 
  Lock, 
  LogOut, 
  FileText, 
  Package, 
  Globe, 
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
  Filter,
  Save,
  RotateCcw,
  Sparkles,
  PhoneCall,
  MapPin,
  Building2,
  Snowflake,
  Star,
  CheckCircle2
} from 'lucide-react';

export default function SuperAdminPortalPage() {
  const { 
    orders, 
    updateRfqStatus, 
    products, 
    setProducts,
    addProduct, 
    updateProduct, 
    deleteProduct, 
    cmsContent,
    updateCmsContent,
    resetCmsContent,
    language 
  } = useAppStore();

  const t = DICTIONARY[language].admin;

  // Admin authentication state
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [dbOrders, setDbOrders] = useState<RfqOrder[] | null>(null);

  // Navigation tabs
  const [activeTab, setActiveTab] = useState<'content' | 'products' | 'rfqs' | 'staff'>('content');
  const [cmsSubTab, setCmsSubTab] = useState<'contact' | 'banner' | 'metrics' | 'about' | 'infra' | 'footer'>('contact');

  // CMS Form local state
  const [cmsForm, setCmsForm] = useState<SiteCmsContent>({ ...DEFAULT_CMS_CONTENT, ...(cmsContent || {}) });
  const [isSavingCms, setIsSavingCms] = useState(false);
  const [saveCmsSuccess, setSaveCmsSuccess] = useState(false);

  // Synchronize local form when cmsContent in store updates
  useEffect(() => {
    if (cmsContent) {
      setCmsForm((prev) => ({ ...DEFAULT_CMS_CONTENT, ...prev, ...cmsContent }));
    }
  }, [cmsContent]);

  // Restore active Super Admin session from HttpOnly cookie on page reload
  useEffect(() => {
    fetch('/api/auth/me')
      .then((res) => res.json())
      .then((data) => {
        if (data?.authenticated && data?.user?.role === 'ADMIN') {
          setIsAdminAuthenticated(true);
          fetchServerData();
          fetchDbOrders();
        }
      })
      .catch(() => {});
  }, []);

  // Load server-side CMS content and products on login
  const fetchServerData = async () => {
    try {
      const [cmsRes, prodRes] = await Promise.all([
        fetch('/api/admin/content'),
        fetch('/api/admin/products'),
      ]);
      const cmsData = await cmsRes.json();
      if (cmsData.success && cmsData.data) {
        updateCmsContent(cmsData.data);
        setCmsForm(cmsData.data);
      }
      const prodData = await prodRes.json();
      if (prodData.success && prodData.data) {
        setProducts(prodData.data);
      }
    } catch (err) {
      console.warn('Could not sync with server API, using local storage state');
    }
  };

  // Handle Admin Login
  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setIsLoggingIn(true);
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 8000);
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: adminEmail, password: adminPassword }),
        signal: controller.signal,
      });
      clearTimeout(timer);
      const data = await res.json();
      if (res.ok && data.success && data.user?.role === 'ADMIN') {
        setIsAdminAuthenticated(true);
        fetchServerData();
        fetchDbOrders();
      } else if (res.ok && data.success) {
        await fetch('/api/auth/logout', { method: 'POST' });
        setLoginError('Tài khoản này không có quyền Super Admin');
      } else {
        setLoginError(data.message || 'Email hoặc mật khẩu không chính xác');
      }
    } catch (err) {
      setLoginError('Lỗi kết nối máy chủ. Vui lòng thử lại.');
    } finally {
      setIsLoggingIn(false);
    }
  };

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
      console.warn('Backend DB orders not reachable');
    }
  };

  // Save CMS Content (Both local store and server API)
  const handleSaveCmsContent = async () => {
    setIsSavingCms(true);
    setSaveCmsSuccess(false);
    try {
      // 1. Update local Zustand store immediately (instant UI update)
      updateCmsContent(cmsForm);

      // 2. Persist to server JSON API
      await fetch('/api/admin/content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cmsForm),
      });

      setSaveCmsSuccess(true);
      setTimeout(() => setSaveCmsSuccess(false), 4000);
    } catch (err) {
      console.error('Error saving CMS content:', err);
      // Still update locally
      updateCmsContent(cmsForm);
      setSaveCmsSuccess(true);
      setTimeout(() => setSaveCmsSuccess(false), 4000);
    } finally {
      setIsSavingCms(false);
    }
  };

  // Reset CMS Content to Default
  const handleResetCmsContent = () => {
    if (confirm('Bạn có chắc muốn khôi phục toàn bộ nội dung website về giá trị mặc định ban đầu không?')) {
      resetCmsContent();
      setCmsForm(DEFAULT_CMS_CONTENT);
      fetch('/api/admin/content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(DEFAULT_CMS_CONTENT),
      });
      alert('Đã khôi phục toàn bộ nội dung về mặc định thành công!');
    }
  };

  // Product & Category CRUD state & filters
  const [productCategoryFilter, setProductCategoryFilter] = useState<string>('all');
  const [productSearch, setProductSearch] = useState('');
  const [isCategoryPanelOpen, setIsCategoryPanelOpen] = useState(false);
  const [newCatForm, setNewCatForm] = useState<ProductCategoryConfig>({
    id: '',
    nameVi: '',
    nameEn: '',
    homeSectionTitle: '',
    badgeVi: '',
    badgeEn: '',
    showOnHome: true,
  });

  const activeCategories: ProductCategoryConfig[] =
    cmsForm.productCategories && cmsForm.productCategories.length > 0
      ? cmsForm.productCategories
      : cmsContent?.productCategories && cmsContent.productCategories.length > 0
      ? cmsContent.productCategories
      : DEFAULT_PRODUCT_CATEGORIES;

  const syncCategoriesToServer = async (nextCategories: ProductCategoryConfig[]) => {
    const nextCms = { ...cmsForm, productCategories: nextCategories };
    setCmsForm(nextCms);
    updateCmsContent({ productCategories: nextCategories });
    try {
      await fetch('/api/admin/content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nextCms),
      });
    } catch (err) {
      console.warn('Could not sync categories to server:', err);
    }
  };

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatForm.nameVi.trim()) {
      alert('Vui lòng nhập tên danh mục (Tiếng Việt)!');
      return;
    }
    const autoId =
      newCatForm.id.trim() ||
      generateProductSlug(newCatForm.nameVi.trim()) ||
      `cat-${Date.now().toString().slice(-4)}`;

    if (activeCategories.some((c) => c.id === autoId)) {
      alert(`Mã danh mục "${autoId}" đã tồn tại!`);
      return;
    }

    const created: ProductCategoryConfig = {
      id: autoId,
      nameVi: newCatForm.nameVi.trim(),
      nameEn: (newCatForm.nameEn || newCatForm.nameVi).trim(),
      homeSectionTitle: (newCatForm.homeSectionTitle || newCatForm.nameVi).trim(),
      badgeVi: (newCatForm.badgeVi || newCatForm.nameVi).trim(),
      badgeEn: (newCatForm.badgeEn || newCatForm.badgeVi || newCatForm.nameVi).trim(),
      showOnHome: newCatForm.showOnHome,
    };

    const nextList = [...activeCategories, created];
    await syncCategoriesToServer(nextList);
    setNewCatForm({
      id: '',
      nameVi: '',
      nameEn: '',
      homeSectionTitle: '',
      badgeVi: '',
      badgeEn: '',
      showOnHome: true,
    });
  };

  const handleDeleteCategory = async (cat: ProductCategoryConfig) => {
    if (cat.id === 'frozen' || cat.id === 'freeze_dried') {
      alert('Đây là 2 danh mục cốt lõi của hệ thống, bạn có thể đổi tên nhưng không nên xóa.');
      return;
    }
    if (confirm(`Xóa danh mục "${cat.nameVi}" khỏi hệ thống?`)) {
      const nextList = activeCategories.filter((c) => c.id !== cat.id);
      await syncCategoriesToServer(nextList);
      if (productCategoryFilter === cat.id) {
        setProductCategoryFilter('all');
      }
    }
  };
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [productForm, setProductForm] = useState<Product>({
    id: '',
    slug: '',
    category: 'freeze_dried',
    title: { vi: '', en: '' },
    subtitle: { vi: '', en: '' },
    moisture: '< 4.5%',
    shelfLife: { vi: '24 tháng', en: '24 months' },
    packaging: { vi: 'Thùng carton 10kg (Túi nhôm chân không 1kg x 10)', en: '10kg carton (1kg x 10 foil bags)' },
    moq: '200 kg',
    storageTemp: { vi: 'Dưới 25°C, nơi khô ráo thoáng mát', en: 'Below 25°C, dry place' },
    ingredients: { vi: '100% trái cây tự nhiên', en: '100% natural fruit' },
    techProcess: { vi: 'Sấy thăng hoa chân không (-40°C)', en: 'Vacuum freeze-drying (-40°C)' },
    certifications: ['FDA', 'HACCP', 'ISO 22000', 'HALAL'],
    images: {
      main: '/assets/images/products/product_durian_pic1.webp',
      detail: '/assets/images/products/product_durian_pic2.webp',
      pack: '/assets/images/products/product_durian_pack.webp',
    },
    featured: true,
    retailPrice: 79000,
    originalPrice: 0,
    retailUnit: 'Túi 50g',
  });

  const handleOpenAddProduct = () => {
    setEditingProductId(null);
    setProductForm({
      id: 'prod-' + Date.now().toString().slice(-6),
      slug: 'san-pham-' + Date.now().toString().slice(-6),
      category: 'freeze_dried',
      title: { vi: '', en: '' },
      subtitle: { vi: '', en: '' },
      moisture: '< 4.5%',
      shelfLife: { vi: '24 tháng kể từ ngày sản xuất', en: '24 months from manufacturing date' },
      packaging: { vi: 'Túi màng nhôm khóa zipper chuyên dụng', en: 'Foil zipper pouch' },
      moq: '1 gói',
      storageTemp: { vi: 'Dưới 25°C, khô ráo thoáng mát', en: 'Below 25°C, dry environment' },
      ingredients: { vi: '100% nông sản tự nhiên tuyển chọn', en: '100% selected natural produce' },
      techProcess: { vi: 'Sấy thăng hoa chân không âm sâu (-40°C)', en: 'Cryogenic vacuum freeze-drying (-40°C)' },
      certifications: ['FDA', 'HACCP', 'ISO 22000', 'HALAL'],
      images: {
        main: '/assets/images/products/product_durian_pic1.webp',
        detail: '/assets/images/products/product_durian_pic2.webp',
        pack: '/assets/images/products/product_durian_pack.webp',
      },
      featured: true,
      retailPrice: 79000,
      originalPrice: 0,
      retailUnit: 'Túi 50g',
      origin: 'Việt Nam (Nhà máy Vietcold Chain)',
      stockStatus: 'in_stock',
      description: { vi: '', en: '' },
      highlights: [
        '100% nguyên liệu tự nhiên tuyển chọn, không chất bảo quản',
        'Giữ trọn hương vị, màu sắc và giá trị dinh dưỡng tự nhiên',
        'Đạt tiêu chuẩn chứng nhận FDA, HACCP, ISO 22000 và HALAL',
      ],
      usageGuide: [
        'Dùng ăn trực tiếp ngay sau khi mở bao bì. Kéo kín khóa zip sau mỗi lần sử dụng để giữ độ giòn xốp tự nhiên.',
        'Bảo quản: Dưới 25°C, nơi khô ráo thoáng mát, tránh ánh nắng trực tiếp.',
        'Hạn sử dụng: 24 tháng kể từ ngày sản xuất. Không sử dụng sản phẩm khi bao bì có dấu hiệu bị hở hoặc hết hạn sử dụng.',
      ],
      retailOptions: [
        { label: 'Túi 50g', weight: '50g', price: 79000, originalPrice: 0 },
      ],
    });
    setIsProductModalOpen(true);
  };

  const handleOpenEditProduct = (prod: Product) => {
    setEditingProductId(prod.id);
    const cloned: Product = JSON.parse(JSON.stringify(prod));
    const retail = findRetailProductForCatalog(cloned);
    if (!cloned.retailOptions || cloned.retailOptions.length === 0) {
      cloned.retailOptions = retail.options.map((o) => ({
        label: o.label,
        weight: o.weight,
        price: o.price,
        originalPrice: o.originalPrice || 0,
      }));
    }
    if (!cloned.description?.vi) {
      cloned.description = {
        vi: retail.description?.vi || cloned.subtitle?.vi || '',
        en: retail.description?.en || cloned.subtitle?.en || '',
      };
    }
    if (!cloned.highlights || cloned.highlights.length === 0) {
      cloned.highlights =
        retail.highlights && retail.highlights.length > 0
          ? [...retail.highlights]
          : [
              `Thành phần: ${cloned.ingredients?.vi || '100% tự nhiên'}`,
              `Công nghệ chế biến: ${cloned.techProcess?.vi || 'Chuẩn xuất khẩu'}`,
              `Tiêu chuẩn độ ẩm / nhiệt độ: ${cloned.moisture || '< 4.5%'}`,
            ];
    }
    if (!cloned.usageGuide || cloned.usageGuide.length === 0) {
      cloned.usageGuide = [
        cloned.category === 'frozen'
          ? 'Bảo quản liên tục ở ngăn đông (-18°C). Rã đông tự nhiên ở ngăn mát trước khi dùng trực tiếp, xay sinh tố hoặc chế biến thực phẩm.'
          : 'Dùng ăn trực tiếp ngay sau khi mở bao bì. Kéo kín khóa zip sau mỗi lần sử dụng để giữ độ giòn xốp tự nhiên.',
        `Bảo quản: ${cloned.storageTemp?.vi || 'Nhiệt độ phòng 20°C - 25°C, độ ẩm không khí < 60%'}.`,
        `Hạn sử dụng: ${cloned.shelfLife?.vi || '18 tháng kể từ ngày sản xuất'}. Không sử dụng sản phẩm khi bao bì có dấu hiệu bị hở hoặc hết hạn sử dụng.`,
      ];
    }
    if (!cloned.origin) {
      cloned.origin = 'Việt Nam (Nhà máy Vietcold Chain)';
    }
    if (!cloned.sku) {
      cloned.sku = `VCC-${(cloned.id || 'ITEM').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 10)}`;
    }
    if (!cloned.stockStatus) {
      cloned.stockStatus = 'in_stock';
    }
    setProductForm(cloned);
    setIsProductModalOpen(true);
  };

  const handleFileToDataUrl = (file: File, onDone: (dataUrl: string) => void) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onDone(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!productForm.title.vi) {
      alert('Vui lòng nhập tên sản phẩm tiếng Việt');
      return;
    }

    // Automatically generate SEO slug, ID, English fallbacks, description, highlights & retail options
    const syncedProduct: Product = normalizeProductForSave(
      productForm,
      products || [],
      !editingProductId
    );

    if (editingProductId) {
      updateProduct(syncedProduct);
    } else {
      addProduct(syncedProduct);
    }

    // Sync to server API
    try {
      await fetch('/api/admin/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(syncedProduct),
      });
    } catch (err) {
      console.warn('Could not sync product to server API');
    }

    setIsProductModalOpen(false);
  };

  const handleDeleteProduct = async (prod: Product) => {
    if (confirm(`Bạn có chắc chắn muốn xóa vĩnh viễn sản phẩm "${prod.title.vi}" khỏi danh mục website?`)) {
      deleteProduct(prod.id);
      try {
        await fetch(`/api/admin/products?id=${encodeURIComponent(prod.id)}`, {
          method: 'DELETE',
        });
      } catch (err) {
        console.warn('Could not delete product on server API');
      }
    }
  };

  // RFQ filters & detail modal state
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchRfq, setSearchRfq] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<RfqOrder | null>(null);
  const [editSalesNotes, setEditSalesNotes] = useState('');
  const [editStatus, setEditStatus] = useState<RfqStatus>('pending');

  const activeOrders = dbOrders || orders || [];
  const filteredOrders = (activeOrders || []).filter(o => {
    if (!o) return false;
    const matchesStatus = statusFilter === 'all' || o.status === statusFilter;
    const company = (o.customer?.company || '').toLowerCase();
    const name = (o.customer?.name || '').toLowerCase();
    const id = (o.id || '').toLowerCase();
    const search = (searchRfq || '').toLowerCase().trim();
    const matchesSearch = !search || company.includes(search) || name.includes(search) || id.includes(search);
    return matchesStatus && matchesSearch;
  });

  const filteredProducts = (products || []).filter(p => {
    if (!p) return false;
    const matchesCat = productCategoryFilter === 'all' || p.category === productCategoryFilter;
    const titleVi = (p.title?.vi || (typeof p.title === 'string' ? p.title : '') || '').toLowerCase();
    const titleEn = (p.title?.en || '').toLowerCase();
    const id = (p.id || '').toLowerCase();
    const search = (productSearch || '').toLowerCase().trim();
    const matchesSearch = !search || titleVi.includes(search) || titleEn.includes(search) || id.includes(search);
    return matchesCat && matchesSearch;
  });

  const handleOpenOrderDetail = (order: RfqOrder) => {
    setSelectedOrder(order);
    setEditStatus(order.status || 'pending');
    setEditSalesNotes(order.salesNotes || '');
  };

  const handleSaveOrderStatus = async () => {
    if (!selectedOrder) return;
    updateRfqStatus(selectedOrder.id, editStatus, editSalesNotes);
    setDbOrders((prev) =>
      prev
        ? prev.map((o) =>
            o.id === selectedOrder.id ? { ...o, status: editStatus, salesNotes: editSalesNotes } : o
          )
        : prev
    );
    setSelectedOrder({
      ...selectedOrder,
      status: editStatus,
      salesNotes: editSalesNotes,
    });
    try {
      await fetch(`/api/admin/orders/${encodeURIComponent(selectedOrder.id)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: editStatus, salesNotes: editSalesNotes }),
      });
    } catch (err) {
      console.warn('Could not sync order status to DB:', err);
    }
    alert('Đã cập nhật trạng thái đơn báo giá thành công!');
  };

  const handleExportCsv = () => {
    const headers = ['Mã RFQ', 'Ngày tạo', 'Công ty', 'Người liên hệ', 'Email', 'Điện thoại', 'Quốc gia', 'Điều kiện', 'Trạng thái', 'Ghi chú Sales'];
    const rows = filteredOrders.map(o => [
      o.id || '',
      o.createdAt ? new Date(o.createdAt).toLocaleDateString('vi-VN') : '',
      `"${(o.customer?.company || '').replace(/"/g, '""')}"`,
      `"${(o.customer?.name || '').replace(/"/g, '""')}"`,
      o.customer?.email || '',
      o.customer?.phone || '',
      o.customer?.country || 'Việt Nam',
      o.customer?.incoterm || 'FOB',
      o.status || 'pending',
      `"${(o.salesNotes || '').replace(/"/g, '""')}"`
    ]);
    const csvContent = '\uFEFF' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `VCC_Export_RFQs_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Available image presets for easy picking
  const imagePresets = [
    { label: 'Sầu riêng sấy 1', path: '/assets/images/products/product_durian_pic1.webp' },
    { label: 'Sầu riêng sấy 2', path: '/assets/images/products/product_durian_pic2.webp' },
    { label: 'Bao bì sầu riêng', path: '/assets/images/products/product_durian_pack.webp' },
    { label: 'Xoài sấy 1', path: '/assets/images/products/product_mango_pic1.webp' },
    { label: 'Thanh long sấy 1', path: '/assets/images/products/product_dragonfruit_pic1.webp' },
    { label: 'Chuối sấy 1', path: '/assets/images/products/product_banana_pic1.webp' },
    { label: 'Sữa chua sấy 1', path: '/assets/images/products/product_yogurt_cube_pic1.webp' },
    { label: 'Sữa chua sấy 2', path: '/assets/images/products/product_yogurt_cube_pic2.webp' },
    { label: 'Kho lạnh 1', path: '/assets/images/facilities/facility_cold_storage_01.webp' },
    { label: 'Kho lạnh 2', path: '/assets/images/facilities/facility_cold_storage_02.webp' },
    { label: 'Phòng sạch', path: '/assets/images/facilities/facility_cleanroom_01.webp' },
    { label: 'Cửa xuất hàng', path: '/assets/images/facilities/facility_loading_dock_01.webp' },
  ];

  // 1. IF NOT AUTHENTICATED: SHOW SECURE SUPER ADMIN LOGIN
  if (!isAdminAuthenticated) {
    return (
      <div className="min-h-screen bg-vcc-slate-950 flex flex-col justify-center items-center px-4 py-12">
        <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl space-y-6">
          <div className="text-center space-y-3">
            <div className="w-14 h-14 bg-orange-600/20 border border-orange-500/30 rounded-2xl flex items-center justify-center mx-auto text-orange-500 shadow-inner">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <div>
              <span className="text-[11px] font-black uppercase tracking-widest text-orange-500 bg-orange-500/10 px-2.5 py-0.5 rounded-full border border-orange-500/20">
                Super Super Admin
              </span>
              <h1 className="text-2xl font-black text-white mt-1.5 tracking-tight">
                Cổng Quản Trị Toàn Quyền
              </h1>
              <p className="text-xs text-slate-400 mt-1">
                Quản lý toàn bộ nội dung website & danh mục sản phẩm Vietcold Chain.
              </p>
            </div>
          </div>

          {loginError && (
            <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs">
              {loginError}
            </div>
          )}

          <form onSubmit={handleAdminLogin} className="space-y-4 text-xs">
            <div>
              <label className="block text-slate-300 font-semibold mb-1">
                Tài khoản Email Quản trị *
              </label>
              <input
                type="email"
                required
                value={adminEmail}
                onChange={(e) => setAdminEmail(e.target.value)}
                placeholder="Email quản trị"
                className="w-full h-11 px-3.5 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-orange-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">
                Mật khẩu Quản trị viên *
              </label>
              <input
                type="password"
                required
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full h-11 px-3.5 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-orange-500 transition-colors"
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              size="md"
              className="w-full h-11 font-bold text-sm bg-orange-600 hover:bg-orange-700"
              disabled={isLoggingIn}
            >
              <Lock className="w-4 h-4 mr-2" />
              <span>{isLoggingIn ? 'Đang xác thực...' : 'Đăng Nhập Cổng Super Admin'}</span>
            </Button>
          </form>
        </div>
      </div>
    );
  }

  // 2. AUTHENTICATED: SHOW SUPER ADMIN CONTROL CENTER
  return (
    <div className="min-h-screen bg-vcc-slate-100 flex flex-col pb-24">
      
      {/* Top Header Bar */}
      <header className="bg-vcc-slate-950 text-white border-b border-vcc-slate-800 sticky top-0 z-40 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-orange-600 flex items-center justify-center text-white font-black shadow-md shadow-orange-600/30">
              V
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-black tracking-tight text-white">VCC Control Center</span>
                <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider bg-orange-600/20 text-orange-400 border border-orange-500/30">
                  ⚡ Super Super Admin
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                Hệ thống chỉnh sửa toàn bộ nội dung & sản phẩm trực tiếp
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {/* View Live Website Button */}
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors"
              title="Xem trang web ở tab mới"
            >
              <ExternalLink className="w-3.5 h-3.5 text-orange-400" />
              <span className="hidden sm:inline">Xem Website</span>
            </Link>

            {/* Logout Button */}
            <button
              type="button"
              onClick={async () => {
                try { await fetch('/api/auth/logout', { method: 'POST' }); } catch {}
                setIsAdminAuthenticated(false);
              }}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-rose-600/10 hover:bg-rose-600/20 text-rose-400 text-xs font-semibold border border-rose-500/20 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Đăng xuất</span>
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-1 overflow-x-auto border-t border-slate-800/80">
          <button
            type="button"
            onClick={() => setActiveTab('content')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-bold border-b-2 transition-all whitespace-nowrap ${
              activeTab === 'content'
                ? 'border-orange-500 text-orange-400 bg-orange-500/10'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <Globe className="w-4 h-4" />
            <span>Nội Dung Website (CMS)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('products')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-bold border-b-2 transition-all whitespace-nowrap ${
              activeTab === 'products'
                ? 'border-orange-500 text-orange-400 bg-orange-500/10'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>Quản Lý Sản Phẩm ({products.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('rfqs')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-bold border-b-2 transition-all whitespace-nowrap ${
              activeTab === 'rfqs'
                ? 'border-orange-500 text-orange-400 bg-orange-500/10'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Yêu Cầu Báo Giá ({activeOrders.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('staff')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-bold border-b-2 transition-all whitespace-nowrap ${
              activeTab === 'staff'
                ? 'border-orange-500 text-orange-400 bg-orange-500/10'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Tài Khoản Nhân Viên</span>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 w-full space-y-6">

        {/* Success Alert Banner when CMS Content is saved */}
        {saveCmsSuccess && (
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-800 flex items-center justify-between shadow-sm animate-in fade-in duration-200">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <div>
                <strong className="block text-xs font-bold text-emerald-950">
                  Lưu thay đổi thành công!
                </strong>
                <span className="text-xs text-emerald-700">
                  Toàn bộ nội dung mới đã được cập nhật đồng bộ lên trang web và lưu vào cơ sở dữ liệu.
                </span>
              </div>
            </div>
            <Link
              href="/"
              target="_blank"
              className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shrink-0 transition-colors"
            >
              Xem ngay
            </Link>
          </div>
        )}

        {/* =========================================================================
            TAB 1: WEBSITE CONTENT CMS (Chỉnh sửa toàn bộ chữ hiển thị trên web)
        ========================================================================== */}
        {activeTab === 'content' && (
          <div className="space-y-6">
            
            {/* Top CMS Header with Quick Action Bar */}
            <div className="bg-white rounded-2xl border border-vcc-slate-200 p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-black text-slate-900 tracking-tight flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-orange-600" />
                  <span>Chỉnh Sửa Toàn Bộ Nội Dung Website</span>
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Thay đổi văn bản, hotline, banner, giới thiệu, chỉ số KPI. Bấm &quot;Lưu tất cả nội dung&quot; để áp dụng ngay.
                </p>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={handleResetCmsContent}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors"
                  title="Khôi phục toàn bộ văn bản về mặc định gốc"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
                  <span>Khôi phục mặc định</span>
                </button>

                <Button
                  variant="primary"
                  size="md"
                  onClick={handleSaveCmsContent}
                  disabled={isSavingCms}
                  className="bg-orange-600 hover:bg-orange-700 shadow-sm"
                >
                  <Save className="w-4 h-4 mr-1.5" />
                  <span>{isSavingCms ? 'Đang lưu...' : 'Lưu tất cả nội dung'}</span>
                </Button>
              </div>
            </div>

            {/* CMS Section Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {[
                { id: 'contact', label: '1. Liên Hệ & Hotline', icon: PhoneCall },
                { id: 'banner', label: '2. Banner Trang Chủ', icon: Snowflake },
                { id: 'metrics', label: '3. Chỉ Số KPI (Metrics)', icon: Star },
                { id: 'about', label: '4. Trang Giới Thiệu', icon: Building2 },
                { id: 'infra', label: '5. Hạ Tầng Chuỗi Lạnh', icon: Snowflake },
                { id: 'footer', label: '6. Chân Trang (Footer)', icon: MapPin },
              ].map((pill) => {
                const Icon = pill.icon;
                const isSelected = cmsSubTab === pill.id;
                return (
                  <button
                    key={pill.id}
                    type="button"
                    onClick={() => setCmsSubTab(pill.id as any)}
                    className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap border ${
                      isSelected
                        ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                        : 'bg-white text-slate-600 hover:text-slate-900 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-orange-400' : 'text-slate-400'}`} />
                    <span>{pill.label}</span>
                  </button>
                );
              })}
            </div>

            {/* CMS SECTION 1: CONTACT & GENERAL */}
            {cmsSubTab === 'contact' && (
              <div className="bg-white rounded-2xl border border-vcc-slate-200 p-6 shadow-xs space-y-6">
                <div>
                  <h3 className="text-base font-bold text-slate-900">Thông Tin Liên Hệ, Hotline & Địa Chỉ</h3>
                  <p className="text-xs text-slate-500">Hiển thị trên Header, Footer, Trang liên hệ và các nút gọi nhanh.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Số Hotline hiển thị (VD: 0963.543.039) *</label>
                    <input
                      type="text"
                      value={cmsForm.hotline}
                      onChange={(e) => setCmsForm({ ...cmsForm, hotline: e.target.value })}
                      className="w-full h-10 px-3 rounded-lg border border-slate-200 font-semibold text-slate-900"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Số Hotline quay số tel (VD: 0963543039) *</label>
                    <input
                      type="text"
                      value={cmsForm.hotlineCall}
                      onChange={(e) => setCmsForm({ ...cmsForm, hotlineCall: e.target.value })}
                      className="w-full h-10 px-3 rounded-lg border border-slate-200 font-semibold text-slate-900"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Email Tiếp Nhận Chung *</label>
                    <input
                      type="email"
                      value={cmsForm.emailContact}
                      onChange={(e) => setCmsForm({ ...cmsForm, emailContact: e.target.value })}
                      className="w-full h-10 px-3 rounded-lg border border-slate-200 text-slate-900"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Email Phòng Xuất Khẩu *</label>
                    <input
                      type="email"
                      value={cmsForm.emailExport}
                      onChange={(e) => setCmsForm({ ...cmsForm, emailExport: e.target.value })}
                      className="w-full h-10 px-3 rounded-lg border border-slate-200 text-slate-900"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block font-bold text-slate-700 mb-1">Địa chỉ đầy đủ (Tiếng Việt) *</label>
                    <input
                      type="text"
                      value={cmsForm.companyAddressVi}
                      onChange={(e) => setCmsForm({ ...cmsForm, companyAddressVi: e.target.value })}
                      className="w-full h-10 px-3 rounded-lg border border-slate-200 text-slate-900"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block font-bold text-slate-700 mb-1">Facility Address (English) *</label>
                    <input
                      type="text"
                      value={cmsForm.companyAddressEn}
                      onChange={(e) => setCmsForm({ ...cmsForm, companyAddressEn: e.target.value })}
                      className="w-full h-10 px-3 rounded-lg border border-slate-200 text-slate-900"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Địa chỉ rút gọn hiển thị thanh Footer (VI)</label>
                    <input
                      type="text"
                      value={cmsForm.addressShortVi}
                      onChange={(e) => setCmsForm({ ...cmsForm, addressShortVi: e.target.value })}
                      className="w-full h-10 px-3 rounded-lg border border-slate-200 text-slate-900"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Địa chỉ rút gọn hiển thị thanh Footer (EN)</label>
                    <input
                      type="text"
                      value={cmsForm.addressShortEn}
                      onChange={(e) => setCmsForm({ ...cmsForm, addressShortEn: e.target.value })}
                      className="w-full h-10 px-3 rounded-lg border border-slate-200 text-slate-900"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Thời gian làm việc (VI)</label>
                    <input
                      type="text"
                      value={cmsForm.workingHoursVi}
                      onChange={(e) => setCmsForm({ ...cmsForm, workingHoursVi: e.target.value })}
                      className="w-full h-10 px-3 rounded-lg border border-slate-200 text-slate-900"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Thời gian làm việc (EN)</label>
                    <input
                      type="text"
                      value={cmsForm.workingHoursEn}
                      onChange={(e) => setCmsForm({ ...cmsForm, workingHoursEn: e.target.value })}
                      className="w-full h-10 px-3 rounded-lg border border-slate-200 text-slate-900"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block font-bold text-slate-700 mb-1">Từ khóa tìm kiếm trên Google Maps (Để mở chỉ đường)</label>
                    <input
                      type="text"
                      value={cmsForm.googleMapQuery}
                      onChange={(e) => setCmsForm({ ...cmsForm, googleMapQuery: e.target.value })}
                      className="w-full h-10 px-3 rounded-lg border border-slate-200 text-slate-900"
                    />
                  </div>

                  {/* Social & Messaging Channels */}
                  <div className="md:col-span-2 mt-2 p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">Kênh Truyền Thông Chính Thức &amp; Nút Liên Hệ Nổi</h4>
                      <p className="text-[11px] text-slate-500">
                        Chỉnh sửa đường dẫn Facebook, TikTok, số WhatsApp và mã WeChat hiển thị ở cụm nút nổi mép phải, Footer và trang Liên hệ.
                      </p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-bold text-slate-700 mb-1">Link Facebook Official</label>
                        <input
                          type="url"
                          value={cmsForm.facebookUrl || ''}
                          onChange={(e) => setCmsForm({ ...cmsForm, facebookUrl: e.target.value })}
                          placeholder="https://www.facebook.com/vietcoldchain.vn"
                          className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-white text-slate-900"
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-slate-700 mb-1">Link TikTok Official</label>
                        <input
                          type="url"
                          value={cmsForm.tiktokUrl || ''}
                          onChange={(e) => setCmsForm({ ...cmsForm, tiktokUrl: e.target.value })}
                          placeholder="https://www.tiktok.com/@vietcoldchain"
                          className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-white text-slate-900"
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-slate-700 mb-1">Số WhatsApp Quốc tế (Kèm mã vùng 84)</label>
                        <input
                          type="text"
                          value={cmsForm.whatsappNumber || ''}
                          onChange={(e) => setCmsForm({ ...cmsForm, whatsappNumber: e.target.value })}
                          placeholder="84963543039"
                          className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-white text-slate-900"
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-slate-700 mb-1">WeChat ID</label>
                        <input
                          type="text"
                          value={cmsForm.wechatId || ''}
                          onChange={(e) => setCmsForm({ ...cmsForm, wechatId: e.target.value })}
                          placeholder="vietcoldchain"
                          className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-white text-slate-900"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Shipping Fee Configuration */}
                  <div className="md:col-span-2 mt-2 p-4 rounded-xl bg-orange-50/60 border border-orange-200/80 space-y-3">
                    <div>
                      <h4 className="text-sm font-bold text-orange-950">Cấu Hình Phí Vận Chuyển Đơn Hàng Bán Lẻ</h4>
                      <p className="text-[11px] text-slate-600">
                        Thiết lập phí vận chuyển mặc định và ngưỡng đơn hàng được miễn phí ship trong giỏ hàng. (Để 0 nếu muốn miễn phí vận chuyển toàn bộ).
                      </p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-bold text-slate-700 mb-1">
                          Phí vận chuyển tiêu chuẩn (VNĐ)
                        </label>
                        <input
                          type="number"
                          min={0}
                          step={1000}
                          value={cmsForm.shippingFee ?? 25000}
                          onChange={(e) =>
                            setCmsForm({ ...cmsForm, shippingFee: Math.max(0, parseInt(e.target.value, 10) || 0) })
                          }
                          className="w-full h-10 px-3 rounded-lg border border-orange-300 bg-white font-bold text-orange-600"
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-slate-700 mb-1">
                          Miễn phí vận chuyển cho đơn từ (VNĐ — Để 0 nếu không áp dụng)
                        </label>
                        <input
                          type="number"
                          min={0}
                          step={10000}
                          value={cmsForm.freeShippingThreshold ?? 200000}
                          onChange={(e) =>
                            setCmsForm({
                              ...cmsForm,
                              freeShippingThreshold: Math.max(0, parseInt(e.target.value, 10) || 0),
                            })
                          }
                          className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-white font-semibold text-slate-900"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* CMS SECTION 2: HOMEPAGE BANNER */}
            {cmsSubTab === 'banner' && (
              <div className="bg-white rounded-2xl border border-vcc-slate-200 p-6 shadow-xs space-y-6">
                <div>
                  <h3 className="text-base font-bold text-slate-900">Banner Đầu Trang Chủ (Company Overview Banner)</h3>
                  <p className="text-xs text-slate-500">Chỉnh sửa nhãn thể loại, tiêu đề lớn, đoạn mô tả và 2 nút bấm.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block font-bold text-orange-700 mb-1">
                      Nhãn thể loại (Tag cam phía trên) - Tiếng Việt *
                    </label>
                    <input
                      type="text"
                      value={cmsForm.bannerTagVi}
                      onChange={(e) => setCmsForm({ ...cmsForm, bannerTagVi: e.target.value })}
                      className="w-full h-10 px-3 rounded-lg border border-orange-300 font-bold text-slate-900 bg-orange-50/30"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-orange-700 mb-1">
                      Category Tag (English) *
                    </label>
                    <input
                      type="text"
                      value={cmsForm.bannerTagEn}
                      onChange={(e) => setCmsForm({ ...cmsForm, bannerTagEn: e.target.value })}
                      className="w-full h-10 px-3 rounded-lg border border-orange-300 font-bold text-slate-900 bg-orange-50/30"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Tiêu đề dòng 1 (VI)</label>
                    <input
                      type="text"
                      value={cmsForm.bannerTitleLine1Vi}
                      onChange={(e) => setCmsForm({ ...cmsForm, bannerTitleLine1Vi: e.target.value })}
                      className="w-full h-10 px-3 rounded-lg border border-slate-200 text-slate-900 font-semibold"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Tiêu đề nổi bật màu cam (VI)</label>
                    <input
                      type="text"
                      value={cmsForm.bannerTitleHighlightVi}
                      onChange={(e) => setCmsForm({ ...cmsForm, bannerTitleHighlightVi: e.target.value })}
                      className="w-full h-10 px-3 rounded-lg border border-slate-200 text-orange-600 font-bold"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Tiêu đề dòng 2 (VI)</label>
                    <input
                      type="text"
                      value={cmsForm.bannerTitleLine2Vi}
                      onChange={(e) => setCmsForm({ ...cmsForm, bannerTitleLine2Vi: e.target.value })}
                      className="w-full h-10 px-3 rounded-lg border border-slate-200 text-slate-900"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Main Heading (EN)</label>
                    <input
                      type="text"
                      value={cmsForm.bannerTitleLine1En}
                      onChange={(e) => setCmsForm({ ...cmsForm, bannerTitleLine1En: e.target.value })}
                      className="w-full h-10 px-3 rounded-lg border border-slate-200 text-slate-900 font-semibold"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block font-bold text-slate-700 mb-1">Đoạn mô tả nhà máy (Tiếng Việt) *</label>
                    <textarea
                      rows={3}
                      value={cmsForm.bannerDescVi}
                      onChange={(e) => setCmsForm({ ...cmsForm, bannerDescVi: e.target.value })}
                      className="w-full p-3 rounded-lg border border-slate-200 text-slate-900"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block font-bold text-slate-700 mb-1">Facility Description (English) *</label>
                    <textarea
                      rows={3}
                      value={cmsForm.bannerDescEn}
                      onChange={(e) => setCmsForm({ ...cmsForm, bannerDescEn: e.target.value })}
                      className="w-full p-3 rounded-lg border border-slate-200 text-slate-900"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Nút bấm 1 (VI)</label>
                    <input
                      type="text"
                      value={cmsForm.bannerCta1Vi}
                      onChange={(e) => setCmsForm({ ...cmsForm, bannerCta1Vi: e.target.value })}
                      className="w-full h-10 px-3 rounded-lg border border-slate-200 text-slate-900"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Nút bấm 1 (EN)</label>
                    <input
                      type="text"
                      value={cmsForm.bannerCta1En}
                      onChange={(e) => setCmsForm({ ...cmsForm, bannerCta1En: e.target.value })}
                      className="w-full h-10 px-3 rounded-lg border border-slate-200 text-slate-900"
                    />
                  </div>

                  {/* Banner Background Image & Section Headings */}
                  <div className="md:col-span-2 pt-2 border-t border-slate-100 space-y-3">
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">
                        Ảnh nền Banner Trang chủ (URL hoặc Tải ảnh từ máy tính)
                      </label>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <input
                          type="text"
                          value={cmsForm.bannerImage || '/assets/images/hero/company_panoramic.webp'}
                          onChange={(e) => setCmsForm({ ...cmsForm, bannerImage: e.target.value })}
                          className="flex-1 h-10 px-3 rounded-lg border border-slate-200 font-mono text-[11px]"
                        />
                        <label className="inline-flex items-center justify-center px-3.5 h-10 rounded-lg bg-slate-900 hover:bg-orange-600 text-white text-xs font-bold cursor-pointer shrink-0 transition-colors">
                          <span>Tải ảnh từ máy lên</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                              const f = e.target.files?.[0];
                              if (f) handleFileToDataUrl(f, (url) => setCmsForm({ ...cmsForm, bannerImage: url }));
                            }}
                          />
                        </label>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                      <div>
                        <label className="block font-bold text-slate-700 mb-1">
                          Tiêu đề khung Sản phẩm Cấp đông (Trang chủ)
                        </label>
                        <input
                          type="text"
                          value={cmsForm.frozenSectionTitle || 'Frozen Product'}
                          onChange={(e) => setCmsForm({ ...cmsForm, frozenSectionTitle: e.target.value })}
                          className="w-full h-10 px-3 rounded-lg border border-slate-200 font-bold text-slate-900"
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-slate-700 mb-1">
                          Tiêu đề khung Sản phẩm Sấy thăng hoa (Trang chủ)
                        </label>
                        <input
                          type="text"
                          value={cmsForm.freezeDriedSectionTitle || 'Freeze - Dried Product'}
                          onChange={(e) => setCmsForm({ ...cmsForm, freezeDriedSectionTitle: e.target.value })}
                          className="w-full h-10 px-3 rounded-lg border border-slate-200 font-bold text-slate-900"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                      <div>
                        <label className="block font-bold text-slate-700 mb-1">
                          Tiêu đề Banner Trang Danh mục Sản phẩm (/products)
                        </label>
                        <input
                          type="text"
                          value={cmsForm.productsHeroTitleVi || ''}
                          onChange={(e) => setCmsForm({ ...cmsForm, productsHeroTitleVi: e.target.value })}
                          className="w-full h-10 px-3 rounded-lg border border-slate-200 text-slate-900 font-semibold"
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-slate-700 mb-1">
                          Mô tả Banner Trang Danh mục Sản phẩm (/products)
                        </label>
                        <input
                          type="text"
                          value={cmsForm.productsHeroDescVi || ''}
                          onChange={(e) => setCmsForm({ ...cmsForm, productsHeroDescVi: e.target.value })}
                          className="w-full h-10 px-3 rounded-lg border border-slate-200 text-slate-900"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* CMS SECTION 3: KPI METRICS */}
            {cmsSubTab === 'metrics' && (
              <div className="bg-white rounded-2xl border border-vcc-slate-200 p-6 shadow-xs space-y-6">
                <div>
                  <h3 className="text-base font-bold text-slate-900">Thanh Chỉ Số Năng Lực (Metrics Bar)</h3>
                  <p className="text-xs text-slate-500">Chỉnh sửa 4 khối số liệu KPI năng lực nhà máy hiển thị trên trang chủ.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs">
                  {/* Metric 1 */}
                  <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                    <span className="font-bold text-orange-600 block">Chỉ số 1 (Quy mô kho lạnh)</span>
                    <div>
                      <label className="block font-medium text-slate-600 mb-0.5">Số liệu</label>
                      <input
                        type="text"
                        value={cmsForm.metric1Val}
                        onChange={(e) => setCmsForm({ ...cmsForm, metric1Val: e.target.value })}
                        className="w-full h-9 px-2.5 rounded-lg border border-slate-200 bg-white font-bold"
                      />
                    </div>
                    <div>
                      <label className="block font-medium text-slate-600 mb-0.5">Mô tả (VI)</label>
                      <input
                        type="text"
                        value={cmsForm.metric1LabelVi}
                        onChange={(e) => setCmsForm({ ...cmsForm, metric1LabelVi: e.target.value })}
                        className="w-full h-9 px-2.5 rounded-lg border border-slate-200 bg-white"
                      />
                    </div>
                  </div>

                  {/* Metric 2 */}
                  <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                    <span className="font-bold text-orange-600 block">Chỉ số 2 (Công suất sấy)</span>
                    <div>
                      <label className="block font-medium text-slate-600 mb-0.5">Số liệu</label>
                      <input
                        type="text"
                        value={cmsForm.metric2Val}
                        onChange={(e) => setCmsForm({ ...cmsForm, metric2Val: e.target.value })}
                        className="w-full h-9 px-2.5 rounded-lg border border-slate-200 bg-white font-bold"
                      />
                    </div>
                    <div>
                      <label className="block font-medium text-slate-600 mb-0.5">Mô tả (VI)</label>
                      <input
                        type="text"
                        value={cmsForm.metric2LabelVi}
                        onChange={(e) => setCmsForm({ ...cmsForm, metric2LabelVi: e.target.value })}
                        className="w-full h-9 px-2.5 rounded-lg border border-slate-200 bg-white"
                      />
                    </div>
                  </div>

                  {/* Metric 3 */}
                  <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                    <span className="font-bold text-orange-600 block">Chỉ số 3 (Độ ẩm kiểm chuẩn)</span>
                    <div>
                      <label className="block font-medium text-slate-600 mb-0.5">Số liệu</label>
                      <input
                        type="text"
                        value={cmsForm.metric3Val}
                        onChange={(e) => setCmsForm({ ...cmsForm, metric3Val: e.target.value })}
                        className="w-full h-9 px-2.5 rounded-lg border border-slate-200 bg-white font-bold"
                      />
                    </div>
                    <div>
                      <label className="block font-medium text-slate-600 mb-0.5">Mô tả (VI)</label>
                      <input
                        type="text"
                        value={cmsForm.metric3LabelVi}
                        onChange={(e) => setCmsForm({ ...cmsForm, metric3LabelVi: e.target.value })}
                        className="w-full h-9 px-2.5 rounded-lg border border-slate-200 bg-white"
                      />
                    </div>
                  </div>

                  {/* Metric 4 */}
                  <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                    <span className="font-bold text-orange-600 block">Chỉ số 4 (Thời gian phản hồi RFQ)</span>
                    <div>
                      <label className="block font-medium text-slate-600 mb-0.5">Số liệu</label>
                      <input
                        type="text"
                        value={cmsForm.metric4Val}
                        onChange={(e) => setCmsForm({ ...cmsForm, metric4Val: e.target.value })}
                        className="w-full h-9 px-2.5 rounded-lg border border-slate-200 bg-white font-bold"
                      />
                    </div>
                    <div>
                      <label className="block font-medium text-slate-600 mb-0.5">Mô tả (VI)</label>
                      <input
                        type="text"
                        value={cmsForm.metric4LabelVi}
                        onChange={(e) => setCmsForm({ ...cmsForm, metric4LabelVi: e.target.value })}
                        className="w-full h-9 px-2.5 rounded-lg border border-slate-200 bg-white"
                      />
                    </div>
                  </div>

                  {/* Certifications Bar Section */}
                  <div className="md:col-span-2 p-4 rounded-xl border border-emerald-200 bg-emerald-50/40 space-y-3">
                    <span className="font-bold text-emerald-900 block text-sm">
                      Dải Chứng Nhận Quốc Tế Cuối Trang Chủ (Certifications Bar)
                    </span>
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Tiêu đề dải chứng nhận</label>
                      <input
                        type="text"
                        value={cmsForm.certTitle || 'FDA • HACCP • CTGCC • ISO • HALAL'}
                        onChange={(e) => setCmsForm({ ...cmsForm, certTitle: e.target.value })}
                        className="w-full h-9 px-3 rounded-lg border border-slate-200 bg-white font-bold"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Mô tả chứng nhận (VI)</label>
                      <textarea
                        rows={2}
                        value={cmsForm.certDescVi || ''}
                        onChange={(e) => setCmsForm({ ...cmsForm, certDescVi: e.target.value })}
                        className="w-full p-2.5 rounded-lg border border-slate-200 bg-white"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* CMS SECTION 4: ABOUT PAGE */}
            {cmsSubTab === 'about' && (
              <div className="bg-white rounded-2xl border border-vcc-slate-200 p-6 shadow-xs space-y-6">
                <div>
                  <h3 className="text-base font-bold text-slate-900">Nội Dung Trang Giới Thiệu (About Page)</h3>
                  <p className="text-xs text-slate-500">Các đoạn văn bản giới thiệu công nghệ sấy và tổ hợp kho lạnh.</p>
                </div>

                <div className="space-y-4 text-xs">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">
                      Ảnh đại diện mục Giới Thiệu (URL hoặc Tải ảnh từ máy tính)
                    </label>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="text"
                        value={cmsForm.aboutImage || '/assets/images/facilities/facility_cold_storage_01.webp'}
                        onChange={(e) => setCmsForm({ ...cmsForm, aboutImage: e.target.value })}
                        className="flex-1 h-10 px-3 rounded-lg border border-slate-200 font-mono text-[11px]"
                      />
                      <label className="inline-flex items-center justify-center px-3.5 h-10 rounded-lg bg-slate-900 hover:bg-orange-600 text-white text-xs font-bold cursor-pointer shrink-0 transition-colors">
                        <span>Tải ảnh từ máy lên</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) handleFileToDataUrl(f, (url) => setCmsForm({ ...cmsForm, aboutImage: url }));
                          }}
                        />
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Tiêu đề giới thiệu (VI)</label>
                    <input
                      type="text"
                      value={cmsForm.aboutTitleVi || ''}
                      onChange={(e) => setCmsForm({ ...cmsForm, aboutTitleVi: e.target.value })}
                      className="w-full h-10 px-3 rounded-lg border border-slate-200 font-bold text-slate-900"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Phụ đề giới thiệu (VI)</label>
                    <input
                      type="text"
                      value={cmsForm.aboutSubtitleVi || ''}
                      onChange={(e) => setCmsForm({ ...cmsForm, aboutSubtitleVi: e.target.value })}
                      className="w-full h-10 px-3 rounded-lg border border-slate-200 text-slate-900"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Đoạn 1: Công nghệ sấy thăng hoa (VI)</label>
                    <textarea
                      rows={4}
                      value={cmsForm.aboutStoryP1Vi}
                      onChange={(e) => setCmsForm({ ...cmsForm, aboutStoryP1Vi: e.target.value })}
                      className="w-full p-3 rounded-lg border border-slate-200 text-slate-900"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Paragraph 1: Freeze-drying technology (EN)</label>
                    <textarea
                      rows={4}
                      value={cmsForm.aboutStoryP1En}
                      onChange={(e) => setCmsForm({ ...cmsForm, aboutStoryP1En: e.target.value })}
                      className="w-full p-3 rounded-lg border border-slate-200 text-slate-900"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Đoạn 2: Tổ hợp kho lạnh công nghiệp (VI)</label>
                    <textarea
                      rows={4}
                      value={cmsForm.aboutStoryP2Vi}
                      onChange={(e) => setCmsForm({ ...cmsForm, aboutStoryP2Vi: e.target.value })}
                      className="w-full p-3 rounded-lg border border-slate-200 text-slate-900"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Đoạn 3: Vị trí & Kết nối cảng container (VI)</label>
                    <textarea
                      rows={3}
                      value={cmsForm.aboutLocationVi}
                      onChange={(e) => setCmsForm({ ...cmsForm, aboutLocationVi: e.target.value })}
                      className="w-full p-3 rounded-lg border border-slate-200 text-slate-900"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* CMS SECTION 5: INFRASTRUCTURE */}
            {cmsSubTab === 'infra' && (
              <div className="bg-white rounded-2xl border border-vcc-slate-200 p-6 shadow-xs space-y-6">
                <div>
                  <h3 className="text-base font-bold text-slate-900">Trang Hạ Tầng Chuỗi Lạnh</h3>
                  <p className="text-xs text-slate-500">Mô tả hệ thống kho lạnh 15.000m² và phòng sạch xuất khẩu.</p>
                </div>

                <div className="space-y-4 text-xs">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Tiêu đề lớn (VI)</label>
                    <input
                      type="text"
                      value={cmsForm.infraTitleVi}
                      onChange={(e) => setCmsForm({ ...cmsForm, infraTitleVi: e.target.value })}
                      className="w-full h-10 px-3 rounded-lg border border-slate-200 font-semibold"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Đoạn mô tả hạ tầng & Cảng biển (VI)</label>
                    <textarea
                      rows={4}
                      value={cmsForm.infraDescVi}
                      onChange={(e) => setCmsForm({ ...cmsForm, infraDescVi: e.target.value })}
                      className="w-full p-3 rounded-lg border border-slate-200 text-slate-900"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* CMS SECTION 6: FOOTER */}
            {cmsSubTab === 'footer' && (
              <div className="bg-white rounded-2xl border border-vcc-slate-200 p-6 shadow-xs space-y-6">
                <div>
                  <h3 className="text-base font-bold text-slate-900">Chân Trang (Footer)</h3>
                  <p className="text-xs text-slate-500">Đoạn giới thiệu thương hiệu và dòng bản quyền.</p>
                </div>

                <div className="space-y-4 text-xs">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Đoạn giới thiệu Vietcold Chain (VI)</label>
                    <textarea
                      rows={3}
                      value={cmsForm.footerAboutVi}
                      onChange={(e) => setCmsForm({ ...cmsForm, footerAboutVi: e.target.value })}
                      className="w-full p-3 rounded-lg border border-slate-200 text-slate-900"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Dòng bản quyền Copyright (VI)</label>
                    <input
                      type="text"
                      value={cmsForm.copyrightVi}
                      onChange={(e) => setCmsForm({ ...cmsForm, copyrightVi: e.target.value })}
                      className="w-full h-10 px-3 rounded-lg border border-slate-200 text-slate-900 font-mono"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Bottom Floating Save Button Bar */}
            <div className="sticky bottom-4 z-30 p-4 rounded-2xl bg-slate-900 text-white shadow-xl flex items-center justify-between border border-slate-800">
              <div className="flex items-center gap-2 text-xs">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <span>Nội dung đã sẵn sàng. Bấm nút để áp dụng ngay lên trang web.</span>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="primary"
                  size="md"
                  onClick={handleSaveCmsContent}
                  disabled={isSavingCms}
                  className="bg-orange-600 hover:bg-orange-700 font-bold"
                >
                  <Save className="w-4 h-4 mr-1.5" />
                  <span>{isSavingCms ? 'Đang lưu thay đổi...' : 'Lưu tất cả nội dung'}</span>
                </Button>
              </div>
            </div>

          </div>
        )}

        {/* =========================================================================
            TAB 2: PRODUCTS CRUD (Thêm, Sửa, Xóa, Ẩn Hiện Sản Phẩm)
        ========================================================================== */}
        {activeTab === 'products' && (
          <div className="space-y-5">
            {/* Action Bar */}
            <div className="bg-white rounded-2xl border border-vcc-slate-200 p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-black text-slate-900">Danh Mục Sản Phẩm Toàn Hệ Thống</h3>
                <p className="text-xs text-slate-500">Thêm mới, cập nhật thông số độ ẩm, bao bì, ảnh, hoặc xóa sản phẩm.</p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setIsCategoryPanelOpen(!isCategoryPanelOpen)}
                  className="border-slate-300 font-bold"
                >
                  <Filter className="w-4 h-4 mr-1.5 text-orange-600" />
                  <span>
                    {isCategoryPanelOpen
                      ? 'Đóng Quản Lý Nhóm Danh Mục'
                      : `Quản Lý Nhóm Danh Mục (${activeCategories.length})`}
                  </span>
                </Button>
                <Button variant="primary" size="sm" onClick={handleOpenAddProduct} className="bg-orange-600 hover:bg-orange-700 font-bold">
                  <Plus className="w-4 h-4 mr-1" />
                  <span>Thêm sản phẩm mới</span>
                </Button>
              </div>
            </div>

            {/* Category CRUD Manager Panel (SuperAdmin can Add, Edit, Delete Categories) */}
            {isCategoryPanelOpen && (
              <div className="bg-white rounded-2xl border-2 border-orange-200 p-5 shadow-sm space-y-5 animate-in fade-in duration-150">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div>
                    <h4 className="text-sm font-black text-slate-900">
                      🗂️ Quản Lý Các Nhóm Danh Mục Sản Phẩm Trên Website
                    </h4>
                    <p className="text-xs text-slate-500">
                      Thêm danh mục mới (VD: Trái Cây Sấy Dẻo, Bột Rau Củ Sấy Lạnh, Hộp Quà Tết...) sẽ tự động tạo tab lọc trên trang `/products` và mục riêng trên Trang Chủ.
                    </p>
                  </div>
                </div>

                {/* Existing Categories List & Inline Edit */}
                <div className="space-y-2.5">
                  {activeCategories.map((cat, idx) => (
                    <div
                      key={cat.id}
                      className="grid grid-cols-1 md:grid-cols-12 gap-2.5 items-center p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs"
                    >
                      <div className="md:col-span-2">
                        <span className="text-[10px] text-slate-400 font-bold uppercase block">Mã danh mục</span>
                        <code className="font-mono font-bold text-slate-700">{cat.id}</code>
                      </div>
                      <div className="md:col-span-3">
                        <label className="text-[10px] text-slate-500 font-semibold block mb-0.5">
                          Tên danh mục (Tiếng Việt)
                        </label>
                        <input
                          type="text"
                          value={cat.nameVi}
                          onChange={(e) => {
                            const next = [...activeCategories];
                            next[idx] = { ...next[idx], nameVi: e.target.value };
                            setCmsForm({ ...cmsForm, productCategories: next });
                          }}
                          className="w-full h-8 px-2.5 rounded border border-slate-200 bg-white font-bold text-slate-900"
                        />
                      </div>
                      <div className="md:col-span-3">
                        <label className="text-[10px] text-slate-500 font-semibold block mb-0.5">
                          Tiêu đề mục trên Trang Chủ
                        </label>
                        <input
                          type="text"
                          value={cat.homeSectionTitle}
                          onChange={(e) => {
                            const next = [...activeCategories];
                            next[idx] = { ...next[idx], homeSectionTitle: e.target.value };
                            setCmsForm({ ...cmsForm, productCategories: next });
                          }}
                          className="w-full h-8 px-2.5 rounded border border-slate-200 bg-white text-slate-800"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="text-[10px] text-slate-500 font-semibold block mb-0.5">
                          Nhãn trên ảnh SP
                        </label>
                        <input
                          type="text"
                          value={cat.badgeVi}
                          onChange={(e) => {
                            const next = [...activeCategories];
                            next[idx] = { ...next[idx], badgeVi: e.target.value };
                            setCmsForm({ ...cmsForm, productCategories: next });
                          }}
                          className="w-full h-8 px-2.5 rounded border border-slate-200 bg-white text-slate-800"
                        />
                      </div>
                      <div className="md:col-span-2 flex items-center justify-end gap-2 pt-3 md:pt-0">
                        <label className="inline-flex items-center gap-1 cursor-pointer text-[11px] font-semibold text-slate-700">
                          <input
                            type="checkbox"
                            checked={cat.showOnHome !== false}
                            onChange={(e) => {
                              const next = [...activeCategories];
                              next[idx] = { ...next[idx], showOnHome: e.target.checked };
                              syncCategoriesToServer(next);
                            }}
                            className="rounded text-orange-600"
                          />
                          <span>Hiện ở Trang chủ</span>
                        </label>

                        {cat.id !== 'frozen' && cat.id !== 'freeze_dried' && (
                          <button
                            type="button"
                            onClick={() => handleDeleteCategory(cat)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                            title="Xóa danh mục"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}

                  <div className="flex justify-end pt-1">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => {
                        syncCategoriesToServer(activeCategories);
                        alert('Đã lưu cập nhật danh sách danh mục thành công!');
                      }}
                    >
                      <Save className="w-3.5 h-3.5 mr-1.5 text-orange-600" />
                      <span>Lưu thay đổi tên các danh mục trên</span>
                    </Button>
                  </div>
                </div>

                {/* Add New Category Form */}
                <form
                  onSubmit={handleAddCategory}
                  className="p-4 rounded-xl bg-orange-50/60 border border-orange-200/80 space-y-3 text-xs"
                >
                  <span className="font-bold text-orange-950 block">
                    ➕ Thêm Danh Mục Sản Phẩm Mới
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">
                        Tên danh mục (Tiếng Việt) *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="VD: Trái Cây Sấy Dẻo"
                        value={newCatForm.nameVi}
                        onChange={(e) => setNewCatForm({ ...newCatForm, nameVi: e.target.value })}
                        className="w-full h-9 px-3 rounded-lg border border-slate-200 bg-white font-semibold"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">
                        Tiêu đề mục Trang Chủ
                      </label>
                      <input
                        type="text"
                        placeholder="VD: Soft - Dried Product"
                        value={newCatForm.homeSectionTitle}
                        onChange={(e) =>
                          setNewCatForm({ ...newCatForm, homeSectionTitle: e.target.value })
                        }
                        className="w-full h-9 px-3 rounded-lg border border-slate-200 bg-white"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">
                        Nhãn badge trên ảnh SP
                      </label>
                      <input
                        type="text"
                        placeholder="VD: Sấy dẻo tự nhiên"
                        value={newCatForm.badgeVi}
                        onChange={(e) => setNewCatForm({ ...newCatForm, badgeVi: e.target.value })}
                        className="w-full h-9 px-3 rounded-lg border border-slate-200 bg-white"
                      />
                    </div>
                    <div className="flex items-end">
                      <Button
                        type="submit"
                        variant="primary"
                        size="sm"
                        className="w-full h-9 bg-orange-600 hover:bg-orange-700 font-bold"
                      >
                        <Plus className="w-4 h-4 mr-1" />
                        <span>Tạo Danh Mục Mới</span>
                      </Button>
                    </div>
                  </div>
                </form>
              </div>
            )}

            {/* Filter Bar */}
            <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Tìm sản phẩm theo tên..."
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                  className="w-full h-10 pl-9 pr-3 rounded-xl border border-slate-200 text-xs bg-white"
                />
              </div>

              <div className="flex items-center gap-1.5 w-full sm:w-auto flex-wrap">
                <button
                  type="button"
                  onClick={() => setProductCategoryFilter('all')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    productCategoryFilter === 'all'
                      ? 'bg-orange-600 text-white'
                      : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300'
                  }`}
                >
                  Tất cả
                </button>
                {activeCategories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setProductCategoryFilter(cat.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      productCategoryFilter === cat.id
                        ? 'bg-orange-600 text-white'
                        : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    {cat.nameVi}
                  </button>
                ))}
              </div>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredProducts.map((prod) => (
                <div key={prod.id} className="p-4 rounded-2xl border border-slate-200 bg-white flex flex-col justify-between space-y-3 hover:shadow-md transition-shadow">
                  <div className="flex gap-3.5">
                    <div className="w-20 h-20 rounded-xl bg-slate-100 relative overflow-hidden shrink-0 border border-slate-100">
                      <Image
                        src={prod.images?.main || '/assets/images/products/product_durian_pic1.webp'}
                        alt={prod.title?.vi || 'Sản phẩm'}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-black uppercase text-orange-700 bg-orange-50 px-1.5 py-0.5 rounded">
                          {activeCategories.find((c) => c.id === prod.category)?.nameVi ||
                            (prod.category === 'frozen'
                              ? 'Cấp đông IQF'
                              : prod.category === 'freeze_dried'
                              ? 'Sấy thăng hoa'
                              : prod.category)}
                        </span>
                        {prod.featured && (
                          <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded flex items-center gap-0.5">
                            <Star className="w-2.5 h-2.5 fill-amber-500 text-amber-500" /> Nổi bật
                          </span>
                        )}
                      </div>
                      <h4 className="text-sm font-bold text-slate-900 truncate mt-1">
                        {prod.title?.vi || (typeof prod.title === 'string' ? prod.title : 'Sản phẩm')}
                      </h4>
                      <p className="text-[11px] text-slate-500 truncate">
                        {prod.title?.en || ''}
                      </p>
                      <span className="text-[11px] font-semibold text-slate-700 block mt-1">
                        {prod.retailPrice ? (
                          <>
                            Giá bán:{' '}
                            <strong className="text-orange-600">
                              {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(prod.retailPrice)}
                            </strong>
                            {prod.originalPrice && prod.originalPrice > prod.retailPrice ? (
                              <span className="text-slate-400 line-through ml-1.5">
                                {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(prod.originalPrice)}
                              </span>
                            ) : null}
                            {prod.retailUnit ? ` / ${prod.retailUnit}` : ''}
                          </>
                        ) : (
                          <>Độ ẩm: <strong className="text-slate-900">{prod.moisture || 'N/A'}</strong></>
                        )}
                      </span>
                    </div>
                  </div>

                  <div className="text-[11px] text-slate-500 bg-slate-50 p-2.5 rounded-lg space-y-0.5 border border-slate-100">
                    <div>Bao bì: <span className="font-medium text-slate-800 truncate block">{prod.packaging?.vi || (typeof prod.packaging === 'string' ? prod.packaging : 'Tiêu chuẩn')}</span></div>
                    <div>Hạn sử dụng: <span className="font-medium text-slate-800">{prod.shelfLife?.vi || (typeof prod.shelfLife === 'string' ? prod.shelfLife : '24 tháng')}</span></div>
                  </div>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                    <Link
                      href={`/products/${prod.slug || prod.id}`}
                      target="_blank"
                      className="text-[11px] font-semibold text-orange-600 hover:underline inline-flex items-center gap-1 truncate"
                      title="Mở trang chi tiết sản phẩm"
                    >
                      <ExternalLink className="w-3 h-3 shrink-0" />
                      <span className="truncate">/products/{prod.slug || prod.id}</span>
                    </Link>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleOpenEditProduct(prod)}
                        className="px-2.5 py-1 text-xs font-semibold text-slate-700 hover:text-orange-600 bg-slate-100 hover:bg-orange-50 rounded-lg flex items-center gap-1 transition-colors"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Sửa</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteProduct(prod)}
                        className="p-1 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                        title="Xóa vĩnh viễn"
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

        {/* =========================================================================
            TAB 3: RFQ B2B ORDERS (Quản lý đơn yêu cầu báo giá)
        ========================================================================== */}
        {activeTab === 'staff' && <StaffManager />}

        {activeTab === 'rfqs' && (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl border border-vcc-slate-200 p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-black text-slate-900">Danh Sách Yêu Cầu Báo Giá (B2B RFQ)</h3>
                <p className="text-xs text-slate-500">Khách hàng gửi qua website sẽ đổ về đây để Sales cập nhật trạng thái.</p>
              </div>

              <div className="flex items-center gap-2.5">
                <Button variant="secondary" size="sm" onClick={handleExportCsv} className="border-slate-200">
                  <Download className="w-4 h-4 mr-1.5 text-slate-600" />
                  <span>Xuất Excel / CSV</span>
                </Button>
              </div>
            </div>

            {/* Filter */}
            <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Tìm theo công ty, tên người mua, mã đơn..."
                  value={searchRfq}
                  onChange={(e) => setSearchRfq(e.target.value)}
                  className="w-full h-10 pl-9 pr-3 rounded-xl border border-slate-200 text-xs bg-white"
                />
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto">
                {[
                  { key: 'all', label: 'Tất cả' },
                  { key: 'pending', label: 'Chờ xử lý' },
                  { key: 'contacting', label: 'Đang liên hệ' },
                  { key: 'quoted', label: 'Đã báo giá' },
                  { key: 'closed', label: 'Đã xác nhận' },
                  { key: 'preparing', label: 'Đang chuẩn bị hàng' },
                  { key: 'shipping', label: 'Đang giao hàng' },
                  { key: 'delivered', label: 'Giao thành công' },
                ].map((st) => (
                  <button
                    key={st.key}
                    type="button"
                    onClick={() => setStatusFilter(st.key)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                      statusFilter === st.key
                        ? 'bg-slate-900 text-white'
                        : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    {st.label}
                  </button>
                ))}
              </div>
            </div>

            {/* RFQs Table */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold uppercase">
                    <tr>
                      <th className="px-4 py-3.5">Mã đơn</th>
                      <th className="px-4 py-3.5">Doanh nghiệp / Quốc gia</th>
                      <th className="px-4 py-3.5">Người liên hệ</th>
                      <th className="px-4 py-3.5">Số lượng mặt hàng</th>
                      <th className="px-4 py-3.5">Trạng thái</th>
                      <th className="px-4 py-3.5">Thời gian</th>
                      <th className="px-4 py-3.5 text-right">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredOrders.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="px-4 py-12 text-center text-slate-400">
                          Không có đơn báo giá nào phù hợp với bộ lọc.
                        </td>
                      </tr>
                    ) : (
                      filteredOrders.map((order) => (
                        <tr key={order.id} className="hover:bg-slate-50 transition-colors">
                          <td className="px-4 py-3 font-mono font-bold text-orange-600">
                            #{order.id}
                          </td>
                          <td className="px-4 py-3">
                            <strong className="block text-slate-900">{order.customer?.company || order.customer?.name || 'Doanh nghiệp'}</strong>
                            <span className="text-[11px] text-slate-500">{order.customer?.country || 'Việt Nam'}</span>
                          </td>
                          <td className="px-4 py-3">
                            <span className="font-medium text-slate-900 block">{order.customer?.name || 'N/A'}</span>
                            <span className="text-[11px] text-slate-500">{order.customer?.email || ''}</span>
                          </td>
                          <td className="px-4 py-3 font-semibold text-slate-700">
                            {order.items?.length || 0} mặt hàng
                          </td>
                          <td className="px-4 py-3">
                            <span className={`inline-block px-2 py-0.5 rounded text-[11px] font-bold ${
                              order.status === 'pending'
                                ? 'bg-amber-100 text-amber-800'
                                : order.status === 'contacting'
                                ? 'bg-sky-100 text-sky-800'
                                : order.status === 'quoted'
                                ? 'bg-indigo-100 text-indigo-800'
                                : order.status === 'closed'
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-slate-100 text-slate-700'
                            }`}>
                              {order.status === 'pending' ? 'Chờ liên hệ' : order.status === 'contacting' ? 'Đang xử lý' : order.status === 'quoted' ? 'Đã báo giá' : order.status === 'closed' ? 'Đã xác nhận' : order.status}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-slate-500 text-[11px]">
                            {new Date(order.createdAt).toLocaleDateString('vi-VN')}
                          </td>
                          <td className="px-4 py-3 text-right">
                            <Button variant="secondary" size="sm" onClick={() => handleOpenOrderDetail(order)}>
                              <Eye className="w-3.5 h-3.5 mr-1" />
                              <span>Chi tiết</span>
                            </Button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* =========================================================================
          MODAL: ADD / EDIT PRODUCT
      ========================================================================== */}
      {isProductModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-3xl w-full border border-slate-200 shadow-2xl p-6 space-y-4 animate-in fade-in zoom-in-95 duration-150 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">
                {editingProductId ? '✏️ Chỉnh Sửa Thông Tin Sản Phẩm' : '➕ Thêm Sản Phẩm Mới Vào Danh Mục'}
              </h3>
              <button
                type="button"
                onClick={() => setIsProductModalOpen(false)}
                className="text-slate-400 hover:text-slate-700 font-bold p-1"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4 text-xs">
              {/* Auto-generated Product Detail Page URL Preview */}
              <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                <div className="space-y-0.5">
                  <span className="font-bold text-emerald-900 block">
                    🔗 Đường dẫn Trang Chi Tiết Sản Phẩm (Tự động khởi tạo theo tên SP):
                  </span>
                  <code className="text-[11px] font-mono text-emerald-700 font-bold">
                    /products/
                    {editingProductId
                      ? productForm.slug || productForm.id
                      : generateProductSlug(productForm.title?.vi || '') || 'tu-dong-tao-url'}
                  </code>
                </div>
                {editingProductId && (
                  <Link
                    href={`/products/${productForm.slug || productForm.id}`}
                    target="_blank"
                    className="px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-[11px] font-bold inline-flex items-center gap-1 shrink-0"
                  >
                    <ExternalLink className="w-3 h-3" />
                    <span>Mở Trang Chi Tiết</span>
                  </Link>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Tên sản phẩm (Tiếng Việt) *</label>
                  <input
                    type="text"
                    required
                    placeholder="VD: Dâu Tây Sấy Thăng Hoa Đà Lạt"
                    value={productForm.title?.vi}
                    onChange={(e) => setProductForm({
                      ...productForm,
                      title: { ...productForm.title, vi: e.target.value }
                    })}
                    className="w-full h-10 px-3 rounded-lg border border-slate-200 font-semibold"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Tên tiếng Anh (Tùy chọn - Để trống tự lấy theo Tiếng Việt)
                  </label>
                  <input
                    type="text"
                    placeholder="VD: Freeze-Dried Dalat Strawberries"
                    value={productForm.title?.en}
                    onChange={(e) => setProductForm({
                      ...productForm,
                      title: { ...productForm.title, en: e.target.value }
                    })}
                    className="w-full h-10 px-3 rounded-lg border border-slate-200 font-semibold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Phụ đề tóm tắt (VI)</label>
                  <input
                    type="text"
                    value={productForm.subtitle?.vi}
                    onChange={(e) => setProductForm({
                      ...productForm,
                      subtitle: { ...productForm.subtitle, vi: e.target.value }
                    })}
                    className="w-full h-9 px-3 rounded-lg border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Subtitle (EN)</label>
                  <input
                    type="text"
                    value={productForm.subtitle?.en}
                    onChange={(e) => setProductForm({
                      ...productForm,
                      subtitle: { ...productForm.subtitle, en: e.target.value }
                    })}
                    className="w-full h-9 px-3 rounded-lg border border-slate-200"
                  />
                </div>
              </div>

              {/* Retail Pricing, Pack Options & Discount Control (Super Admin Controlled) */}
              <div className="p-4 rounded-xl bg-orange-50/50 border border-orange-200/80 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="font-bold text-orange-950 text-xs block">
                      Danh Sách Quy Cách Gói Bán Lẻ &amp; Giá / Khuyến Mãi
                    </span>
                    <span className="text-[11px] text-slate-500">
                      Để &quot;Giá gốc = 0&quot; nếu chỉ hiện 1 giá; nhập &quot;Giá gốc &gt; Giá bán&quot; để hiện 2 giá (giá gốc gạch ngang).
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setProductForm({
                        ...productForm,
                        retailOptions: [
                          ...(productForm.retailOptions || []),
                          { label: 'Gói mới', weight: '100g', price: 99000, originalPrice: 0 },
                        ],
                      })
                    }
                    className="px-3 py-1.5 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold inline-flex items-center gap-1 shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Thêm quy cách gói</span>
                  </button>
                </div>

                <div className="space-y-2">
                  {(productForm.retailOptions && productForm.retailOptions.length > 0
                    ? productForm.retailOptions
                    : [
                        {
                          label: productForm.retailUnit || 'Túi 50g',
                          weight: productForm.retailUnit || '50g',
                          price: productForm.retailPrice || 79000,
                          originalPrice: productForm.originalPrice || 0,
                        },
                      ]
                  ).map((opt, idx, arr) => (
                    <div
                      key={idx}
                      className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-end bg-white p-2.5 rounded-lg border border-orange-200/70"
                    >
                      <div className="sm:col-span-4">
                        <label className="block text-[11px] font-semibold text-slate-600 mb-0.5">
                          Tên quy cách gói #{idx + 1} (VD: Túi 50g, Khay 500g)
                        </label>
                        <input
                          type="text"
                          value={opt.label}
                          onChange={(e) => {
                            const next = [...arr];
                            next[idx] = { ...next[idx], label: e.target.value, weight: e.target.value };
                            setProductForm({ ...productForm, retailOptions: next });
                          }}
                          className="w-full h-9 px-2.5 rounded border border-slate-200 bg-white font-bold text-slate-900"
                        />
                      </div>
                      <div className="sm:col-span-3">
                        <label className="block text-[11px] font-semibold text-slate-600 mb-0.5">
                          Giá bán lẻ (VNĐ) *
                        </label>
                        <input
                          type="number"
                          min={0}
                          step={1000}
                          value={opt.price}
                          onChange={(e) => {
                            const next = [...arr];
                            next[idx] = { ...next[idx], price: parseInt(e.target.value, 10) || 0 };
                            setProductForm({ ...productForm, retailOptions: next });
                          }}
                          className="w-full h-9 px-2.5 rounded border border-orange-300 bg-white font-bold text-orange-600"
                        />
                      </div>
                      <div className="sm:col-span-4">
                        <label className="block text-[11px] font-semibold text-slate-600 mb-0.5">
                          Giá gốc gạch ngang (0 = không giảm)
                        </label>
                        <input
                          type="number"
                          min={0}
                          step={1000}
                          value={opt.originalPrice || 0}
                          onChange={(e) => {
                            const next = [...arr];
                            next[idx] = { ...next[idx], originalPrice: parseInt(e.target.value, 10) || 0 };
                            setProductForm({ ...productForm, retailOptions: next });
                          }}
                          className="w-full h-9 px-2.5 rounded border border-slate-200 text-slate-600"
                        />
                      </div>
                      <div className="sm:col-span-1 flex justify-end">
                        {arr.length > 1 && (
                          <button
                            type="button"
                            onClick={() => {
                              const next = arr.filter((_, i) => i !== idx);
                              setProductForm({ ...productForm, retailOptions: next });
                            }}
                            className="h-9 w-9 flex items-center justify-center rounded text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                            title="Xóa quy cách này"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Phân loại danh mục</label>
                  <select
                    value={productForm.category}
                    onChange={(e) => setProductForm({ ...productForm, category: e.target.value as any })}
                    className="w-full h-9 px-2 rounded-lg border border-slate-200 bg-white font-semibold"
                  >
                    {activeCategories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.nameVi}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Độ ẩm / Nhiệt độ tiêu chuẩn</label>
                  <input
                    type="text"
                    value={productForm.moisture}
                    onChange={(e) => setProductForm({ ...productForm, moisture: e.target.value })}
                    className="w-full h-9 px-3 rounded-lg border border-slate-200"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Bảo quản</label>
                  <input
                    type="text"
                    value={productForm.storageTemp?.vi || ''}
                    onChange={(e) => setProductForm({ ...productForm, storageTemp: { ...productForm.storageTemp, vi: e.target.value } })}
                    className="w-full h-9 px-3 rounded-lg border border-slate-200"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Quy cách bao bì (VI)</label>
                  <input
                    type="text"
                    value={productForm.packaging?.vi}
                    onChange={(e) => setProductForm({
                      ...productForm,
                      packaging: { ...productForm.packaging, vi: e.target.value }
                    })}
                    className="w-full h-9 px-3 rounded-lg border border-slate-200"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Hạn sử dụng (VI)</label>
                  <input
                    type="text"
                    value={productForm.shelfLife?.vi}
                    onChange={(e) => setProductForm({
                      ...productForm,
                      shelfLife: { ...productForm.shelfLife, vi: e.target.value }
                    })}
                    className="w-full h-9 px-3 rounded-lg border border-slate-200"
                  />
                </div>
              </div>

              {/* Ingredients, Process Tech & Certifications */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Thành phần nguyên liệu (VI)</label>
                  <input
                    type="text"
                    value={productForm.ingredients?.vi || ''}
                    onChange={(e) =>
                      setProductForm({
                        ...productForm,
                        ingredients: { ...productForm.ingredients, vi: e.target.value },
                      })
                    }
                    className="w-full h-9 px-3 rounded-lg border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Công nghệ chế biến (VI)</label>
                  <input
                    type="text"
                    value={productForm.techProcess?.vi || ''}
                    onChange={(e) =>
                      setProductForm({
                        ...productForm,
                        techProcess: { ...productForm.techProcess, vi: e.target.value },
                      })
                    }
                    className="w-full h-9 px-3 rounded-lg border border-slate-200"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Các chứng nhận hiển thị trên sản phẩm (Phân cách bằng dấu phẩy, VD: FDA, HACCP, ISO 22000, HALAL)
                </label>
                <input
                  type="text"
                  value={(productForm.certifications || []).join(', ')}
                  onChange={(e) =>
                    setProductForm({
                      ...productForm,
                      certifications: e.target.value
                        .split(',')
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                  className="w-full h-9 px-3 rounded-lg border border-slate-200"
                />
              </div>

              {/* Shopee-Style Detailed Description & Bullet Highlights */}
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                <span className="font-bold text-slate-900 block">
                  📄 Nội Dung Hiển Thị Trên Trang Chi Tiết Sản Phẩm (Chuẩn Shopee)
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      Xuất xứ / Vùng nguyên liệu
                    </label>
                    <input
                      type="text"
                      placeholder="VD: Việt Nam (Nhà máy Vietcold Chain)"
                      value={productForm.origin || ''}
                      onChange={(e) => setProductForm({ ...productForm, origin: e.target.value })}
                      className="w-full h-9 px-3 rounded-lg border border-slate-200 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      Mã SKU sản phẩm (Để trống tự tạo)
                    </label>
                    <input
                      type="text"
                      placeholder="VD: VCC-DURIAN-FD"
                      value={productForm.sku || ''}
                      onChange={(e) => setProductForm({ ...productForm, sku: e.target.value })}
                      className="w-full h-9 px-3 rounded-lg border border-slate-200 bg-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      Tình trạng kho hàng
                    </label>
                    <select
                      value={productForm.stockStatus || 'in_stock'}
                      onChange={(e) =>
                        setProductForm({
                          ...productForm,
                          stockStatus: e.target.value as 'in_stock' | 'out_of_stock',
                        })
                      }
                      className="w-full h-9 px-2.5 rounded-lg border border-slate-200 bg-white font-semibold"
                    >
                      <option value="in_stock">Còn hàng sẵn kho</option>
                      <option value="out_of_stock">Tạm hết hàng</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Bài viết &quot;MÔ TẢ SẢN PHẨM&quot; chi tiết
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Nhập mô tả chi tiết về hương vị, quy trình chế biến, lợi ích dinh dưỡng của sản phẩm..."
                    value={productForm.description?.vi || ''}
                    onChange={(e) =>
                      setProductForm({
                        ...productForm,
                        description: {
                          vi: e.target.value,
                          en: productForm.description?.en || e.target.value,
                        },
                      })
                    }
                    className="w-full p-2.5 rounded-lg border border-slate-200 bg-white"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Đặc điểm nổi bật của sản phẩm (Mỗi dòng 1 ý - Hiển thị dấu tích xanh)
                  </label>
                  <textarea
                    rows={3}
                    placeholder={'100% nguyên liệu tươi tự nhiên tuyển chọn\nKhông chiên dầu, không chất bảo quản\nGiữ nguyên hương vị và vitamin tự nhiên'}
                    value={(productForm.highlights || []).join('\n')}
                    onChange={(e) =>
                      setProductForm({
                        ...productForm,
                        highlights: e.target.value
                          .split('\n')
                          .map((s) => s.trim())
                          .filter(Boolean),
                      })
                    }
                    className="w-full p-2.5 rounded-lg border border-slate-200 bg-white"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Hướng dẫn sử dụng &amp; Bảo quản (Mỗi dòng 1 ý - Hiển thị dưới mục Mô tả sản phẩm)
                  </label>
                  <textarea
                    rows={3}
                    placeholder={'Dùng ăn trực tiếp ngay sau khi mở bao bì. Kéo kín khóa zip sau mỗi lần sử dụng để giữ độ giòn xốp tự nhiên.\nBảo quản: Nhiệt độ phòng 20°C - 25°C, độ ẩm không khí < 60%.\nHạn sử dụng: 18 tháng kể từ ngày sản xuất. Không sử dụng sản phẩm khi bao bì có dấu hiệu bị hở hoặc hết hạn sử dụng.'}
                    value={(productForm.usageGuide || []).join('\n')}
                    onChange={(e) =>
                      setProductForm({
                        ...productForm,
                        usageGuide: e.target.value
                          .split('\n')
                          .map((s) => s.trim())
                          .filter(Boolean),
                      })
                    }
                    className="w-full p-2.5 rounded-lg border border-slate-200 bg-white"
                  />
                </div>
              </div>

              {/* Image selection (Main, Detail, Pack + Upload from Computer) */}
              <div className="space-y-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    1. Ảnh chính sản phẩm (URL, Chọn mẫu hoặc Tải ảnh từ máy tính) *
                  </label>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      required
                      value={productForm.images.main}
                      onChange={(e) =>
                        setProductForm({
                          ...productForm,
                          images: { ...productForm.images, main: e.target.value },
                        })
                      }
                      className="flex-1 h-9 px-3 rounded-lg border border-slate-200 bg-white font-mono text-[11px]"
                    />
                    <label className="inline-flex items-center justify-center px-3.5 h-9 rounded-lg bg-slate-900 hover:bg-orange-600 text-white text-xs font-bold cursor-pointer shrink-0 transition-colors">
                      <span>Tải ảnh từ máy</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) handleFileToDataUrl(f, (url) => setProductForm({ ...productForm, images: { ...productForm.images, main: url } }));
                        }}
                      />
                    </label>
                  </div>

                  {/* Presets */}
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    <span className="text-[11px] text-slate-500 self-center mr-1">Gợi ý ảnh có sẵn:</span>
                    {imagePresets.map((preset) => (
                      <button
                        key={preset.path}
                        type="button"
                        onClick={() =>
                          setProductForm({
                            ...productForm,
                            images: { ...productForm.images, main: preset.path },
                          })
                        }
                        className={`px-2 py-0.5 rounded text-[10px] font-medium border transition-colors ${
                          productForm.images.main === preset.path
                            ? 'bg-orange-600 text-white border-orange-600'
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">2. Ảnh cận cảnh chi tiết (Tùy chọn)</label>
                    <div className="flex gap-1.5">
                      <input
                        type="text"
                        value={productForm.images.detail || ''}
                        onChange={(e) =>
                          setProductForm({
                            ...productForm,
                            images: { ...productForm.images, detail: e.target.value },
                          })
                        }
                        className="flex-1 h-9 px-2.5 rounded-lg border border-slate-200 bg-white font-mono text-[11px]"
                      />
                      <label className="inline-flex items-center justify-center px-2.5 h-9 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-800 text-[11px] font-bold cursor-pointer shrink-0">
                        <span>Tải lên</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f)
                              handleFileToDataUrl(f, (url) =>
                                setProductForm({ ...productForm, images: { ...productForm.images, detail: url } })
                              );
                          }}
                        />
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">3. Ảnh bao bì đóng gói (Tùy chọn)</label>
                    <div className="flex gap-1.5">
                      <input
                        type="text"
                        value={productForm.images.pack || ''}
                        onChange={(e) =>
                          setProductForm({
                            ...productForm,
                            images: { ...productForm.images, pack: e.target.value },
                          })
                        }
                        className="flex-1 h-9 px-2.5 rounded-lg border border-slate-200 bg-white font-mono text-[11px]"
                      />
                      <label className="inline-flex items-center justify-center px-2.5 h-9 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-800 text-[11px] font-bold cursor-pointer shrink-0">
                        <span>Tải lên</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f)
                              handleFileToDataUrl(f, (url) =>
                                setProductForm({ ...productForm, images: { ...productForm.images, pack: url } })
                              );
                          }}
                        />
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              {/* Checkbox featured */}
              <div className="pt-2 flex items-center gap-2">
                <input
                  type="checkbox"
                  id="featuredCheck"
                  checked={productForm.featured}
                  onChange={(e) => setProductForm({ ...productForm, featured: e.target.checked })}
                  className="w-4 h-4 text-orange-600 rounded"
                />
                <label htmlFor="featuredCheck" className="text-xs font-semibold text-slate-800 cursor-pointer">
                  Hiển thị nổi bật trên Trang Chủ (Featured Product)
                </label>
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-slate-100">
                <Button variant="secondary" size="sm" type="button" onClick={() => setIsProductModalOpen(false)}>
                  Hủy bỏ
                </Button>
                <Button variant="primary" size="sm" type="submit" className="bg-orange-600 hover:bg-orange-700">
                  {editingProductId ? 'Lưu thay đổi sản phẩm' : 'Tạo sản phẩm mới'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL: RFQ ORDER DETAIL
      ========================================================================== */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full border border-slate-200 shadow-2xl p-6 space-y-4 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex justify-between items-start border-b border-slate-100 pb-3">
              <div>
                <span className="text-[11px] font-mono font-bold text-orange-600 bg-orange-50 px-2 py-0.5 rounded">
                  Chi tiết đơn #{selectedOrder.id}
                </span>
                <h3 className="text-lg font-bold text-slate-900 mt-1">
                  {selectedOrder.customer.company}
                </h3>
                <p className="text-xs text-slate-500">
                  Người đặt: {selectedOrder.customer.name} • {selectedOrder.customer.email} • {selectedOrder.customer.phone}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="text-slate-400 hover:text-slate-700 font-bold p-1"
              >
                ✕
              </button>
            </div>

            {/* Logistics info */}
            <div className="p-3 bg-slate-50 rounded-xl text-xs grid grid-cols-2 gap-2 border border-slate-200">
              <div>
                <span className="text-slate-500">Thị trường / Quốc gia:</span>
                <span className="font-semibold block text-slate-900">{selectedOrder.customer?.country || 'Việt Nam'}</span>
              </div>
              <div>
                <span className="text-slate-500">Điều kiện Incoterms:</span>
                <span className="font-semibold block text-slate-900">{selectedOrder.customer?.incoterm || 'FOB'}</span>
              </div>
              <div className="col-span-2">
                <span className="text-slate-500">Cảng đến / Địa chỉ giao hàng:</span>
                <span className="font-semibold block text-slate-900">{selectedOrder.customer?.portOrAddress || 'Theo thỏa thuận'}</span>
              </div>
            </div>

            {/* Items list */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-800 uppercase tracking-wider block">
                Danh sách mặt hàng đặt:
              </span>
              <div className="space-y-1.5 max-h-48 overflow-y-auto">
                {(selectedOrder.items || []).map((it, idx) => {
                  const title = typeof it.productTitle === 'string'
                    ? it.productTitle
                    : (it.productTitle?.vi || it.productId || 'Sản phẩm');
                  return (
                    <div key={idx} className="p-2.5 rounded-lg border border-slate-200 bg-white flex justify-between items-center text-xs">
                      <div>
                        <strong className="text-slate-900">{title}</strong>
                        <span className="block text-[11px] text-slate-500">
                          Quy cách: {it.packaging === 'bulk' ? 'Bulk thùng carton 10kg' : 'Gia công đóng gói OEM'}
                        </span>
                      </div>
                      <span className="font-bold text-slate-900 bg-slate-100 px-2.5 py-1 rounded">
                        {it.quantity} {it.unit}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Status & Sales internal notes editor */}
            <div className="p-4 rounded-xl bg-orange-50/50 border border-orange-200/80 space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-800 mb-1">
                  Cập nhật trạng thái xử lý
                </label>
                <select
                  value={editStatus}
                  onChange={(e) => setEditStatus(e.target.value as RfqStatus)}
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-900"
                >
                  <option value="pending">Chờ tiếp nhận</option>
                  <option value="confirmed">Đã xác nhận</option>
                  <option value="preparing">Đang chuẩn bị hàng</option>
                  <option value="shipping">Đang giao hàng</option>
                  <option value="delivered">Giao thành công</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-800 mb-1">
                  Ghi chú nội bộ chốt giá & tiến độ Sales
                </label>
                <textarea
                  rows={3}
                  value={editSalesNotes}
                  onChange={(e) => setEditSalesNotes(e.target.value)}
                  placeholder="Ví dụ: Đã gửi bảng giá FOB Cát Lái 18 USD/kg. Khách hẹn phản hồi tuần sau..."
                  className="w-full p-2.5 rounded-lg border border-slate-300 bg-white text-xs text-slate-900 resize-none"
                />
              </div>

              <Button variant="primary" size="sm" onClick={handleSaveOrderStatus} className="w-full bg-orange-600 hover:bg-orange-700">
                <span>Lưu cập nhật trạng thái đơn</span>
              </Button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
