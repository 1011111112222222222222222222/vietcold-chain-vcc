# KẾ HOẠCH KIỂM THỬ TỔNG THỂ (QA/QC MASTER TEST PLAN)
## DỰ ÁN: NỀN TẢNG WEBSITE THƯƠNG MẠI B2B & HẠ TẦNG CHUỖI LẠNH VIETCOLD CHAIN (VCC)

---

## 1. TỔNG QUAN & MỤC TIÊU CHIẾN LƯỢC

### 1.1. Bối cảnh Hệ thống
Dự án **Vietcold Chain (VCC)** là nền tảng thương mại quốc tế (B2B Request for Quote) và quảng bá năng lực hạ tầng chuỗi cung ứng lạnh công nghiệp 15.000m² tại TP. Hồ Chí Minh. Hệ thống được xây dựng trên nền tảng Next.js 14 App Router, TypeScript, Tailwind CSS và Zustand State Management. 

Quy trình cốt lõi là **No-Payment B2B Inquiry**: Không có cổng thanh toán online; toàn bộ điểm chạm dẫn đến việc khách hàng chọn danh mục sản phẩm (sầu riêng, xoài, thanh long, sữa chua sấy thăng hoa hoặc dịch vụ kho lạnh), cấu hình số lượng/quy cách (Bulk/OEM/Sample) và gửi RFQ về hệ thống để đội ngũ Sales tiếp nhận, tư vấn và ký kết hợp đồng ngoài hệ thống trong 24 - 48 giờ.

