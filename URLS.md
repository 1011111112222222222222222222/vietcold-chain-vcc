# Danh Sách Toàn Bộ Đường Dẫn (URL) - Website Vietcold Chain (VCC)

Tài liệu này tổng hợp toàn bộ các đường dẫn trang giao diện khách hàng, trang chi tiết từng sản phẩm, trang quản trị SuperAdmin/Nhân viên, các cổng API Backend và liên kết truyền thông chính thức của hệ thống **Vietcold Chain (VCC)**.

> **Ghi chú môi trường:**
> - **Môi trường phát triển (Localhost):** `http://localhost:3000`
> - **Môi trường Production (Tên miền chính thức):** `https://vietcoldchain.vn`

---

## 1. Các Trang Giao Diện Chính (Client Public Pages)

| STT | Tên Trang | Đường Dẫn Tương Đối | URL Localhost Đầy Đủ | Chức Năng Chính |
| :--- | :--- | :--- | :--- | :--- |
| 1 | **Trang Chủ (Home)** | `/` | `http://localhost:3000/` | Banner nhà máy, mục `Frozen Product`, mục `Freeze - Dried Product`, Giới thiệu và Chứng nhận quốc tế. |
| 2 | **Danh Mục Sản Phẩm ( tất cả )** | `/products` | `http://localhost:3000/products` | Hiển thị toàn bộ sản phẩm bán lẻ & kho lạnh, tìm kiếm, chọn quy cách gói và thêm vào giỏ hàng. |
| 3 | **Danh Mục: Nông Sản Cấp Đông IQF** | `/products?category=frozen` | `http://localhost:3000/products?category=frozen` | Lọc riêng các sản phẩm trái cây cấp đông sâu IQF (-18°C). |
| 4 | **Danh Mục: Sản Phẩm Sấy Thăng Hoa** | `/products?category=freeze_dried` | `http://localhost:3000/products?category=freeze_dried` | Lọc riêng các sản phẩm sấy thăng hoa chân không (-40°C). |
| 5 | **Danh Mục: Kho Lạnh Công Nghiệp** | `/products?category=cold_chain` | `http://localhost:3000/products?category=cold_chain` | Thông tin dịch vụ lưu trữ kho lạnh công nghiệp. |
| 6 | **Giới Thiệu (About Us)** | `/about` | `http://localhost:3000/about` | Hồ sơ năng lực nhà máy, câu chuyện thương hiệu và công nghệ chế biến. |
| 7 | **Hạ Tầng Kho Lạnh 15.000m²** | `/infrastructure` | `http://localhost:3000/infrastructure` | Thông số kỹ thuật kho lạnh (-25°C đến +15°C), phòng sạch Class 100.000 và cửa xuất nhập container. |
| 8 | **Liên Hệ & Hợp Tác Sỉ / Đại Lý** | `/contact` | `http://localhost:3000/contact` | Thông tin liên hệ nhà máy, bản đồ và biểu mẫu gửi yêu cầu báo giá sỉ / đại lý / OEM. |
| 9 | **Trang Gửi Yêu Cầu Báo Giá B2B** | `/rfq` | `http://localhost:3000/rfq` | Trang xác nhận danh sách mặt hàng báo giá số lượng lớn (B2B RFQ). |
| 10 | **Cửa Hàng Trực Tuyến (Shop)** | `/shop` | `http://localhost:3000/shop` | Kênh đặt hàng bán lẻ trực tuyến. |

---

## 2. Trang Chi Tiết Từng Sản Phẩm (Chuẩn Shopee Mall)

Mỗi sản phẩm đều hỗ trợ truy cập bằng cả **Đường dẫn chuẩn SEO tiếng Việt (`slug`)** lẫn **Mã định danh (`id`)**.
Khi **SuperAdmin thêm sản phẩm mới** trong `/admin`, hệ thống sẽ **tự động sinh URL `/products/[ten-san-pham-khong-dau]`** mà không cần lập trình viên can thiệp.

### 2.1. Nhóm Nông Sản Cấp Đông Sâu IQF (`Frozen Product`)

