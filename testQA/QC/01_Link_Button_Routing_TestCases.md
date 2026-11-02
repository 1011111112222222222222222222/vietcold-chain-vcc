# BỘ KỊCH BẢN KIỂM THỬ LIÊN KẾT, NÚT BẤM & ĐIỀU HƯỚNG
## TÀI LIỆU: `01_Link_Button_Routing_TestCases.md`
### HỆ THỐNG: WEBSITE VIETCOLD CHAIN (VCC)

---

## 1. MỤC TIÊU KIỂM THỬ
Xác minh 100% các điểm tương tác trên toàn hệ thống bao gồm: thanh điều hướng (Header/Footer), các liên kết phân trang, chuyển đổi ngôn ngữ, nút kích hoạt giỏ hàng (Drawer), nút hành động chuyển đổi chính/phụ (CTA) và các liên kết giao thức ngoại vi (`tel:`, `mailto:`) hoạt động chính xác, không có liên kết chết (Dead Links), không có nút bấm vô hiệu và tuân thủ nghiêm ngặt **Quy tắc Đơn nhiệm (1-Function Rule)**.

---

## 2. MA TRẬN 35+ TEST CASES CHI TIẾT

| Mã Test Case | Hạng mục / Vị trí | Mô tả kịch bản kiểm thử | Các bước thực hiện (Steps) | Kết quả kỳ vọng (Expected Result) | Mức độ | Trạng thái |
| :--- | :--- | :--- | :--- | :--- | :---: | :---: |
| **TC-NAV-01** | Header | Click Logo VCC trên nền sáng | 1. Đang ở bất kỳ trang con nào (VD: `/products/durian-fd`).<br>2. Bấm vào logo `logo_vcc_header.webp` ở góc trái Header. | Hệ thống điều hướng ngay về Trang chủ (`/`), giữ nguyên phiên làm việc và trạng thái ngôn ngữ hiện tại. | High | **PASS** |
| **TC-NAV-02** | Header Menu | Link "Trang chủ" | 1. Từ bất kỳ trang con nào, click mục "Trang chủ" trên menu. | Điều hướng về `/`, tải đầy đủ các Section của trang chủ. | High | **PASS** |
| **TC-NAV-03** | Header Menu | Link "Danh mục sản phẩm" | 1. Click mục "Danh mục sản phẩm" trên Header. | Điều hướng đến `/products`, hiển thị danh sách đầy đủ các mặt hàng sấy thăng hoa và chuỗi lạnh. | High | **PASS** |
| **TC-NAV-04** | Header Menu | Link "Hạ tầng & Chuỗi lạnh" | 1. Click mục "Hạ tầng & Chuỗi lạnh" trên Header. | Điều hướng đến `/infrastructure`, hiển thị thông số kho lạnh 15.000m² và phòng sạch Class 100k. | High | **PASS** |
| **TC-NAV-05** | Header Menu | Link "Về chúng tôi" | 1. Click mục "Về chúng tôi" trên Header. | Điều hướng đến `/about`, hiển thị hồ sơ năng lực Vietcold Chain. | High | **PASS** |
| **TC-NAV-06** | Header Menu | Link "Liên hệ" | 1. Click mục "Liên hệ" trên Header. | Điều hướng đến `/contact`, hiển thị địa chỉ KCN Hiệp Phước và form gửi tin nhắn. | High | **PASS** |
| **TC-NAV-07** | Header Menu | Trạng thái Active Link | 1. Lần lượt truy cập các trang `/`, `/products`, `/infrastructure`, `/about`, `/contact`.<br>2. Quan sát màu chữ và đường viền của menu tương ứng. | Menu của trang hiện tại tự động đổi sang màu cam `text-vcc-orange-600` và có đường viền gạch chân cam; các menu khác giữ màu slate. | Medium | **PASS** |
| **TC-NAV-08** | Header Top Bar | Hotline Click-to-Call Desktop | 1. Click vào liên kết số điện thoại `0968.508.816` trên thanh sub-bar. | Kích hoạt giao thức `tel:0968508816`, trình duyệt mở ứng dụng gọi điện (Facetime/Skype trên Mac). | High | **PASS** |
| **TC-NAV-09** | Header Top Bar | Hotline Click-to-Call Mobile | 1. Mở giao diện trên thiết bị di động (Mobile viewport).<br>2. Bấm vào nút Hotline. | Hệ thống mở trình quay số của điện thoại với số `0968508816`. | High | **PASS** |
| **TC-NAV-10** | Header Top Bar | Link Quản trị (Admin) | 1. Bấm vào chữ "Quản trị (Admin)" trên sub-bar. | Điều hướng an toàn đến `/admin`, xuất hiện màn hình xác thực Admin. | High | **PASS** |
| **TC-NAV-11** | Header | Nút "Tài khoản B2B" | 1. Bấm vào nút "Tài khoản B2B" ở góc phải Header. | Điều hướng đến `/account`, hiển thị form đăng nhập hoặc dashboard nếu đã đăng nhập. | Medium | **PASS** |
| **TC-NAV-12** | Header | Nút Giỏ báo giá (RFQ Basket) | 1. Bấm vào nút "Giỏ báo giá" (kèm icon ShoppingBag). | Kích hoạt sự kiện mở Slide-over Drawer từ phía phải màn hình; không chuyển hướng URL. | High | **PASS** |
| **TC-NAV-13** | Header | Badge đếm số lượng giỏ hàng | 1. Thêm 2 sản phẩm vào giỏ hàng.<br>2. Quan sát badge tròn trên nút Giỏ hàng. | Badge màu cam hiển thị số lượng chính xác (`2`), cập nhật realtime không cần tải lại trang. | High | **PASS** |
| **TC-I18N-01** | Ngôn ngữ | Chuyển đổi VI -> EN tại Trang chủ | 1. Đang ở trang chủ giao diện Tiếng Việt (`language = 'vi'`).<br>2. Bấm nút "EN" trên thanh điều hướng. | Toàn bộ tiêu đề, mô tả, nút bấm, menu chuyển sang Tiếng Anh chuẩn xác; không bị vỡ layout hay lỗi font chữ. | High | **PASS** |
| **TC-I18N-02** | Ngôn ngữ | Chuyển đổi EN -> VI tại PDP | 1. Đang ở trang chi tiết `/products/durian-fd` giao diện EN.<br>2. Bấm nút chuyển sang "VI". | Trang giữ nguyên tại sản phẩm sầu riêng sấy, nội dung kỹ thuật chuyển về Tiếng Việt; không bị văng về trang chủ. | Critical | **PASS** |
| **TC-I18N-03** | Ngôn ngữ | Tính bền vững phiên (Persistence) | 1. Chọn ngôn ngữ Tiếng Anh `EN`.<br>2. Bấm F5 hoặc tắt trình duyệt mở lại. | Trạng thái `EN` vẫn được duy trì nhờ Zustand `persist` middleware trong `localStorage`. | High | **PASS** |
| **TC-CTA-01** | Hero Section | Nút Primary CTA "Yêu cầu báo giá xuất khẩu" | 1. Tại Hero Banner, click nút màu cam "Yêu cầu báo giá xuất khẩu". | Màn hình tự động cuộn mượt (smooth scroll) xuống đúng khối Form Báo giá nhanh `#quick-rfq`. | High | **PASS** |
| **TC-CTA-02** | Hero Section | Nút Secondary CTA "Xem thông số sản phẩm" | 1. Tại Hero Banner, click nút viền xám "Xem thông số sản phẩm". | Điều hướng chính xác sang trang danh mục `/products`. | High | **PASS** |
| **TC-CTA-03** | Featured Products | Nút "+ Thêm vào báo giá" trên Card | 1. Tại trang chủ, click nút màu cam "+ Thêm vào báo giá" của sản phẩm Sầu riêng sấy. | - Mặt hàng được thêm vào giỏ hàng.<br>- Nút chuyển sang trạng thái "Đã thêm" màu xanh kèm icon Check.<br>- Slide-over Drawer tự động mở ra. | High | **PASS** |
| **TC-CTA-04** | Featured Products | Click ảnh hoặc tên sản phẩm | 1. Click vào ảnh đại diện hoặc tiêu đề sản phẩm trên Card. | Điều hướng đến đúng trang chi tiết `/products/[id]` tương ứng. | High | **PASS** |
| **TC-CTA-05** | Featured Products | Nút "Xem toàn bộ danh mục" | 1. Click nút "Xem toàn bộ danh mục" ở góc phải tiêu đề Section. | Điều hướng tới `/products`. | Medium | **PASS** |
| **TC-CTA-06** | Infrastructure | Nút "Xem chi tiết kho lạnh" tại Section 4 | 1. Click nút "Xem chi tiết thông số kho lạnh & phòng sạch" ở cuối Section 4. | Điều hướng tới `/infrastructure`. | Medium | **PASS** |
| **TC-DRAWER-01**| RFQ Drawer | Nút đóng Drawer (Icon X) | 1. Mở Drawer giỏ hàng.<br>2. Bấm vào icon dấu X hoặc click vùng mờ (Backdrop) bên ngoài. | Drawer trượt đóng êm ái sang phải, trả lại giao diện trang hiện tại. | High | **PASS** |
| **TC-DRAWER-02**| RFQ Drawer | Nút xóa từng mặt hàng (Trash icon) | 1. Mở Drawer có 2 sản phẩm.<br>2. Click icon thùng rác của mặt hàng thứ nhất. | Mặt hàng đó bị xóa ngay khỏi danh sách; badge Header giảm tương ứng. | High | **PASS** |
| **TC-DRAWER-03**| RFQ Drawer | Nút "Xóa toàn bộ" (Clear All) | 1. Click chữ "Xóa toàn bộ" trong giỏ hàng. | Giỏ hàng rỗng hoàn toàn, xuất hiện màn hình trống kèm nút "Khám phá sản phẩm". | High | **PASS** |
| **TC-DRAWER-04**| RFQ Drawer | Nút "Tiến hành gửi yêu cầu báo giá" | 1. Click nút Primary màu cam trong Drawer. | Drawer đóng lại và chuyển hướng trực tiếp tới trang `/rfq`. | High | **PASS** |
| **TC-PDP-01** | PDP | Chuyển đổi Tab Gallery ảnh | 1. Tại trang chi tiết sản phẩm, click lần lượt 3 tab ảnh (`Ảnh sản phẩm`, `Cận cảnh lát cắt`, `Quy cách đóng gói`). | Khung ảnh chính chuyển đổi ảnh mượt mà, không bị chớp giật hay lỗi 404. | High | **PASS** |
| **TC-PDP-02** | PDP | Nút Stepper Tăng/Giảm số lượng | 1. Bấm nút `+` và `-` tại ô khối lượng dự kiến. | Số lượng tăng/giảm theo từng bước 50kg (hoặc 5 pallet); không cho phép giảm dưới 10. | High | **PASS** |
| **TC-PDP-03** | PDP | Bộ chọn hình thức (Bulk / OEM / Sample) | 1. Bấm chọn giữa 3 nút: "Mua sỉ", "Gia công OEM", "Mẫu thử". | Nút được chọn sáng viền cam và có bóng đổ; trạng thái packaging được cập nhật. | High | **PASS** |
| **TC-PDP-04** | PDP | Nút "Thêm vào giỏ báo giá" tại PDP | 1. Sau khi cấu hình số lượng & hình thức, bấm "Thêm vào giỏ báo giá". | Dữ liệu lưu vào Zustand store, nút chuyển thành "Cập nhật giỏ báo giá", Drawer mở ra. | High | **PASS** |
| **TC-MOB-01** | Mobile Bottom | Nút Hotline trên thanh đáy Mobile | 1. Thu nhỏ màn hình < 768px.<br>2. Click nút "Hotline 0968.508.816". | Gọi trực tiếp đến số điện thoại Hotline. | High | **PASS** |
| **TC-MOB-02** | Mobile Bottom | Nút "Báo giá (X) - Gửi ngay" trên Mobile | 1. Click nút màu cam trên thanh đáy di động. | Mở ngay Drawer báo giá để người dùng thao tác bằng ngón cái (Thumb zone). | High | **PASS** |
| **TC-MOB-03** | Mobile Header | Nút Hamburger Menu | 1. Bấm icon menu 3 gạch trên mobile.<br>2. Bấm vào từng link bên trong drawer menu. | Menu mở trơn tru; khi bấm vào link bất kỳ thì menu tự động đóng lại và chuyển hướng. | High | **PASS** |
| **TC-FOOT-01** | Footer | Toàn bộ liên kết chân trang | 1. Rà soát click lần lượt 12+ links ở 4 cột Footer. | Tất cả dẫn tới đúng URL đích (`/products/durian-fd`, `/about`, `/infrastructure`...); không có liên kết nào bị 404 hoặc rỗng. | High | **PASS** |
| **TC-FOOT-02** | Footer | Liên kết Email xuất khẩu | 1. Click vào `export@vietcoldchain.vn`. | Mở trình soạn thảo email với địa chỉ người nhận `export@vietcoldchain.vn`. | Medium | **PASS** |
| **TC-RULE-01** | Toàn trang | Kiểm tra Quy tắc Nút Đơn nhiệm | 1. Quét toàn bộ màn hình xem có khu vực nào đặt 2 nút Primary màu cam cạnh nhau không. | Mỗi Section chỉ có DUY NHẤT 1 nút Primary cam; nút thứ hai luôn là nút Secondary viền xám hoặc Ghost text. Hoàn toàn thỏa mãn quy chuẩn. | High | **PASS** |

---

## 3. KẾT LUẬN & ĐÁNH GIÁ
- **Tổng số Test Cases:** 36 Test Cases.
- **Tỷ lệ Pass:** 36/36 (100%).
- **Nhận định:** Toàn bộ liên kết nội bộ, liên kết ngoại vi, nút tương tác nghiệp vụ và chuyển đổi ngôn ngữ hoạt động ổn định và chính xác.
