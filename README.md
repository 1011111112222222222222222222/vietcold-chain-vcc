# NỀN TẢNG THƯƠNG MẠI B2B & HẠ TẦNG CHUỖI LẠNH VIETCOLD CHAIN (VCC)

Hệ thống website thương mại điện tử B2B (Inquiry & Request for Quote) và Gian hàng bán lẻ xuất khẩu nông sản cấp đông IQF, sản phẩm sấy thăng hoa chân không và hạ tầng kho lạnh công nghiệp của **Vietcold Chain (VCC)**.

- **Hotline VCC:** `0963543039` (Hotline gọi & WhatsApp/WeChat: `0963.543.039`)
- **Địa chỉ nhà máy & kho lạnh:** Lô K1-K2-K3, Đường số 10, Cụm Công nghiệp Hải Sơn Đức Hòa Đông, Xã Mỹ Hạnh, Tỉnh Tây Ninh, Việt Nam.
- **Kênh chính thức (Official Channels):**
  - **Facebook:** [https://www.facebook.com/vietcoldchain.vn](https://www.facebook.com/vietcoldchain.vn)
  - **TikTok:** [https://www.tiktok.com/@vietcoldchain](https://www.tiktok.com/@vietcoldchain)
- **Tiêu chuẩn chứng nhận:** FDA (Hoa Kỳ) • HACCP • CTGCC / GACC (Trung Quốc) • ISO 22000:2018 • HALAL.

---

## 1. HƯỚNG DẪN CÀI ĐẶT & KHỞI CHẠY HỆ THỐNG (QUAN TRỌNG)

Dành cho thành viên mới hoặc đồng nghiệp clone source code về máy chạy lần đầu:

### Bước 1: Yêu Cầu Môi Trường (Prerequisites)
- **Node.js:** Phiên bản `>= 18.x` (khuyến nghị 20.x hoặc mới hơn).
- **PostgreSQL:** Đã cài đặt và đang chạy dịch vụ PostgreSQL (v14, v15, v16, v17 hoặc v18).

---

### Bước 2: Cài Đặt Thư Viện (Dependencies)
Mở Terminal/PowerShell tại thư mục dự án:
```bash
npm install
```

---

### Bước 3: Cấu Hình File Môi Trường (`.env`)
Tạo file `.env` bằng cách copy từ file mẫu `.env.example`:
- **Trên Windows PowerShell:**
  ```powershell
  Copy-Item .env.example .env
  ```
- **Trên macOS / Linux:**
  ```bash
  cp .env.example .env
  ```

Kiểm tra và cập nhật `DATABASE_URL` trong file `.env` cho đúng với mật khẩu PostgreSQL trên máy của bạn:
```env
DATABASE_URL="postgresql://postgres:MatKhauCuaBan@localhost:5432/vcc_db?schema=public"
JWT_SECRET="vcc_super_secret_jwt_key_vietcoldchain_2026_secured"
ADMIN_PEPPER="c1f8a8459468e7d23a1059f8125439cb58e45a2789104bce3609825b41295e81"
ADMIN_ENC_KEY="94e1d32a819b7f54c20815e967a32b9042b58ef12c30985a12764bfe2309a456"
NODE_ENV="development"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

---

### Bước 4: Khởi Tạo & Nạp Dữ Liệu PostgreSQL
Bạn có thể chọn **1 trong 2 cách** sau:

#### Cách 4A: Import trực tiếp từ file Backup SQL có sẵn (Khuyên dùng - Nhanh nhất)
File backup chuẩn [vcc_db_backup.sql](vcc_db_backup.sql) đã có sẵn toàn bộ dữ liệu 20 sản phẩm, cài đặt CMS và tài khoản quản trị.

1. Tạo database `vcc_db` trên PostgreSQL (nếu chưa có):
   ```bash
   createdb -U postgres vcc_db
   ```
   *(Hoặc mở pgAdmin tạo database tên `vcc_db`)*

2. Chạy lệnh import:
   ```bash
   npm run db:restore
   ```
   *(Hoặc chạy lệnh: `psql -U postgres -d vcc_db -f vcc_db_backup.sql`)*

---

#### Cách 4B: Dùng Prisma tự động khởi tạo & seed dữ liệu mới
Nếu muốn khởi tạo sạch hoàn toàn:
```bash
# 1. Đẩy schema tạo bảng vào PostgreSQL
npm run db:push

# 2. Nạp dữ liệu 20 sản phẩm B2B/B2C và cài đặt CMS
npm run db:seed
```

---

### Bước 5: Khởi Chạy Server Website
```bash
npm run dev
```
Truy cập website trên trình duyệt tại: **[http://localhost:3000](http://localhost:3000)**

---

### Bước 6: Đăng Nhập Trang Quản Trị (Admin & Manager)
- **Cổng Admin:** [http://localhost:3000/admin](http://localhost:3000/admin) (Toàn quyền chỉnh sửa CMS, thêm/sửa sản phẩm, cấu hình).
- **Cổng Manager/Sales:** [http://localhost:3000/manager](http://localhost:3000/manager) (Quản lý đơn RFQ & đơn bán lẻ).
- Chi tiết tài khoản mặc định và hướng dẫn cấp tài khoản mới: xem tại file **[README_ACCOUNTS.md](README_ACCOUNTS.md)**.

---

### Các Lệnh Tiện Ích Thường Dùng (Cheatsheet)
| Lệnh | Ý nghĩa |
| :--- | :--- |
| `npm run dev` | Khởi chạy server development tại `localhost:3000`. |
| `npm run build` | Build ứng dụng cho môi trường production. |
| `npm start` | Chạy ứng dụng sau khi đã build. |
| `npm run db:studio` | Mở giao diện Web GUI xem & sửa trực tiếp database tại `http://localhost:5555`. |
| `npm run db:dump` | Xuất toàn bộ database hiện tại ra file `vcc_db_backup.sql`. |
| `npm run db:restore` | Nạp dữ liệu từ file `vcc_db_backup.sql` vào database. |
| `npm run admin:create` | Script cấp mới hoặc đổi mật khẩu tài khoản quản trị. |
| `npm run test:orders` | Chạy bộ 53 automated test cases kiểm thử đơn hàng & bảo mật. |

---

## 2. BẢNG DANH MỤC URL CÁC TRANG TRÊN HỆ THỐNG

### 2.1. Các Trang Công Khai (Public Pages)

| Tên Trang | URL Localhost | Đường dẫn Route | Mô tả chức năng & Bố cục |
| :--- | :--- | :--- | :--- |
| **Trang chủ (Homepage)** | [http://localhost:3000/](http://localhost:3000/) | `/` | Bố cục chuẩn theo thiết kế: Banner toàn cảnh nhà máy, Carousel Nông sản cấp đông IQF, Carousel Sản phẩm sấy thăng hoa, Giới thiệu About Us 2 cột, Dải chứng nhận quốc tế (FDA, HACCP, CTGCC, ISO), Cụm nút liên hệ nổi mép phải (Facebook, WhatsApp, WeChat, Hotline). |
| **Danh mục Sản phẩm (Shop & Catalog)** | [http://localhost:3000/products](http://localhost:3000/products) | `/products` | Trưng bày toàn bộ danh mục nông sản cấp đông IQF, sấy thăng hoa và dịch vụ kho lạnh. Bộ lọc phân loại danh mục, tìm kiếm, nút điền form **"Đặt số lượng lớn (B2B Bulk)"** và mua lẻ online. |
| **Về chúng tôi (About Us)** | [http://localhost:3000/about](http://localhost:3000/about) | `/about` | Hồ sơ năng lực doanh nghiệp, hệ thống sơ chế phòng sạch Class 100.000, dây chuyền cấp đông IQF và kho lạnh công nghiệp 15.000m² tại Tây Ninh kết nối cảng quốc tế Cát Lái & Hiệp Phước. |
| **Liên hệ & Giao thương (Contact)** | [http://localhost:3000/contact](http://localhost:3000/contact) | `/contact` | Thông tin liên hệ trực tiếp, hotline `0963543039`, địa chỉ nhà máy tại Tây Ninh, form tiếp nhận thông tin đối tác xuất khẩu. |
| **Yêu cầu Báo giá B2B (RFQ Checkout)** | [http://localhost:3000/rfq](http://localhost:3000/rfq) | `/rfq` | Trang tạo đơn báo giá B2B: kiểm tra giỏ hàng, chọn quy cách bao bì (Bulk / OEM / Sample), nhập thông tin doanh nghiệp, cảng đến, incoterms, hệ thống bảo mật 7 lớp chống spam. |
| **Hạ tầng Kho Lạnh Công Nghiệp** | [http://localhost:3000/infrastructure](http://localhost:3000/infrastructure) | `/infrastructure` | Chi tiết kỹ thuật kho lạnh công nghiệp 15.000m² (-25°C đến +15°C), 12 cửa dock container đệm khí 24/7, hệ thống quản lý WMS hiện đại. |
| **Cổng Đối Tác Doanh Nghiệp (Member)** | [http://localhost:3000/account](http://localhost:3000/account) | `/account` | Đăng ký, đăng nhập đối tác B2B, quản lý hồ sơ pháp nhân doanh nghiệp, theo dõi tiến độ xử lý đơn RFQ. |
| **Gian Hàng Bán Lẻ (Shop)** | [http://localhost:3000/shop](http://localhost:3000/shop) | `/shop` | Tự động chuyển hướng (Redirect 307) về `/products`. |

---

### 2.2. Trang Chi Tiết Sản Phẩm (Product Detail Pages - PDP)

| Tên Sản Phẩm | Phân Loại | URL Truy Cập Trực Tiếp |
| :--- | :--- | :--- |
| **Sầu Riêng Ri6 Cấp Đông IQF Nguyên Múi** | Nông sản cấp đông | [http://localhost:3000/products/frozen-durian](http://localhost:3000/products/frozen-durian) |
| **Xoài Cát Chu Cấp Đông Cắt Má / Hạt Lựu** | Nông sản cấp đông | [http://localhost:3000/products/frozen-mango](http://localhost:3000/products/frozen-mango) |
| **Thanh Long Đỏ Cấp Đông Cắt Khối IQF** | Nông sản cấp đông | [http://localhost:3000/products/frozen-dragonfruit](http://localhost:3000/products/frozen-dragonfruit) |
| **Chanh Dây Cấp Đông (Có Hạt & Không Hạt)** | Nông sản cấp đông | [http://localhost:3000/products/frozen-passion-fruit](http://localhost:3000/products/frozen-passion-fruit) |
| **Sầu Riêng Sấy Thăng Hoa Nguyên Múi** | Sấy thăng hoa | [http://localhost:3000/products/durian-fd](http://localhost:3000/products/durian-fd) |
| **Xoài Cát Chu Sấy Thăng Hoa Giòn** | Sấy thăng hoa | [http://localhost:3000/products/mango-fd](http://localhost:3000/products/mango-fd) |
| **Thanh Long Đỏ Sấy Thăng Hoa Giòn** | Sấy thăng hoa | [http://localhost:3000/products/dragonfruit-fd](http://localhost:3000/products/dragonfruit-fd) |
| **Chuối Nam Mỹ Sấy Thăng Hoa** | Sấy thăng hoa | [http://localhost:3000/products/banana-fd](http://localhost:3000/products/banana-fd) |
| **Sữa Chua Sấy Thăng Hoa Viên Lập Phương** | Sấy thăng hoa | [http://localhost:3000/products/yogurt-cube-fd](http://localhost:3000/products/yogurt-cube-fd) |
| **Dịch Vụ Kho Lạnh & Chuỗi Cung Ứng Lạnh** | Hạ tầng kho lạnh | [http://localhost:3000/products/cold-storage-facility](http://localhost:3000/products/cold-storage-facility) |

---

### 2.3. Cổng Quản Trị Hệ Thống & Điều Hành Bán Hàng

> 🔐 Tài khoản Super Admin / Sale: xem chi tiết tại **[README_ACCOUNTS.md](README_ACCOUNTS.md)**.

| Phân Hệ | URL Localhost | Quyền (Role) | Chức Năng Chính |
| :--- | :--- | :--- | :--- |
| **Super Admin CMS Portal** | [http://localhost:3000/admin](http://localhost:3000/admin) | `ADMIN` | **Quản trị toàn quyền:** Chỉnh sửa trực tiếp toàn bộ văn bản website (CMS Content: tiêu đề banner, thông số kho, câu chuyện thương hiệu), Thêm/Sửa/Xóa sản phẩm song ngữ VI/EN, Quản lý đơn hàng RFQ & Đơn lẻ. |
| **Cổng Điều Hành Bán Hàng (Sales Manager)** | [http://localhost:3000/manager](http://localhost:3000/manager) | `MANAGER` | Theo dõi đơn đặt sỉ B2B & đơn online, lọc theo trạng thái, gọi điện/Zalo nhanh cho khách, cập nhật tiến độ xử lý đơn và xuất dữ liệu Excel/CSV. |
| **Tài Khoản Nhân Viên Sales Export** | [http://localhost:3000/manager](http://localhost:3000/manager) | `SALE` | Tiếp nhận và chăm sóc khách hàng RFQ, cập nhật ghi chú báo giá FOB/CIF. |

---

### 2.4. Danh Sách Backend API Route Handlers

| Endpoint API | Method | Mục Đích Sử Dụng |
| :--- | :--- | :--- |
| `/api/rfq` | `POST` | Tiếp nhận đơn yêu cầu báo giá B2B RFQ, kiểm tra bẫy bot Honeypot, lưu vào hàng đợi ưu tiên. |
| `/api/shop/orders` | `POST` | Tiếp nhận đơn đặt hàng bán lẻ trực tuyến (COD, VietQR, ShopeePay), tính toán phí ship và chiết khấu. |
| `/api/content` | `GET` | Cung cấp toàn bộ dữ liệu chữ CMS động từ PostgreSQL cho Frontend. |
| `/api/admin/content` | `GET`, `PUT` | Đọc và lưu trữ toàn bộ nội dung văn bản CMS của website cho Super Admin vào PostgreSQL. |
| `/api/admin/products` | `GET`, `POST`, `PUT`, `DELETE` | API CRUD sản phẩm độc lập cho Super Admin lưu vào PostgreSQL. |
| `/api/admin/orders` | `GET`, `PATCH` | Quản lý danh sách đơn hàng và cập nhật tiến trình trạng thái. |
| `/api/admin/stats` | `GET` | Thống kê số lượng đơn, sản lượng xuất khẩu, tỷ lệ chuyển đổi. |
| `/api/products` | `GET` | Cung cấp danh mục sản phẩm chuẩn hóa cho Frontend từ PostgreSQL. |
| `/api/products/[id]` | `GET` | Lấy chi tiết thông số kỹ thuật thương mại của từng sản phẩm. |
| `/api/auth/login` | `POST` | Đăng nhập tài khoản quản trị/nhân viên, xác thực 2 lớp bảo mật và cấp JWT Token HttpOnly. |
| `/api/auth/logout` | `POST` | Đăng xuất tài khoản và xóa phiên làm việc an toàn. |

---

## 3. TECH STACK & KIẾN TRÚC HỆ THỐNG

- **Frontend & Fullstack Framework:** Next.js 14 (App Router) + React 18 + TypeScript.
- **Database & ORM:** PostgreSQL + Prisma ORM 5.22.
- **State Management:** Zustand 5.0 (Client Persist & Optimistic Updates).
- **Styling & UI:** Tailwind CSS 3.4 + PostCSS + Lucide Icons + Responsive Zero Horizontal Overflow.
- **Security Pipeline:** 2-layer Admin Password Hashing (HMAC Pepper + bcrypt cost 12), AES-256-GCM Sensitive Encryption, HMAC Blind Index, Zod Schema Validation, Honeypot Bot Detection, Rate Limiting & RAM Cache.
- **Tiêu chuẩn kiểm thử:** Playwright E2E + Custom Automation Runner (TypeScript).
