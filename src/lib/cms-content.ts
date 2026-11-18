export interface ProductCategoryConfig {
  id: string;
  nameVi: string;
  nameEn: string;
  homeSectionTitle: string;
  badgeVi: string;
  badgeEn: string;
  showOnHome: boolean;
}

export const DEFAULT_PRODUCT_CATEGORIES: ProductCategoryConfig[] = [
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
];

export interface SiteCmsContent {
  // 1. General & Contact Info
  hotline: string;
  hotlineCall: string;
  hotlineLabelVi: string;
  hotlineLabelEn: string;
  emailContact: string;
  emailExport: string;
  companyAddressVi: string;
  companyAddressEn: string;
  addressShortVi: string;
  addressShortEn: string;
  workingHoursVi: string;
  workingHoursEn: string;
  googleMapQuery: string;

  // 2. Homepage Banner (CompanyOverviewBanner)
  bannerTagVi: string;
  bannerTagEn: string;
  bannerTitleLine1Vi: string;
  bannerTitleHighlightVi: string;
  bannerTitleLine2Vi: string;
  bannerTitleLine1En: string;
  bannerTitleHighlightEn: string;
  bannerDescVi: string;
  bannerDescEn: string;
  bannerCta1Vi: string;
  bannerCta1En: string;
  bannerCta2Vi: string;
  bannerCta2En: string;

  // 3. KPI Metrics Bar
  metric1Val: string;
  metric1LabelVi: string;
  metric1LabelEn: string;
  metric2Val: string;
  metric2LabelVi: string;
  metric2LabelEn: string;
  metric3Val: string;
  metric3LabelVi: string;
  metric3LabelEn: string;
  metric4Val: string;
  metric4LabelVi: string;
  metric4LabelEn: string;

  // 4. About Page
  aboutTitleVi: string;
  aboutTitleEn: string;
  aboutSubtitleVi: string;
  aboutSubtitleEn: string;
  aboutStoryP1Vi: string;
  aboutStoryP1En: string;
  aboutStoryP2Vi: string;
  aboutStoryP2En: string;
  aboutLocationVi: string;
  aboutLocationEn: string;

  // 5. Infrastructure Page
  infraTitleVi: string;
  infraTitleEn: string;
  infraDescVi: string;
  infraDescEn: string;

  // 6. Footer Content
  footerAboutVi: string;
  footerAboutEn: string;
  copyrightVi: string;
  copyrightEn: string;

  // 7. Retail Shipping Settings (Super Admin Configurable)
  shippingFee?: number;
  freeShippingThreshold?: number;

  // 8. Official Social & Messaging Channels
  facebookUrl?: string;
  tiktokUrl?: string;
  whatsappNumber?: string;
  wechatId?: string;

  // 9. Section Headings, Images & Catalog Hero
  bannerImage?: string;
  aboutImage?: string;
  frozenSectionTitle?: string;
  freezeDriedSectionTitle?: string;
  certTitle?: string;
  certDescVi?: string;
  certDescEn?: string;
  productsHeroTitleVi?: string;
  productsHeroDescVi?: string;

  // 10. Dynamic Product Categories (SuperAdmin can Add, Edit, Delete categories)
  productCategories?: ProductCategoryConfig[];
}

