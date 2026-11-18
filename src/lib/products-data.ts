export interface Product {
  id: string;
  slug: string;
  category: "frozen" | "freeze_dried" | "cold_chain" | (string & {});
  title: {
    vi: string;
    en: string;
  };
  subtitle: {
    vi: string;
    en: string;
  };
  moisture: string;
  shelfLife: {
    vi: string;
    en: string;
  };
  packaging: {
    vi: string;
    en: string;
  };
  moq: string;
  storageTemp: {
    vi: string;
    en: string;
  };
  ingredients: {
    vi: string;
    en: string;
  };
  techProcess: {
    vi: string;
    en: string;
  };
  certifications: string[];
  images: {
    main: string;
    detail?: string;
    pack?: string;
    gallery?: string[];
  };
  featured: boolean;
  sku?: string;
  origin?: string;
  stockStatus?: 'in_stock' | 'out_of_stock' | 'pre_order';
  description?: {
    vi: string;
    en: string;
  };
  highlights?: string[];
  usageGuide?: string[];
  retailPrice?: number;
  originalPrice?: number;
  retailUnit?: string;
  retailOptions?: Array<{
    label: string;
    weight: string;
    price: number;
    originalPrice: number;
  }>;
}

export const INITIAL_PRODUCTS: Product[] = [
  {
    "id": "frozen-durian",
    "slug": "sau-rieng-cap-dong-iqf",
    "category": "frozen",
    "title": {
      "vi": "Sầu Riêng Ri6 Cấp Đông IQF Nguyên Múi",
      "en": "IQF Frozen Ri6 Durian Pulp"
    },
    "subtitle": {
      "vi": "Múi sầu riêng tuyển chọn, cấp đông sâu -18°C, giữ nguyên độ ngọt béo tự nhiên.",
      "en": "Select ripe Ri6 pulp, deep-frozen at -18°C, retaining authentic tropical flavor."
    },
    "moisture": "Nhiệt độ: -18°C",
    "shelfLife": {
      "vi": "24 tháng ở nhiệt độ -18°C",
      "en": "24 months at -18°C storage"
    },
    "packaging": {
      "vi": "Túi hút chân không 500g, 1kg hoặc đóng thùng carton 10kg",
      "en": "500g / 1kg vacuum bags or 10kg master export carton"
    },
    "moq": "500 kg",
    "storageTemp": {
      "vi": "Bảo quản âm sâu -18°C đến -25°C",
      "en": "Keep deep frozen at -18°C to -25°C"
    },
    "ingredients": {
      "vi": "100% Cơm sầu riêng Ri6 chín tự nhiên",
      "en": "100% Natural ripe Ri6 durian pulp"
    },
    "techProcess": {
      "vi": "Tách múi phòng sạch Class 100.000, cấp đông siêu tốc IQF băng chuyền",
      "en": "Class 100k cleanroom separation, ultra-rapid IQF blast freezing"
    },
    "certifications": [
      "FDA",
      "HACCP",
      "ISO 22000",
      "HALAL"
    ],
    "images": {
      "main": "/assets/images/products/product_durian_pic2.webp",
      "detail": "/assets/images/products/product_durian_pic1.webp",
      "pack": "/assets/images/products/product_durian_pack.webp"
    },
    "featured": true,
    "retailPrice": 145000,
    "originalPrice": 0,
    "retailUnit": "Khay 500g"
  },
  {
    "id": "frozen-mango",
    "slug": "xoai-cat-chu-cap-dong-iqf",
    "category": "frozen",
    "title": {
      "vi": "Xoài Cát Chu Cấp Đông Cắt Má / Hạt Lựu",
      "en": "IQF Frozen Mango Halves & Dices"
    },
    "subtitle": {
      "vi": "Cắt má má xoài hoặc hạt lựu 10x10mm, cấp đông IQF dải nhiệt -18°C xuất khẩu.",
      "en": "Uniform mango cheeks and 10x10mm diced cubes, IQF blast frozen at -18°C."
    },
    "moisture": "Nhiệt độ: -18°C",
    "shelfLife": {
      "vi": "24 tháng ở nhiệt độ -18°C",
      "en": "24 months at -18°C storage"
    },
    "packaging": {
      "vi": "Túi PE 1kg, 2.5kg hoặc thùng carton xuất khẩu 10kg",
      "en": "1kg, 2.5kg PE polybags or 10kg bulk export cartons"
    },
    "moq": "500 kg",
    "storageTemp": {
      "vi": "Bảo quản âm sâu -18°C",
      "en": "Store below -18°C"
    },
    "ingredients": {
      "vi": "100% Xoài Cát Chu tươi ngọt tự nhiên",
      "en": "100% Premium Vietnamese Cat Chu mango"
    },
    "techProcess": {
      "vi": "Gọt vỏ cơ học, cắt định hình và cấp đông tầng sôi IQF",
      "en": "Mechanical peeling, precise dicing, fluidized bed IQF freezing"
    },
    "certifications": [
      "FDA",
      "HACCP",
      "ISO 22000",
      "HALAL"
    ],
    "images": {
      "main": "/assets/images/products/product_mango_pic1.webp",
      "detail": "/assets/images/products/product_mango_pic2.webp",
      "pack": "/assets/images/products/product_mango_pack.webp"
    },
    "featured": true,
    "retailPrice": 59000,
    "originalPrice": 0,
    "retailUnit": "Túi 500g"
  },
  {
    "id": "frozen-dragonfruit",
    "slug": "thanh-long-do-cap-dong-iqf",
    "category": "frozen",
    "title": {
      "vi": "Thanh Long Đỏ Cấp Đông Cắt Khối IQF",
      "en": "IQF Frozen Red Dragon Fruit Chunks"
    },
    "subtitle": {
      "vi": "Thanh long ruột đỏ cắt khối 15x15mm, cấp đông sâu giữ nguyên hàm lượng sắc tố đỏ.",
      "en": "15x15mm diced cubes, rapid freezing preserving deep natural red color."
    },
    "moisture": "Nhiệt độ: -18°C",
    "shelfLife": {
      "vi": "24 tháng ở nhiệt độ -18°C",
      "en": "24 months at -18°C storage"
    },
    "packaging": {
      "vi": "Thùng carton 10kg (Túi PE lót xanh đạt chuẩn xuất khẩu)",
      "en": "10kg export carton with blue food-grade liner bag"
    },
    "moq": "500 kg",
    "storageTemp": {
      "vi": "Bảo quản âm sâu -18°C",
      "en": "Store below -18°C"
    },
    "ingredients": {
      "vi": "100% Thanh long ruột đỏ Bình Thuận / Long An",
      "en": "100% Vietnamese fresh red dragon fruit"
    },
    "techProcess": {
      "vi": "Rửa ozone khử khuẩn, cắt lập phương đồng đều và cấp đông IQF",
      "en": "Ozone wash sanitation, cubic slicing, high-velocity IQF freezing"
    },
    "certifications": [
      "FDA",
      "HACCP",
      "ISO 22000",
      "HALAL"
    ],
    "images": {
      "main": "/assets/images/products/product_dragonfruit_pic1.webp",
      "detail": "/assets/images/products/product_dragonfruit_pic2.webp",
      "pack": "/assets/images/products/product_durian_pack.webp"
    },
    "featured": true,
    "retailPrice": 49000,
    "originalPrice": 0,
    "retailUnit": "Túi 500g"
  },
  {
    "id": "frozen-passion-fruit",
    "slug": "chanh-day-cap-dong-nguyen-chat",
    "category": "frozen",
    "title": {
      "vi": "Chanh Dây Cấp Đông (Có Hạt & Không Hạt)",
      "en": "Frozen Passion Fruit Puree & Seeds"
    },
    "subtitle": {
      "vi": "Dịch chanh dây nguyên chất thơm đậm đà, cấp đông sâu -18°C đóng phuy hoặc xô.",
      "en": "100% natural passion fruit puree with or without seeds, frozen at -18°C."
    },
    "moisture": "Nhiệt độ: -18°C",
    "shelfLife": {
      "vi": "24 tháng ở nhiệt độ -18°C",
      "en": "24 months at -18°C storage"
    },
    "packaging": {
      "vi": "Thùng carton 20kg (Túi vô trùng Aseptic) hoặc phuy kim loại 190kg",
      "en": "20kg carton with aseptic bag or 190kg steel drum"
    },
    "moq": "300 kg",
    "storageTemp": {
      "vi": "Bảo quản âm sâu -18°C",
      "en": "Store below -18°C"
    },
    "ingredients": {
      "vi": "100% Nước cốt và thịt chanh dây tím Tây Nguyên",
      "en": "100% Natural purple passion fruit pulp"
    },
    "techProcess": {
      "vi": "Tách vỏ tự động, ly tâm kiểm soát hạt và cấp đông sâu buồng lạnh",
      "en": "Automated deseeding, centrifugal filtering, cryogenic freezer blast"
    },
    "certifications": [
      "FDA",
      "HACCP",
      "ISO 22000",
      "HALAL"
    ],
    "images": {
      "main": "/assets/images/products/product_durian_pic1.webp",
      "detail": "/assets/images/products/product_mango_pic2.webp",
      "pack": "/assets/images/products/product_durian_pack.webp"
    },
    "featured": true,
    "retailPrice": 65000,
    "originalPrice": 0,
    "retailUnit": "Túi 500g"
  },
  {
    "id": "durian-fd",
    "slug": "sau-rieng-say-thang-hoa",
    "category": "freeze_dried",
    "title": {
      "vi": "Sầu Riêng Sấy Thăng Hoa Nguyên Múi",
      "en": "Freeze-Dried Whole Durian Bites"
    },
    "subtitle": {
      "vi": "Độ ẩm < 4.5%, giữ nguyên cấu trúc múi vàng và hương vị tự nhiên.",
      "en": "Moisture < 4.5%, preserving natural aroma and crispy structure."
    },
    "moisture": "< 4.5%",
    "shelfLife": {
      "vi": "24 tháng kể từ ngày sản xuất",
      "en": "24 months from manufacturing date"
    },
    "packaging": {
      "vi": "Thùng carton 5 lớp 10kg (Túi nhôm chân không 1kg x 10 gói hoặc đóng gói OEM bán lẻ)",
      "en": "10kg 5-ply export carton (1kg x 10 vacuum foil bags or customized OEM retail packaging)"
    },
    "moq": "200 kg",
    "storageTemp": {
      "vi": "Nhiệt độ dưới 25°C, nơi khô ráo thoáng mát, tránh ánh nắng trực tiếp",
      "en": "Below 25°C in a dry environment, avoid direct sunlight"
    },
    "ingredients": {
      "vi": "100% Cơm sầu riêng Ri6 / Monthong chín tự nhiên, không phụ gia, không chất bảo quản",
      "en": "100% Ripe Ri6 / Monthong durian pulp, zero additives, zero preservatives"
    },
    "techProcess": {
      "vi": "Cấp đông sâu ở -40°C, sấy thăng hoa chân không trong buồng áp suất 20 Pa",
      "en": "Deep-freezing at -40°C, vacuum sublimation inside sealed 20 Pa chamber"
    },
    "certifications": [
      "FDA",
      "HACCP",
      "ISO 22000",
      "HALAL"
    ],
    "images": {
      "main": "/assets/images/products/product_durian_pic1.webp",
      "detail": "/assets/images/products/product_durian_pic2.webp",
      "pack": "/assets/images/products/product_durian_pack.webp"
    },
    "featured": true,
    "retailPrice": 79000,
    "originalPrice": 0,
    "retailUnit": "Túi 50g"
  },
  {
    "id": "mango-fd",
    "slug": "xoai-say-thang-hoa",
    "category": "freeze_dried",
    "title": {
      "vi": "Xoài Sấy Thăng Hoa Cắt Lát",
      "en": "Freeze-Dried Mango Slices"
    },
    "subtitle": {
      "vi": "Xoài Cát Chu cắt lát sấy giòn xốp, độ ẩm < 5.0%, giàu Vitamin C tự nhiên.",
      "en": "Crisp Cat Chu mango slices, moisture < 5.0%, rich in natural Vitamin C."
    },
    "moisture": "< 5.0%",
    "shelfLife": {
      "vi": "18 tháng kể từ ngày sản xuất",
      "en": "18 months from manufacturing date"
    },
    "packaging": {
      "vi": "Thùng carton 10kg tiêu chuẩn xuất khẩu, túi màng nhôm chống ẩm",
      "en": "10kg export carton with moisture-barrier aluminum bags"
    },
    "moq": "300 kg",
    "storageTemp": {
      "vi": "Nhiệt độ phòng 20°C - 25°C, độ ẩm không khí < 60%",
      "en": "Ambient 20°C - 25°C, relative humidity < 60%"
    },
    "ingredients": {
      "vi": "100% Xoài Cát Chu / Cát Hòa Lộc chín tự nhiên",
      "en": "100% Selected tropical ripe mango"
    },
    "techProcess": {
      "vi": "Cắt lát đồng đều 7mm, cấp đông IQF và sấy thăng hoa chân không",
      "en": "Uniform 7mm slicing, IQF freezing followed by vacuum freeze-drying"
    },
    "certifications": [
      "FDA",
      "HACCP",
      "ISO 22000",
      "HALAL"
    ],
    "images": {
      "main": "/assets/images/products/product_mango_pic1.webp",
      "detail": "/assets/images/products/product_mango_pic2.webp",
      "pack": "/assets/images/products/product_mango_pack.webp"
    },
    "featured": true,
    "retailPrice": 45000,
    "originalPrice": 0,
    "retailUnit": "Túi 60g"
  },
  {
    "id": "dragonfruit-fd",
    "slug": "thanh-long-say-thang-hoa",
    "category": "freeze_dried",
    "title": {
      "vi": "Thanh Long Đỏ Sấy Thăng Hoa Cắt Lát",
      "en": "Freeze-Dried Red Dragon Fruit Slices"
    },
    "subtitle": {
      "vi": "Giữ sắc tố Betacyanin tự nhiên, hạt giòn rụm, độ ẩm < 4.8%.",
      "en": "Natural color from Betacyanin, crisp seeds, moisture < 4.8%."
    },
    "moisture": "< 4.8%",
    "shelfLife": {
      "vi": "18 tháng kể từ ngày sản xuất",
      "en": "18 months from manufacturing date"
    },
    "packaging": {
      "vi": "Thùng carton 5 lớp 10kg, túi màng nhôm chuyên dụng",
      "en": "10kg 5-ply carton with airtight multi-layer barrier bags"
    },
    "moq": "200 kg",
    "storageTemp": {
      "vi": "Nhiệt độ phòng < 24°C, bảo quản nơi khô ráo",
      "en": "Room temperature < 24°C, dry storage conditions"
    },
    "ingredients": {
      "vi": "100% Thanh long ruột đỏ tự nhiên",
      "en": "100% Pure Vietnamese red-flesh dragon fruit"
    },
    "techProcess": {
      "vi": "Cắt khoanh tròn hoặc hạt lựu 7mm, sấy thăng hoa giữ nguyên sắc tố sinh học",
      "en": "Diced cubes or 7mm wheel slices, freeze-dried to retain active pigments"
    },
    "certifications": [
      "FDA",
      "HACCP",
      "ISO 22000",
      "HALAL"
    ],
    "images": {
      "main": "/assets/images/products/product_dragonfruit_pic1.webp",
      "detail": "/assets/images/products/product_dragonfruit_pic2.webp",
      "pack": "/assets/images/products/product_mango_pack.webp"
    },
    "featured": true,
    "retailPrice": 42000,
    "originalPrice": 0,
    "retailUnit": "Túi 50g"
  },
  {
    "id": "yogurt-cube-fd",
    "slug": "sua-chua-say-thang-hoa",
    "category": "freeze_dried",
    "title": {
      "vi": "Sữa Chua Sấy Thăng Hoa Viên Lập Phương",
      "en": "Freeze-Dried Probiotic Yogurt Cubes"
    },
    "subtitle": {
      "vi": "Bảo tồn trên 1 tỷ lợi khuẩn sống (CFU) trong mỗi 100g, độ ẩm < 3.5%.",
      "en": "Retains over 1 billion active CFU probiotics per 100g, moisture < 3.5%."
    },
    "moisture": "< 3.5%",
    "shelfLife": {
      "vi": "12 tháng kể từ ngày sản xuất",
      "en": "12 months from manufacturing date"
    },
    "packaging": {
      "vi": "Thùng carton 8kg (Hộp thiếc, lon composite hoặc túi zip OEM)",
      "en": "8kg carton (tin cans, composite canisters or OEM pouches)"
    },
    "moq": "150 kg",
    "storageTemp": {
      "vi": "Nơi khô mát < 22°C, độ ẩm < 50%",
      "en": "Cool dry space < 22°C, humidity < 50%"
    },
    "ingredients": {
      "vi": "Sữa tươi lên men, chủng lợi khuẩn L. bulgaricus, S. thermophilus, trái cây nghiền",
      "en": "Fermented whole milk, active L. bulgaricus, S. thermophilus, fruit puree"
    },
    "techProcess": {
      "vi": "Định hình khối lập phương 12mm x 12mm, đông sâu tốc độ cao và sấy chân không",
      "en": "Molded 12mm cubes, rapid cryogenic freezing safeguarding probiotic cell walls"
    },
    "certifications": [
      "FDA",
      "HACCP",
      "ISO 22000",
      "HALAL"
    ],
    "images": {
      "main": "/assets/images/products/product_yogurt_cube_pic1.webp",
      "detail": "/assets/images/products/product_yogurt_cube_pic2.webp",
      "pack": "/assets/images/products/product_durian_pack.webp"
    },
    "featured": true,
    "retailPrice": 48000,
    "originalPrice": 0,
    "retailUnit": "Túi 45g"
  },
  {
    "id": "banana-fd",
    "slug": "chuoi-say-thang-hoa",
    "category": "freeze_dried",
    "title": {
      "vi": "Chuối Cavendish Sấy Thăng Hoa Cắt Lát",
      "en": "Freeze-Dried Crisp Banana Slices"
    },
    "subtitle": {
      "vi": "Độ ẩm < 4.0%, không chiên dầu, giữ trọn hàm lượng Kali và chất xơ tự nhiên.",
      "en": "Moisture < 4.0%, non-fried, preserving potassium and dietary fiber."
    },
    "moisture": "< 4.0%",
    "shelfLife": {
      "vi": "18 tháng kể từ ngày sản xuất",
      "en": "18 months from manufacturing date"
    },
    "packaging": {
      "vi": "Thùng carton 10kg 5 lớp chuyên dụng xuất khẩu",
      "en": "10kg 5-ply export shipping carton"
    },
    "moq": "250 kg",
    "storageTemp": {
      "vi": "Nhiệt độ phòng < 25°C, bảo quản nơi khô ráo",
      "en": "Ambient room temperature < 25°C, keep dry"
    },
    "ingredients": {
      "vi": "100% Chuối Cavendish chín tự nhiên",
      "en": "100% Ripe natural Cavendish bananas"
    },
    "techProcess": {
      "vi": "Kiểm soát độ chín brix 22, cắt lát 8mm và sấy thăng hoa chân không áp suất thấp",
      "en": "Ripeness checked at 22 Brix, 8mm cross-cut, vacuum sublimation at low pressure"
    },
    "certifications": [
      "FDA",
      "HACCP",
      "ISO 22000",
      "HALAL"
    ],
    "images": {
      "main": "/assets/images/products/product_banana_pic1.webp",
      "detail": "/assets/images/products/product_mango_pic2.webp",
      "pack": "/assets/images/products/product_mango_pack.webp"
    },
    "featured": false,
    "retailPrice": 39000,
    "originalPrice": 0,
    "retailUnit": "Túi 70g"
  },
  {
    "id": "cold-storage-facility",
    "slug": "dich-vu-kho-lanh-cong-nghiep",
    "category": "cold_chain",
    "title": {
      "vi": "Dịch Vụ Kho Lạnh & Chuỗi Cung Ứng Lạnh",
      "en": "Industrial Cold Storage & Cold Chain Services"
    },
    "subtitle": {
      "vi": "Kho lạnh 15.000m² tại Cụm CN Hải Sơn Đức Hòa Đông / KCN Hiệp Phước, dải nhiệt -25°C đến +15°C, quản lý WMS.",
      "en": "15,000m² facility at Hai Son Duc Hoa Dong / Hiep Phuoc IP, temperature range -25°C to +15°C, WMS managed."
    },
    "moisture": "N/A (Hạ tầng dịch vụ)",
    "shelfLife": {
      "vi": "Theo thời hạn hợp đồng dịch vụ lưu kho",
      "en": "Per warehousing service contract SLA"
    },
    "packaging": {
      "vi": "Lưu trữ pallet tiêu chuẩn ISO 1000 x 1200mm hoặc 1100 x 1100mm",
      "en": "ISO pallet racking (1000 x 1200mm or 1100 x 1100mm)"
    },
    "moq": "10 pallet",
    "storageTemp": {
      "vi": "Kho mát (+0°C đến +15°C) & Kho cấp đông sâu (-18°C đến -25°C)",
      "en": "Chilled (+0°C to +15°C) & Deep-frozen (-18°C to -25°C)"
    },
    "ingredients": {
      "vi": "Hạ tầng kho lạnh công nghiệp, hệ thống giám sát nhiệt độ tự động IoT 24/7",
      "en": "Industrial cold chain facility, 24/7 automated IoT temperature monitoring"
    },
    "techProcess": {
      "vi": "12 cửa xuất nhập container có dock seal bơm hơi, xe nâng điện, phòng sạch phân loại chuẩn HACCP",
      "en": "12 reefer container docks with inflatable seals, electric reach trucks, HACCP cleanroom sorting"
    },
    "certifications": [
      "HACCP",
      "ISO 22000",
      "FDA"
    ],
    "images": {
      "main": "/assets/images/facilities/facility_cold_storage_01.webp",
      "detail": "/assets/images/facilities/facility_cold_storage_02.webp",
      "pack": "/assets/images/facilities/facility_loading_dock_01.webp"
    },
    "featured": true
  }
];

