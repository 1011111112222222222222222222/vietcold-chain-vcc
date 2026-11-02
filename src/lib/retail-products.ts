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
  options: Array<{
    label: string;
    weight: string;
    price: number;
    originalPrice: number;
  }>;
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

export const RETAIL_PRODUCTS: RetailProduct[] = [
  {
    id: 'retail-durian-fd',
    slug: 'sau-rieng-say-thang-hoa-50g-100g',
    name: {
      vi: 'Sầu Riêng Ri6 Sấy Thăng Hoa Nguyên Múi',
      en: 'Freeze-Dried Ri6 Crispy Durian Bites',
    },
    subtitle: {
      vi: '100% Cơm sầu riêng chín tự nhiên, giòn rụm béo ngậy nguyên bản',
      en: '100% natural ripe durian pulp, crisp & aromatic',
    },
    category: 'fruit',
    categoryLabel: {
      vi: 'Trái cây sấy giòn',
      en: 'Freeze-Dried Fruits',
    },
    badge: {
      vi: 'Bán chạy nhất 🔥',
      en: 'Best Seller 🔥',
    },
    image: '/assets/images/products/product_durian_pic1.webp',
    images: [
      '/assets/images/products/product_durian_pic1.webp',
      '/assets/images/products/product_durian_pack.webp',
      '/assets/images/products/product_durian_pic2.webp',
    ],
    rating: 4.9,
    reviewsCount: 1420,
    soldCount: 3850,
    options: [
      { label: 'Túi 50g', weight: '50g', price: 79000, originalPrice: 95000 },
      { label: 'Túi 100g (Tiết kiệm)', weight: '100g', price: 149000, originalPrice: 180000 },
      { label: 'Combo 3 túi 100g', weight: '300g', price: 425000, originalPrice: 540000 },
    ],
    description: {
      vi: 'Được chế biến từ 100% cơm sầu riêng Ri6 miền Tây chín cây tự nhiên. Sử dụng công nghệ sấy thăng hoa chân không ở -40°C giúp giữ nguyên 98% hàm lượng dinh dưỡng, vị ngọt thơm béo ngậy và độ giòn tan độc đáo.',
      en: 'Made from 100% ripe natural Ri6 durian fruit. Sublimated under cryogenic conditions to maintain 98% nutrition and intense rich aroma.',
    },
    highlights: [
      '100% sầu riêng tươi nguyên chất, không pha trộn',
      'Không chiên dầu, không thêm đường, không chất bảo quản',
      'Độ ẩm dưới 4.5%, giòn xốp thơm béo',
      'Đóng gói túi màng nhôm khóa zipper tiện bảo quản',
    ],
    ingredients: {
      vi: '100% Cơm sầu riêng Ri6 chín tự nhiên',
      en: '100% Ripe Ri6 Durian Pulp',
    },
    expiry: '12 tháng kể từ ngày sản xuất',
    isBestSeller: true,
  },
  {
    id: 'retail-mango-fd',
    slug: 'xoai-cat-chu-say-thang-hoa-60g-120g',
    name: {
      vi: 'Xoài Cát Chu Sấy Thăng Hoa Cắt Lát Giòn',
      en: 'Freeze-Dried Cat Chu Mango Slices',
    },
    subtitle: {
      vi: 'Xoài Cát Chu chín cây Đồng Tháp, vị ngọt thanh tự nhiên giàu Vitamin C',
      en: 'Crispy tropical ripe mango slices, rich in Vitamin C',
    },
    category: 'fruit',
    categoryLabel: {
      vi: 'Trái cây sấy giòn',
      en: 'Freeze-Dried Fruits',
    },
    badge: {
      vi: 'Yêu thích ❤️',
      en: 'Staff Pick ❤️',
    },
    image: '/assets/images/products/product_mango_pic1.webp',
    images: [
      '/assets/images/products/product_mango_pic1.webp',
      '/assets/images/products/product_mango_pack.webp',
      '/assets/images/products/product_mango_pic2.webp',
    ],
    rating: 4.9,
    reviewsCount: 980,
    soldCount: 2410,
    options: [
      { label: 'Túi 60g', weight: '60g', price: 45000, originalPrice: 55000 },
      { label: 'Túi 120g (Tiết kiệm)', weight: '120g', price: 85000, originalPrice: 110000 },
      { label: 'Combo 3 túi 120g', weight: '360g', price: 239000, originalPrice: 330000 },
    ],
    description: {
      vi: 'Lát xoài Cát Chu tuyển chọn với độ dày 7mm đồng nhất, sấy thăng hoa giữ nguyên sắc vàng ươm rực rỡ, vị chua ngọt thanh dịu và hương thơm đậm đà đặc trưng miền nhiệt đới.',
      en: 'Selected Cat Chu mango slices with uniform 7mm cut, freeze-dried to preserve bright natural golden hue and balanced sweet-tangy flavor.',
    },
    highlights: [
      '100% Xoài Cát Chu chín cây Đồng Tháp',
      'Giàu Vitamin C, chất xơ tự nhiên, không cholesterol',
      'Độ ẩm dưới 5.0%, giòn xốp tan trong miệng',
      'Bao bì tiện lợi mang đi làm, đi học, du lịch',
    ],
    ingredients: {
      vi: '100% Xoài Cát Chu tự nhiên',
      en: '100% Natural Cat Chu Mango',
    },
    expiry: '12 tháng kể từ ngày sản xuất',
    isBestSeller: true,
  },
  {
    id: 'retail-yogurt-cube-fd',
    slug: 'vien-sua-chua-say-thang-hoa-probiotics-45g',
    name: {
      vi: 'Viên Sữa Chua Sấy Khô Probiotics (Vị Dâu & Việt Quất)',
      en: 'Freeze-Dried Probiotics Yogurt Bites (Berry Mix)',
    },
    subtitle: {
      vi: '> 1 Tỷ lợi khuẩn sống trong mỗi 100g, giòn tan thơm ngon cho cả bé & gia đình',
      en: '> 1 Billion Active CFU Probiotics per 100g, melt-in-mouth',
    },
    category: 'yogurt',
    categoryLabel: {
      vi: 'Sữa chua Probiotics',
      en: 'Probiotic Yogurt',
    },
    badge: {
      vi: 'Bé & Mẹ mê 👶',
      en: 'Family Favorite 👶',
    },
    image: '/assets/images/products/product_yogurt_cube_pic1.webp',
    images: [
      '/assets/images/products/product_yogurt_cube_pic1.webp',
      '/assets/images/products/product_yogurt_cube_pic2.webp',
    ],
    rating: 5.0,
    reviewsCount: 2150,
    soldCount: 5820,
    options: [
      { label: 'Túi 45g (Vị Dâu tây)', weight: '45g', price: 48000, originalPrice: 58000 },
      { label: 'Túi 45g (Vị Việt quất)', weight: '45g', price: 48000, originalPrice: 58000 },
      { label: 'Combo 2 vị Dâu & Việt Quất', weight: '90g', price: 89000, originalPrice: 116000 },
    ],
    description: {
      vi: 'Sữa chua lên men tự nhiên kết hợp trái cây tươi, được sấy thăng hoa ở nhiệt độ âm sâu giúp giữ sống hoàn toàn các chủng lợi khuẩn Bifidobacterium & Lactobacillus tốt cho hệ tiêu hóa.',
      en: 'Naturally fermented yogurt with real fruit puree, freeze-dried under cryogenic temperature to keep live probiotics active for digestive health.',
    },
    highlights: [
      '> 1 Tỷ lợi khuẩn sống (Active CFU) hỗ trợ tiêu hóa khỏe mạnh',
      'Viên tròn nhỏ xinh, giòn xốp tan ngay trong miệng, không lo hóc',
      'Hương vị chua chua ngọt ngọt dễ ăn, kích thích vị giác cho bé',
      'Không phụ gia hóa học, không phẩm màu nhân tạo',
    ],
    ingredients: {
      vi: 'Sữa tươi lên men tự nhiên, mứt dâu tây/việt quất tươi, lợi khuẩn probiotic',
      en: 'Fermented fresh milk, real berry puree, probiotic strains',
    },
    expiry: '12 tháng kể từ ngày sản xuất',
    isBestSeller: true,
  },
  {
    id: 'retail-dragonfruit-fd',
    slug: 'thanh-long-do-say-thang-hoa-50g-100g',
    name: {
      vi: 'Thanh Long Đỏ Sấy Thăng Hoa Lát Giòn',
      en: 'Freeze-Dried Red Dragonfruit Crisps',
    },
    subtitle: {
      vi: 'Giữ trọn sắc tố đỏ tím tự nhiên và hạt giòn li ti, giàu chất chống oxy hóa',
      en: 'Rich in natural Betacyanin antioxidants, crispy seeds',
    },
    category: 'fruit',
    categoryLabel: {
      vi: 'Trái cây sấy giòn',
      en: 'Freeze-Dried Fruits',
    },
    badge: {
      vi: 'Giàu Dinh Dưỡng 🌿',
      en: 'Superfood 🌿',
    },
    image: '/assets/images/products/product_dragonfruit_pic1.webp',
    images: [
      '/assets/images/products/product_dragonfruit_pic1.webp',
      '/assets/images/products/product_dragonfruit_pic2.webp',
    ],
    rating: 4.8,
    reviewsCount: 620,
    soldCount: 1690,
    options: [
      { label: 'Túi 50g', weight: '50g', price: 42000, originalPrice: 50000 },
      { label: 'Túi 100g (Tiết kiệm)', weight: '100g', price: 79000, originalPrice: 95000 },
      { label: 'Combo 3 túi 100g', weight: '300g', price: 219000, originalPrice: 285000 },
    ],
    description: {
      vi: 'Thanh long ruột đỏ Bình Thuận chín mọng, cắt lát khoanh tròn đẹp mắt. Công nghệ thăng hoa bảo tồn nguyên vẹn sắc tố Betacyanin chống lão hóa và vitamin tự nhiên.',
      en: 'Ripe red-fleshed dragonfruit from Binh Thuan, sliced into beautiful round chips. Preserves natural Betacyanin antioxidants and vitamins.',
    },
    highlights: [
      '100% Thanh long ruột đỏ tự nhiên',
      'Giàu chất xơ, vitamin C và các hợp chất chống oxy hóa',
      'Màu đỏ tím rực rỡ 100% từ trái cây, không phẩm màu',
      'Độ ẩm dưới 4.5%, hạt giòn lách tách thú vị',
    ],
    ingredients: {
      vi: '100% Thanh long ruột đỏ Bình Thuận',
      en: '100% Red Dragonfruit',
    },
    expiry: '12 tháng kể từ ngày sản xuất',
  },
  {
    id: 'retail-banana-fd',
    slug: 'chuoi-tien-vua-say-thang-hoa-70g',
    name: {
      vi: 'Chuối Tiêu Sấy Thăng Hoa Lát Giòn Tự Nhiên',
      en: 'Freeze-Dried Natural Banana Crisps',
    },
    subtitle: {
      vi: 'Không chiên dầu, xốp nhẹ giòn tan, vị ngọt tự nhiên năng lượng lành mạnh',
      en: 'Non-fried, airy crisp, healthy clean energy',
    },
    category: 'fruit',
    categoryLabel: {
      vi: 'Trái cây sấy giòn',
      en: 'Freeze-Dried Fruits',
    },
    badge: {
      vi: 'Eat Clean 🍌',
      en: 'Eat Clean 🍌',
    },
    image: '/assets/images/products/product_banana_pic1.webp',
    images: [
      '/assets/images/products/product_banana_pic1.webp',
    ],
    rating: 4.8,
    reviewsCount: 510,
    soldCount: 1240,
    options: [
      { label: 'Túi 70g', weight: '70g', price: 39000, originalPrice: 48000 },
      { label: 'Combo 2 túi 70g', weight: '140g', price: 72000, originalPrice: 96000 },
      { label: 'Combo 4 túi 70g', weight: '280g', price: 139000, originalPrice: 192000 },
    ],
    description: {
      vi: 'Được chế biến từ những nải chuối tiêu chín vàng tự nhiên. Chuối được sấy thăng hoa chân không nên giữ được cấu trúc xốp nhẹ, tan dần khi ăn, vị ngọt thanh tự nhiên không ngấy.',
      en: 'Made from ripe bananas, vacuum freeze-dried to deliver an airy, crisp snack packed with potassium and natural sweetness without any frying oil.',
    },
    highlights: [
      'Không chiên dầu – Giảm tối đa chất béo xấu',
      'Giàu Kali và Magie bổ sung năng lượng tức thì cho người tập luyện',
      'Phù hợp ăn kiêng, tập gym, văn phòng, ăn vặt lành mạnh',
      'Túi zipper tiện lợi mang theo bất cứ đâu',
    ],
    ingredients: {
      vi: '100% Chuối tiêu chín tự nhiên',
      en: '100% Natural Ripe Banana',
    },
    expiry: '12 tháng kể từ ngày sản xuất',
  },
  {
    id: 'retail-giftbox-5mix',
    slug: 'hop-qua-5-vi-nong-san-say-thang-hoa-premium-vcc',
    name: {
      vi: 'Hộp Quà Trải Nghiệm 5 Vị Nông Sản Sấy Thăng Hoa Cao Cấp (280g)',
      en: 'VCC Premium 5-Flavor Freeze-Dried Tasting Gift Box (280g)',
    },
    subtitle: {
      vi: 'Bộ quà tặng sang trọng: Sầu riêng + Xoài + Thanh long + Chuối + Viên sữa chua',
      en: 'Luxury Gift Box: Durian + Mango + Dragonfruit + Banana + Yogurt Bites',
    },
    category: 'combo',
    categoryLabel: {
      vi: 'Hộp quà & Combo',
      en: 'Gift Box & Combos',
    },
    badge: {
      vi: 'Quà biếu Cao Cấp 🎁',
      en: 'Premium Gift 🎁',
    },
    image: '/assets/images/products/product_durian_pack.webp',
    images: [
      '/assets/images/products/product_durian_pack.webp',
      '/assets/images/products/product_mango_pack.webp',
      '/assets/images/products/product_durian_pic1.webp',
    ],
    rating: 5.0,
    reviewsCount: 1180,
    soldCount: 3120,
    options: [
      { label: 'Hộp Quà 5 Gói (280g)', weight: '280g', price: 249000, originalPrice: 299000 },
      { label: 'Combo 2 Hộp Quà Biếu', weight: '560g', price: 479000, originalPrice: 598000 },
    ],
    description: {
      vi: 'Hộp quà thiết kế hiện đại sang trọng kèm quai xách tinh tế, bên trong gồm đầy đủ 5 vị đặc sản sấy thăng hoa thượng hạng của Vietcold Chain. Món quà sức khỏe ý nghĩa dành tặng người thân, bạn bè, đối tác hoặc dùng thử toàn bộ dòng sản phẩm.',
      en: 'Luxury designed gift box with carrying handle, containing all 5 premium freeze-dried specialties of Vietcold Chain. A thoughtful healthy gift for family, friends and partners.',
    },
    highlights: [
      'Gồm 5 gói đặc sản: Sầu riêng Ri6 (50g), Xoài Cát Chu (60g), Thanh long đỏ (50g), Chuối giòn (70g), Viên sữa chua (50g)',
      'Hộp cứng cao cấp, in nhũ đồng sang trọng, tặng kèm thiệp chúc mừng',
      '100% Nông sản sấy thăng hoa công nghệ cao, chuẩn xuất khẩu FDA',
      'Bảo quản tiện lợi ở nhiệt độ phòng lên đến 12 tháng',
    ],
    ingredients: {
      vi: 'Hộp quà gồm 5 vị nông sản & sữa chua sấy thăng hoa nguyên chất',
      en: '5 assorted natural freeze-dried fruits and yogurt snacks',
    },
    expiry: '12 tháng kể từ ngày sản xuất',
    isBestSeller: true,
  },
];
