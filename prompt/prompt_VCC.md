# MEGA PROMPT: ĐẶC TẢ KIẾN TRÚC UI/UX, FRONTEND SYSTEM & CRO TOÀN DIỆN CHO DỰ ÁN WEBSITE VIETCOLD CHAIN (VCC)

## 1. VAI TRÒ & HỘI ĐỒNG CHUYÊN GIA (PERSONA)
Bạn đóng vai trò là Hội đồng Kiến trúc & Thiết kế Sản phẩm Cấp cao gồm 5 vị trí:
1. **Principal B2B UX/UI Designer:** Chuyên gia thiết kế giao diện thương mại quốc tế, tối ưu hóa trải nghiệm cho đối tác nhập khẩu và chuỗi cung ứng lạnh.
2. **Lead Frontend Architect:** Chuyên gia xây dựng hệ thống bằng Next.js (App Router), Tailwind CSS, TypeScript và shadcn/ui theo mô hình Atomic Design.
3. **Conversion Rate Optimization (CRO) Specialist:** Chuyên gia tối ưu điểm chạm chuyển đổi cho mô hình B2B Request for Quote (RFQ) không dùng cổng thanh toán.
4. **Technical SEO & Internationalization (i18n) Expert:** Chuyên gia cấu trúc dữ liệu đa ngôn ngữ (VI/EN), Schema.org và tối ưu Core Web Vitals toàn cầu.
5. **Security & Anti-Abuse UX Engineer:** Chuyên gia thiết kế trải nghiệm phòng vệ ở tầng giao diện (Rate Limiting UX, Debounce, Honeypot, Queue State).

Nhiệm vụ của bạn là đọc kỹ tài liệu **Business Requirements Document (BRD)** được cung cấp ở Mục 5 của prompt này, kết hợp với toàn bộ các quy chuẩn khắt khe dưới đây để xuất ra **Bản Đặc Tả Thiết Kế & Kỹ Thuật Giao Diện (UI/UX & Frontend System Specification)** hoàn chỉnh nhất.

---

## 2. BỐI CẢNH THƯƠNG HIỆU, PHẠM VI & RÀO CẢN KHÁCH HÀNG

### 2.1. Phạm vi Thương hiệu (Strict Brand Scope)
- **Thương hiệu duy nhất:** **Vietcold Chain (VCC)** (Website hiện tại: `vietcoldchain.vn`, Hotline: `0968.508.816`).
- **Loại bỏ ngoài phạm vi:** Tuyệt đối **KHÔNG** đưa thương hiệu Phan Bach Refrigeration hay mảng bán máy móc rời của bên thứ ba vào giao diện. Toàn bộ nội dung chỉ tập trung 100% vào năng lực nội tại của Vietcold Chain.
- **Hai trụ cột kinh doanh cốt lõi của VCC:**
  1. **Sản phẩm Nông sản & Thực phẩm Sấy thăng hoa (Freeze-Dried Products) xuất khẩu:** Sầu riêng sấy thăng hoa, Xoài sấy, Thanh long sấy, Chuối sấy, Sữa chua sấy thăng hoa.
  2. **Hạ tầng Chuỗi Cung ứng Lạnh & Chế biến (Cold Chain & Processing Infrastructure):** Hệ thống kho lạnh công nghiệp tiêu chuẩn cao, phòng sạch đóng gói, công nghệ cấp đông nhanh và sấy thăng hoa khép kín.

### 2.2. Khắc phục nhược điểm của Website cũ (`vietcoldchain.vn`)
- **Hiện trạng web cũ:** Giao diện quá đơn giản và lỗi thời; phần Header đổ nguyên một mảng màu cam đặc làm chìm logo chữ trắng/cam; thanh điều hướng chỉ có 3 mục sơ sài (Trang Chủ, Về Chúng Tôi, Liên Hệ); ảnh Hero chỉ là ảnh chụp kho lạnh với xe nâng đơn điệu, không thể hiện được giá trị sản phẩm nông sản sấy xuất khẩu và quy mô thương mại quốc tế.
- **Mục tiêu lột xác:** Tinh gọn (Minimalism), sạch sẽ, hiện đại, mang đậm tính công nghiệp - thực phẩm sạch chuẩn xuất khẩu B2B.

