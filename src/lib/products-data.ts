export interface Product {
  id: string;
  slug: string;
  category: "freeze_dried" | "cold_chain";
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
  };
  featured: boolean;
}

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: "durian-fd",
    slug: "sau-rieng-say-thang-hoa",
    category: "freeze_dried",
    title: {
      vi: "Sầu Riêng Sấy Thăng Hoa Nguyên Múi",
      en: "Freeze-Dried Whole Durian Bites",
    },
    subtitle: {
      vi: "Độ ẩm < 4.5%, giữ nguyên cấu trúc múi vàng và hương vị tự nhiên.",
      en: "Moisture < 4.5%, preserving natural aroma and crispy structure.",
    },
    moisture: "< 4.5%",
    shelfLife: {
      vi: "24 tháng kể từ ngày sản xuất",
      en: "24 months from manufacturing date",
    },
    packaging: {
      vi: "Thùng carton 5 lớp 10kg (Túi nhôm chân không 1kg x 10 gói hoặc đóng gói OEM bán lẻ)",
      en: "10kg 5-ply export carton (1kg x 10 vacuum foil bags or customized OEM retail packaging)",
    },
    moq: "200 kg",
    storageTemp: {
      vi: "Nhiệt độ dưới 25°C, nơi khô ráo thoáng mát, tránh ánh nắng trực tiếp",
      en: "Below 25°C in a dry environment, avoid direct sunlight",
    },
    ingredients: {
      vi: "100% Cơm sầu riêng Ri6 / Monthong chín tự nhiên, không phụ gia, không chất bảo quản",
      en: "100% Ripe Ri6 / Monthong durian pulp, zero additives, zero preservatives",
    },
    techProcess: {
      vi: "Cấp đông sâu ở -40°C, sấy thăng hoa chân không trong buồng áp suất 20 Pa",
      en: "Deep-freezing at -40°C, vacuum sublimation inside sealed 20 Pa chamber",
    },
    certifications: ["FDA", "HACCP", "ISO 22000", "HALAL"],
    images: {
      main: "/assets/images/products/product_durian_pic1.webp",
      detail: "/assets/images/products/product_durian_pic2.webp",
      pack: "/assets/images/products/product_durian_pack.webp",
    },
    featured: true,
  },
  {
    id: "mango-fd",
    slug: "xoai-say-thang-hoa",
    category: "freeze_dried",
    title: {
      vi: "Xoài Sấy Thăng Hoa Cắt Lát",
      en: "Freeze-Dried Mango Slices",
    },
    subtitle: {
      vi: "Xoài Cát Chu cắt lát sấy giòn xốp, độ ẩm < 5.0%, giàu Vitamin C tự nhiên.",
      en: "Crisp Cat Chu mango slices, moisture < 5.0%, rich in natural Vitamin C.",
    },
    moisture: "< 5.0%",
    shelfLife: {
      vi: "18 tháng kể từ ngày sản xuất",
      en: "18 months from manufacturing date",
    },
    packaging: {
      vi: "Thùng carton 10kg tiêu chuẩn xuất khẩu, túi màng nhôm chống ẩm",
      en: "10kg export carton with moisture-barrier aluminum bags",
    },
    moq: "300 kg",
    storageTemp: {
      vi: "Nhiệt độ phòng 20°C - 25°C, độ ẩm không khí < 60%",
      en: "Ambient 20°C - 25°C, relative humidity < 60%",
    },
    ingredients: {
      vi: "100% Xoài Cát Chu / Cát Hòa Lộc chín tự nhiên",
      en: "100% Selected tropical ripe mango",
    },
    techProcess: {
      vi: "Cắt lát đồng đều 7mm, cấp đông IQF và sấy thăng hoa chân không",
      en: "Uniform 7mm slicing, IQF freezing followed by vacuum freeze-drying",
    },
    certifications: ["FDA", "HACCP", "ISO 22000", "HALAL"],
    images: {
      main: "/assets/images/products/product_mango_pic1.webp",
      detail: "/assets/images/products/product_mango_pic2.webp",
      pack: "/assets/images/products/product_mango_pack.webp",
    },
    featured: true,
  },
  {
    id: "dragonfruit-fd",
    slug: "thanh-long-say-thang-hoa",
    category: "freeze_dried",
    title: {
      vi: "Thanh Long Đỏ Sấy Thăng Hoa Cắt Lát",
      en: "Freeze-Dried Red Dragon Fruit Slices",
    },
    subtitle: {
      vi: "Giữ sắc tố Betacyanin tự nhiên, hạt giòn rụm, độ ẩm < 4.8%.",
      en: "Natural color from Betacyanin, crisp seeds, moisture < 4.8%.",
    },
    moisture: "< 4.8%",
    shelfLife: {
      vi: "18 tháng kể từ ngày sản xuất",
      en: "18 months from manufacturing date",
    },
    packaging: {
      vi: "Thùng carton 5 lớp 10kg, túi màng nhôm chuyên dụng",
      en: "10kg 5-ply carton with airtight multi-layer barrier bags",
    },
    moq: "200 kg",
    storageTemp: {
      vi: "Nhiệt độ phòng < 24°C, bảo quản nơi khô ráo",
      en: "Room temperature < 24°C, dry storage conditions",
    },
    ingredients: {
      vi: "100% Thanh long ruột đỏ tự nhiên",
      en: "100% Pure Vietnamese red-flesh dragon fruit",
    },
    techProcess: {
      vi: "Cắt khoanh tròn hoặc hạt lựu 7mm, sấy thăng hoa giữ nguyên sắc tố sinh học",
      en: "Diced cubes or 7mm wheel slices, freeze-dried to retain active pigments",
    },
    certifications: ["FDA", "HACCP", "ISO 22000", "HALAL"],
    images: {
      main: "/assets/images/products/product_dragonfruit_pic1.webp",
      detail: "/assets/images/products/product_dragonfruit_pic2.webp",
      pack: "/assets/images/products/product_mango_pack.webp",
    },
    featured: true,
  },
  {
    id: "yogurt-cube-fd",
    slug: "sua-chua-say-thang-hoa",
    category: "freeze_dried",
    title: {
      vi: "Sữa Chua Sấy Thăng Hoa Viên Lập Phương",
      en: "Freeze-Dried Probiotic Yogurt Cubes",
    },
    subtitle: {
      vi: "Bảo tồn trên 1 tỷ lợi khuẩn sống (CFU) trong mỗi 100g, độ ẩm < 3.5%.",
      en: "Retains over 1 billion active CFU probiotics per 100g, moisture < 3.5%.",
    },
    moisture: "< 3.5%",
    shelfLife: {
      vi: "12 tháng kể từ ngày sản xuất",
      en: "12 months from manufacturing date",
    },
    packaging: {
      vi: "Thùng carton 8kg (Hộp thiếc, lon composite hoặc túi zip OEM)",
      en: "8kg carton (tin cans, composite canisters or OEM pouches)",
    },
    moq: "150 kg",
    storageTemp: {
      vi: "Nơi khô mát < 22°C, độ ẩm < 50%",
      en: "Cool dry space < 22°C, humidity < 50%",
    },
    ingredients: {
      vi: "Sữa tươi lên men, chủng lợi khuẩn L. bulgaricus, S. thermophilus, trái cây nghiền",
      en: "Fermented whole milk, active L. bulgaricus, S. thermophilus, fruit puree",
    },
    techProcess: {
      vi: "Định hình khối lập phương 12mm x 12mm, đông sâu tốc độ cao và sấy chân không",
      en: "Molded 12mm cubes, rapid cryogenic freezing safeguarding probiotic cell walls",
    },
    certifications: ["FDA", "HACCP", "ISO 22000", "HALAL"],
    images: {
      main: "/assets/images/products/product_yogurt_cube_pic1.webp",
      detail: "/assets/images/products/product_yogurt_cube_pic2.webp",
      pack: "/assets/images/products/product_durian_pack.webp",
    },
    featured: true,
  },
  {
    id: "banana-fd",
    slug: "chuoi-say-thang-hoa",
    category: "freeze_dried",
    title: {
      vi: "Chuối Cavendish Sấy Thăng Hoa Cắt Lát",
      en: "Freeze-Dried Crisp Banana Slices",
    },
    subtitle: {
      vi: "Độ ẩm < 4.0%, không chiên dầu, giữ trọn hàm lượng Kali và chất xơ tự nhiên.",
      en: "Moisture < 4.0%, non-fried, preserving potassium and dietary fiber.",
    },
    moisture: "< 4.0%",
    shelfLife: {
      vi: "18 tháng kể từ ngày sản xuất",
      en: "18 months from manufacturing date",
    },
    packaging: {
      vi: "Thùng carton 10kg 5 lớp chuyên dụng xuất khẩu",
      en: "10kg 5-ply export shipping carton",
    },
    moq: "250 kg",
    storageTemp: {
      vi: "Nhiệt độ phòng < 25°C, bảo quản nơi khô ráo",
      en: "Ambient room temperature < 25°C, keep dry",
    },
    ingredients: {
      vi: "100% Chuối Cavendish chín tự nhiên",
      en: "100% Ripe natural Cavendish bananas",
    },
    techProcess: {
      vi: "Kiểm soát độ chín brix 22, cắt lát 8mm và sấy thăng hoa chân không áp suất thấp",
      en: "Ripeness checked at 22 Brix, 8mm cross-cut, vacuum sublimation at low pressure",
    },
    certifications: ["FDA", "HACCP", "ISO 22000", "HALAL"],
    images: {
      main: "/assets/images/products/product_banana_pic1.webp",
      detail: "/assets/images/products/product_mango_pic2.webp",
      pack: "/assets/images/products/product_mango_pack.webp",
    },
    featured: false,
  },
  {
    id: "cold-storage-facility",
    slug: "dich-vu-kho-lanh-cong-nghiep",
    category: "cold_chain",
    title: {
      vi: "Dịch Vụ Kho Lạnh & Chuỗi Cung Ứng Lạnh",
      en: "Industrial Cold Storage & Cold Chain Services",
    },
    subtitle: {
      vi: "Kho lạnh 15.000m² tại Cụm CN Hải Sơn / KCN Hiệp Phước, dải nhiệt -25°C đến +15°C, quản lý WMS.",
      en: "15,000m² facility at Hai Son / Hiep Phuoc IP, temperature range -25°C to +15°C, WMS managed.",
    },
    moisture: "N/A (Hạ tầng dịch vụ)",
    shelfLife: {
      vi: "Theo thời hạn hợp đồng dịch vụ lưu kho",
      en: "Per warehousing service contract SLA",
    },
    packaging: {
      vi: "Lưu trữ pallet tiêu chuẩn ISO 1000 x 1200mm hoặc 1100 x 1100mm",
      en: "ISO pallet racking (1000 x 1200mm or 1100 x 1100mm)",
    },
    moq: "10 pallet",
    storageTemp: {
      vi: "Kho mát (+0°C đến +15°C) & Kho cấp đông sâu (-18°C đến -25°C)",
      en: "Chilled (+0°C to +15°C) & Deep-frozen (-18°C to -25°C)",
    },
    ingredients: {
      vi: "Hạ tầng kho lạnh công nghiệp, hệ thống giám sát nhiệt độ tự động IoT 24/7",
      en: "Industrial cold chain facility, 24/7 automated IoT temperature monitoring",
    },
    techProcess: {
      vi: "12 cửa xuất nhập container có dock seal bơm hơi, xe nâng điện, phòng sạch phân loại chuẩn HACCP",
      en: "12 reefer container docks with inflatable seals, electric reach trucks, HACCP cleanroom sorting",
    },
    certifications: ["HACCP", "ISO 22000", "FDA"],
    images: {
      main: "/assets/images/facilities/facility_cold_storage_01.webp",
      detail: "/assets/images/facilities/facility_cold_storage_02.webp",
      pack: "/assets/images/facilities/facility_loading_dock_01.webp",
    },
    featured: true,
  },
];