/**
 * Converts any Vietnamese or English product name into a clean, SEO-friendly URL slug.
 * Example: "Dâu Tây Sấy Thăng Hoa Đà Lạt (100g)" -> "dau-tay-say-thang-hoa-da-lat-100g"
 */
export function generateProductSlug(input: string): string {
  if (!input) return '';
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9\s-]/g, ' ')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

/**
 * Resolves a product from a catalog list using ID, slug, retail-prefixed ID, alias, or slugified title.
 * Ensures every product added by SuperAdmin automatically has a working detail page URL.
 */
export function resolveProductByParam(
  rawParam: string,
  catalog: Product[] = INITIAL_PRODUCTS
): Product | undefined {
  if (!rawParam) return catalog[0] || INITIAL_PRODUCTS[0];
  let decoded = rawParam;
  try {
    decoded = decodeURIComponent(rawParam).trim();
  } catch {
    decoded = rawParam.trim();
  }

  const normalized = decoded === 'yogurt-fd' ? 'yogurt-cube-fd' : decoded;
  const withoutRetailPrefix = normalized.replace(/^retail-/, '');
  const slugifiedParam = generateProductSlug(normalized);

  const pools = [catalog, INITIAL_PRODUCTS];
  for (const list of pools) {
    if (!list || list.length === 0) continue;
    const found = list.find((p) => {
      if (!p) return false;
      const pTitleSlug = generateProductSlug(p.title?.vi || '');
      return (
        p.id === normalized ||
        p.slug === normalized ||
        p.id === withoutRetailPrefix ||
        p.slug === withoutRetailPrefix ||
        p.id === decoded ||
        p.slug === decoded ||
        (slugifiedParam && (p.slug === slugifiedParam || p.id === slugifiedParam || pTitleSlug === slugifiedParam))
      );
    });
    if (found) return found;
  }

  return undefined;
}