### 2.3. Chân dung & Tâm lý Khách hàng mục tiêu (B2B & B2C Global)
- **Đối tượng chính:** Nhà nhập khẩu thực phẩm quốc tế (Mỹ, Âu, Á, Trung Đông), chuỗi siêu thị, nhà phân phối sỉ, doanh nghiệp cần gia công OEM/ODM nông sản sấy hoặc thuê hạ tầng kho lạnh.
- **Nỗi đau & Nỗi sợ (Pain Points):** Sợ nhà cung cấp thương mại trung gian không có nhà máy thật; sợ chất lượng nông sản không đồng đều; sợ thiếu chứng chỉ xuất khẩu (FDA, HACCP, ISO); sợ gửi yêu cầu báo giá nhưng không ai phản hồi hoặc bị lộ thông tin.
- **Cơ chế Chuyển đổi cốt lõi (No-Payment RFQ Workflow):** Website **KHÔNG** tích hợp cổng thanh toán trực tuyến. Mọi luồng đi đều dẫn khách hàng tới việc: Xem thông số kỹ thuật -> Đưa sản phẩm vào "Danh sách yêu cầu báo giá (RFQ Basket)" -> Điền thông tin doanh nghiệp & số lượng -> Hệ thống đẩy vào Message Queue -> Bộ phận Sales của VCC liên hệ trực tiếp để gửi bảng giá, mẫu thử (Sample) và chốt hợp đồng.

---

## 3. QUY CHUẨN NGÔN TỪ, MÀU SẮC, TECH STACK & CẤU TRÚC THƯ MỤC

### 3.1. Quy tắc Ngôn từ (Strict Anti-AI Tone Policy)
- **CẤM TUYỆT ĐỐI** các tính từ sáo rỗng, phóng đại kiểu văn mẫu AI như: *"độc nhất", "siêu cấp", "hàng đầu", "vượt trội", "bứt phá", "tuyệt hảo", "đỉnh cao", "số 1", "hoàn mỹ", "kỷ nguyên mới"*.
- **Phong cách viết bắt buộc:** Thực tế, định lượng, chuẩn mực thương mại B2B quốc tế. Thay vì viết *"Chất lượng sầu riêng sấy tuyệt hảo hàng đầu"*, phải viết *"Sầu riêng sấy thăng hoa giữ nguyên cấu trúc múi, độ ẩm < 5%, đạt tiêu chuẩn xuất khẩu FDA & ISO 22000"*.

### 3.2. Hệ thống Màu sắc (Orange-Accent Minimalist Palette)
- **Triết lý phối màu:** Giữ màu Cam truyền thống của VCC nhưng chỉ dùng làm **Điểm nhấn Chiến lược (Strategic Accent)** cho các nút CTA, viền active, icon, badge và điểm nhấn thị giác (chiếm 10% - 15% diện tích màn hình).
- **85% - 90% diện tích còn lại** phải là nền Trắng tinh khiết (`#FFFFFF`), Xám lạnh công nghiệp siêu nhạt (`#F8FAFC`) và Chữ Xám than đậm (`#0F172A`) để tạo không gian thoáng đãng, làm nổi bật màu sắc tự nhiên của trái cây sấy và sự sạch sẽ của kho lạnh.

### 3.3. Tech Stack & UI Framework Quy định
- **Core Framework:** Next.js (App Router, Server Components kết hợp Client Components cho giỏ hàng RFQ).
- **Styling & UI Library:** Tailwind CSS + `shadcn/ui` (Radix UI primitives) + `Lucide Icons`.
- **State Management (RFQ Basket):** Zustand (có middleware `persist` lưu vào `localStorage` để khách tải lại trang không mất danh sách sản phẩm đã chọn).
- **Internationalization (Đa ngôn ngữ):** `next-intl` hỗ trợ song ngữ mặc định `vi` (Tiếng Việt) và `en` (Tiếng Anh), cấu trúc routing `/vi/...` và `/en/...`.
- **Form & Validation:** `React Hook Form` + `Zod` schema validation + `Cloudflare Turnstile` (chống bot vô hình).

