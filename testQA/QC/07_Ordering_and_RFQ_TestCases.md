# BỘ TEST CASE & KẾT QUẢ KIỂM THỬ: CHỨC NĂNG ĐẶT HÀNG & BÁO GIÁ (RFQ)
**Dự án:** Vietcold Chain (VCC) - Hệ thống Nông Sản Cấp Đông, Sấy Thăng Hoa & Kho Lạnh Xuất Khẩu  
**Ngày thực hiện:** 16/11/2026  
**Lệnh chạy kiểm thử tự động:** `npm run test:orders`

---

## 1. TỔNG QUAN KẾT QUẢ KIỂM THỬ (AUTOMATION SUMMARY)

| Chỉ số | Kết quả | Trạng thái |
| :--- | :--- | :--- |
| **Tổng số Test Cases** | **27** | 100% |
| **Số Test Case ĐẠT (PASS)** | **27** | **100%** |
| **Số Test Case LỖI (FAIL)** | **0** | **0%** |
| **Công cụ thực thi** | TypeScript + Zod + Node.js Runner | Sẵn sàng cho CI/CD |

---

## 2. CHI TIẾT BỘ TEST CASES THEO MODULE

### SUITE 1: Quản lý Giỏ Yêu Cầu Báo Giá B2B (RFQ Basket)
- **TC-RFQ-01 [PASS]**: Giỏ hàng RFQ lưu trữ đồng thời nhiều phân loại sản phẩm (Nông sản cấp đông IQF và Sấy thăng hoa chân không).
- **TC-RFQ-02 [PASS]**: Tính tổng sản lượng yêu cầu (kg/tấn) chính xác khi có nhiều mặt hàng.
- **TC-RFQ-03 [PASS]**: Cập nhật sản lượng từng mặt hàng (ví dụ: từ 500kg lên 1.000kg).
- **TC-RFQ-04 [PASS]**: Xóa mặt hàng khỏi giỏ RFQ, cập nhật lại badge giỏ hàng trên Header.

### SUITE 2: Kiểm Tra Ràng Buộc Dữ Liệu & Bảo Mật RFQ (Validation & Bot Protection)
- **TC-RFQ-05 [PASS]**: Payload hợp lệ đầy đủ thông tin (Họ tên, SĐT, Email, Công ty, Cảng nhận hàng, Incoterms) vượt qua schema kiểm duyệt.
- **TC-RFQ-06 [PASS]**: Chặn đơn khi Họ tên người liên hệ < 2 ký tự.
- **TC-RFQ-07 [PASS]**: Chặn đơn khi Số điện thoại không hợp lệ (< 8 ký tự).
- **TC-RFQ-08 [PASS]**: Chặn gửi đơn khi giỏ hàng RFQ rỗng (0 sản phẩm).
- **TC-RFQ-09 [PASS]**: Bẫy chống Bot Spam (Honeypot Trap) tự động phát hiện và chặn các công cụ spam điền form ẩn.

### SUITE 3: Khởi Tạo Đơn & Vòng Đời Trạng Thái Báo Giá (RFQ Lifecycle)
- **TC-RFQ-10 [PASS]**: Tự động sinh mã định danh chuẩn xuất khẩu: `RFQ-YYYY-XXXX` (ví dụ: `RFQ-2026-7892`).
- **TC-RFQ-11 [PASS]**: Kiểm soát quy trình trạng thái đơn hàng hợp lệ:
  $$\text{Chờ tiếp nhận (pending)} \rightarrow \text{Đang liên hệ (contacting)} \rightarrow \text{Đã báo giá (quoted)} \rightarrow \text{Chốt đơn (closed)} \rightarrow \text{Hoàn tất (completed)}$$
- **TC-RFQ-12 [PASS]**: Chặn cập nhật trạng thái không hợp lệ ngoài danh mục quy định.

### SUITE 4: Giỏ Hàng Bán Lẻ Trực Tuyến & Công Thức Tính Tiền (Retail Engine)
- **TC-RET-01 [PASS]**: Danh mục sản phẩm bán lẻ hiển thị đầy đủ các quy cách đóng gói (Túi 50g, 100g, 120g...).
- **TC-RET-02 [PASS]**: Tính toán Tạm tính (Subtotal) chính xác theo đơn giá và số lượng từng loại bao bì.
- **TC-RET-03 [PASS]**: Áp dụng chính sách **Miễn phí vận chuyển (0đ)** cho các đơn hàng từ 200.000đ trở lên.
- **TC-RET-04 [PASS]**: Tính phí vận chuyển tiêu chuẩn 25.000đ cho đơn hàng dưới 200.000đ.
- **TC-RET-05 [PASS]**: Tổng thanh toán cuối cùng = Tạm tính + Phí vận chuyển - Khuyến mãi.

### SUITE 5: Xác Thực Đơn Hàng Bán Lẻ & Các Cổng Thanh Toán
- **TC-RET-06 [PASS]**: Xác thực thành công đơn thanh toán khi nhận hàng (**COD**).
- **TC-RET-07 [PASS]**: Xác thực thành công đơn chuyển khoản tức thì (**VietQR**).
- **TC-RET-08 [PASS]**: Xác thực thành công đơn qua cổng ví điện tử (**ShopeePay**).
- **TC-RET-09 [PASS]**: Chặn tạo đơn khi địa chỉ nhận hàng chưa cụ thể (< 5 ký tự).

### SUITE 6: Đặt Hàng Sỉ Số Lượng Lớn (B2B Bulk Order Modal)
- **TC-BULK-01 [PASS]**: Form tiếp nhận đơn hàng sỉ container/xe tải tiếp nhận thành công khi đáp ứng đủ tiêu chuẩn.
- **TC-BULK-02 [PASS]**: Thực thi chính sách sản lượng tối thiểu (MOQ >= 100kg), từ chối các yêu cầu dưới ngưỡng quy định.

### SUITE 7: Tính Toàn Vẹn Dữ Liệu Danh Mục Sản Phẩm (Catalog Integrity)
- **TC-CAT-01 [PASS]**: Danh mục chứa tối thiểu 4 sản phẩm nông sản cấp đông IQF (Sầu riêng, Xoài, Thanh long, Chanh dây).
- **TC-CAT-02 [PASS]**: Danh mục chứa tối thiểu 5 sản phẩm sấy thăng hoa (Sầu riêng, Xoài, Thanh long, Chuối, Sữa chua).
- **TC-CAT-03 [PASS]**: 100% sản phẩm có thông số kỹ thuật chuẩn quốc tế (Độ ẩm < 4.5% hoặc nhiệt độ -18°C, hạn sử dụng, MOQ, song ngữ VI/EN).
- **TC-CAT-04 [PASS]**: Kiểm soát chặt chẽ thông tin Hotline chính thức `0963543039`.

---

## 3. CÁCH THỰC THI KIỂM THỬ TRONG DỰ ÁN

Để chạy lại toàn bộ bộ test bất kỳ lúc nào, bạn chỉ cần chạy lệnh sau trên Terminal:
```bash
npm run test:orders
```
Hệ thống sẽ chạy kiểm thử tự động, in kết quả chi tiết từng ca kiểm thử và thông báo tổng hợp tỷ lệ đạt 100%.