/**
 * Normalizes a product created or edited by SuperAdmin so that:
 * 1. Clean SEO slug & ID are auto-generated from the Vietnamese title (no manual URL coding needed).
 * 2. English fields automatically fallback to Vietnamese if left empty.
 * 3. Retail options, prices, highlights, and detailed descriptions are standardized.
 */
export function normalizeProductForSave(
  draft: Product,
  existingProducts: Product[] = [],
  isNewProduct: boolean = false
): Product {
  const viTitle = (draft.title?.vi || 'Sản phẩm Vietcold Chain').trim();
  const enTitle = (draft.title?.en || viTitle).trim();
  const autoSlugBase = generateProductSlug(viTitle) || `san-pham-${Date.now().toString().slice(-6)}`;

  let finalSlug = (draft.slug || '').trim();
  let finalId = (draft.id || '').trim();

  if (isNewProduct || !finalSlug || finalSlug.startsWith('san-pham-')) {
    finalSlug = autoSlugBase;
    const conflict = existingProducts.some(
      (p) => p.id !== finalId && (p.slug === finalSlug || p.id === finalSlug)
    );
    if (conflict) {
      finalSlug = `${autoSlugBase}-${Date.now().toString().slice(-4)}`;
    }
  }

  if (isNewProduct || !finalId || finalId.startsWith('prod-')) {
    finalId = finalSlug;
  }

  const viSub = (draft.subtitle?.vi || `${viTitle} chất lượng cao đạt chuẩn an toàn thực phẩm Vietcold Chain.`).trim();
  const enSub = (draft.subtitle?.en || viSub).trim();

  const options =
    draft.retailOptions && draft.retailOptions.length > 0
      ? draft.retailOptions.map((o) => ({
          label: (o.label || o.weight || 'Gói tiêu chuẩn').trim(),
          weight: (o.weight || o.label || 'Gói tiêu chuẩn').trim(),
          price: Math.max(0, Number(o.price) || 0),
          originalPrice:
            Number(o.originalPrice) > Number(o.price) ? Number(o.originalPrice) : 0,
        }))
      : [
          {
            label: draft.retailUnit || 'Gói tiêu chuẩn',
            weight: draft.retailUnit || 'Gói tiêu chuẩn',
            price: Math.max(0, Number(draft.retailPrice) || 79000),
            originalPrice:
              Number(draft.originalPrice) > Number(draft.retailPrice)
                ? Number(draft.originalPrice)
                : 0,
          },
        ];

  const firstOpt = options[0];

  const viDesc = (
    draft.description?.vi ||
    `${viTitle} được chế biến trên dây chuyền hiện đại của Vietcold Chain (VCC). ${viSub} Sản phẩm giữ trọn vẹn hương vị tự nhiên, cấu trúc và hàm lượng dinh dưỡng vốn có của nông sản tươi, đạt đầy đủ các tiêu chuẩn kiểm nghiệm an toàn thực phẩm quốc tế.`
  ).trim();
  const enDesc = (draft.description?.en || viDesc).trim();

  const highlights =
    draft.highlights && draft.highlights.filter(Boolean).length > 0
      ? draft.highlights.map((h) => h.trim()).filter(Boolean)
      : [
          `100% nguyên liệu tuyển chọn (${draft.ingredients?.vi || 'Nông sản tự nhiên'})`,
          `Công nghệ chế biến: ${draft.techProcess?.vi || 'Chuẩn xuất khẩu Vietcold Chain'}`,
          `Không chất bảo quản độc hại, giữ trọn hương vị và dưỡng chất tự nhiên`,
          `Đạt tiêu chuẩn chứng nhận: ${(draft.certifications || ['FDA', 'HACCP', 'ISO 22000']).join(', ')}`,
        ];

  const defaultUsageFirstLine =
    draft.category === 'frozen'
      ? 'Bảo quản liên tục ở ngăn đông (-18°C). Rã đông tự nhiên ở ngăn mát trước khi dùng trực tiếp, xay sinh tố hoặc chế biến thực phẩm.'
      : 'Dùng ăn trực tiếp ngay sau khi mở bao bì. Kéo kín khóa zip sau mỗi lần sử dụng để giữ độ giòn xốp tự nhiên.';

  const usageGuide =
    draft.usageGuide && draft.usageGuide.filter(Boolean).length > 0
      ? draft.usageGuide.map((u) => u.trim()).filter(Boolean)
      : [
          defaultUsageFirstLine,
          `Bảo quản: ${draft.storageTemp?.vi || 'Theo hướng dẫn trên bao bì'}.`,
          `Hạn sử dụng: ${draft.shelfLife?.vi || '12 - 24 tháng kể từ ngày sản xuất'}. Không sử dụng sản phẩm khi bao bì có dấu hiệu bị hở hoặc hết hạn sử dụng.`,
        ];

  return {
    ...draft,
    id: finalId,
    slug: finalSlug,
    sku: (draft.sku || `VCC-${finalId.toUpperCase().slice(0, 12)}`).trim(),
    origin: (draft.origin || 'Việt Nam (Nhà máy Vietcold Chain)').trim(),
    stockStatus: draft.stockStatus || 'in_stock',
    title: { vi: viTitle, en: enTitle },
    subtitle: { vi: viSub, en: enSub },
    description: { vi: viDesc, en: enDesc },
    highlights,
    usageGuide,
    shelfLife: {
      vi: draft.shelfLife?.vi || '12 - 24 tháng kể từ ngày sản xuất',
      en: draft.shelfLife?.en || draft.shelfLife?.vi || '12 - 24 months from manufacturing date',
    },
    packaging: {
      vi: draft.packaging?.vi || 'Bao bì chuyên dụng đạt chuẩn an toàn thực phẩm',
      en: draft.packaging?.en || draft.packaging?.vi || 'Food-grade certified packaging',
    },
    storageTemp: {
      vi: draft.storageTemp?.vi || 'Bảo quản theo hướng dẫn trên bao bì',
      en: draft.storageTemp?.en || draft.storageTemp?.vi || 'Store as instructed on packaging',
    },
    ingredients: {
      vi: draft.ingredients?.vi || '100% Nông sản tự nhiên tuyển chọn',
      en: draft.ingredients?.en || draft.ingredients?.vi || '100% Selected Natural Produce',
    },
    techProcess: {
      vi: draft.techProcess?.vi || 'Công nghệ cấp đông IQF / Sấy thăng hoa chân không',
      en: draft.techProcess?.en || draft.techProcess?.vi || 'IQF Freezing / Vacuum Freeze-Drying',
    },
    certifications:
      draft.certifications && draft.certifications.length > 0
        ? draft.certifications
        : ['FDA', 'HACCP', 'ISO 22000', 'HALAL'],
    retailOptions: options,
    retailPrice: firstOpt.price,
    originalPrice: firstOpt.originalPrice,
    retailUnit: firstOpt.label,
  };
}