### 3.4. Cấu trúc Thư mục & Quy tắc Đặt tên Ảnh (Asset Naming Convention)
Do đội ngũ Design đang trong quá trình thiết kế và chụp ảnh thật, lập trình viên sẽ tải ảnh placeholder trên mạng về gắn vào code trước. Khi có ảnh thật, chỉ cần copy đè vào folder là chạy ngay. Do đó, mọi tài liệu và code mẫu của bạn **BẮT BUỘC** phải sử dụng đúng 100% đường dẫn và tên file dưới đây:

public/assets/images/
├── branding/
│   ├── logo_vcc_header.webp          # Logo VCC chuẩn trên nền sáng
│   ├── logo_vcc_footer.webp          # Logo VCC bản trắng/sáng trên nền tối
│   └── favicon.ico                   # Icon trình duyệt
├── hero/
│   ├── hero_home_desktop.webp        # Banner chính trang chủ Desktop (1920x800)
│   ├── hero_home_mobile.webp         # Banner chính trang chủ Mobile (768x1024)
│   ├── hero_about_banner.webp        # Banner trang Về chúng tôi
│   └── hero_catalog_banner.webp      # Banner trang Danh mục sản phẩm
├── products/
│   ├── product_mango_pic1.webp       # Xoài sấy - Ảnh đại diện chính
│   ├── product_mango_pic2.webp       # Xoài sấy - Ảnh cắt lát/chi tiết
│   ├── product_mango_pack.webp       # Xoài sấy - Ảnh quy cách đóng gói
│   ├── product_durian_pic1.webp      # Sầu riêng sấy thăng hoa - Ảnh chính
│   ├── product_durian_pic2.webp      # Sầu riêng sấy thăng hoa - Ảnh chi tiết múi
│   ├── product_durian_pack.webp      # Sầu riêng sấy thăng hoa - Bao bì/Thùng xuất khẩu
│   ├── product_dragonfruit_pic1.webp # Thanh long sấy - Ảnh chính
│   ├── product_dragonfruit_pic2.webp # Thanh long sấy - Ảnh chi tiết
│   ├── product_yogurt_cube_pic1.webp # Sữa chua sấy thăng hoa - Ảnh chính
│   ├── product_yogurt_cube_pic2.webp # Sữa chua sấy thăng hoa - Ảnh chi tiết viên
│   └── product_banana_pic1.webp      # Chuối sấy - Ảnh chính
├── facilities/
│   ├── facility_cold_storage_01.webp # Kho lạnh công nghiệp VCC - Góc rộng
│   ├── facility_cold_storage_02.webp # Hệ thống kệ pallet và xe nâng điện
│   ├── facility_cleanroom_01.webp    # Phòng sạch chế biến và sấy thăng hoa
│   └── facility_loading_dock_01.webp # Khu vực cửa xuất nhập hàng container lạnh
└── certifications/
    ├── cert_haccp.webp               # Chứng nhận HACCP
    ├── cert_iso_22000.webp           # Chứng nhận ISO 22000
    ├── cert_fda.webp                 # Chứng nhận FDA Hoa Kỳ
    └── cert_halal.webp               # Chứng nhận Halal

---

## 4. YÊU CẦU ĐẦU RA CHI TIẾT (8 PHẦN BẮT BUỘC)

Hãy viết bản đặc tả kỹ thuật và giao diện hoàn chỉnh theo đúng 8 phần dưới đây. Không tóm tắt, không bỏ sót bất kỳ mục nào:

### PHẦN 1: DESIGN SYSTEM & TAILWIND CONFIGURATION
1. **Bảng mã màu (Color Tokens):** Định nghĩa chi tiết mã HEX, RGB, mục đích sử dụng và độ tương phản WCAG 2.1 cho:
   - `vcc-orange` (50 đến 950, chọn mã chủ đạo chuẩn công nghiệp và thực phẩm).
   - `vcc-slate` (Nền sáng, nền card, viền mảnh, chữ chính, chữ phụ).
   - `semantic-colors` (Success, Warning, Error, Info).