| STT | Tên Sản Phẩm | URL Chuẩn SEO (Slug) | URL Theo Mã ID |
| :--- | :--- | :--- | :--- |
| 1 | **Sầu Riêng Ri6 Cấp Đông IQF Nguyên Múi** | `http://localhost:3000/products/sau-rieng-cap-dong-iqf` | `http://localhost:3000/products/frozen-durian` |
| 2 | **Xoài Cát Chu Cấp Đông Cắt Má / Hạt Lựu** | `http://localhost:3000/products/xoai-cat-chu-cap-dong-iqf` | `http://localhost:3000/products/frozen-mango` |
| 3 | **Thanh Long Đỏ Cấp Đông Cắt Khối IQF** | `http://localhost:3000/products/thanh-long-do-cap-dong-iqf` | `http://localhost:3000/products/frozen-dragonfruit` |
| 4 | **Chanh Dây Cấp Đông (Có Hạt & Không Hạt)** | `http://localhost:3000/products/chanh-day-cap-dong-iqf` | `http://localhost:3000/products/frozen-passion-fruit` |

### 2.2. Nhóm Sản Phẩm Sấy Thăng Hoa (`Freeze - Dried Product`)

| STT | Tên Sản Phẩm | URL Chuẩn SEO (Slug) | URL Theo Mã ID |
| :--- | :--- | :--- | :--- |
| 5 | **Sầu Riêng Sấy Thăng Hoa Nguyên Múi** | `http://localhost:3000/products/sau-rieng-say-thang-hoa` | `http://localhost:3000/products/durian-fd` |
| 6 | **Xoài Cát Chu Sấy Thăng Hoa Lát Giòn** | `http://localhost:3000/products/xoai-cat-chu-say-thang-hoa` | `http://localhost:3000/products/mango-fd` |
| 7 | **Thanh Long Ruột Đỏ Sấy Thăng Hoa** | `http://localhost:3000/products/thanh-long-do-say-thang-hoa` | `http://localhost:3000/products/dragonfruit-fd` |
| 8 | **Sữa Chua Sấy Thăng Hoa Viên Giòn Probiotics** | `http://localhost:3000/products/sua-chua-say-thang-hoa-vien` | `http://localhost:3000/products/yogurt-cube-fd` *(hoặc `/products/yogurt-fd`)* |
| 9 | **Chuối Laba / Cavendish Sấy Thăng Hoa** | `http://localhost:3000/products/chuoi-say-thang-hoa-lat-gion` | `http://localhost:3000/products/banana-fd` |

### 2.3. Nhóm Hạ Tầng Dịch Vụ Kho Lạnh (`Cold Chain`)

| STT | Tên Dịch Vụ | URL Chuẩn SEO (Slug) | URL Theo Mã ID |
| :--- | :--- | :--- | :--- |
| 10 | **Dịch Vụ Kho Lạnh & Chuỗi Cung Ứng Lạnh** | `http://localhost:3000/products/dich-vu-kho-lanh-cong-nghiep` | `http://localhost:3000/products/cold-storage-facility` |

---

## 3. Các Trang Quản Trị & Nội Bộ (SuperAdmin / Manager / Sale)

| STT | Tên Trang Quản Trị | Đường Dẫn | URL Localhost Đầy Đủ | Phân Quyền & Chức Năng |
| :--- | :--- | :--- | :--- | :--- |
| 1 | **Cổng Quản Trị Tối Cao (SuperAdmin Portal)** | `/admin` | `http://localhost:3000/admin` | Dành riêng cho **SuperAdmin (`ADMIN`)**:<br>- Chỉnh sửa 100% nội dung website, ảnh banner, link MXH, phí vận chuyển.<br>- Thêm / Sửa / Xóa sản phẩm, cài nhiều quy cách gói và giá giảm.<br>- Quản lý đơn hàng bán lẻ & báo giá sỉ (xuất CSV).<br>- Cấp tài khoản và đặt lại mật khẩu cho nhân viên (`SALE` / `MANAGER`). |
| 2 | **Bảng Điều Khiển Quản Lý & Kinh Doanh** | `/manager` | `http://localhost:3000/manager` | Dành cho **Manager (`MANAGER`)** & **Sale (`SALE`)**: Theo dõi đơn hàng, lọc trạng thái và cập nhật ghi chú chăm sóc khách hàng. |
| 3 | **Trang Đăng Nhập Hệ Thống** | `/account` | `http://localhost:3000/account` | Cổng đăng nhập bảo mật (HttpOnly Cookie + Mã hóa 2 lớp). Tự động điều hướng về `/admin` hoặc `/manager` theo quyền. |

---

## 4. Danh Sách Các Cổng API Backend (API Endpoints)

