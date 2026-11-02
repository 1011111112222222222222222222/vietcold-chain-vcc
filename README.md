# NỀN TẢNG THƯƠNG MẠI B2B & HẠ TẦNG CHUỖI LẠNH VIETCOLD CHAIN (VCC)

Hệ thống website thương mại điện tử B2B (Inquiry & Request for Quote) phục vụ xuất khẩu nông sản sấy thăng hoa và dịch vụ hạ tầng chuỗi cung ứng lạnh công nghiệp của **Vietcold Chain (VCC)**.

---

## 1. TỔNG QUAN DỰ ÁN & ĐÁP ỨNG YÊU CẦU

Dự án được xây dựng đáp ứng đầy đủ:
1. **Business Requirements Document (`docs/brd_VCC.md`)**: Phục vụ mục tiêu mở rộng giao thương quốc tế, giới thiệu năng lực chế biến sâu và chuỗi kho lạnh công nghiệp 15.000m² tại KCN Hiệp Phước, TP.HCM.
2. **Quy chuẩn Thiết kế UI/UX & CSS Layout (`prompt/prompt_UI_VCC.md`)**:
   - Quy tắc 60 - 30 - 10: Tông cam ấm (`#EA580C`) làm điểm nhấn chiến lược (10%), nền trắng kem (`#FAF9F6`, `#FFFFFF`) làm nền tảng (60%), xám đá than (`#0F172A`, `#475569`, `#E2E8F0`) làm dịu mắt (30%).
   - Hệ thống nút bấm 1 nhiệm vụ: Primary màu cam (tối đa 1 nút/khu vực), Secondary viền mảnh, Tertiary liên kết mũi tên.
   - Ngôn từ trực diện, định lượng con số thực tế; loại bỏ hoàn toàn các từ ngữ sáo rỗng, phóng đại kiểu "văn mẫu AI".
   - Mật độ thông tin thấp: Mỗi hàng tối đa 3-4 card, mỗi card sản phẩm tối đa 4 trường thông tin, khoảng trắng >= 35%.
   - Chống tràn khung (Zero Overflow): Toàn bộ container `overflow-x: clip`, co giãn mượt `clamp()`, grid `auto-fit minmax()`, hình ảnh cố định `aspect-ratio` và `object-fit: cover`.
3. **Đặc tả Kiến trúc Mega Prompt (`prompt/prompt_VCC.md`)**:
   - Phạm vi thương hiệu: Tập trung 100% vào năng lực nội tại của Vietcold Chain (sản phẩm sấy thăng hoa & hạ tầng kho lạnh).
   - Mô hình chuyển đổi cốt lõi: No-Payment RFQ Workflow (không thanh toán trực tuyến, gửi yêu cầu vào hàng đợi để Sales tiếp nhận chốt hợp đồng trong 24 - 48h).
   - Kiến trúc Đa ngôn ngữ (Tiếng Việt & Tiếng Anh).
   - Cây thư mục tài nguyên đúng 100% quy chuẩn `public/assets/images/...` (26 file ảnh WebP/ICO đầy đủ).
   - Hệ thống phòng thủ 7 lớp ở tầng UI: Debounce nút 5s, Honeypot ẩn `company_fax_number`, Rate Limiting HTTP 429 UI (tối đa 3 đơn / 10 phút), hàng đợi tin nhắn bất đồng bộ.
   - Cổng khách hàng doanh nghiệp (Member Portal) & Cổng quản trị hệ thống (`/admin`) với đầy đủ tính năng CRUD sản phẩm song ngữ, xử lý đơn và xuất file CSV.

---

## 2. TECH STACK & ARCHITECTURE

- **Frontend & Fullstack Framework:** Next.js 14 (App Router) + React 18 + TypeScript
- **Database & ORM:** PostgreSQL + Prisma ORM (Typesafe Query Engine)
- **Authentication & Security:** JWT Token (HttpOnly Cookie), Bcryptjs Password Hashing
- **Validation:** Zod Schema Validation
- **Styling:** Tailwind CSS 3.4 + PostCSS + Autoprefixer
- **State Management:** Zustand (Client Persist & Optimistic Updates)
- **Icons:** Lucide React
- **Typography:** Inter

---

## 3. CẤU TRÚC THƯ MỤC HỆ THỐNG (CLEAN ARCHITECTURE)

