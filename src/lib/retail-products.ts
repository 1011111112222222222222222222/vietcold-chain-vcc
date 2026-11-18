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
      vi: '100% cơm sầu riêng chín tự nhiên, độ ẩm dưới 4.5%, không dầu chiên',
      en: '100% natural ripe durian pulp, moisture < 4.5%, non-fried',
    },
    category: 'fruit',
    categoryLabel: {
      vi: 'Trái cây sấy giòn',
      en: 'Freeze-Dried Fruits',
    },
    badge: {
      vi: 'Độ ẩm < 4.5%',
      en: 'Moisture < 4.5%',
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
      { label: 'Túi 50g', weight: '50g', price: 79000, originalPrice: 0 },
      { label: 'Túi 100g', weight: '100g', price: 149000, originalPrice: 0 },
      { label: 'Combo 3 túi 100g', weight: '300g', price: 425000, originalPrice: 0 },
    ],
    description: {
      vi: 'Chế biến từ 100% cơm sầu riêng Ri6 chín tự nhiên. Công nghệ sấy thăng hoa chân không ở nhiệt độ âm sâu (-40°C) giúp tách ẩm trực tiếp, giữ nguyên cấu trúc múi, hương thơm và giá trị dinh dưỡng của trái cây tươi.',
      en: 'Processed from 100% naturally ripened Ri6 durian. Vacuum freeze-drying at -40°C sublimates ice to vapor, preserving fruit structure, natural aroma, and essential nutrients.',
    },
    highlights: [
      '100% Cơm sầu riêng Ri6 tươi nguyên chất, không chất phụ gia',
      'Không qua chiên dầu, không thêm đường nhân tạo, không chất bảo quản',
      'Độ ẩm dưới 4.5%, cấu trúc xốp giòn tự nhiên',
      'Túi màng nhôm khóa zipper chuyên dụng chống ẩm và cản sáng',
    ],
    ingredients: {
      vi: '100% Cơm sầu riêng Ri6 chín tự nhiên',
      en: '100% Natural Ripe Ri6 Durian Pulp',
    },
    expiry: '12 tháng kể từ ngày sản xuất',
    isBestSeller: true,
  },
  {
    id: 'retail-mango-fd',
    slug: 'xoai-cat-chu-say-thang-hoa-60g-120g',
    name: {
      vi: 'Xoài Cát Chu Sấy Thăng Hoa Cắt Lát',
      en: 'Freeze-Dried Cat Chu Mango Slices',
    },
    subtitle: {
      vi: 'Xoài Cát Chu Đồng Tháp cắt lát 7mm, giữ trọn hàm lượng Vitamin C',
      en: 'Even 7mm Cat Chu mango slices, preserving natural Vitamin C',
    },
    category: 'fruit',
    categoryLabel: {
      vi: 'Trái cây sấy giòn',
      en: 'Freeze-Dried Fruits',
    },
    badge: {
      vi: 'Giàu Vitamin C',
      en: 'Rich in Vitamin C',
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
      { label: 'Túi 60g', weight: '60g', price: 45000, originalPrice: 0 },
      { label: 'Túi 120g', weight: '120g', price: 85000, originalPrice: 0 },
      { label: 'Combo 3 túi 120g', weight: '360g', price: 239000, originalPrice: 0 },
    ],
    description: {
      vi: 'Xoài Cát Chu được tuyển chọn từ vùng trồng đạt chuẩn, cắt lát đồng đều 7mm. Quá trình sấy thăng hoa giữ nguyên màu vàng tự nhiên, vị chua ngọt hài hòa và hàm lượng chất xơ cùng Vitamin C.',
      en: 'Carefully graded Cat Chu mangoes uniformly sliced to 7mm. Freeze-drying preserves the bright natural golden color, balanced sweetness, dietary fiber, and Vitamin C content.',
    },
    highlights: [
      '100% Xoài Cát Chu chín tự nhiên, không pha tạp chất',
      'Hàm lượng Vitamin C và chất xơ tự nhiên, không cholesterol',
      'Độ ẩm dưới 5.0%, kết cấu giòn xốp',
      'Bao bì màng ghép nhôm kín khí, thuận tiện bảo quản và sử dụng',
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
      vi: 'Viên Sữa Chua Sấy Thăng Hoa Probiotics',
      en: 'Freeze-Dried Probiotic Yogurt Cubes',
    },
    subtitle: {
      vi: 'Bảo tồn trên 1 tỷ lợi khuẩn sống (CFU) trong mỗi 100g, vị thanh tự nhiên',
      en: 'Retains > 1 Billion active CFU probiotics per 100g, mild natural flavor',
    },
    category: 'yogurt',
    categoryLabel: {
      vi: 'Sữa chua Probiotics',
      en: 'Probiotic Yogurt',
    },
    badge: {
      vi: 'Probiotic > 1 Tỷ CFU',
      en: 'Probiotic > 1B CFU',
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
      { label: 'Túi 45g (Vị Dâu tây)', weight: '45g', price: 48000, originalPrice: 0 },
      { label: 'Túi 45g (Vị Việt quất)', weight: '45g', price: 48000, originalPrice: 0 },
      { label: 'Combo 2 vị Dâu & Việt Quất', weight: '90g', price: 89000, originalPrice: 0 },
    ],
    description: {
      vi: 'Sữa chua lên men tự nhiên kết hợp trái cây nghiền, định hình khối lập phương và cấp đông sâu trước khi sấy chân không. Quy trình này bảo toàn cấu trúc màng sinh học và hoạt tính của các chủng lợi khuẩn Bifidobacterium và Lactobacillus.',
      en: 'Naturally fermented yogurt combined with pure fruit puree, molded into cubes and freeze-dried to safeguard live probiotic bacterial cultures including Bifidobacterium and Lactobacillus.',
    },
    highlights: [
      'Bổ sung trên 1 tỷ lợi khuẩn sống (Active CFU) hỗ trợ hệ vi sinh đường ruột',
      'Định hình viên lập phương 12mm x 12mm, tan dần trong miệng',
      'Không sử dụng phẩm màu tổng hợp hay chất bảo quản hóa học',
      'Độ ẩm dưới 3.5%, bảo quản ổn định ở nhiệt độ phòng',
    ],
    ingredients: {
      vi: 'Sữa tươi lên men tự nhiên, mứt trái cây nguyên chất (dâu tây/việt quất), men vi sinh probiotics',
      en: 'Fermented whole milk, fruit puree (strawberry/blueberry), active probiotic cultures',
    },
    expiry: '12 tháng kể từ ngày sản xuất',
    isBestSeller: true,
  },
  {
    id: 'retail-dragonfruit-fd',
    slug: 'thanh-long-do-say-thang-hoa-50g-100g',
    name: {
      vi: 'Thanh Long Đỏ Sấy Thăng Hoa Cắt Lát',
      en: 'Freeze-Dried Red Dragonfruit Slices',
    },
    subtitle: {
      vi: 'Thanh long ruột đỏ cắt lát, giữ sắc tố Betacyanin và hạt giòn tự nhiên',
      en: 'Red-fleshed dragonfruit slices, retaining natural Betacyanin and seed crunch',
    },
    category: 'fruit',
    categoryLabel: {
      vi: 'Trái cây sấy giòn',
      en: 'Freeze-Dried Fruits',
    },
    badge: {
      vi: '100% Tự nhiên',
      en: '100% Natural',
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
      { label: 'Túi 50g', weight: '50g', price: 42000, originalPrice: 0 },
      { label: 'Túi 100g', weight: '100g', price: 79000, originalPrice: 0 },
      { label: 'Combo 3 túi 100g', weight: '300g', price: 219000, originalPrice: 0 },
    ],
    description: {
      vi: 'Chế biến từ thanh long ruột đỏ Bình Thuận tươi, cắt lát tròn 7mm. Công nghệ sấy thăng hoa chân không ở nhiệt độ thấp bảo toàn nguyên vẹn sắc tố Betacyanin, chất chống oxy hóa tự nhiên và chất xơ.',
      en: 'Manufactured from fresh Vietnamese red-flesh dragon fruit, sliced into 7mm rounds. Low-temperature freeze-drying retains natural Betacyanin antioxidants and dietary fiber.',
    },
    highlights: [
      '100% Thanh long ruột đỏ nguyên chất từ vùng nguyên liệu Bình Thuận',
      'Màu đỏ tím tự nhiên từ sắc tố Betacyanin, không phẩm màu',
      'Độ ẩm dưới 4.8%, giữ nguyên hạt giòn tự nhiên',
      'Bao bì màng nhôm đa lớp chống oxy hóa và ẩm mốc',
    ],
    ingredients: {
      vi: '100% Thanh long ruột đỏ tự nhiên',
      en: '100% Natural Red Dragonfruit',
    },
    expiry: '12 tháng kể từ ngày sản xuất',
  },
  {
    id: 'retail-banana-fd',
    slug: 'chuoi-tien-vua-say-thang-hoa-70g',
    name: {
      vi: 'Chuối Cavendish Sấy Thăng Hoa Cắt Lát',
      en: 'Freeze-Dried Cavendish Banana Slices',
    },
    subtitle: {
      vi: 'Không chiên qua dầu, xốp nhẹ giòn tan, giàu Kali và chất xơ tự nhiên',
      en: 'Non-fried, crisp texture, rich in natural potassium and fiber',
    },
    category: 'fruit',
    categoryLabel: {
      vi: 'Trái cây sấy giòn',
      en: 'Freeze-Dried Fruits',
    },
    badge: {
      vi: 'Không chiên dầu',
      en: 'Non-Fried',
    },
    image: '/assets/images/products/product_banana_pic1.webp',
    images: [
      '/assets/images/products/product_banana_pic1.webp',
    ],
    rating: 4.8,
    reviewsCount: 510,
    soldCount: 1240,
    options: [
      { label: 'Túi 70g', weight: '70g', price: 39000, originalPrice: 0 },
      { label: 'Combo 2 túi 70g', weight: '140g', price: 72000, originalPrice: 0 },
      { label: 'Combo 4 túi 70g', weight: '280g', price: 139000, originalPrice: 0 },
    ],
    description: {
      vi: 'Chuối già Cavendish chín tự nhiên được cắt lát 8mm và sấy thăng hoa chân không. Sản phẩm không qua chiên dầu, giữ lại lượng đường tự nhiên của trái cây, giàu khoáng chất Kali và Magie.',
      en: 'Naturally ripened Cavendish bananas sliced to 8mm and vacuum freeze-dried. Non-fried process preserves natural fruit sugars, dietary fiber, and potassium.',
    },
    highlights: [
      'Không sử dụng dầu chiên – Giảm thiểu chất béo bão hòa',
      'Cung cấp Kali và Magie tự nhiên từ chuối chín',
      'Độ ẩm dưới 4.0%, xốp giòn và dễ hòa tan',
      'Đóng gói túi zip tiện lợi cho sử dụng hàng ngày',
    ],
    ingredients: {
      vi: '100% Chuối Cavendish chín tự nhiên',
      en: '100% Natural Ripe Cavendish Banana',
    },
    expiry: '12 tháng kể từ ngày sản xuất',
  },
  {
    id: 'retail-giftbox-5mix',
    slug: 'hop-qua-5-vi-nong-san-say-thang-hoa-premium-vcc',
    name: {
      vi: 'Hộp Trải Nghiệm 5 Vị Nông Sản Sấy Thăng Hoa (280g)',
      en: '5-Variety Freeze-Dried Tasting Box (280g)',
    },
    subtitle: {
      vi: 'Gồm 5 gói quy cách chuẩn: Sầu riêng, Xoài, Thanh long, Chuối và Viên sữa chua',
      en: 'Contains 5 individual packs: Durian, Mango, Dragonfruit, Banana, and Yogurt Cubes',
    },
    category: 'combo',
    categoryLabel: {
      vi: 'Hộp quà & Combo',
      en: 'Gift Box & Combos',
    },
    badge: {
      vi: 'Hộp 5 Vị (280g)',
      en: '5-Variety Box',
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
      { label: 'Hộp 5 Gói (280g)', weight: '280g', price: 249000, originalPrice: 0 },
      { label: 'Combo 2 Hộp (560g)', weight: '560g', price: 479000, originalPrice: 0 },
    ],
    description: {
      vi: 'Hộp tổng hợp 5 dòng sản phẩm sấy thăng hoa tiêu biểu của Vietcold Chain. Thiết kế dạng hộp cứng có quai xách, bảo quản từng gói riêng biệt, phù hợp làm mẫu thử trải nghiệm hoặc quà tặng doanh nghiệp.',
      en: 'Comprehensive tasting set containing 5 signature freeze-dried products by Vietcold Chain. Rigid box packaging with carrying handle, individually sealed packs suitable for corporate gifting or sampling.',
    },
    highlights: [
      'Gồm 5 gói: Sầu riêng Ri6 (50g), Xoài Cát Chu (60g), Thanh long đỏ (50g), Chuối lát (70g), Viên sữa chua (50g)',
      'Quy cách hộp cứng, chống móp méo và tiện vận chuyển',
      '100% Nông sản sấy thăng hoa chân không, đạt chuẩn an toàn thực phẩm FDA, HACCP',
      'Hạn sử dụng 12 tháng, bảo quản ở điều kiện nhiệt độ thường',
    ],
    ingredients: {
      vi: 'Tổng hợp 5 dòng nông sản và sữa chua sấy thăng hoa nguyên chất',
      en: 'Assorted pure freeze-dried fruits and probiotic yogurt bites',
    },
    expiry: '12 tháng kể từ ngày sản xuất',
    isBestSeller: true,
  },
  {
    id: 'retail-frozen-durian',
    slug: 'sau-rieng-cap-dong-iqf',
    name: {
      vi: 'Sầu Riêng Ri6 Cấp Đông IQF Nguyên Múi',
      en: 'IQF Frozen Ri6 Durian Pulp',
    },
    subtitle: {
      vi: 'Múi sầu riêng tuyển chọn, cấp đông sâu -18°C, giữ nguyên độ ngọt béo tự nhiên',
      en: 'Select ripe Ri6 pulp, deep-frozen at -18°C, retaining authentic tropical flavor',
    },
    category: 'fruit',
    categoryLabel: {
      vi: 'Trái cây cấp đông IQF',
      en: 'IQF Frozen Fruits',
    },
    badge: {
      vi: 'Cấp đông IQF -18°C',
      en: 'IQF Frozen -18°C',
    },
    image: '/assets/images/products/product_durian_pic2.webp',
    images: [
      '/assets/images/products/product_durian_pic2.webp',
      '/assets/images/products/product_durian_pic1.webp',
      '/assets/images/products/product_durian_pack.webp',
    ],
    rating: 4.9,
    reviewsCount: 840,
    soldCount: 2150,
    options: [
      { label: 'Khay 500g hút chân không', weight: '500g', price: 145000, originalPrice: 0 },
      { label: 'Túi 1kg nguyên múi', weight: '1kg', price: 275000, originalPrice: 0 },
    ],
    description: {
      vi: 'Cơm sầu riêng Ri6 chín cây tự nhiên, tách múi trong phòng sạch và cấp đông siêu tốc IQF ở -18°C giúp giữ trọn vị béo ngậy và hương thơm đặc trưng.',
      en: 'Tree-ripened Ri6 durian pulp separated in cleanroom and IQF blast frozen at -18°C.',
    },
    highlights: [
      '100% cơm sầu riêng Ri6 chín tự nhiên, không chất bảo quản',
      'Cấp đông siêu tốc IQF giữ nguyên cấu trúc múi, không chảy nước khi rã đông',
      'Đóng khay hút chân không tiện lợi cho gia đình',
    ],
    ingredients: {
      vi: '100% Cơm sầu riêng Ri6 chín tự nhiên',
      en: '100% Natural ripe Ri6 durian pulp',
    },
    expiry: '24 tháng ở nhiệt độ -18°C',
    isBestSeller: true,
  },
  {
    id: 'retail-frozen-mango',
    slug: 'xoai-cat-chu-cap-dong-iqf',
    name: {
      vi: 'Xoài Cát Chu Cấp Đông Cắt Má / Hạt Lựu',
      en: 'IQF Frozen Mango Halves & Dices',
    },
    subtitle: {
      vi: 'Xoài Cát Chu chín ngọt tự nhiên, cắt má & hạt lựu cấp đông IQF tiện lợi',
      en: 'Uniform mango cheeks and diced cubes, IQF blast frozen at -18°C',
    },
    category: 'fruit',
    categoryLabel: {
      vi: 'Trái cây cấp đông IQF',
      en: 'IQF Frozen Fruits',
    },
    badge: {
      vi: 'Cấp đông IQF -18°C',
      en: 'IQF Frozen -18°C',
    },
    image: '/assets/images/products/product_mango_pic1.webp',
    images: [
      '/assets/images/products/product_mango_pic1.webp',
      '/assets/images/products/product_mango_pic2.webp',
    ],
    rating: 4.8,
    reviewsCount: 530,
    soldCount: 1480,
    options: [
      { label: 'Túi 500g (Cắt hạt lựu)', weight: '500g', price: 59000, originalPrice: 0 },
      { label: 'Túi 1kg (Cắt má / hạt lựu)', weight: '1kg', price: 109000, originalPrice: 0 },
    ],
    description: {
      vi: 'Xoài Cát Chu tươi ngọt gọt vỏ, cắt định hình và cấp đông IQF rời từng miếng, tiện lợi dùng ngay cho sinh tố, tráng miệng hoặc ăn lạnh.',
      en: 'Sweet Cat Chu mango peeled, diced, and IQF frozen for smoothies and desserts.',
    },
    highlights: [
      '100% Xoài Cát Chu chín tự nhiên',
      'Miếng xoài tơi rời, lấy từng phần dễ dàng không bị đóng tảng',
    ],
    ingredients: {
      vi: '100% Xoài Cát Chu tươi tự nhiên',
      en: '100% Fresh Cat Chu Mango',
    },
    expiry: '24 tháng ở nhiệt độ -18°C',
  },
  {
    id: 'retail-frozen-dragonfruit',
    slug: 'thanh-long-do-cap-dong-iqf',
    name: {
      vi: 'Thanh Long Đỏ Cấp Đông Cắt Khối IQF',
      en: 'IQF Frozen Red Dragon Fruit Chunks',
    },
    subtitle: {
      vi: 'Thanh long ruột đỏ cắt khối vuông vắn, cấp đông IQF giữ trọn vitamin',
      en: 'Diced red dragon fruit cubes, rapid IQF freezing preserving natural color',
    },
    category: 'fruit',
    categoryLabel: {
      vi: 'Trái cây cấp đông IQF',
      en: 'IQF Frozen Fruits',
    },
    badge: {
      vi: 'Cấp đông IQF -18°C',
      en: 'IQF Frozen -18°C',
    },
    image: '/assets/images/products/product_dragonfruit_pic1.webp',
    images: [
      '/assets/images/products/product_dragonfruit_pic1.webp',
      '/assets/images/products/product_dragonfruit_pic2.webp',
    ],
    rating: 4.8,
    reviewsCount: 410,
    soldCount: 1120,
    options: [
      { label: 'Túi 500g', weight: '500g', price: 49000, originalPrice: 0 },
      { label: 'Túi 1kg', weight: '1kg', price: 89000, originalPrice: 0 },
    ],
    description: {
      vi: 'Thanh long ruột đỏ cắt khối vuông 15x15mm, cấp đông sâu IQF giữ nguyên sắc đỏ tự nhiên, phù hợp làm smoothie bowl và nước ép.',
      en: '15x15mm diced red dragon fruit cubes, IQF frozen for smoothie bowls and beverages.',
    },
    highlights: [
      '100% Thanh long ruột đỏ tươi ngon',
      'Giàu chất xơ và chất chống oxy hóa Betacyanin',
    ],
    ingredients: {
      vi: '100% Thanh long ruột đỏ tự nhiên',
      en: '100% Natural Red Dragon Fruit',
    },
    expiry: '24 tháng ở nhiệt độ -18°C',
  },
  {
    id: 'retail-frozen-passion-fruit',
    slug: 'chanh-day-cap-dong-iqf',
    name: {
      vi: 'Chanh Dây Cấp Đông (Có Hạt & Không Hạt)',
      en: 'Frozen Passion Fruit Puree & Cubes',
    },
    subtitle: {
      vi: 'Cốt chanh dây tím Tây Nguyên nguyên chất cấp đông viên & túi tiện lợi',
      en: '100% natural purple passion fruit pulp frozen at -18°C',
    },
    category: 'fruit',
    categoryLabel: {
      vi: 'Trái cây cấp đông IQF',
      en: 'IQF Frozen Fruits',
    },
    badge: {
      vi: 'Cấp đông -18°C',
      en: 'Frozen -18°C',
    },
    image: '/assets/images/products/product_durian_pic1.webp',
    images: [
      '/assets/images/products/product_durian_pic1.webp',
      '/assets/images/products/product_mango_pic2.webp',
    ],
    rating: 4.9,
    reviewsCount: 490,
    soldCount: 1360,
    options: [
      { label: 'Túi 500g (Cốt có hạt)', weight: '500g', price: 65000, originalPrice: 0 },
      { label: 'Túi 1kg (Cốt nguyên chất)', weight: '1kg', price: 119000, originalPrice: 0 },
    ],
    description: {
      vi: 'Nước cốt và thịt chanh dây tím Tây Nguyên 100% nguyên chất, cấp đông giữ trọn hương thơm nồng nàn và vị chua thanh tự nhiên.',
      en: '100% pure Central Highlands purple passion fruit pulp, deep frozen.',
    },
    highlights: [
      '100% dịch chanh dây tươi nguyên chất, không hương liệu',
      'Tiện lợi pha chế trà trái cây, nước giải khát và làm bánh',
    ],
    ingredients: {
      vi: '100% Nước cốt và thịt chanh dây tím tự nhiên',
      en: '100% Natural Purple Passion Fruit Pulp',
    },
    expiry: '24 tháng ở nhiệt độ -18°C',
  },
];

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
  const matched = RETAIL_PRODUCTS.find(
    (r) =>
      r.id === `retail-${product.id}` ||
      r.id === product.id ||
      (product.slug && r.slug === product.slug) ||
      (product.slug && r.slug.includes(product.slug)) ||
      product.id.includes(r.id.replace('retail-', ''))
  );

  const collectedImages = Array.from(
    new Set(
      [
        product.images?.main,
        product.images?.detail,
        product.images?.pack,
        ...(product.images?.gallery || []),
        ...(matched?.images || []),
      ].filter((img): img is string => Boolean(img && img.trim()))
    )
  );
  const mainImage =
    product.images?.main || matched?.image || '/assets/images/products/product_durian_pic1.webp';

  // If SuperAdmin explicitly configured custom retailOptions on the product, use them directly!
  if (product.retailOptions && Array.isArray(product.retailOptions) && product.retailOptions.length > 0) {
    const base = matched || {
      id: `retail-${product.id}`,
      slug: product.slug || product.id,
      name: product.title || { vi: 'Sản phẩm Vietcold Chain', en: 'Vietcold Chain Product' },
      subtitle: product.subtitle || { vi: '', en: '' },
      category: 'fruit' as const,
      categoryLabel: { vi: 'Sản phẩm Vietcold Chain', en: 'Vietcold Chain Products' },
      image: mainImage,
      images: collectedImages.length > 0 ? collectedImages : [mainImage],
      rating: 4.9,
      reviewsCount: 120,
      soldCount: 450,
      description: product.description || product.subtitle || { vi: '', en: '' },
      highlights:
        product.highlights && product.highlights.length > 0
          ? product.highlights
          : ['100% nguyên liệu tự nhiên tuyển chọn'],
      ingredients: product.ingredients || { vi: '100% Nông sản tự nhiên', en: '100% Natural Produce' },
      expiry: product.shelfLife?.vi || '12 - 24 tháng',
    };
    return {
      ...base,
      name: product.title || base.name,
      subtitle: product.subtitle || base.subtitle,
      description: product.description || base.description,
      highlights:
        product.highlights && product.highlights.length > 0
          ? product.highlights
          : base.highlights,
      ingredients: product.ingredients || base.ingredients,
      expiry: product.shelfLife?.vi || base.expiry,
      image: mainImage,
      images: collectedImages.length > 0 ? collectedImages : base.images,
      options: product.retailOptions.map((o) => ({
        label: o.label || o.weight || 'Gói tiêu chuẩn',
        weight: o.weight || o.label || 'Gói',
        price: Number(o.price) || 0,
        originalPrice: Number(o.originalPrice) > Number(o.price) ? Number(o.originalPrice) : 0,
      })),
    };
  }

  const adminPrice = product.retailPrice && Number(product.retailPrice) > 0 ? Number(product.retailPrice) : null;
  const adminOrig =
    adminPrice && product.originalPrice && Number(product.originalPrice) > adminPrice
      ? Number(product.originalPrice)
      : 0;
  const adminUnit = product.retailUnit?.trim();

  if (matched) {
    if (!adminPrice && !adminUnit && !product.originalPrice && !product.description && !product.highlights) {
      return matched;
    }
    const basePrice = adminPrice || matched.options[0]?.price || 79000;
    const ratio = adminOrig > basePrice ? adminOrig / basePrice : 0;
    return {
      ...matched,
      name: product.title || matched.name,
      subtitle: product.subtitle || matched.subtitle,
      description: product.description || matched.description,
      highlights:
        product.highlights && product.highlights.length > 0
          ? product.highlights
          : matched.highlights,
      ingredients: product.ingredients || matched.ingredients,
      expiry: product.shelfLife?.vi || matched.expiry,
      image: mainImage,
      images: collectedImages.length > 0 ? collectedImages : matched.images,
      options: matched.options.map((opt, idx) => {
        if (idx === 0) {
          return {
            ...opt,
            label: adminUnit || opt.label,
            weight: adminUnit || opt.weight,
            price: basePrice,
            originalPrice: adminOrig,
          };
        }
        return {
          ...opt,
          originalPrice: ratio > 1 ? Math.round((opt.price * ratio) / 1000) * 1000 : 0,
        };
      }),
    };
  }

  const isFrozen = product.category === 'frozen';
  const fallbackPrice = adminPrice || (isFrozen ? 89000 : 59000);
  const fallbackUnit = adminUnit || (isFrozen ? 'Túi 500g' : 'Túi 50g');

  return {
    id: `retail-${product.id}`,
    slug: product.slug || product.id,
    name: product.title || { vi: 'Sản phẩm Vietcold Chain', en: 'Vietcold Chain Product' },
    subtitle: product.subtitle || { vi: '', en: '' },
    category: 'fruit',
    categoryLabel: {
      vi: isFrozen ? 'Trái cây cấp đông IQF' : 'Trái cây sấy thăng hoa',
      en: isFrozen ? 'IQF Frozen Fruits' : 'Freeze-Dried Fruits',
    },
    image: mainImage,
    images: collectedImages.length > 0 ? collectedImages : [mainImage],
    rating: 4.9,
    reviewsCount: 120,
    soldCount: 450,
    options: [
      { label: fallbackUnit, weight: fallbackUnit, price: fallbackPrice, originalPrice: adminOrig },
    ],
    description: product.description || product.subtitle || { vi: '', en: '' },
    highlights:
      product.highlights && product.highlights.length > 0
        ? product.highlights
        : ['100% nguyên liệu tự nhiên tuyển chọn', 'Đạt chuẩn FDA, HACCP, ISO 22000'],
    ingredients: product.ingredients || { vi: '100% Nông sản tự nhiên', en: '100% Natural Produce' },
    expiry: product.shelfLife?.vi || '12 - 24 tháng kể từ ngày sản xuất',
  };
}