### 1.2. Mục tiêu Kiểm thử
- **Độ tin cậy & Độ ổn định (Reliability):** 100% các nút bấm, liên kết và luồng giỏ hàng RFQ hoạt động trơn tru không lỗi dead-link, không crash runtime.
- **Tính toàn vẹn dữ liệu (Data Integrity):** Xác thực chặt chẽ mọi dữ liệu đầu vào qua Boundary Value Analysis (BVA), triệt tiêu nguy cơ tràn số (Integer Overflow) hoặc vỡ giao diện do chuỗi ký tự dài bất thường.
- **Tiêu chuẩn Giao diện & Trải nghiệm (UI/UX Compliance):** Đáp ứng 100% quy chuẩn [prompt_UI_VCC.md](file:///Users/phanbach/Desktop/TheBaoUser/PhanBachWork/website/VCC/prompt_UI_VCC.md) (tỷ lệ màu 60-30-10, nút bấm 1 nhiệm vụ, không từ ngữ sáo rỗng AI, không tràn khung ngang trên mọi màn hình từ 360px đến 4K).
- **Khả năng chịu tải & Phòng vệ (High Concurrency & Anti-Abuse):** Kiểm chứng hệ thống phòng thủ 7 lớp, cơ chế Debounce 5 giây, bẫy Honeypot, giới hạn tần suất HTTP 429 và mô hình hàng đợi tin nhắn bất đồng bộ.

---

## 2. PHẠM VI KIỂM THỬ (TEST SCOPE)

### 2.1. Trong phạm vi (In-Scope)
1. **Module Điều hướng & Đa ngôn ngữ (VI/EN Navigation):** Header sticky, Footer 4 cột, Mobile bottom bar, chuyển đổi ngôn ngữ giữ nguyên ngữ cảnh trang con.
2. **Module Catalog & Chi tiết sản phẩm (PDP):** Bộ lọc danh mục, thanh tìm kiếm sản phẩm, Gallery chuyển đổi ảnh (sản phẩm trần/lát cắt/thùng xuất khẩu), bảng thông số B2B.
3. **Module Giỏ hàng Báo giá & Drawer (RFQ Basket):** Drawer trượt từ phải, Stepper tăng giảm khối lượng, chọn quy cách (Bulk/OEM/Sample), xóa mục, làm rỗng giỏ.
4. **Module Gửi yêu cầu Báo giá (RFQ Checkout Flow):** Form nhập thông tin đối tác B2B (Incoterms FOB/CIF, cảng nhận), thông báo không thu tiền online, màn hình xác nhận biên nhận mã đơn (VD: `#RFQ-2026-8891`).
5. **Module Tài khoản Doanh nghiệp (Member Portal):** Đăng nhập, đăng ký hồ sơ công ty (Mã số thuế, địa chỉ), theo dõi lịch sử trạng thái đơn hàng thời gian thực.
6. **Module Quản trị Hệ thống (Admin Portal - `/admin`):** Xác thực admin (tài khoản cấp riêng qua biến môi trường E2E_ADMIN_EMAIL / E2E_ADMIN_PASSWORD), Dashboard KPI, Quản trị đơn hàng RFQ (cập nhật trạng thái, lưu ghi chú nội bộ của Sales), CRUD sản phẩm song ngữ VI/EN, Quản lý danh bạ khách hàng, Xuất dữ liệu CSV.
7. **Module Phi chức năng & Bảo mật:** Chống spam click (Debounce 5s), Honeypot ẩn `company_fax_number`, Rate Limit (tối đa 3 đơn / 10 phút), kiểm thử tải 1.000 Concurrent Users.

### 2.2. Ngoài phạm vi (Out-of-Scope)
- Cổng thanh toán trực tuyến (Payment Gateways) - Do hệ thống hoạt động theo mô hình RFQ không thanh toán.
- API tính phí vận chuyển tự động bên thứ ba (3PL) - Do giá cước tàu biển quốc tế biến động theo thời điểm và được Sales báo riêng.

---

## 3. MÔI TRƯỜNG & MA TRẬN THIẾT BỊ KIỂM THỬ (TEST MATRIX)

| Loại thiết bị / Nền tảng | Kích thước Viewport (WxH) | Trình duyệt kiểm thử | Mục tiêu xác minh cốt lõi |
| :--- | :--- | :--- | :--- |
| **Mobile Nhỏ (Compact)** | `360 x 800 px` | Chrome Mobile (Android 14) | Chống tràn khung (Zero Overflow), Touch target >= 44x44px, hiển thị Sticky Bottom Bar. |
| **Mobile Tiêu chuẩn** | `375 x 667 px`, `390 x 844 px` | Mobile Safari (iOS 17/18) | Hiệu ứng Drawer RFQ, Font chữ Fluid `clamp()`, không bị zoom vỡ khi tap input. |
| **Mobile Lớn** | `414 x 896 px` | Chrome Mobile, Safari | Bố cục 1 cột các khối nội dung, menu hamburger mượt mà. |
| **Tablet Dọc (Portrait)** | `768 x 1024 px` | iPad Safari, Chrome Tablet | Grid 2 cột cho danh mục sản phẩm, bảng thông số kỹ thuật co giãn chuẩn. |
| **Tablet Ngang (Landscape)**| `1024 x 768 px` | Safari, Chrome | Chuyển đổi linh hoạt giữa Mobile Menu và Desktop Menu. |
| **Laptop / Desktop HD** | `1366 x 768 px`, `1440 x 900 px` | Chrome, Edge, Firefox, Safari | Header Sticky, Grid 3-4 cột thẻ sản phẩm, khoảng trắng >= 35%. |
| **Desktop Full HD** | `1920 x 1080 px` | Chrome, Firefox | Container tối đa `max-w-7xl`, giới hạn độ dài dòng văn bản `65ch`. |
| **Màn hình Siêu rộng 4K** | `3840 x 2160 px` | Chrome | Canh giữa nội dung hoàn hảo, không bị kéo dãn hình ảnh hoặc vỡ layout. |

---

## 4. MA TRẬN TRUY VẾT YÊU CẦU (REQUIREMENTS TRACEABILITY MATRIX - RTM)

Bảng đối chiếu từng điều khoản trong tài liệu [brd_VCC.md](file:///Users/phanbach/Desktop/TheBaoUser/PhanBachWork/website/VCC/brd_VCC.md) với các tập tài liệu kịch bản kiểm thử:

| Mã yêu cầu BRD | Tên Yêu Cầu Chức Năng / Phi Chức Năng | Mức Độ Ưu Tiên | Thuộc Tập File Kịch Bản Kiểm Thử |
| :--- | :--- | :---: | :--- |
| **FR-01.1** | Chuyển đổi ngôn ngữ Tiếng Việt (VI) & Tiếng Anh (EN) | High | `01_Link_Button_Routing_TestCases.md` (Test Suite 2) |
| **FR-01.2** | Header & Footer hiển thị hotline, định vị thương hiệu VCC | High | `01_Link_Button_Routing_TestCases.md` (Test Suite 1) |
| **FR-02.1** | Phân cấp danh mục (Nông sản sấy & Dịch vụ chuỗi kho lạnh) | High | `01_Link_Button_Routing_TestCases.md` & `03_UI_UX_...` |
| **FR-02.2** | Chi tiết sản phẩm, Gallery ảnh, Bảng thông số B2B, Hạn dùng | High | `01_Link_Button_Routing_TestCases.md` & `03_UI_UX_...` |
| **FR-02.3** | Nút hành động tương ứng: "+ RFQ", chọn quy cách (Bulk/OEM/Sample) | High | `01_Link_Button_Routing_TestCases.md` (Test Suite 3) |
| **FR-02.4** | Tìm kiếm sản phẩm & Bộ lọc danh mục | Medium | `01_Link_Button_Routing_TestCases.md` & `02_Boundary_...` |
| **FR-03.1** | Quản lý giỏ hàng báo giá (Thêm/Sửa số lượng/Xóa/Xóa tất cả) | High | `01_Link_Button_Routing_TestCases.md` & `02_Boundary_...` |
| **FR-03.2** | Form Thông tin đặt hàng B2B (Incoterms, Cảng đến, Công ty) | High | `02_Boundary_Value_Equivalence_TestCases.md` |
| **FR-03.3** | Gửi đơn không thanh toán, Mã đơn `#RFQ`, Email xác nhận | High | `04_Load_Stress_...` & `05_Security_...` |
| **FR-04.1-3**| Quản lý tài khoản đối tác, Hồ sơ doanh nghiệp & Lịch sử đơn | Medium | `01_Link_Button_Routing_TestCases.md` & `02_Boundary_...` |
| **FR-05.1-4**| Admin Portal (`/admin`), Cập nhật trạng thái Sales, CRUD sản phẩm, Xuất CSV | High | `01_Link_Button_Routing_...` & `05_Security_...` |
| **FR-06.1-2**| Biểu mẫu liên hệ, Bản đồ nhà máy KCN Hiệp Phước | Medium | `01_Link_Button_Routing_TestCases.md` |
| **NFR-PERF** | Thời gian tải trang <= 2s trong nước, <= 3s quốc tế, Core Web Vitals | High | `04_Load_Stress_Connection_RateLimit_TestCases.md` |
| **NFR-SCALE**| Chịu tải >= 1.000 Concurrent Users, 5.000 req/phút | High | `04_Load_Stress_Connection_RateLimit_TestCases.md` |
| **NFR-SPAM** | Debounce nút 5s, Rate Limit 3 đơn/10 phút, Bẫy Honeypot | Critical | `04_Load_Stress_...` & `05_Security_...` |
| **NFR-SEC**  | Chống OWASP Top 10, XSS Sanitization, SQLi, Khóa brute-force Admin | Critical | `05_Security_InputSanitization_TestCases.md` |
| **NFR-USE**  | Responsive 360px - 4K, Tỷ lệ màu 60-30-10, Cấm văn mẫu AI | High | `03_UI_UX_Responsive_AntiOverbox_TestCases.md` |

---

## 5. PHÂN LOẠI MỨC ĐỘ NGHIÊM TRỌNG CỦA LỖI (DEFECT SEVERITY LEVELS)

- **Severity 1 (Blocker):** Hệ thống bị crash, không thể gửi đơn RFQ, giỏ hàng không lưu được dữ liệu, trang Admin bị sập hoàn toàn.
- **Severity 2 (Critical):** Tràn số Integer Overflow làm sai lệch dữ liệu đơn hàng, lộ mật khẩu quản trị, lỗi bảo mật XSS, bot bypass được Honeypot gửi spam liên tục.
- **Severity 3 (Major):** Lỗi vỡ khung ngang (Horizontal scrollbar / Overbox) trên màn hình mobile, sai lệch thông số kỹ thuật sản phẩm, nút bấm không phản hồi khi click.
- **Severity 4 (Minor):** Lỗi hiển thị màu sắc sai lệch nhẹ quy tắc 60-30-10, câu chữ tiếng Anh chưa tự nhiên, icon lệch 1-2px.
- **Severity 5 (Trivial):** Góp ý cải tiến giao diện thẩm mỹ phụ, đề xuất micro-animation.

---

## 6. TIÊU CHÍ BẮT ĐẦU & KẾT THÚC KIỂM THỬ (ENTRY & EXIT CRITERIA)

### 6.1. Tiêu chí Bắt đầu (Entry Criteria)
- Mã nguồn đã hoàn tất quá trình biên dịch (`npm run build` đạt Exit Code 0, không có lỗi TypeScript).
- Máy chủ ứng dụng đã khởi chạy thành công tại cổng thử nghiệm (VD: `http://localhost:3000`).
- Toàn bộ 26 file ảnh WebP/ICO đã nằm đúng đường dẫn tại `public/assets/images/...`.

### 6.2. Tiêu chí Đạt chuẩn Nghiệm thu Golive (Exit Criteria)
- 100% các Test Case thuộc nhóm Critical và High được thực thi và đạt trạng thái **PASS**.
- Không còn bất kỳ lỗi nào ở mức **Severity 1 (Blocker)** và **Severity 2 (Critical)** tồn đọng.
- Tối thiểu 95% tổng số Test Case đạt **PASS**; các lỗi Minor còn lại được ghi nhận vào backlog phiên bản tiếp theo.
- Bản kiểm thử tự động E2E (Playwright) và kiểm thử chịu tải (k6) chạy hoàn tất mà không phát sinh lỗi 5xx.
