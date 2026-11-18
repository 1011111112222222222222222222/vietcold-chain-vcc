# MEGA PROMPT: HỆ THỐNG KIỂM THỬ TOÀN DIỆN (QA/QC, BOUNDARY VALUE, LOAD/STRESS & UI/UX AUDIT) & XUẤT TÀI LIỆU RA THƯ MỤC `testQA/QC`

## 1. VAI TRÒ & NHIỆM VỤ CỐT LÕI
Bạn đóng vai trò là **Principal QA Automation Architect, Performance Test Engineer & UX Auditor**.
Nhiệm vụ của bạn là rà soát toàn bộ mã nguồn, cấu trúc routing, API endpoints, database connection và giao diện của dự án **Website Vietcold Chain (VCC)**, sau đó thiết lập một bộ kịch bản kiểm thử toàn diện với số lượng Test Case tối đa, bao phủ mọi ngóc ngách và góc khuất kỹ thuật.

**YÊU CẦU LƯU TRỮ BẮT BUỘC (FILE SYSTEM ACTION):**
Bạn PHẢI tạo một thư mục mới ở gốc dự án có tên chính xác là:
`testQA/QC/`
Và xuất toàn bộ các kịch bản kiểm thử thành các file định dạng `.md` (cùng các script test đi kèm) bên trong thư mục `testQA/QC/` theo đúng cấu trúc dưới đây:

```text
testQA/QC/
├── 00_QA_Master_Test_Plan.md                # Tổng quan chiến lược, môi trường & ma trận truy vết (RTM)
├── 01_Link_Button_Routing_TestCases.md      # Kịch bản kiểm tra toàn bộ nút bấm, điều hướng, dead-links, i18n routing
├── 02_Boundary_Value_Equivalence_TestCases.md # Kịch bản kiểm thử giá trị biên (BVA) & phân vùng tương đương cho mọi Input/Form
├── 03_UI_UX_Responsive_AntiOverbox_TestCases.md # Kịch bản kiểm tra UI/UX, chống tràn khung, tông màu, mật độ & ngôn từ
├── 04_Load_Stress_Connection_RateLimit_TestCases.md # Kịch bản chịu tải, kết nối, spam request, DDoS L7 & Message Queue
├── 05_Security_InputSanitization_TestCases.md # Kịch bản kiểm thử bảo mật OWASP, XSS, SQLi, Honeypot, Admin Auth
└── 06_Automated_Test_Scripts_Guide.md       # Code script tự động (Playwright E2E + k6 Load Testing) để chạy thực tế
```

*(Lưu ý: Nếu bạn đang chạy trong môi trường không có quyền ghi file trực tiếp vào ổ cứng, hãy xuất lần lượt nội dung chi tiết của từng file trong khối code markdown kèm lệnh bash `mkdir -p "testQA/QC"` để tôi lưu nhanh).*

---

## 2. CHI TIẾT CÁC HẠNG MỤC PHẢI KIỂM TRA & LÊN TEST CASE (KHÔNG BỎ SÓT)

### HẠNG MỤC A: KIỂM TRA LIÊN KẾT, NÚT BẤM & ĐIỀU HƯỚNG (FILE `01_Link_Button_Routing_TestCases.md`)
Thiết lập tối thiểu **30+ Test Cases** kiểm tra từng nút bấm (Buttons), đường dẫn (Anchor Links `<a>`, `<Link>`), menu và hành động trên toàn bộ các trang:
1. **Header & Footer Navigation:**
   - Logo VCC (`logo_vcc_header.webp`, `logo_vcc_footer.webp`) click vào có về đúng trang chủ theo ngôn ngữ hiện tại (`/vi` hoặc `/en`) không?
   - Các mục Menu (`Trang chủ`, `Về chúng tôi`, `Nông sản sấy`, `Dịch vụ kho lạnh`, `Chứng nhận`, `Liên hệ`) có dẫn tới đúng URL đích không? Có bị lỗi `404 Not Found` hoặc link rỗng `href="#"` / `href=""` không?
   - Trạng thái `Active Link`: Khi đang ở trang nào thì menu trang đó có sáng viền/chữ màu cam nhận diện không?