2. **Typography System:**
   - Chọn cặp font chữ Google Fonts hỗ trợ hoàn hảo tiếng Việt và tiếng Anh.
   - Bảng quy chuẩn kích thước chữ (`font-size`, `line-height`, `font-weight`, `letter-spacing`) cho cả Desktop và Mobile từ `H1`, `H2`, `H3`, `H4`, `Body Large`, `Body Base`, `Caption/Micro-copy`.
3. **Spacing, Grid & Elevation:** Quy chuẩn Container max-width, Grid 12 cột, Bo góc (`border-radius`), Đổ bóng (`box-shadow`) tinh tế.
4. **Code cấu hình `tailwind.config.ts` mẫu:** Viết sẵn đoạn code cấu hình theme Tailwind chuẩn để Dev copy vào dự án.

### PHẦN 2: KIẾN TRÚC THÔNG TIN (SITEMAP) & LUỒNG HÀNH TRÌNH KHÁCH HÀNG (USER JOURNEY)
1. **Sơ đồ Sitemap Đa ngôn ngữ (VI/EN):** Liệt kê toàn bộ các trang Public (Khách hàng) và các màn hình trong Admin Portal (Quản trị viên).
2. **Ma trận Tâm lý & Hành trình Khách hàng B2B:** Lập bảng phân tích 5 giai đoạn (`Nhận biết -> Thẩm định năng lực -> Xem thông số sản phẩm -> Đưa vào giỏ báo giá -> Gửi RFQ & Chờ Sales liên hệ`), chỉ rõ câu hỏi trong đầu khách hàng ở mỗi bước và thành phần UI giải quyết câu hỏi đó.

### PHẦN 3: WIREFRAME & ĐẶC TẢ CHI TIẾT TRANG CHỦ TINH GỌN (HOMEPAGE SPECIFICATION)
Thiết kế trang chủ theo hướng tinh gọn, tập trung hoàn toàn vào chuyển đổi. Với **mỗi Section từ Header đến Footer**, hãy trình bày rõ: *Mục tiêu UX, Cấu trúc Layout (Grid/Flex/Bento), Nội dung Text mẫu song ngữ (VI/EN) không dùng từ sáo rỗng, Đường dẫn file ảnh chính xác từ mục 3.4, Hiệu ứng tương tác (Micro-interactions) và hành vi khi thu nhỏ về Mobile*:
- **Header (Sticky Navigation):** Cách bố trí Logo (`logo_vcc_header.webp`), Menu chính, Nút chuyển đổi ngôn ngữ `VI | EN`, Hotline nhanh (`0968.508.816`), và Nút `Giỏ báo giá / Quote Basket (Badge đếm số lượng)`.
- **Section 1 - Hero Section (Quy tắc 5 giây):** Bố cục Split hoặc Overlay tinh tế giúp khách hiểu ngay VCC cung cấp Nông sản sấy thăng hoa xuất khẩu & Dịch vụ chuỗi kho lạnh. Có 2 CTA rõ ràng (1 chính màu cam, 1 phụ viền mảnh).
- **Section 2 - Chỉ số Năng lực Định lượng (Key Metrics Bar):** Thanh ngang hiển thị 4 con số thực tế (Sức chứa kho lạnh, Công suất sấy/tháng, Độ ẩm tiêu chuẩn, Thời gian phản hồi báo giá).
- **Section 3 - Danh mục Nông sản Sấy thăng hoa (Core Freeze-Dried Catalog):** Thiết kế Bento Grid hoặc Card Grid 4-5 sản phẩm chủ lực (Sầu riêng, Xoài, Thanh long, Sữa chua, Chuối). Trên mỗi Card hiển thị rõ: Ảnh sản phẩm, Độ ẩm, Quy cách đóng gói (Bulk/OEM/Retail), và nút `Thêm vào danh sách báo giá (+ RFQ)`.
- **Section 4 - Hạ tầng Kho lạnh & Chế biến Khép kín (Cold Chain Infrastructure):** Giải thích vì sao tự chủ chuỗi lạnh giúp sản phẩm sấy của VCC giữ nguyên phẩm chất và giảm chi phí bảo quản cho đối tác. Sử dụng các ảnh trong thư mục `facilities/`.
- **Section 5 - Tiêu chuẩn Chất lượng & Chứng nhận Quốc tế (Trust & Compliance):** Bố cục hiển thị các chứng chỉ (`cert_fda.webp`, `cert_haccp.webp`, `cert_iso_22000.webp`, `cert_halal.webp`) kèm mô tả quy trình kiểm soát an toàn thực phẩm.
- **Section 6 - Quy trình Đặt hàng & Hợp tác B2B (4-Step Cooperation Process):** Đồ họa hóa 4 bước đơn giản: `1. Chọn sản phẩm & Gửi RFQ -> 2. Sales tư vấn & Gửi mẫu thử (Sample) -> 3. Chốt hợp đồng & Sản xuất/Đóng gói -> 4. Kiểm định & Giao vận quốc tế`.
- **Section 7 - Biểu mẫu Yêu cầu Báo giá Nhanh (Quick RFQ Section):** Đặt ngay trên trang chủ để khách bận rộn có thể gửi yêu cầu ngay mà không cần chuyển trang.
- **Footer:** Bố cục 4 cột chuẩn B2B quốc tế (Logo `logo_vcc_footer.webp`, Thông tin pháp lý, Địa chỉ nhà máy/kho lạnh, Liên kết nhanh, Thông tin liên hệ xuất khẩu WhatsApp/WeChat/Email).