```
VCC/
├── docs/                          # TÀI LIỆU DỰ ÁN & ĐẶC TẢ YÊU CẦU
│   ├── brd_VCC.md                 # Tài liệu BRD chi tiết hệ thống VCC
│   ├── brd.md                     # Bản khung BRD chuẩn mẫu
│   └── branding/                  # Hình ảnh nhận diện thương hiệu gốc & logo
├── prompt/                        # BỘ PROMPT AI XÂY DỰNG & KIỂM THỬ HỆ THỐNG
│   ├── prompt_VCC.md              # Mega Prompt kiến trúc toàn diện
│   ├── prompt_UI_VCC.md           # Prompt chuẩn thiết kế UI/UX & CSS chống tràn
│   └── prompt_testing_VCC.md      # Prompt tạo kịch bản QA/QC & Test Cases
├── testQA/                        # TRUNG TÂM KIỂM THỬ CHẤT LƯỢNG (QA/QC & AUTOMATION)
│   └── QC/
│       ├── 00_QA_Master_Test_Plan.md
│       ├── 01_Link_Button_Routing_TestCases.md
│       ├── 02_Boundary_Value_Equivalence_TestCases.md
│       ├── 03_UI_UX_Responsive_AntiOverbox_TestCases.md
│       ├── 04_Load_Stress_Connection_RateLimit_TestCases.md
│       ├── 05_Security_InputSanitization_TestCases.md
│       ├── 06_Automated_Test_Scripts_Guide.md
│       ├── vcc-e2e.spec.ts        # Kịch bản kiểm thử tự động Playwright E2E
│       ├── k6-load-test.js        # Kịch bản kiểm thử tải k6 (1.000 VUs)
│       └── screenshots/           # Ảnh chụp màn hình kiểm thử giao diện UI/UX
├── prisma/
│   ├── schema.prisma              # Định nghĩa mô hình PostgreSQL (User, Product, Order, OrderItem)
│   └── seed.ts                    # Tự động nạp dữ liệu B2B, Shop lẻ & tài khoản Admin
├── public/
│   ├── favicon.ico                # Favicon trình duyệt
│   └── assets/images/             # Tài nguyên ảnh WebP chuẩn hóa theo danh mục
├── scripts/                       # SCRIPT TIỆN ÍCH & TỰ ĐỘNG HÓA
│   ├── comprehensive_audit.mjs    # Script tự động audit chất lượng toàn dự án
│   ├── download_assets.py         # Script tải tài nguyên ảnh
│   ├── generate_certs.mjs         # Script tạo chứng chỉ SVG/WebP
│   └── generate_logos.mjs         # Script tạo logo VCC
├── src/
│   ├── app/                       # ROUTING & CONTROLLERS (Next.js App Router)
│   │   ├── (public pages)         # /, /products, /shop, /rfq, /infrastructure, /about, /contact
│   │   ├── admin/                 # Admin Portal (/admin)
│   │   ├── manager/               # Sales Manager Portal (/manager)
│   │   └── api/                   # BACKEND API ROUTE HANDLERS
│   │       ├── auth/              # /api/auth/login, /api/auth/logout, /api/auth/me
│   │       ├── products/          # /api/products, /api/products/[id] (CRUD)
│   │       ├── rfq/               # /api/rfq (Tiếp nhận đơn RFQ B2B)
│   │       ├── shop/orders/       # /api/shop/orders (Đơn hàng bán lẻ)
│   │       └── admin/             # /api/admin/orders, /api/admin/stats
│   ├── server/                    # SERVICE & BUSINESS LOGIC LAYER
│   │   ├── db.ts                  # Prisma Client Singleton
│   │   ├── auth.ts                # Middleware xác thực, JWT, Bcrypt
│   │   ├── services/              # Tách biệt nghiệp vụ Backend độc lập
│   │   │   ├── product.service.ts
│   │   │   ├── order.service.ts
│   │   │   └── user.service.ts
│   │   └── validations/           # Zod Validation Schemas
│   │       ├── auth.schema.ts
│   │       ├── product.schema.ts
│   │       └── order.schema.ts
│   ├── types/                     # Shared TypeScript Types (Product, Order, User)
│   ├── components/                # UI Components (ui, layout, home, products, rfq, shop)
│   └── lib/                       # Client Utilities & Stores (Zustand, i18n, apiClient)
```

---

## 3. CẤU TRÚC ĐƯỜNG DẪN & ROUTING

