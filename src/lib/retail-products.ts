export interface RetailOption {
  label: string;
  weight: string;
  price: number;
  originalPrice: number;
}

export interface RetailProduct {
  id: string;
  slug: string;
  name: {
    vi: string;
    en: string;
  };
  subtitle: {
    vi: string;
    en: string;
  };
  category: 'fruit' | 'yogurt' | 'combo';
  categoryLabel: {
    vi: string;
    en: string;
  };
  badge?: {
    vi: string;
    en: string;
  };
  image: string;
  images: string[];
  rating: number;
  reviewsCount: number;
  soldCount: number;
  options: RetailOption[];
  description: {
    vi: string;
    en: string;
  };
  highlights: string[];
  ingredients: {
    vi: string;
    en: string;
  };
  expiry: string;
  isBestSeller?: boolean;
  shopeeUrl?: string;
  tiktokUrl?: string;
}

/**
 * Dynamic Retail Catalog managed exclusively via PostgreSQL.
 * Initialized empty on the client to prevent static data bundling.
 */
export const RETAIL_PRODUCTS: RetailProduct[] = [];

/**
 * Dynamically converts any Product from PostgreSQL into a standardized Retail view.
 */
export function findRetailProductForCatalog(product: {
  id: string;
  slug?: string;
  category?: string;
  title?: { vi: string; en: string };
  subtitle?: { vi: string; en: string };
  description?: { vi: string; en: string };
  highlights?: string[];
  ingredients?: { vi: string; en: string };
  shelfLife?: { vi: string; en: string };
  images?: { main: string; detail?: string; pack?: string; gallery?: string[] };
  retailPrice?: number;
  originalPrice?: number;
  retailUnit?: string;
  retailOptions?: Array<{
    label: string;
    weight: string;
    price: number;
    originalPrice: number;
  }>;
}): RetailProduct {
  const defaultPrice = product.retailPrice || 79000;
  const defaultOriginal = product.originalPrice || 0;
  const defaultUnit = product.retailUnit || 'Gói tiêu chuẩn';

  const options: RetailOption[] =
    product.retailOptions && product.retailOptions.length > 0
      ? product.retailOptions
      : [
          {
            label: defaultUnit,
            weight: defaultUnit,
            price: defaultPrice,
            originalPrice: defaultOriginal,
          },
        ];

  const mainImage =
    product.images?.main || '/assets/images/products/product_durian_pic1.webp';

  const collectedImages = Array.from(
    new Set(
      [
        product.images?.main,
        product.images?.detail,
        product.images?.pack,
        ...(product.images?.gallery || []),
      ].filter((img): img is string => Boolean(img && img.trim()))
    )
  );

  return {
    id: `retail-${product.id}`,
    slug: product.slug || product.id,
    name: product.title || { vi: 'Sản phẩm Vietcold Chain', en: 'Vietcold Chain Product' },
    subtitle: product.subtitle || { vi: '', en: '' },
    category: 'fruit',
    categoryLabel: {
      vi: product.category === 'frozen' ? 'Nông sản cấp đông' : 'Trái cây sấy giòn',
      en: product.category === 'frozen' ? 'IQF Frozen Produce' : 'Freeze-Dried Fruits',
    },
    image: mainImage,
    images: collectedImages.length > 0 ? collectedImages : [mainImage],
    rating: 4.9,
    reviewsCount: 120,
    soldCount: 450,
    options,
    description: product.description || product.subtitle || { vi: '', en: '' },
    highlights:
      product.highlights && product.highlights.length > 0
        ? product.highlights
        : ['100% nguyên liệu tự nhiên tuyển chọn'],
    ingredients: product.ingredients || { vi: '100% Nông sản tự nhiên', en: '100% Natural Produce' },
    expiry: product.shelfLife?.vi || '12 - 24 tháng',
  };
}