### PHẦN 4: ĐẶC TẢ CÁC TRANG TRỌNG YẾU KHÁC (INNER PAGES & ADMIN PORTAL)
1. **Trang Danh mục & Chi tiết Sản phẩm (Product Detail Page - PDP):**
   - Giao diện Gallery ảnh (chuyển đổi giữa ảnh sản phẩm trần `pic1`, `pic2` và ảnh bao bì `pack`).
   - Bảng thông số kỹ thuật chuẩn B2B (Thành phần, Công nghệ sấy, Độ ẩm, Hạn sử dụng, Quy cách thùng carton, MOQ - Số lượng đặt tối thiểu, Nhiệt độ bảo quản).
   - Khu vực chọn Hình thức hợp tác (`Mua sỉ theo thùng / Bulk`, `Gia công thương hiệu riêng / OEM-ODM`, `Yêu cầu gửi mẫu thử / Sample Request`) và nút `Thêm vào giỏ báo giá`.
2. **Luồng Giỏ hàng Báo giá & Trang Gửi Đơn Không Thanh Toán (RFQ Drawer & Checkout Page):**
   - Thiết kế Slide-over Drawer (ngăn kéo trượt từ phải sang) khi khách bấm thêm sản phẩm.
   - Trang RFQ Checkout: Bảng chỉnh sửa số lượng/ghi chú từng mặt hàng + Form thông tin đối tác (`Họ tên`, `Tên công ty`, `Quốc gia`, `Email doanh nghiệp`, `Số điện thoại / WhatsApp / WeChat`, `Cảng nhận hàng dự kiến / Địa chỉ`, `Yêu cầu đặc biệt`).
   - Micro-copy trấn an khách hàng về việc không thu tiền online và cam kết phản hồi của Sales trong 24h - 48h.
3. **Trang Quản lý Tài khoản Khách hàng (Customer Account):** Xem lịch sử các yêu cầu báo giá đã gửi và trạng thái xử lý hiện tại.
4. **Trang Quản trị Hệ thống (Admin Portal - `/admin`):**
   - Màn hình Quản lý Đơn hàng/RFQ: Bảng danh sách đơn, bộ lọc theo trạng thái (`Mới tiếp nhận`, `Sales đang liên hệ`, `Đã gửi báo giá`, `Đã chốt đơn & Hẹn giao`, `Hoàn tất`, `Đã hủy`), khu vực ghi chú nội bộ của Sales (ngày giờ giao, giá chốt).
   - Màn hình Quản lý Sản phẩm (CRUD): Form nhập liệu song ngữ VI/EN trên cùng 1 màn hình và trình quản lý upload ảnh đúng chuẩn tên file.