export const DEFAULT_CMS_CONTENT: SiteCmsContent = {
  // 1. General & Contact Info
  hotline: '0963.543.039',
  hotlineCall: '0963543039',
  hotlineLabelVi: 'Hotline xuất khẩu:',
  hotlineLabelEn: 'Export Hotline:',
  emailContact: 'hello@vietcoldchain.vn',
  emailExport: 'export@vietcoldchain.vn',
  companyAddressVi: 'Lô K1-K2-K3, Đường số 10, Cụm Công nghiệp Hải Sơn Đức Hòa Đông, Xã Mỹ Hạnh, Tỉnh Tây Ninh, Việt Nam',
  companyAddressEn: 'Lot K1-K2-K3, Road 10, Hai Son Duc Hoa Dong Industrial Cluster, My Hanh Commune, Tay Ninh Province, Vietnam',
  addressShortVi: 'Cụm CN Hải Sơn Đức Hòa Đông, Xã Mỹ Hạnh, Tây Ninh',
  addressShortEn: 'Hai Son Duc Hoa Dong Cluster, Tay Ninh',
  workingHoursVi: 'Thứ Hai - Thứ Bảy: 08:00 - 17:30 (GMT+7)',
  workingHoursEn: 'Monday - Saturday: 08:00 - 17:30 (GMT+7)',
  googleMapQuery: 'Lô K1-K2-K3 Đường số 10 Cụm Công nghiệp Hải Sơn Đức Hòa Đông, Xã Mỹ Hạnh, Tỉnh Tây Ninh',

  // 2. Homepage Banner
  bannerTagVi: 'nhà máy sản xuất nông sản cấp đông và sản phẩm sấy',
  bannerTagEn: 'Frozen Produce & Dried Products Processing Plant',
  bannerTitleLine1Vi: 'Nông Sản Sấy Thăng Hoa &',
  bannerTitleHighlightVi: 'Chuỗi Kho Lạnh',
  bannerTitleLine2Vi: 'Khép Kín',
  bannerTitleLine1En: 'Premium Quality',
  bannerTitleHighlightEn: 'Freeze-Dried Produce',
  bannerDescVi: 'Tổ hợp chế biến nông sản bằng công nghệ sấy thăng hoa chân không ở nhiệt độ âm sâu (-40°C), kết hợp hệ thống kho lạnh công nghiệp 15.000m² tại Tây Ninh và TP.HCM. Cơ sở sản xuất và sản phẩm đạt tiêu chuẩn chứng nhận FDA, ISO 22000, HACCP và HALAL.',
  bannerDescEn: 'Industrial processing hub operating -40°C cryogenic vacuum freeze-drying lines alongside a 15,000m² cold storage facility. Fully certified under FDA, ISO 22000, HACCP, and HALAL.',
  bannerCta1Vi: 'Khám Phá Sản Phẩm',
  bannerCta1En: 'Explore Products',
  bannerCta2Vi: 'Hạ Tầng 15.000m²',
  bannerCta2En: '15,000m² Facility',

  // 3. KPI Metrics Bar
  metric1Val: '15.000 m²',
  metric1LabelVi: 'Diện tích kho lạnh (-25°C đến +15°C)',
  metric1LabelEn: 'Cold storage area (-25°C to +15°C)',
  metric2Val: '120 Tấn / tháng',
  metric2LabelVi: 'Công suất sấy thăng hoa',
  metric2LabelEn: 'Freeze-drying processing capacity',
  metric3Val: '< 5.0%',
  metric3LabelVi: 'Độ ẩm tiêu chuẩn sau sấy',
  metric3LabelEn: 'Standard post-process moisture level',
  metric4Val: '24 - 48 Giờ',
  metric4LabelVi: 'Phản hồi báo giá B2B quốc tế',
  metric4LabelEn: 'B2B RFQ response turnaround',

  // 4. About Page
  aboutTitleVi: 'Về Vietcold Chain (VCC)',
  aboutTitleEn: 'About Vietcold Chain (VCC)',
  aboutSubtitleVi: 'Năng lực Chế biến Nông sản Sấy thăng hoa & Hạ tầng Chuỗi lạnh',
  aboutSubtitleEn: 'Precision Freeze-Drying & Industrial Cold Chain Logistics',
  aboutStoryP1Vi: 'Vietcold Chain (VCC) ứng dụng công nghệ sấy thăng hoa chân không ở nhiệt độ âm sâu (-40°C) để chế biến các loại nông sản nhiệt đới như sầu riêng Ri6, xoài Cát Chu, thanh long ruột đỏ và chuối Cavendish. Phương pháp sấy thăng hoa giúp bảo tồn nguyên vẹn cấu trúc tế bào, hương vị và các hoạt chất sinh học tự nhiên.',
  aboutStoryP1En: 'Vietcold Chain (VCC) utilizes low-temperature (-40°C) vacuum freeze-drying to process tropical produce including Ri6 durian, Cat Chu mango, red dragon fruit, and Cavendish bananas, fully preserving natural cellular integrity, nutrients, and aroma.',
  aboutStoryP2Vi: 'Với hệ thống kho lạnh công nghiệp quy mô 15.000m² tại Cụm Công nghiệp Hải Sơn Đức Hòa Đông (Xã Mỹ Hạnh, Tỉnh Tây Ninh), chúng tôi duy trì quy trình khép kín: tiếp nhận nguyên liệu, sơ chế phòng sạch Class 100.000, cấp đông sâu, sấy thăng hoa chân không và bảo quản lạnh trước khi bốc dỡ lên container xuất khẩu.',
  aboutStoryP2En: 'Backed by a 15,000m² industrial cold storage facility at Hai Son Duc Hoa Dong Industrial Cluster (My Hanh Commune, Tay Ninh Province), we manage an uninterrupted cold chain: raw produce intake, Class 100k cleanroom prep, rapid freezing, vacuum freeze-drying, and cold warehousing prior to reefer export dispatch.',
  aboutLocationVi: 'Nhà máy và kho lưu trữ tọa lạc tại Cụm Công nghiệp Hải Sơn Đức Hòa Đông (Xã Mỹ Hạnh, Tỉnh Tây Ninh), kết nối trực tiếp các tuyến vận tải đến Cảng Cát Lái và cụm Cảng Hiệp Phước.',
  aboutLocationEn: 'Located at Hai Son Duc Hoa Dong Industrial Cluster (My Hanh Commune, Tay Ninh Province), providing direct logistics connectivity to Cat Lai and Hiep Phuoc container ports.',

  // 5. Infrastructure Page
  infraTitleVi: 'Hệ Thống Kho Lạnh 15.000m² & Phòng Sạch Chế Biến Khép Kín',
  infraTitleEn: '15,000m² Cold Storage & Closed-Loop Cleanroom Processing',
  infraDescVi: 'Tọa lạc tại Cụm Công nghiệp Hải Sơn Đức Hòa Đông (Xã Mỹ Hạnh, Tỉnh Tây Ninh) và kết nối cụm cảng quốc tế Hiệp Phước. Vietcold Chain cung cấp giải pháp lưu trữ dải nhiệt từ -25°C đến +15°C, hệ thống quản lý kho WMS tự động và dây chuyền sấy thăng hoa chân không xuất khẩu.',
  infraDescEn: 'Located at Hai Son Duc Hoa Dong Industrial Cluster (My Hanh Commune, Tay Ninh Province) with direct access to deep-water seaports. VCC offers temperature-controlled storage from -25°C to +15°C, automated WMS warehouse management, and export freeze-drying lines.',

  // 6. Footer Content
  footerAboutVi: 'Vietcold Chain chuyên chế biến nông sản sấy thăng hoa xuất khẩu và cung cấp hạ tầng chuỗi cung ứng lạnh công nghiệp tại Việt Nam.',
  footerAboutEn: 'Vietcold Chain specializes in export-standard freeze-dried fruit processing and high-capacity cold chain logistics in Vietnam.',
  copyrightVi: '© 2026 Vietcold Chain (VCC). Bảo lưu mọi quyền.',
  copyrightEn: '© 2026 Vietcold Chain (VCC). All rights reserved.',

  // 7. Retail Shipping Settings
  shippingFee: 25000,
  freeShippingThreshold: 200000,

  // 8. Official Social & Messaging Channels
  facebookUrl: 'https://www.facebook.com/vietcoldchain.vn',
  tiktokUrl: 'https://www.tiktok.com/@vietcoldchain',
  whatsappNumber: '84963543039',
  wechatId: 'vietcoldchain',

  // 9. Section Headings, Images & Catalog Hero
  bannerImage: '/assets/images/hero/company_panoramic.webp',
  aboutImage: '/assets/images/facilities/facility_cold_storage_01.webp',
  frozenSectionTitle: 'Frozen Product',
  freezeDriedSectionTitle: 'Freeze - Dried Product',
  certTitle: 'FDA • HACCP • CTGCC • ISO • HALAL',
  certDescVi: 'Tất cả nông sản cấp đông IQF và sản phẩm sấy thăng hoa của Vietcold Chain đáp ứng đầy đủ hồ sơ kiểm nghiệm COA, mã số vùng trồng và chứng nhận xuất khẩu toàn cầu.',
  certDescEn: 'All IQF frozen produce and vacuum freeze-dried goods comply with rigorous international COA testing, plantation origin codes, and customs approvals.',
  productsHeroTitleVi: 'Danh Mục Sản Phẩm & Kênh Đặt Hàng Trực Tuyến',
  productsHeroDescVi: 'Nông sản cấp đông IQF và sấy thăng hoa chân không ở nhiệt độ âm sâu (-40°C), giữ nguyên dưỡng chất và hương vị tự nhiên.',
  productCategories: DEFAULT_PRODUCT_CATEGORIES,
};