| Đường dẫn (Route) | Mục đích & Phân hệ |
| :--- | :--- |
| `/` | **Trang chủ (Homepage):** Hero split 5s, Metrics bar (4 KPIs), Catalog 4 thẻ sấy chủ lực, Hạ tầng kho lạnh & phòng sạch, Chứng chỉ quốc tế (FDA, HACCP, ISO 22000, Halal), Quy trình 4 bước, Quick RFQ form có 7 lớp bảo vệ, Footer 4 cột. |
| `/products` | **Sản phẩm & Mua hàng (Hợp nhất Shop & Catalog):** Trưng bày toàn bộ danh mục nông sản sấy thăng hoa, hỗ trợ mua lẻ trực tuyến (giỏ hàng, chọn quy cách 50g-200g, mã giảm giá, thanh toán COD/VietQR) **VÀ nút "Đặt số lượng lớn / Báo giá sỉ B2B"** mở form lưu trực tiếp vào cơ sở dữ liệu PostgreSQL. |
| `/shop` | Tự động chuyển hướng (Redirect) mượt mà về `/products`. |
| `/products/[id]` | **Trang chi tiết sản phẩm (PDP):** Gallery chuyển đổi ảnh trần và ảnh bao bì thùng, bảng thông số kỹ thuật B2B (Độ ẩm, Hạn sử dụng, Quy cách thùng, MOQ, Nhiệt độ bảo quản), nút điền form đặt sỉ B2B trực tiếp. |
| `/manager` | **Cổng Điều Hành Bán Hàng & Đơn Hàng (Dành cho Quản lý & Sales):** Đăng nhập an toàn, Dashboard theo dõi toàn bộ đơn đặt sỉ B2B và đơn mua lẻ online thời gian thực từ Database, lọc theo trạng thái, nút gọi điện thoại/Zalo nhanh cho khách, cập nhật tiến độ xử lý & ghi chú Sales nội bộ, xuất dữ liệu Excel/CSV. |
| `/admin` | **Cổng Quản trị Hệ thống:** Đăng nhập bảo mật quản trị viên, Dashboard thống kê, Quản lý CRUD sản phẩm song ngữ, Quản lý danh mục. |
| `/infrastructure` | **Hạ tầng & Chuỗi lạnh:** Chi tiết kho lạnh 15.000m² (-25°C đến +15°C), phòng sạch sơ chế cấp sạch 100.000, cửa dock đệm khí container xuất khẩu. |
| `/about` | **Giới thiệu Vietcold Chain:** Hồ sơ năng lực nhà máy, vị trí KCN Hiệp Phước liền kề cảng biển, chính sách bảo mật và tiêu chuẩn xuất khẩu. |
| `/contact` | **Liên hệ:** Bản đồ vị trí nhà máy, hotline `0968.508.816`, email xuất khẩu, form liên hệ tiếp nhận thông tin hợp tác. |
| `/rfq` | **Gửi yêu cầu báo giá (Checkout):** Bảng chỉnh sửa số lượng từng mặt hàng, form thông tin đối tác B2B, lưu trực tiếp Database. |
| `/account` | **Cổng đối tác B2B:** Đăng ký, đăng nhập tài khoản doanh nghiệp, cập nhật hồ sơ pháp nhân, theo dõi lịch sử và tiến độ xử lý đơn RFQ. |

---

## 4. HƯỚNG DẪN ĐĂNG NHẬP QUẢN LÝ, SALES & ADMIN

| Vai trò | Đường dẫn truy cập | Email đăng nhập | Mật khẩu |
| :--- | :--- | :--- | :--- |
| **Quản lý bán hàng (Manager)** | `http://localhost:3000/manager` | `manager@vietcoldchain.vn` | `manager123` |
| **Nhân viên Sales (Sales Export)** | `http://localhost:3000/manager` | `sale@vietcoldchain.vn` | `sale123` |
| **Quản trị viên (Admin Portal)** | `http://localhost:3000/admin` | `admin@vietcoldchain.vn` | `admin123` |

---

## 4. HƯỚNG DẪN KHỞI CHẠY HỆ THỐNG

### Chế độ phát triển (Development):
```bash
npm run dev
# Mở trình duyệt tại: http://localhost:3000
```

### Chế độ sản xuất (Production Build & Start):
```bash
npm run build
npm start -- -p 3000
# Mở trình duyệt tại: http://localhost:3000
```

### Thông tin đăng nhập Quản trị viên (Admin Portal):
- **URL:** `http://localhost:3000/admin`
- **Email:** `admin@vietcoldchain.vn`
- **Mật khẩu:** `admin123`

---

## 5. BẢNG DANH MỤC TÀI NGUYÊN ẢNH (ASSET MANIFEST)

Toàn bộ 26 file ảnh chuẩn định dạng `.webp` và `.ico` được bố trí chính xác tại `public/assets/images/`:
- `branding/logo_vcc_header.webp`: Logo VCC trên nền sáng
- `branding/logo_vcc_footer.webp`: Logo VCC trên nền tối
- `branding/favicon.ico`: Icon trình duyệt
- `hero/hero_home_desktop.webp`: Banner chính Desktop (1920x800)
- `hero/hero_home_mobile.webp`: Banner chính Mobile (768x1024)
- `hero/hero_about_banner.webp`: Banner trang Về chúng tôi
- `hero/hero_catalog_banner.webp`: Banner trang Danh mục sản phẩm
- `products/product_mango_pic1.webp`, `pic2`, `pack`: Xoài sấy thăng hoa
- `products/product_durian_pic1.webp`, `pic2`, `pack`: Sầu riêng sấy thăng hoa
- `products/product_dragonfruit_pic1.webp`, `pic2`: Thanh long đỏ sấy thăng hoa
- `products/product_yogurt_cube_pic1.webp`, `pic2`: Sữa chua sấy thăng hoa
- `products/product_banana_pic1.webp`: Chuối sấy thăng hoa
- `facilities/facility_cold_storage_01.webp`, `02`: Kho lạnh công nghiệp VCC
- `facilities/facility_cleanroom_01.webp`: Phòng sạch chế biến
- `facilities/facility_loading_dock_01.webp`: Cửa xuất nhập container lạnh
- `certifications/cert_fda.webp`, `cert_haccp.webp`, `cert_iso_22000.webp`, `cert_halal.webp`: Chứng chỉ quốc tế