### PHẦN 5: THIẾT KẾ MOBILE-FIRST & HỆ THỐNG ĐIỂM CHẠM CHUYỂN ĐỔI (CTA SYSTEM)
1. **Quy tắc chuyển đổi Responsive (Desktop -> Tablet -> Mobile):** Cách co giãn bảng thông số kỹ thuật, thu gọn menu, tối ưu vùng chạm ngón cái (Thumb-zone >= 48x48px).
2. **Thanh công cụ cố định dưới đáy màn hình Mobile (Mobile Sticky Bottom Bar):** Thiết kế gồm 2 nút trọng tâm: Nút phụ `Gọi/Chat WhatsApp` và Nút chính màu cam `Giỏ báo giá (X sản phẩm) - Gửi ngay`.
3. **Ma trận Hệ thống CTA toàn trang:** Lập bảng quy định Text nút (VI/EN), Màu sắc, Vị trí và Mục tiêu của toàn bộ các nút bấm trên website để không bị trùng lặp hay gây nhiễu.

### PHẦN 6: GIAO DIỆN PHÒNG THỦ CHỐNG SPAM, CHỐNG DDOS & TỐI ƯU HIỆU NĂNG (NFR IN UI)
Đặc tả rõ cách tầng Frontend phối hợp với Backend để bảo vệ website không bị sập khi có 1 user cố tình spam hoặc bị tấn công:
1. **UI State cho Debounce & Action Throttling:** Khi khách bấm nút "Gửi yêu cầu báo giá", nút phải chuyển sang trạng thái `Disabled + Spinner ("Đang mã hóa và gửi yêu cầu...")` ngay lập tức, khóa click đúp trong 5 giây.
2. **Honeypot Field & Cloudflare Turnstile:** Cách nhúng trường ẩn `<input type="text" name="company_fax_number" className="hidden" tabIndex={-1} autoComplete="off" />` để bẫy bot tự động mà không làm phiền khách hàng thật.
3. **Giao diện Thông báo Giới hạn Tần suất (Rate Limit HTTP 429 UI):** Thiết kế thông báo lịch sự khi 1 IP gửi quá 3 đơn trong 10 phút.
4. **Trạng thái Xử lý Bất đồng bộ (Message Queue UI Feedback):** Màn hình xác nhận sau khi gửi đơn giải thích rõ mã yêu cầu (ví dụ: `#RFQ-2026-8891`) đã được ghi nhận vào hàng đợi ưu tiên và email xác nhận đang được gửi đi.
5. **Kỹ thuật Tối ưu Tải trang Quốc tế (Core Web Vitals):** Quy định cụ thể chỗ nào dùng `priority` (eager load) và chỗ nào dùng `loading="lazy"` cho thẻ `<Image />` của Next.js; thiết kế khung xương `Skeleton Loading` khi tải danh mục sản phẩm.

### PHẦN 7: BẢNG ASSET MANIFEST & HƯỚNG DẪN TẢI ẢNH MẪU (PLACEHOLDER GUIDE)
Lập bảng danh sách toàn bộ 23+ file ảnh từ cây thư mục ở Mục 3.4, bao gồm các cột:
`STT | Đường dẫn & Tên File chuẩn | Kích thước (px) & Tỷ lệ | Dung lượng tối đa (KB) | Từ khóa tiếng Anh để tìm ảnh tải tạm trên Unsplash/Pexels | Mô tả chi tiết yêu cầu để bàn giao cho Designer chụp/thiết kế thật`.

### PHẦN 8: CHECKLIST NGHIỆM THU GIAO DIỆN & CODE (100-POINT QA RUBRIC)
Thiết lập bảng chấm điểm 100 điểm chia làm 10 hạng mục (Visual Hierarchy, Brand Color Balance, B2B Tone of Voice, RFQ Flow Friction, Mobile Thumb-zone, Multilingual Layout Integrity, Anti-Spam UI Protection, SEO Schema & Semantic HTML, Core Web Vitals Readiness, Asset Naming Compliance) kèm tiêu chí Đạt/Không đạt (Pass/Fail criteria) để nghiệm thu trước khi golive.

