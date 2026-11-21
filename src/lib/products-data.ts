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

/**
 * Dynamic Product Catalog managed exclusively via PostgreSQL.
 * Initialized empty on the client to avoid baking proprietary product data into client JS bundles.
 */
export const INITIAL_PRODUCTS: Product[] = [];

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
  catalog: Product[] = []
): Product | undefined {
  if (!rawParam) return catalog[0];
  let decoded = rawParam;
  try {
    decoded = decodeURIComponent(rawParam).trim();
  } catch {
    decoded = rawParam.trim();
  }

  const normalized = decoded === 'yogurt-fd' ? 'yogurt-cube-fd' : decoded;
  const withoutRetailPrefix = normalized.replace(/^retail-/, '');
  const slugifiedParam = generateProductSlug(normalized);

  if (!catalog || catalog.length === 0) return undefined;
  return catalog.find((p) => {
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
