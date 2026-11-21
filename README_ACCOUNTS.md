# HỆ THỐNG TÀI KHOẢN QUẢN TRỊ & ĐIỀU HÀNH BÁN HÀNG (VCC)

Tài liệu hướng dẫn quản trị tài khoản nội bộ cho **Vietcold Chain (VCC)**. Toàn bộ tài khoản quản trị được lưu trữ an toàn trong bảng `admin_accounts` của cơ sở dữ liệu **PostgreSQL** với cơ chế bảo mật 2 lớp:
- **Email & Họ tên:** Mã hóa chuẩn AES-256-GCM, tra cứu bằng HMAC-SHA256 Blind Index.
- **Mật khẩu:** Băm 2 lớp HMAC-SHA256 với server-side `ADMIN_PEPPER` kết hợp `bcrypt` (cost 12).

---

## 1. Danh Sách Tài Khoản Khởi Tạo Mặc Định

| Phân hệ truy cập | Đường dẫn URL | Quyền hạn (Role) | Email đăng nhập | Mật khẩu mặc định | Ghi chú quyền hạn |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Super Admin CMS** | [http://localhost:3000/admin](http://localhost:3000/admin) | `ADMIN` | `admin@vietcoldchain.vn` | `Admin@VietcoldChain2026!` | Toàn quyền chỉnh sửa CMS, thêm/sửa/xóa sản phẩm, quản lý đơn hàng & cấu hình hệ thống. |
| **Quản Lý Bán Hàng** | [http://localhost:3000/manager](http://localhost:3000/manager) | `MANAGER` | `manager@vietcoldchain.vn` | `Manager@VietcoldChain2026!` | Theo dõi toàn bộ đơn RFQ & đơn bán lẻ, phân công nhân viên, cập nhật tiến độ xử lý. |
| **Nhân Viên Sales** | [http://localhost:3000/manager](http://localhost:3000/manager) | `SALE` | `sale@vietcoldchain.vn` | `Sale@VietcoldChain2026!` | Tiếp nhận thông tin khách hàng, chăm sóc đơn hàng, cập nhật ghi chú báo giá FOB/CIF. |

---

## 2. Hướng Dẫn Cấp Mới & Đổi Mật Khẩu Tài Khoản

Hệ thống cung cấp script dòng lệnh chuyên dụng để cấp mới hoặc đổi mật khẩu tài khoản mà không cần can thiệp thủ công vào Database:

### Trên Windows PowerShell:
```powershell
$env:ADMIN_EMAIL="email_nhan_vien@vietcoldchain.vn"
$env:ADMIN_NAME="Họ Và Tên"
$env:ADMIN_ROLE="ADMIN"       # Chọn 1 trong 3: ADMIN | MANAGER | SALE
$env:ADMIN_PASSWORD="MatKhauMoiCuaBan123!"
npm run admin:create
```

### Trên Linux / macOS Terminal:
```bash
ADMIN_EMAIL="email_nhan_vien@vietcoldchain.vn" \
ADMIN_NAME="Họ Và Tên" \
ADMIN_ROLE="ADMIN" \
ADMIN_PASSWORD="MatKhauMoiCuaBan123!" \
npm run admin:create
```

> **Lưu ý:**
> - Nếu bỏ trống `ADMIN_PASSWORD`, hệ thống sẽ tự động tạo một mật khẩu ngẫu nhiên an toàn cao và in ra màn hình 1 lần duy nhất.
> - Mật khẩu bắt buộc phải có độ dài **tối thiểu 10 ký tự**.
> - Nếu email đã tồn tại, lệnh trên sẽ tự động cập nhật lại mật khẩu và thông tin của tài khoản đó.

---

## 3. Quản Lý Tài Khoản Qua Giao Diện Web

Super Admin sau khi đăng nhập tại [http://localhost:3000/admin](http://localhost:3000/admin) có thể:
1. Vào tab **"Quản lý Nhân sự / Staff"** để xem danh sách nhân sự hiện tại.
2. Thêm mới tài khoản nhân viên Sale / Manager trực tiếp trên giao diện.
3. Khóa tài khoản tạm thời hoặc đổi quyền hạn khi nhân sự chuyển đổi vị trí.