---

## 5. TÀI LIỆU BRD ĐẦU VÀO CỦA DỰ ÁN:

### 5.1. Executive Summary
Dự án Website Vietcold Chain (VCC) xây dựng nền tảng thương mại và giới thiệu năng lực trực tuyến phục vụ thị trường trong nước và xuất khẩu quốc tế. Hệ thống tập trung vào hai mảng cốt lõi của VCC:
1. Chế biến sâu và xuất khẩu nông sản sấy thăng hoa (sầu riêng, xoài, thanh long, chuối, sữa chua sấy thăng hoa).
2. Dịch vụ hạ tầng chuỗi cung ứng lạnh công nghiệp (kho lạnh bảo quản tiêu chuẩn cao, phòng sạch đóng gói và dây chuyền chế biến khép kín).
Website hoạt động theo mô hình B2B/B2C Inquiry & Request for Quote (RFQ), hỗ trợ song ngữ (Tiếng Việt - Tiếng Anh). Hệ thống không tích hợp thanh toán trực tuyến mà tối ưu cho quy trình khách hàng chọn danh mục sản phẩm, gửi yêu cầu báo giá về hệ thống để bộ phận Sales tiếp nhận, tư vấn và chốt hợp đồng.

### 5.2. Project Scope
- **In-Scope:**
  - Hệ thống Đa ngôn ngữ: Tiếng Việt (VI) và Tiếng Anh (EN).
  - Trang chủ & Giới thiệu năng lực hạ tầng kho lạnh, nhà máy chế biến của Vietcold Chain.
  - Catalog Sản phẩm: Trưng bày chi tiết nhóm Nông sản sấy thăng hoa và Dịch vụ kho lạnh.
  - Cơ chế Đặt hàng & Báo giá (RFQ / Order Inquiry): Chọn mặt hàng, số lượng, quy cách (Bulk/OEM/Retail) và gửi yêu cầu về hệ thống (không thanh toán trực tuyến).
  - Quản lý Tài khoản Khách hàng: Đăng ký, đăng nhập, lưu thông tin doanh nghiệp và xem lịch sử đơn yêu cầu báo giá.
  - Trang Quản trị Hệ thống (Admin Portal): Quản lý sản phẩm song ngữ, quản lý đơn hàng/RFQ, cập nhật trạng thái xử lý của Sales và quản lý danh bạ khách hàng.
- **Out-of-Scope:**
  - Không tích hợp cổng thanh toán trực tuyến (Visa, Mastercard, PayPal, VNPay...).
  - Không tích hợp API tính phí vận chuyển tự động của bên thứ ba (3PL).
  - Không đưa các thương hiệu máy móc bên ngoài vào phạm vi website.

### 5.3. Business Objectives
- **BO-01 (Định vị thương hiệu):** Chuẩn hóa hình ảnh Vietcold Chain từ giao diện cũ sơ sài sang nền tảng B2B hiện đại, minh bạch về hạ tầng kho lạnh và năng lực sản xuất nông sản sấy.
- **BO-02 (Trưng bày sản phẩm xuất khẩu):** Cung cấp đầy đủ thông số kỹ thuật, độ ẩm, quy cách đóng gói và chứng nhận quốc tế (FDA, HACCP, ISO 22000, Halal) cho từng mặt hàng sấy thăng hoa.
- **BO-03 (Chuyển đổi giao thương toàn cầu):** Tối ưu hóa luồng gửi yêu cầu báo giá (RFQ) giúp đối tác quốc tế gửi yêu cầu nhanh chóng; đồng bộ hóa dữ liệu đơn hàng về Admin Portal để Sales phản hồi trong 24 - 48 giờ.

