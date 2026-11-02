export interface ProductSpecItem {
  vi: string;
  en: string;
}

export interface B2BProductSpecs {
  moisture?: string;
  shelfLife?: ProductSpecItem;
  packaging?: ProductSpecItem;
  storageTemp?: ProductSpecItem;
  ingredients?: ProductSpecItem;
  techProcess?: ProductSpecItem;
  certifications?: string[];
  options?: Array<{
    label: string;
    weight: string;
    price: number;
    originalPrice: number;
  }>;
  highlights?: string[];
  expiry?: string;
  rating?: number;
  soldCount?: number;
}

export interface AppProduct {
  id: string;
  slug: string;
  category: string;
  titleVi: string;
  titleEn: string;
  subtitleVi?: string | null;
  subtitleEn?: string | null;
  badgeVi?: string | null;
  badgeEn?: string | null;
  shortDescVi: string;
  shortDescEn: string;
  fullDescVi?: string | null;
  fullDescEn?: string | null;
  images: string[];
  specs?: B2BProductSpecs | any;
  moq?: string | null;
  shelfLife?: string | null;
  temperature?: string | null;
  packaging?: string | null;
  isRetail: boolean;
  retailPrice?: number | null;
  retailOriginalPrice?: number | null;
  retailStock?: number | null;
  retailWeight?: string | null;
  isActive: boolean;
  isFeatured: boolean;
  sortOrder: number;
  createdAt: Date | string;
  updatedAt: Date | string;
}
