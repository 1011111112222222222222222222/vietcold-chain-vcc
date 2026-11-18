# NỀN TẢNG THƯƠNG MẠI B2B & HẠ TẦNG CHUỖI LẠNH VIETCOLD CHAIN (VCC)

Hệ thống website thương mại điện tử B2B (Inquiry & Request for Quote) và Gian hàng bán lẻ xuất khẩu nông sản cấp đông IQF, sản phẩm sấy thăng hoa chân không và hạ tầng kho lạnh công nghiệp của **Vietcold Chain (VCC)**.

- **Hotline VCC:** `0963543039` (Hotline gọi & WhatsApp/WeChat: `0963.543.039`)
- **Địa chỉ nhà máy & kho lạnh:** Lô K1-K2-K3, Đường số 10, Cụm Công nghiệp Hải Sơn Đức Hòa Đông, Xã Mỹ Hạnh, Tỉnh Tây Ninh, Việt Nam.
- **Kênh chính thức (Official Channels):**
  - **Facebook:** [https://www.facebook.com/vietcoldchain.vn](https://www.facebook.com/vietcoldchain.vn)
  - **TikTok:** [https://www.tiktok.com/@vietcoldchain](https://www.tiktok.com/@vietcoldchain)
- **Tiêu chuẩn chứng nhận:** FDA (Hoa Kỳ) • HACCP • CTGCC / GACC (Trung Quốc) • ISO 22000:2018 • HALAL.

---

## 1. BẢNG DANH MỤC URL CÁC TRANG TRÊN HỆ THỐNG

### 1.1. Các Trang Công Khai (Public Pages)

| Tên Trang | URL Localhost | Đường dẫn Route | Mô tả chức năng & Bố cục |
| :--- | :--- | :--- | :--- |
| **Trang chủ (Homepage)** | [http://localhost:3000/](http://localhost:3000/) | `/` | Bố cục chuẩn 100% theo bản vẽ phác thảo: Banner toàn cảnh nhà máy, Carousel Nông sản cấp đông IQF, Carousel Sản phẩm sấy thăng hoa, Giới thiệu About Us 2 cột, Dải chứng nhận quốc tế (FDA, HACCP, CTGCC, ISO), Cụm nút liên hệ nổi mép phải (Facebook, WhatsApp, WeChat, Hotline). |
| **Danh mục Sản phẩm (Shop & Catalog)** | [http://localhost:3000/products](http://localhost:3000/products) | `/products` | Trưng bày toàn bộ danh mục nông sản cấp đông IQF, sấy thăng hoa và dịch vụ kho lạnh. Bộ lọc phân loại danh mục, tìm kiếm, nút điền form **"Đặt số lượng lớn (B2B Bulk)"** và mua lẻ online. |
| **Về chúng tôi (About Us)** | [http://localhost:3000/about](http://localhost:3000/about) | `/about` | Hồ sơ năng lực doanh nghiệp, hệ thống sơ chế phòng sạch Class 100.000, dây chuyền cấp đông IQF và kho lạnh công nghiệp 15.000m² tại Tây Ninh kết nối cảng quốc tế Cát Lái & Hiệp Phước. |
| **Liên hệ & Giao thương (Contact)** | [http://localhost:3000/contact](http://localhost:3000/contact) | `/contact` | Thông tin liên hệ trực tiếp, hotline `0963543039`, địa chỉ nhà máy tại Tây Ninh, form tiếp nhận thông tin đối tác xuất khẩu. |
| **Yêu cầu Báo giá B2B (RFQ Checkout)** | [http://localhost:3000/rfq](http://localhost:3000/rfq) | `/rfq` | Trang tạo đơn báo giá B2B: kiểm tra giỏ hàng, chọn quy cách bao bì (Bulk / OEM / Sample), nhập thông tin doanh nghiệp, cảng đến, incoterms, hệ thống bảo mật 7 lớp chống spam. |
| **Hạ tầng Kho Lạnh Công Nghiệp** | [http://localhost:3000/infrastructure](http://localhost:3000/infrastructure) | `/infrastructure` | Chi tiết kỹ thuật kho lạnh công nghiệp 15.000m² (-25°C đến +15°C), 12 cửa dock container đệm khí 24/7, hệ thống quản lý WMS hiện đại. |
| **Cổng Đối Tác Doanh Nghiệp (Member)** | [http://localhost:3000/account](http://localhost:3000/account) | `/account` | Đăng ký, đăng nhập đối tác B2B, quản lý hồ sơ pháp nhân doanh nghiệp, theo dõi tiến độ xử lý đơn RFQ. |
| **Gian Hàng Bán Lẻ (Shop)** | [http://localhost:3000/shop](http://localhost:3000/shop) | `/shop` | Tự động chuyển hướng (Redirect 307) về `/products`. |

---

### 1.2. Trang Chi Tiết Sản Phẩm (Product Detail Pages - PDP)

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
| **Sữa Chua Sấy Thăng Hoa Viên Lập Phương** | Sấy thăng hoa | [http://localhost:3000/products/yogurt-cube-fd](http://localhost:3000/products/yogurt-cube-fd) (Hỗ trợ cả alias `/products/yogurt-fd`) |
| **Dịch Vụ Kho Lạnh & Chuỗi Cung Ứng Lạnh** | Hạ tầng kho lạnh | [http://localhost:3000/products/cold-storage-facility](http://localhost:3000/products/cold-storage-facility) |

---

### 1.3. Cổng Quản Trị Hệ Thống & Điều Hành Bán Hàng

> 🔐 Tài khoản Super Admin / Sale **không công khai**. Cách lấy, cấp, cấp lại và khôi phục khi mất mật khẩu: xem **[README_ACCOUNTS.md](README_ACCOUNTS.md)**.

| Phân Hệ | URL Localhost | Tài Khoản Đăng Nhập | Mật Khẩu | Chức Năng Chính |
| :--- | :--- | :--- | :--- | :--- |
| **Super Admin CMS Portal** | [http://localhost:3000/admin](http://localhost:3000/admin) | (Cấp qua `npm run admin:create`, lưu mã hoá trong DB) | (Không công khai) | **Quản trị toàn quyền:** Chỉnh sửa trực tiếp toàn bộ văn bản website (CMS Content: tiêu đề banner, thông số kho, câu chuyện thương hiệu), Thêm/Sửa/Xóa sản phẩm song ngữ VI/EN, Quản lý đơn hàng RFQ & Đơn lẻ. |
| **Cổng Điều Hành Bán Hàng (Sales Manager)** | [http://localhost:3000/manager](http://localhost:3000/manager) | (Tạo bằng `npm run admin:create`, role MANAGER) | (Không công khai) | Theo dõi đơn đặt sỉ B2B & đơn online, lọc theo trạng thái, gọi điện/Zalo nhanh cho khách, cập nhật tiến độ xử lý đơn và xuất dữ liệu Excel/CSV. |
| **Tài Khoản Nhân Viên Sales Export** | [http://localhost:3000/manager](http://localhost:3000/manager) | (Tạo bằng `npm run admin:create`, role SALE) | (Không công khai) | Tiếp nhận và chăm sóc khách hàng RFQ, cập nhật ghi chú báo giá FOB/CIF. |

---

### 1.4. Danh Sách Backend API Route Handlers

| Endpoint API | Method | Mục Đích Sử Dụng |
| :--- | :--- | :--- |
| `/api/rfq` | `POST` | Tiếp nhận đơn yêu cầu báo giá B2B RFQ, kiểm tra bẫy bot Honeypot, lưu vào hàng đợi ưu tiên. |
| `/api/shop/orders` | `POST` | Tiếp nhận đơn đặt hàng bán lẻ trực tuyến (COD, VietQR, ShopeePay), tính toán phí ship và chiết khấu. |
| `/api/admin/content` | `GET`, `POST` | Đọc và lưu trữ toàn bộ nội dung văn bản CMS của website cho Super Admin. |
| `/api/admin/products` | `GET`, `POST`, `PUT`, `DELETE` | API CRUD sản phẩm độc lập cho Super Admin. |
| `/api/admin/orders` | `GET`, `PATCH` | Quản lý danh sách đơn hàng và cập nhật tiến trình trạng thái. |
| `/api/admin/stats` | `GET` | Thống kê số lượng đơn, sản lượng xuất khẩu, tỷ lệ chuyển đổi. |
| `/api/products` | `GET` | Cung cấp danh mục sản phẩm chuẩn hóa cho Frontend. |
| `/api/products/[id]` | `GET` | Lấy chi tiết thông số kỹ thuật thương mại của từng sản phẩm. |
| `/api/auth/login` | `POST` | Đăng nhập tài khoản quản trị/nhân viên, cấp JWT Token an toàn HttpOnly. |
| `/api/auth/logout` | `POST` | Đăng xuất tài khoản và xóa phiên làm việc an toàn. |

---

## 2. HƯỚNG DẪN KHỞI CHẠY & KIỂM THỬ HỆ THỐNG

### Khởi chạy môi trường phát triển (Development):
```bash
npm run dev
# Mở trình duyệt xem website tại: http://localhost:3000
```

### Build & Chạy môi trường sản xuất (Production):
```bash
npm run build
npm start
# Mở trình duyệt xem website tại: http://localhost:3000
```

### Chạy Bộ Kiểm Thử Tự Động (Automated Test Suites):
```bash
# Chạy bộ 27 test cases chuyên sâu về Đặt hàng & Báo giá RFQ:
npm run test:orders

# Chạy audit chất lượng hệ thống toàn diện:
npm run test:audit
```

---

## 3. TECH STACK & KIẾN TRÚC HỆ THỐNG

- **Frontend & Fullstack Framework:** Next.js 14 (App Router) + React 18 + TypeScript.
- **State Management:** Zustand 5.0 (Client Persist & Optimistic Updates).
- **Styling & UI:** Tailwind CSS 3.4 + PostCSS + Lucide Icons + Giao diện chống tràn khung (Zero Horizontal Overflow).
- **Backend API & ORM:** Route Handlers + PostgreSQL + Prisma ORM 5.22.
- **Security & Validation:** Zod Schema Validation, Honeypot Bot Detection, Debounce nút bấm, JWT Token Authentication.
- **Tiêu chuẩn kiểm thử:** Playwright E2E + Custom Automation Runner (TypeScript).
