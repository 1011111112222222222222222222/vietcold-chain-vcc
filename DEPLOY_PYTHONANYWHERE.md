# HƯỚNG DẪN TRIỂN KHAI DỰ ÁN VIETCOLD CHAIN (VCC)

Tài liệu này cung cấp hướng dẫn chi tiết về việc triển khai dự án **Vietcold Chain (VCC)**, giải thích tính tương thích với **PythonAnywhere** và hướng dẫn các phương án triển khai chuẩn nhất cho nền tảng này.

---

## 1. Lưu ý quan trọng về PythonAnywhere & Dự án VCC

### Đặc tả kỹ thuật của dự án VCC:
* **Framework:** Next.js 14 (App Router)
* **Ngôn ngữ:** TypeScript / Node.js (React 18)
* **Cơ sở dữ liệu:** PostgreSQL kết nối qua Prisma ORM
* **Kiến trúc:** Fullstack SSR & API Routes (`/api/auth`, `/api/rfq`, `/api/products`, `/api/admin`, `/api/shop`)

### Đặc điểm của PythonAnywhere:
* **PythonAnywhere** là dịch vụ lưu trữ chuyên biệt dành cho **Python** (chạy các ứng dụng qua chuẩn WSGI như Django, Flask, FastAPI).
* PythonAnywhere **không hỗ trợ** chạy Web Server bằng tiến trình Node.js nền lâu dài (`next start` hoặc `node server.js` lắng nghe cổng HTTP).

---

## 2. Phương án triển khai trên PythonAnywhere (Nếu bắt buộc dùng)

Nếu bạn bắt buộc phải dùng PythonAnywhere (ví dụ: yêu cầu đồ án hoặc hạ tầng có sẵn), bạn có thể triển khai phần giao diện tĩnh thông qua một ứng dụng **Python Flask** đóng vai trò máy chủ phục vụ tĩnh:

### Bước 1: Xuất bản giao diện tĩnh (Static Export)
1. Mở file `next.config.mjs` và thêm cấu hình:
   ```javascript
   /** @type {import('next').NextConfig} */
   const nextConfig = {
     output: 'export',
     images: { unoptimized: true },
   };
   export default nextConfig;
   ```
2. Chạy lệnh build trên máy cục bộ:
   ```bash
   npm run build
   ```
   Lệnh này sẽ tạo thư mục `out/` chứa toàn bộ mã HTML, CSS và JavaScript tĩnh.

### Bước 2: Đưa mã nguồn lên PythonAnywhere
1. Nén thư mục `out/` thành file `out.zip`.
2. Đăng nhập vào [PythonAnywhere](https://www.pythonanywhere.com/).
3. Vào tab **Files** -> Tải file `out.zip` lên thư mục `/home/<your-username>/vcc-web/` và giải nén.

### Bước 3: Tạo Web App Flask phục vụ thư mục tĩnh
1. Vào tab **Web** -> Chọn **Add a new web app**.
2. Chọn **Manual configuration** -> Chọn **Python 3.10**.
3. Mở file cấu hình WSGI (`/var/www/<your-username>_pythonanywhere_com_wsgi.py`) và viết mã phục vụ:
   ```python
   import os
   import sys
   from flask import Flask, send_from_directory

   project_folder = '/home/<your-username>/vcc-web/out'

   app = Flask(__name__, static_folder=project_folder)

   @app.route('/', defaults={'path': ''})
   @app.route('/<path:path>')
   def serve(path):
       full_path = os.path.join(app.static_folder, path)
       if path != "" and os.path.exists(full_path):
           return send_from_directory(app.static_folder, path)
       html_path = full_path + '.html'
       if os.path.exists(html_path):
           return send_from_directory(app.static_folder, path + '.html')
       return send_from_directory(app.static_folder, 'index.html')

   application = app
   ```
4. Bấm **Reload <your-username>.pythonanywhere.com** để hoàn tất.

> **Hạn chế:** Các API Routes sử dụng Prisma / PostgreSQL (`/api/auth`, `/api/rfq`) sẽ không chạy được qua phương thức tĩnh này nếu không tách riêng một backend Python hoặc Node.js.

---

## 3. Các phương án triển khai chuẩn khuyến nghị 100% cho VCC

Để chạy đầy đủ 100% tính năng (Server-Side Rendering, API Routes, Database PostgreSQL, Đặt hàng RFQ, Xác thực người dùng):

### Cách A: Vercel + Neon PostgreSQL (Nhanh nhất & Tối ưu nhất - Miễn phí)
1. **Database:** Tạo 1 cơ sở dữ liệu PostgreSQL miễn phí trên [Neon.tech](https://neon.tech/) hoặc [Supabase](https://supabase.com/). Copy chuỗi kết nối `DATABASE_URL`.
2. **Deploy Vercel:**
   - Đăng nhập [Vercel](https://vercel.com/) bằng tài khoản GitHub.
   - Bấm **Add New Project** -> Chọn repository `vietcold-chain-vcc`.
   - Trong phần **Environment Variables**, thêm:
     * `DATABASE_URL`: Đường dẫn kết nối PostgreSQL của bạn.
     * `JWT_SECRET`: Khóa bí mật JWT (ví dụ: `vietcoldchain_jwt_secret_2026`).
     * `NEXT_PUBLIC_APP_URL`: URL tên miền của Vercel cấp.
   - Bấm **Deploy**. Vercel sẽ tự động build và cấp tên miền HTTPS miễn phí trong vòng 2 phút.

---

### Cách B: Render.com / Railway.app (Hỗ trợ cả Node.js và PostgreSQL)
1. Đăng nhập [Render.com](https://render.com/).
2. Tạo **PostgreSQL Database** mới trên Render.
3. Tạo **Web Service** mới -> Kết nối với repository GitHub này:
   - **Environment:** Node
   - **Build Command:** `npm install && npx prisma generate && npx prisma db push && npm run build`
   - **Start Command:** `npm start`
   - **Environment Variables:** Điền `DATABASE_URL` và `JWT_SECRET`.

---

### Cách C: VPS Ubuntu (Nginx + PM2 + PostgreSQL)
Dành cho máy chủ riêng của doanh nghiệp:
```bash
# 1. Cài đặt Node.js 20, PM2 và PostgreSQL
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs postgresql postgresql-contrib nginx
sudo npm install -g pm2

# 2. Clone mã nguồn và cài đặt
git clone https://github.com/borasdataking-boop/vietcold-chain-vcc.git
cd vietcold-chain-vcc
npm install

# 3. Tạo file .env và đồng bộ database
cp .env.example .env
nano .env # Điền DATABASE_URL thực tế
npx prisma db push
npm run build

# 4. Khởi chạy với PM2
pm2 start npm --name "vcc-platform" -- start
pm2 save
pm2 startup
```
Cấu hình Nginx làm Reverse Proxy trỏ port 80/443 về `http://127.0.0.1:3000`.