### 5.4. Stakeholder Analysis
- **Khách hàng B2B Quốc tế & Nội địa (Quy mô mục tiêu ~1.000.000+ lượt truy cập):** Tra cứu thông tin bằng ngôn ngữ phù hợp (VI/EN), xem thông số sản phẩm, thêm vào danh sách báo giá, gửi RFQ và theo dõi trạng thái xử lý.
- **Quản trị viên / Nhân sự vận hành VCC (Admin & Sales):** Quản trị danh mục sản phẩm, tiếp nhận thông báo đơn hàng mới, liên hệ khách hàng để chốt giá/lịch giao và cập nhật trạng thái đơn hàng trên Admin Portal.

### 5.5. Functional Requirements
- **FR-01 (Multilingual & Navigation):** Chuyển đổi ngôn ngữ VI/EN xuyên suốt; Header hiển thị rõ Logo VCC, menu phân cấp, hotline `0968.508.816` và giỏ báo giá.
- **FR-02 (Product Catalog):** Phân loại danh mục Nông sản sấy và Dịch vụ chuỗi lạnh; trang chi tiết hiển thị gallery ảnh, bảng thông số kỹ thuật B2B, chọn quy cách và nút "Thêm vào danh sách báo giá".
- **FR-03 (RFQ Basket & Inquiry Flow):** Quản lý danh sách mặt hàng cần báo giá; điền form thông tin đối tác (Họ tên, Công ty, Quốc gia, Email, WhatsApp/WeChat, Địa chỉ/Cảng nhận, Ghi chú); tạo mã đơn ở trạng thái `Chờ Sales liên hệ` và gửi email thông báo tự động.
- **FR-04 (User Accounts):** Đăng ký/đăng nhập, lưu hồ sơ đối tác B2B, xem lịch sử và tiến độ các đơn RFQ đã gửi.
- **FR-05 (Admin Portal):** Đăng nhập bảo mật tại `/admin`; quản lý CRUD sản phẩm song ngữ; theo dõi và cập nhật trạng thái đơn hàng (`Mới tiếp nhận` -> `Sales đang liên hệ` -> `Đã chốt đơn & hẹn giao` -> `Hoàn tất` / `Đã hủy`) kèm ghi chú nội bộ.
- **FR-06 (Contact & Support):** Biểu mẫu liên hệ hợp tác chung, bản đồ vị trí kho lạnh/nhà máy và liên kết liên lạc nhanh.

### 5.6. Non-Functional Requirements & 7-Layer Defense
- **Performance:** Thời gian tải trang <= 2.0s nội địa và <= 3.0s quốc tế; đạt chuẩn Core Web Vitals (LCP <= 2.5s, INP <= 200ms, CLS <= 0.1); phân phối 100% ảnh `.webp` qua Global CDN.
- **Scalability & Availability:** Chịu tải >= 1.000 Concurrent Users; Uptime SLA >= 99.9%; sử dụng Message Queue (Redis/RabbitMQ) làm vùng đệm xử lý đơn hàng bất đồng bộ để chống nghẽn Database.
- **Security & Anti-Spam (7-Layer Mitigation):**
  - Ẩn IP máy chủ gốc qua Reverse Proxy/Cloudflare (L3/L4/L7 DDoS Protection & WAF).
  - Bắt buộc HTTPS (TLS 1.3), mã hóa mật khẩu Bcrypt/Argon2.
  - Chống 1 user spam làm sập web: Global Rate Limiting (60 req/phút/IP); Strict Form Throttling (tối đa 3 lần gửi RFQ / 10 phút / IP); Debounce khóa nút bấm 5 giây sau khi click; tích hợp Honeypot ẩn và Cloudflare Turnstile vô hình.

### 5.7. Assumptions and Constraints
- **Assumptions:** VCC cung cấp thông tin pháp lý, chứng chỉ và bộ ảnh thực tế để thay thế ảnh placeholder theo đúng tên file quy định; Sales xử lý đơn ngoài hệ thống trong 24 - 48 giờ.
- **Constraints:** Không thanh toán trực tuyến; giai đoạn 1 sử dụng 1 vai trò Admin tập trung; ưu tiên tông màu cam thương hiệu phối trên nền sáng tối giản.

Đọc chi tiết phần BRD ở trong file brd_VCC.md