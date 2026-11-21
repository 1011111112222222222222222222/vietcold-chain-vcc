/**
 * VIETCOLD CHAIN (VCC) - SYSTEM CONFIGURATION
 * File cấu hình hệ thống chuẩn cho môi trường Web & Server
 */

export const SITE_CONFIG = {
  name: 'Vietcold Chain (VCC)',
  shortName: 'VCC',
  description: {
    vi: 'Nền tảng thương mại B2B & Chuỗi lạnh khép kín hàng đầu Việt Nam',
    en: 'Leading B2B E-Commerce & Cold Chain Infrastructure Platform in Vietnam',
  },
  url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  defaultLocale: 'vi' as const,
  locales: ['vi', 'en'] as const,
  
  // Default fallback contact info (khi DB đang khởi động)
  contact: {
    hotline: '0963.543.039',
    hotlineCall: '0963543039',
    emailContact: 'hello@vietcoldchain.vn',
    emailExport: 'export@vietcoldchain.vn',
    factoryAddressVi: 'Lô K1-K2-K3, Đường số 10, Cụm Công nghiệp Hải Sơn Đức Hòa Đông, Xã Mỹ Hạnh, Tỉnh Tây Ninh',
    factoryAddressEn: 'Lot K1-K2-K3, Road 10, Hai Son Duc Hoa Dong Industrial Cluster, My Hanh Commune, Tay Ninh Province',
  },

  // Hệ thống danh mục sản phẩm mặc định
  categories: [
    {
      id: 'frozen',
      nameVi: 'Nông sản cấp đông (IQF)',
      nameEn: 'IQF Frozen Produce',
      homeSectionTitle: 'Frozen Product',
      badgeVi: 'Cấp đông IQF -18°C',
      badgeEn: 'IQF Frozen -18°C',
      showOnHome: true,
    },
    {
      id: 'freeze_dried',
      nameVi: 'Sản phẩm sấy thăng hoa',
      nameEn: 'Freeze-Dried Products',
      homeSectionTitle: 'Freeze - Dried Product',
      badgeVi: 'Sấy thăng hoa -40°C',
      badgeEn: 'Freeze-Dried -40°C',
      showOnHome: true,
    },
    {
      id: 'cold_chain',
      nameVi: 'Kho lạnh công nghiệp',
      nameEn: 'Industrial Cold Storage',
      homeSectionTitle: 'Cold Chain Service',
      badgeVi: 'Dịch vụ kho lạnh',
      badgeEn: 'Cold Chain',
      showOnHome: false,
    },
  ],

  // Cache & API timeouts
  cacheTtlMs: 60_000, // 60 seconds RAM cache
  syncIntervalMs: 10_000, // 10 seconds client sync
} as const;