2. **Chuyển đổi Ngôn ngữ (i18n Routing Persistence):**
   - Đang ở trang chi tiết sản phẩm `/vi/products/mango`, bấm nút chuyển sang `EN` thì hệ thống phải chuyển đúng sang `/en/products/mango` (giữ nguyên ngữ cảnh trang hiện tại), tuyệt đối không được đá văng về trang chủ `/en`.
3. **Nút Hành động Chuyển đổi (CTA & Functional Buttons):**
   - Nút `Thêm vào báo giá (+ RFQ)` trên từng Card sản phẩm: Bấm vào có mở Drawer / tăng số đếm trên Badge giỏ hàng không?
   - Nút `Yêu cầu báo giá ngay` ở Hero Banner có cuộn mượt (smooth scroll) xuống đúng Form RFQ hoặc dẫn sang trang `/rfq-checkout` không?
   - Nút Hotline (`tel:0963543039`), Email (`mailto:...`), WhatsApp/WeChat có mở đúng giao thức ứng dụng liên lạc trên cả Desktop và Mobile không?
   - Kiểm tra **Quy tắc Đơn nhiệm**: Có nút nào bấm vào không có phản hồi, hoặc 1 nút làm 2 việc chồng chéo, hoặc 2 nút Primary màu cam đặt sát nhau gây nhầm lẫn không?

---

### HẠNG MỤC B: KIỂM THỬ GIÁ TRỊ BIÊN - BOUNDARY VALUE ANALYSIS (FILE `02_Boundary_Value_Equivalence_TestCases.md`)
Áp dụng kỹ thuật **Boundary Value Analysis (BVA)** và **Equivalence Partitioning (EP)** để viết tối thiểu **40+ Test Cases** cho mọi ô nhập liệu (Form RFQ, Form Liên hệ, Thanh tìm kiếm, Giỏ hàng, Form Admin CRUD). Với mỗi trường, bắt buộc kiểm tra tại các mốc: `Min - 1`, `Min`, `Min + 1`, `Nominal (Bình thường)`, `Max - 1`, `Max`, `Max + 1`, `Null/Empty`, và `Invalid Format`:
1. **Số lượng đặt hàng / Báo giá (Quantity & MOQ Input):**
   - Giá trị âm (`-1`, `-99999`), giá trị `0`, số thập phân (`1.5`, `0.001`), chữ cái/ký tự đặc biệt (`abc`, `1e5`, `NaN`, `Infinity`).
   - Biên dưới MOQ (ví dụ MOQ = 10 thùng: test nhập `9`, `10`, `11`).
   - Biên trên cực đại (Max Integer: `999,999`, `1,000,000`, `2,147,483,647`, `2,147,483,648` xem có gây tràn số - Integer Overflow ở Backend không).
2. **Trường Họ tên & Tên Công ty (Text Inputs):**
   - Rỗng (`""`), chỉ toàn dấu cách (`"     "`), 1 ký tự (`"A"`), 2 ký tự (Min hợp lệ), 255 ký tự (Max hợp lệ), 256 ký tự (`Max + 1`), và chuỗi siêu dài **10.000 ký tự liên tục không có dấu cách** (kiểm tra cả validation lẫn việc có làm vỡ layout giao diện khi render trong trang Admin không).
   - Tên chứa ký tự Unicode đa quốc gia (tiếng Việt có dấu, tiếng Trung, Ả Rập, Emoji `🏢🍓`).
3. **Trường Email Doanh nghiệp:**
   - Biên độ dài chuẩn RFC 5321: Local-part > 64 ký tự, Domain > 255 ký tự, tổng Email > 320 ký tự.
   - Các định dạng sai biên: thiếu `@`, hai dấu `@@`, dấu chấm ở đầu/cuối (`.abc@domain.com`), tên miền không có TLD (`user@company`), khoảng trắng ở đầu/cuối (`" sales@vcc.vn "`).
4. **Trường Số điện thoại Quốc tế / WhatsApp:**
   - Độ dài biên chuẩn E.164: `6` chữ số (`Min - 1`), `7` chữ số (`Min`), `15` chữ số (`Max`), `16` chữ số (`Max + 1`).
   - Có dấu `+` ở đầu (`+84968508816`), chứa dấu gạch ngang/ngoặc đơn (`+1 (555)