| Phương Thức | Đường Dẫn API | Phân Quyền | Mô Tả Chức Năng |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/login` | Công khai (Rate Limit 5 lần/15p) | Xác thực tài khoản từ bảng `admin_accounts` mã hóa 2 lớp và cấp `HttpOnly` cookie. |
| `POST` | `/api/auth/logout` | Đã đăng nhập | Xóa phiên đăng nhập (`HttpOnly` cookie). |
| `GET` | `/api/auth/me` | Đã đăng nhập | Kiểm tra phiên đăng nhập hiện tại và trả về thông tin quyền (`ADMIN` / `MANAGER` / `SALE`). |
| `GET` | `/api/admin/content` | Công khai (Có RAM Cache) | Lấy cấu hình nội dung CMS toàn trang web ([site-content.json](file:///Users/phanbach/Desktop/TheBaoUser/PhanBachWork/website/VCC/src/data/site-content.json)). |
| `POST` | `/api/admin/content` | Chỉ `SuperAdmin` | Lưu cập nhật toàn bộ nội dung website, link MXH, phí vận chuyển và xóa cache tức thì. |
| `GET` | `/api/admin/products` | Công khai (Có RAM Cache) | Lấy danh sách toàn bộ sản phẩm ([site-products.json](file:///Users/phanbach/Desktop/TheBaoUser/PhanBachWork/website/VCC/src/data/site-products.json)). |
| `POST` | `/api/admin/products` | Chỉ `SuperAdmin` | Thêm mới hoặc cập nhật thông tin sản phẩm, hình ảnh, quy cách đóng gói và giá bán. |
| `DELETE` | `/api/admin/products?id=...` | Chỉ `SuperAdmin` | Xóa sản phẩm khỏi danh mục website. |
| `GET` | `/api/admin/staff` | Chỉ `SuperAdmin` | Lấy danh sách tài khoản nhân viên (`admin_accounts`) đã giải mã an toàn. |
| `POST` | `/api/admin/staff` | Chỉ `SuperAdmin` | Tạo tài khoản nhân viên mới (`SALE` / `MANAGER`) với mã hóa 2 lớp. |
| `PATCH` | `/api/admin/staff` | Chỉ `SuperAdmin` | Cấp lại mật khẩu, đổi quyền hoặc khóa/mở khóa tài khoản nhân viên. |
| `DELETE` | `/api/admin/staff?id=...` | Chỉ `SuperAdmin` | Xóa tài khoản nhân viên. |
| `GET` | `/api/admin/orders` | `ADMIN` / `MANAGER` / `SALE` | Lấy danh sách toàn bộ đơn hàng và yêu cầu báo giá từ PostgreSQL. |
| `PATCH` | `/api/admin/orders/[id]` | `ADMIN` / `MANAGER` / `SALE` | Cập nhật trạng thái đơn hàng và ghi chú xử lý của Sales. |
| `GET` | `/api/admin/stats` | `ADMIN` / `MANAGER` | Thống kê số lượng đơn hàng, doanh thu và trạng thái xử lý. |
| `GET` | `/api/products` | Công khai (Có RAM Cache) | Truy vấn danh mục sản phẩm có bộ lọc theo danh mục & từ khóa. |
| `POST` | `/api/rfq` | Công khai (Chống Spam + Rate Limit) | Tiếp nhận yêu cầu liên hệ sỉ / báo giá từ trang `/contact` và `/rfq`. |
| `POST` | `/api/shop/orders` | Công khai (Chống Spam + Rate Limit) | Tiếp nhận đơn đặt hàng bán lẻ từ giỏ hàng trực tuyến. |

---

## 5. Đường Dẫn Kênh Chính Thức Bên Ngoài (Official External Links)

| Kênh Liên Hệ | Đường Dẫn / Thông Tin Chính Thức |
| :--- | :--- |
| **Facebook Fanpage** | `https://www.facebook.com/vietcoldchain.vn` |
| **TikTok Official** | `https://www.tiktok.com/@vietcoldchain` |
| **WhatsApp Direct** | `https://wa.me/84963543039` |
| **Hotline Gọi Trực Tiếp** | `tel:0963543039` (`0963.543.039`) |
| **WeChat ID** | `vietcoldchain` |
| **Email Liên Hệ Chung** | `mailto:hello@vietcoldchain.vn` |
| **Email Xuất Khẩu** | `mailto:export@vietcoldchain.vn` |
| **Bản Đồ Nhà Máy (Google Maps)** | `https://maps.google.com/?q=Lô+K1-K2-K3+Đường+số+10+Cụm+Công+nghiệp+Hải+Sơn+Đức+Hòa+Đông,+Xã+Mỹ+Hạnh,+Tỉnh+Tây+Ninh` |
