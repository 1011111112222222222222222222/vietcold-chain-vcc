# BUSINESS REQUIREMENTS DOCUMENT (BRD)
## PROJECT: VIETCOLD CHAIN WEBSITE SYSTEM (VCC PROJECT)

---

## 1. Business Objectives (Mục tiêu kinh doanh)

Dự án xây dựng nền tảng website cho **Vietcold Chain (VCC)** nhằm phục vụ chuyển đổi số hoạt động xúc tiến thương mại và mở rộng mạng lưới giao thương toàn cầu. Các mục tiêu kinh doanh cụ thể bao gồm:

* **BO-01: Định vị và quảng bá thương hiệu đa năng lực (Brand Awareness)**
  * Xây dựng hình ảnh doanh nghiệp trực tuyến chuyên nghiệp, hiện đại, uy tín cho **Vietcold Chain** và thương hiệu đối tác sản xuất thiết bị **Phan Bach Refrigeration**.
  * Định vị thế mạnh kép của doanh nghiệp: vừa sở hữu năng lực công nghệ lạnh công nghiệp chế biến sâu, vừa cung cấp chuỗi sản phẩm nông sản chế biến giá trị gia tăng cao.

* **BO-02: Quảng bá năng lực kỹ thuật và giải pháp thiết bị công nghiệp (Machinery & Solutions Showcase)**
  * Trưng bày năng lực chế tạo, cung ứng và chuyển giao công nghệ đối với các hệ thống cấp đông nhanh rời (IQF - Individual Quick Freezing), kho lạnh, máy sấy thăng hoa (Freeze Drying) và dây chuyền nhiệt lạnh công nghiệp từ Phan Bach Refrigeration.
  * Cung cấp hồ sơ năng lực dự án (portfolio), thông số kỹ thuật chuẩn hóa để tiếp cận các đối tác doanh nghiệp (B2B).

* **BO-03: Xúc tiến thương mại ngành hàng nông sản chế biến (FMCG / Dried Fruits Promotion)**
  * Quảng bá các dòng sản phẩm nông sản và chế phẩm sấy chất lượng cao, đặc biệt là các mặt hàng sấy thăng hoa tiêu biểu: sầu riêng sấy thăng hoa, sữa chua sấy thăng hoa, thanh long sấy, xoài sấy dẻo/sấy giòn.
  * Giới thiệu quy chuẩn chất lượng, tiêu chuẩn an toàn thực phẩm (HACCP, ISO, FDA, Halal...) nhằm tạo niềm tin đối với thị trường quốc tế.

* **BO-04: Mở rộng thị trường và kết nối giao thương quốc tế (Global Trade Connection)**
  * Tạo kênh kết nối thương mại 24/7 trực tiếp giữa Vietcold Chain và các nhà nhập khẩu, nhà phân phối, chuỗi siêu thị và đối tác thương mại trên toàn cầu.
  * Cung cấp kênh đặt hàng trực tuyến linh hoạt, cho phép đối tác tra cứu sản phẩm trưng bày, gửi yêu cầu báo giá (RFQ) và khởi tạo đơn đặt hàng nhanh chóng.

---

## 2. Stakeholder Analysis (Phân tích các bên liên quan)

Để đảm bảo hệ thống đáp ứng đúng kỳ vọng của các đối tượng tham gia, bảng phân tích các bên liên quan (Stakeholders) được thiết lập như sau:

| STT | Nhóm Stakeholder | Quy mô / Đối tượng cụ thể | Vai trò & Trách nhiệm chính | Nhu cầu cốt lõi trên hệ thống |
| :---: | :--- | :--- | :--- | :--- |
| **01** | **Khách hàng quốc tế & trong nước (End Users / Buyers)** | - Ước tính phục vụ từ 1.000.000+ lượt tiếp cận/người dùng toàn cầu.<br>- Đối tác B2B (Nhà nhập khẩu, thu mua, đại lý).<br>- Khách hàng B2C/B2B2C mua lẻ thử nghiệm. | - Tìm kiếm thông tin nhà cung cấp.<br>- Tra cứu sản phẩm nông sản sấy và máy móc thiết bị.<br>- Gửi thông tin đơn hàng / yêu cầu giao thương. | - Giao diện thân thiện, đa ngôn ngữ, tốc độ tải nhanh toàn cầu.<br>- Xem catalog chi tiết (mô tả, quy cách đóng gói, thông số kỹ thuật).<br>- Tính năng Giỏ hàng (Cart) và Đặt hàng (Checkout/RFQ Order).<br>- Quản lý tài khoản cá nhân, theo dõi trạng thái đơn hàng và lịch sử giao dịch.<br>- Kênh liên hệ, gửi form hỗ trợ trực tiếp. |
| **02** | **Nhân viên Vận hành / Bán hàng (Sales & Operations Team)** | - Đội ngũ Sales xuất khẩu & nội địa.<br>- Nhân viên quản trị kho hàng/đơn hàng. | - Tiếp nhận yêu cầu báo giá và đơn đặt hàng.<br>- Phản hồi khách hàng và xử lý hợp đồng giao thương. | - Dashboard theo dõi số lượng và danh sách đơn đặt hàng theo thời gian thực.<br>- Bộ lọc đơn hàng (theo trạng thái, khu vực địa lý, loại sản phẩm).<br>- Xuất dữ liệu đơn hàng (Excel/PDF) để phối hợp với bộ phận logistics/sản xuất.<br>- Nhận thông báo (email/hệ thống) khi có đơn đặt hàng mới. |
| **03** | **Quản trị viên hệ thống (Content & System Admin)** | - Nhân sự phụ trách Marketing, IT nội bộ của Vietcold Chain. | - Quản trị thông tin sản phẩm, bài viết và cấu hình hệ thống website. | - Giao diện CMS (Content Management System) dễ dùng:<br>&nbsp;&nbsp;+ Thêm/sửa/xóa sản phẩm trái cây sấy và máy móc IQF/Freeze.<br>&nbsp;&nbsp;+ Cập nhật banner, trang giới thiệu công ty, tin tức hội chợ thương mại.<br>&nbsp;&nbsp;+ Quản lý danh sách tài khoản khách hàng, phân quyền truy cập. |
| **04** | **Ban Giám đốc (Business Owners / Executives)** | - Ban lãnh đạo Vietcold Chain & Phan Bach Refrigeration. | - Phê duyệt định hướng kinh doanh, hình ảnh thương hiệu và ngân sách đầu tư. | - Báo cáo tổng quan về lượng truy cập, tỷ lệ chuyển đổi và số lượng đơn hàng tiềm năng.<br>- Bảo đảm hình ảnh thương hiệu nhất quán, chuyên nghiệp trên trường quốc tế. |

---

### Ghi chú liên kết kỹ thuật & Phạm vi sơ bộ
Dựa trên phân tích 2 mục trên, phạm vi các phân hệ chức năng tương ứng được sơ bộ xác định gồm:
1. **Module Hiển thị (Public Portal):** Trang chủ, Giới thiệu (VCC & Phan Bach), Catalog sản phẩm (Trái cây sấy & Máy lạnh IQF/Freeze), Tin tức/Dự án tiêu biểu, Trang liên hệ.
2. **Module Thương mại (Commerce Engine):** Danh mục sản phẩm, Giỏ hàng, Đặt hàng/Gửi yêu cầu RFQ, Cổng quản lý tài khoản khách hàng (Member Portal).
3. **Module Quản trị (Admin Portal):** Quản lý sản phẩm, Quản lý đơn hàng (Order Management), Quản trị tài khoản, Thống kê báo cáo đơn hàng.

## 3. Project Scope

### **1. In-Scope (Thuộc phạm vi triển khai)**
* **Hệ thống Đa ngôn ngữ (Multilingual):** Hỗ trợ tối thiểu 2 ngôn ngữ: Tiếng Việt (VI) và Tiếng Anh (EN). Khả năng mở rộng thêm các ngôn ngữ khác trong tương lai.
* **Trang chủ & Giới thiệu:** Trưng bày profile doanh nghiệp, năng lực cốt lõi của Vietcold Chain và các giải pháp lạnh công nghiệp của Phan Bach Refrigeration.
* **Catalog Sản phẩm:** Danh mục trực quan phân tách rõ 2 nhóm: Thiết bị/Dây chuyền lạnh (máy IQF, Freeze...) và Nông sản sấy (sầu riêng, xoài, thanh long, sữa chua sấy thăng hoa...).
* **Cơ chế Đặt hàng & Báo giá (Request for Quote / Order Inquiry):** Khách hàng chọn mặt hàng, số lượng và gửi đơn hàng về hệ thống. **Không tích hợp cổng thanh toán trực tuyến** (Sales sẽ tiếp nhận, liên hệ trực tiếp chốt đơn giá, điều khoản vận chuyển và ngày giờ giao hàng).
* **Quản lý Tài khoản Khách hàng:** Đăng ký, đăng nhập, cập nhật thông tin liên hệ và theo dõi danh sách các đơn hàng/yêu cầu báo giá đã gửi.
* **Biểu mẫu Liên hệ & Hỗ trợ:** Tiếp nhận phản hồi, tư vấn thương mại quốc tế.
* **Trang Quản trị Hệ thống (Admin Portal):** Dành riêng cho Quản trị viên (Admin) quản lý nội dung, danh mục sản phẩm, theo dõi và cập nhật trạng thái đơn đặt hàng, quản lý danh sách người dùng.

### **2. Out-of-Scope (Nằm ngoài phạm vi triển khai đợt này)**
* Tích hợp cổng thanh toán trực tuyến tự động (như Visa/Mastercard, PayPal, VnPay, Stripe).
* Tích hợp API tự động tính phí và theo dõi vận chuyển của các đơn vị logistics bên thứ ba (3PL/quốc tế).
* Phân quyền chuyên sâu nhiều cấp độ phòng ban (giai đoạn này chỉ cần tài khoản Quản trị hệ thống chung).

---

## 4. Functional Requirements

### **Module 1: Đa ngôn ngữ & Giao diện chung (General & Multilingual)**

| Mã yêu cầu | Tên chức năng | Mô tả chi tiết | Mức độ ưu tiên |
| :--- | :--- | :--- | :--- |
| **FR-01.1** | Chuyển đổi ngôn ngữ | Người dùng có thể chuyển đổi linh hoạt giữa Tiếng Việt (VI) và Tiếng Anh (EN) trên mọi trang. Hệ thống ghi nhớ ngôn ngữ được chọn qua phiên duyệt web. | High |
| **FR-01.2** | Định vị thương hiệu kép | Header và Footer hiển thị rõ sự liên kết giữa thương hiệu Vietcold Chain và dây chuyền Phan Bach Refrigeration; hiển thị thông tin liên hệ, hotline, email quốc tế. | High |

### **Module 2: Quản lý & Trưng bày Sản phẩm (Product Catalog)**

| Mã yêu cầu | Tên chức năng | Mô tả chi tiết | Mức độ ưu tiên |
| :--- | :--- | :--- | :--- |
| **FR-02.1** | Danh mục phân cấp | Phân loại rõ ràng 2 nhóm sản phẩm chính:<br>1. *Thiết bị & Dây chuyền lạnh công nghiệp:* Máy IQF, kho lạnh, máy cấp đông...<br>2. *Thực phẩm & Nông sản sấy:* Sầu riêng sấy thăng hoa, thanh long sấy, xoài sấy, sữa chua sấy... | High |
| **FR-02.2** | Chi tiết sản phẩm | Hiển thị hình ảnh độ phân giải cao, tên sản phẩm (đa ngôn ngữ), quy cách đóng gói, thông số kỹ thuật (với máy móc), mô tả công nghệ sấy và hướng dẫn sử dụng. | High |
| **FR-02.3** | Nút hành động tương ứng | - **Nông sản sấy:** Nút "Thêm vào đơn hàng" (chọn số lượng/quy cách).<br>- **Máy móc công nghiệp:** Nút "Yêu cầu báo giá" (kèm popup để nhập thông số công suất cần tư vấn). | High |
| **FR-02.4** | Tìm kiếm & Bộ lọc | Tìm kiếm theo từ khóa sản phẩm, lọc theo danh mục hoặc công nghệ chế biến. | Medium |

### **Module 3: Giỏ hàng & Quy trình Gửi Đơn (Order & Inquiry Workflow)**

| Mã yêu cầu | Tên chức năng | Mô tả chi tiết | Mức độ ưu tiên |
| :--- | :--- | :--- | :--- |
| **FR-03.1** | Quản lý Giỏ hàng | Khách xem lại danh sách mặt hàng đã chọn, điều chỉnh số lượng hoặc xóa mặt hàng trước khi gửi. | High |
| **FR-03.2** | Form Thông tin đặt hàng | Khách nhập thông tin giao dịch gồm: Họ tên, Tên công ty (nếu là đối tác B2B), Email, Số điện thoại/WhatsApp/WeChat, Địa chỉ nhận hàng, Quốc gia và Ghi chú đặc biệt. | High |
| **FR-03.3** | Gửi đơn & Tiếp nhận (Không thanh toán) | Khi khách bấm "Gửi đơn hàng / Gửi yêu cầu":<br>1. Hệ thống tạo mã đơn hàng mới với trạng thái ban đầu: `Chờ Sales liên hệ`.<br>2. Hiển thị thông báo: *"Cảm ơn quý khách. Bộ phận kinh doanh sẽ liên hệ để xác nhận giá, phương thức thanh toán và thời gian giao nhận."*<br>3. Gửi email xác nhận tự động tới khách hàng và email thông báo đơn mới tới hòm thư của công ty. | High |

### **Module 4: Quản lý Tài khoản Khách hàng (User Accounts)**

| Mã yêu cầu | Tên chức năng | Mô tả chi tiết | Mức độ ưu tiên |
| :--- | :--- | :--- | :--- |
| **FR-04.1** | Đăng ký & Đăng nhập | Đăng ký tài khoản qua Email/Mật khẩu; cho phép đặt hàng với tư cách khách (Guest) hoặc người dùng đã đăng nhập. | Medium |
| **FR-04.2** | Hồ sơ cá nhân | Lưu thông tin liên hệ, tên tổ chức/doanh nghiệp và địa chỉ để tự động điền vào các lần đặt sau. | Medium |
| **FR-04.3** | Lịch sử Đơn hàng | Khách hàng theo dõi danh sách các đơn hàng đã gửi và trạng thái xử lý hiện tại (VD: *Đang xử lý, Sales đã liên hệ, Đã xác nhận, Hoàn tất*). | Medium |

### **Module 5: Trang Quản trị Hệ thống (Admin Portal)**

| Mã yêu cầu | Tên chức năng | Mô tả chi tiết | Mức độ ưu tiên |
| :--- | :--- | :--- | :--- |
| **FR-05.1** | Đăng nhập Quản trị | Quản trị viên đăng nhập an toàn vào khu vực quản trị riêng biệt (`/admin`). | High |
| **FR-05.2** | Quản lý Đơn đặt hàng | - Xem danh sách toàn bộ đơn hàng/yêu cầu báo giá sắp xếp theo thời gian mới nhất.<br>- Xem chi tiết: mặt hàng, số lượng, thông tin người đặt, ghi chú.<br>- Cập nhật trạng thái đơn hàng (`Mới tiếp nhận` -> `Sales đang liên hệ` -> `Đã chốt đơn & hẹn giao` -> `Hoàn tất` / `Đã hủy`).<br>- Ghi chú nội bộ cho từng đơn hàng (VD: ngày giờ hẹn giao, phương thức chốt tiền). | High |
| **FR-05.3** | Quản lý Sản phẩm (CRUD) | Thêm, sửa, xóa, ẩn/hiển thị sản phẩm; tải ảnh đại diện/gallery; cập nhật nội dung mô tả ở cả 2 ngôn ngữ (VI/EN). | High |
| **FR-05.4** | Quản lý Danh bạ Khách hàng | Xem danh sách khách hàng đã đăng ký hoặc đã từng gửi đơn, tìm kiếm thông tin liên hệ khi cần. | Medium |

### **Module 6: Liên hệ & Hỗ trợ (Contact & Inquiries)**

| Mã yêu cầu | Tên chức năng | Mô tả chi tiết | Mức độ ưu tiên |
| :--- | :--- | :--- | :--- |
| **FR-06.1** | Biểu mẫu liên hệ chung | Form nhận thông tin từ đối tác muốn hợp tác phân phối hoặc cần tư vấn kỹ thuật chuyên sâu về máy IQF. Dữ liệu gửi thẳng về email quản trị. | High |
| **FR-06.2** | Bản đồ & Kênh liên lạc nhanh | Tích hợp Google Map địa chỉ văn phòng/nhà máy, nút liên hệ nhanh qua hotline, email hoặc ứng dụng nhắn tin. | Low |

## 4. Non-Functional Requirements (Yêu cầu phi chức năng)

### **1. Performance & Latency (Hiệu năng & Tốc độ tải trang)**

| Mã Yêu Cầu | Tiêu Chí Kỹ Thuật | Ngưỡng Định Lượng (Threshold / Target) | Giải Pháp Kỹ Thuật Dự Kiến |
| :--- | :--- | :--- | :--- |
| **NFR-PERF-01** | **Thời gian tải trang ban đầu (Initial Page Load)** | $\le$ 2.0 giây trong nước (Việt Nam) và $\le$ 3.0 giây trên toàn cầu đối với mạng 4G/Băng thông rộng tiêu chuẩn. | Áp dụng lazy loading cho ảnh độ phân giải cao; nén ảnh sang định dạng WebP/AVIF; nén mã nguồn (Gzip/Brotli). |
| **NFR-PERF-02** | **Chỉ số Core Web Vitals (Chuẩn Google Quốc tế)** | - **LCP (Largest Contentful Paint):** $\le$ 2.5s.<br>- **INP (Interaction to Next Paint):** $\le$ 200ms.<br>- **CLS (Cumulative Layout Shift):** $\le$ 0.1. | Tối ưu hóa render-blocking resources; pre-load font và critical CSS. |
| **NFR-PERF-03** | **Thời gian phản hồi API (API Response Time)** | $\le$ 500ms cho 95% số yêu cầu (95th percentile) với các tác vụ đọc danh mục, chi tiết sản phẩm; $\le$ 1s cho tác vụ gửi đơn hàng. | Thiết lập cơ chế In-memory Caching (Redis/Memcached) cho danh mục sản phẩm và dữ liệu tĩnh. |
| **NFR-PERF-04** | **Phân phối nội dung toàn cầu (Global CDN)** | 100% tài nguyên tĩnh (Images, CSS, JS, Fonts) phải được phân phối qua CDN đa điểm (Cloudflare, AWS CloudFront hoặc tương đương). | Giảm tải trực tiếp cho Server gốc (Origin Server); giảm độ trễ (latency) cho khách truy cập từ châu Âu, Mỹ, Trung Quốc. |

---

### **2. Scalability, Concurrency & High Availability (Khả năng chịu tải & Chống sập)**

| Mã Yêu Cầu | Tiêu Chí Kỹ Thuật | Ngưỡng Định Lượng (Threshold / Target) | Giải Pháp Kỹ Thuật Dự Kiến |
| :--- | :--- | :--- | :--- |
| **NFR-SCALE-01** | **Khả năng chịu tải đồng thời (Concurrent Users)** | Chịu tải tối thiểu **1.000 Concurrent Users** (tương đương $\ge$ 5.000 Requests/phút) ở chế độ thông thường mà không suy giảm hiệu năng quá 20%. | Thiết kế kiến trúc Stateless application; sẵn sàng tách biệt Application Server và Database Server. |
| **NFR-SCALE-02** | **Tự động co giãn (Auto-Scaling)** | Khả năng mở rộng quy mô tức thì khi lưu lượng truy cập tăng đột biến (chiến dịch hội chợ thương mại quốc tế, chạy ads). | Triển khai trên nền tảng Cloud (AWS/Google Cloud/DigitalOcean) hỗ trợ Auto-scaling Group hoặc Container (Docker/Kubernetes). |
| **NFR-SCALE-03** | **Tính sẵn sàng của hệ thống (Availability / Uptime)** | Cam kết SLA đạt tối thiểu **99.9% Uptime** (tổng thời gian ngưng hoạt động không kế hoạch $\le$ 43.8 phút/tháng). | Thiết lập Load Balancer phân tải qua ít nhất 2 phiên bản máy chủ (Redundancy) ở vùng khả dụng khác nhau nếu ngân sách cho phép. |
| **NFR-SCALE-04** | **Bảo vệ chống nghẽn tác vụ gửi đơn (Order Bottleneck Prevention)** | Ngăn chặn hiện tượng nghẽn đơn hoặc mất đơn khi có nhiều đối tác gửi RFQ/Order cùng một thời điểm. | Sử dụng hàng đợi tin nhắn (Message Queue như RabbitMQ/Redis Queue) để xử lý việc lưu đơn và gửi email ngầm (Asynchronous processing). |

---

### **3. Backup, Disaster Recovery & Data Integrity (Sao lưu & Phục hồi thảm họa)**

| Mã Yêu Cầu | Tiêu Chí Kỹ Thuật | Ngưỡng Định Lượng (Threshold / Target) | Giải Pháp Kỹ Thuật Dự Kiến |
| :--- | :--- | :--- | :--- |
| **NFR-DR-01** | **Mục tiêu điểm khôi phục dữ liệu (RPO - Recovery Point Objective)** | $\le$ 24 giờ đối với dữ liệu hệ thống thông thường; $\le$ 1 giờ đối với dữ liệu đơn hàng và danh bạ khách hàng. | Thiết lập cơ chế sao lưu CSDL (Database Backup) định kỳ hằng ngày và Transaction Log Backup/Snapshot theo chu kỳ ngắn. |
| **NFR-DR-02** | **Thời gian khôi phục hệ thống (RTO - Recovery Time Objective)** | Khôi phục hoạt động toàn bộ website trong vòng $\le$ 2 giờ kể từ khi máy chủ gốc gặp sự cố phần cứng hoặc thảm họa trung tâm dữ liệu. | Lưu trữ bản sao lưu ngoài hạ tầng chính (Off-site / Cloud Storage độc lập như Amazon S3) kèm kịch bản khôi phục (Runbook). |
| **NFR-DR-03** | **Tính toàn vẹn dữ liệu (Data Integrity)** | Đảm bảo tính toàn vẹn tuyệt đối của các đơn đặt hàng và thông tin khách hàng, không bị ghi đè, trùng lặp hay mất dữ liệu khi gián đoạn mạng. | Áp dụng triệt để ACID transactions cho mọi thao tác ghi dữ liệu đơn hàng. |

---

### **4. Security & Compliance (Bảo mật & Tuân thủ)**

| Mã Yêu Cầu | Tiêu Chí Kỹ Thuật | Chi Tiết Thực Hiện |
| :--- | :--- | :--- |
| **NFR-SEC-01** | **Mã hóa dữ liệu truyền tải** | Bắt buộc 100% kết nối sử dụng giao thức HTTPS với chứng chỉ SSL/TLS phiên bản tối thiểu TLS 1.2 (khuyến nghị TLS 1.3). Tự động điều hướng HTTP sang HTTPS (HSTS). |
| **NFR-SEC-02** | **Bảo mật Form & Chống SPAM** | Tích hợp giải pháp reCAPTCHA v3 hoặc Cloudflare Turnstile vô hình trên toàn bộ form Đặt hàng, Yêu cầu báo giá và Liên hệ nhằm chặn triệt để bot spam/flood dữ liệu. |
| **NFR-SEC-03** | **Chống tấn công từ chối dịch vụ (DDoS Protection)** | Tích hợp lớp phòng thủ DDoS ở tầng Network và Application (L3/L4/L7) thông qua Cloudflare hoặc WAF của nhà cung cấp Cloud. |
| **NFR-SEC-04** | **Phòng chống các lỗ hổng OWASP Top 10** | Hệ thống phải được kiểm thử và miễn nhiễm trước các tấn công: SQL Injection, Cross-Site Scripting (XSS), Cross-Site Request Forgery (CSRF), và Path Traversal. |
| **NFR-SEC-05** | **Bảo mật khu vực Quản trị (Admin Panel)** | - Giới hạn số lần đăng nhập sai (tối đa 5 lần, khóa tạm thời 15 phút để chống Brute-force).<br>- Tự động đăng xuất sau 30 phút không hoạt động (Session Timeout).<br>- Lưu vết toàn bộ hành động nhạy cảm (Audit Logs: thêm/sửa/xóa sản phẩm, hủy/sửa trạng thái đơn hàng). |
| **NFR-SEC-06** | **Mã hóa dữ liệu nhạy cảm (Data at Rest)** | Mật khẩu tài khoản phải được băm một chiều an toàn bằng thuật toán chuẩn công nghiệp (Bcrypt hoặc Argon2 với Salt). Không lưu trữ mật khẩu ở dạng plain text. |

---

### **5. Usability, Compatibility & SEO (Khả dụng, Tương thích & Tối ưu hóa)**

| Mã Yêu Cầu | Tiêu Chí Kỹ Thuật | Chi Tiết Thực Hiện |
| :--- | :--- | :--- |
| **NFR-USE-01** | **Responsive Design (Đa thiết bị)** | Giao diện hiển thị chuẩn xác, không bị vỡ layout trên các độ phân giải: Mobile (từ 360px), Tablet (từ 768px), và Desktop (lên đến 4K). Tối ưu giao diện thao tác chạm (Touch-friendly). |
| **NFR-USE-02** | **Khả năng tương thích trình duyệt (Cross-browser)** | Hoạt động đồng nhất trên các phiên bản mới nhất của Chrome, Edge, Safari, Firefox và Samsung Internet. |
| **NFR-USE-03** | **Cấu trúc dữ liệu & SEO Quốc tế** | - Cấu trúc thẻ `hreflang` chuẩn xác cho 2 phiên bản Tiếng Việt (`vi-vn`) và Tiếng Anh (`en-us`).<br>- Hỗ trợ Schema.org (Product, Organization, BreadcrumbList) phục vụ Google hiển thị Rich Snippets.<br>- Tự động sinh `sitemap.xml` và cấu hình tệp `robots.txt` chuẩn SEO. |

---

### **6. Monitoring & Alerting (Giám sát & Cảnh báo sự cố)**

| Mã Yêu Cầu | Tiêu Chí Kỹ Thuật | Chi Tiết Thực Hiện |
| :--- | :--- | :--- |
| **NFR-MON-01** | **Giám sát thời gian thực (Uptime Monitoring)** | Thiết lập công cụ kiểm tra Uptime tự động theo chu kỳ mỗi 1 - 5 phút (UptimeRobot, Better Uptime hoặc AWS CloudWatch). |
| **NFR-MON-02** | **Cơ chế cảnh báo sự cố khẩn cấp (Emergency Alerting)** | Khi website gặp lỗi 5xx, mất kết nối CSDL hoặc CPU/RAM máy chủ vượt quá 90% liên tục trong 5 phút, hệ thống tự động bắn thông báo khẩn qua Telegram/Email cho bộ phận kỹ thuật để xử lý ngay lập tức. |

### **7. Defense Buffer & DDoS Mitigation (Vùng đệm phòng thủ & Chống tấn công từ chối dịch vụ)**

| Mã Yêu Cầu | Tiêu Chí Kỹ Thuật | Ngưỡng Định Lượng / Cơ Chế Thực Hiện | Mục Đích Phòng Thủ |
| :--- | :--- | :--- | :--- |
| **NFR-BUF-01** | **Vùng đệm Reverse Proxy & Edge Shield** | Triển khai mô hình Reverse Proxy đứng trước Application Server (sử dụng Cloudflare Enterprise/Pro hoặc NGINX/Envoy Proxy). Giấu 100% IP gốc của máy chủ ứng dụng (Origin Cloaking). | Toàn bộ traffic phải đi qua vùng đệm kiểm duyệt trước khi chạm tới mã nguồn backend; hacker không thể tấn công trực diện vào IP máy chủ. |
| **NFR-BUF-02** | **Lọc tấn công DDoS Đa tầng (L3/L4 & L7)** | - **Tầng mạng (L3/L4 - SYN/UDP Flood):** Tự động hấp thụ và triệt tiêu tại hạ tầng Anycast Edge của CDN/Cloudflare.<br>- **Tầng ứng dụng (L7 - HTTP Flood/Slowloris):** Bật WAF (Web Application Firewall) nhận diện các mẫu request bất thường, chặn tự động các user-agent của tool hack/botnet. | Chống sập băng thông mạng và ngăn các đợt request rác làm tràn bộ nhớ (RAM/Socket) của server. |
| **NFR-BUF-03** | **Cơ chế Ngắt mạch khẩn cấp (Circuit Breaker)** | Tích hợp Circuit Breaker Pattern (ví dụ: resilience4j hoặc middleware tương đương). Khi tỷ lệ lỗi kết nối hoặc thời gian chờ Database vượt quá 70% trong 10 giây, hệ thống tạm thời trả về giao diện tĩnh (Fallback Page/Queue Room). | Ngăn chặn hiện tượng lỗi dây chuyền (Cascading Failure), giữ cho máy chủ không bị chết hoàn toàn mà có thời gian tự hồi phục. |

---

### **8. Anti-Abuse, Rate Limiting & User Spam Prevention (Chống lạm dụng & Ngăn 1 user spam làm tê liệt hệ thống)**

| Mã Yêu Cầu | Tiêu Chí Kỹ Thuật | Ngưỡng Định Lượng / Cơ Chế Thực Hiện | Mục Đích Phòng Thủ |
| :--- | :--- | :--- | :--- |
| **NFR-SPAM-01** | **Giới hạn tần suất chung (Global Rate Limiting)** | Giới hạn tối đa **60 requests/phút** trên mỗi địa chỉ IP đối với các trang tĩnh/trang xem sản phẩm. Vượt ngưỡng sẽ trả về mã lỗi `HTTP 429 Too Many Requests`. | Ngăn chặn việc người dùng hoặc crawler dùng tool cào dữ liệu liên tục gây nghẽn CPU. |
| **NFR-SPAM-02** | **Kiểm soát nghẽn Form Đặt hàng & RFQ (Strict Action Throttling)** | - Mỗi IP chỉ được bấm gửi đơn đặt hàng/yêu cầu báo giá tối đa **3 lần / 10 phút**.<br>- Mỗi tài khoản đăng nhập chỉ được gửi tối đa **5 đơn / 1 giờ**.<br>- Thiết lập cơ chế khóa tạm thời nút bấm (Debounce 5 giây) sau khi người dùng click "Gửi đơn" để chống double-click/spam click liên tục. | Ngăn chặn việc 1 người dùng chạy script spam hàng nghìn đơn hàng rác làm tràn bảng đơn hàng trong CSDL. |
| **NFR-SPAM-03** | **Bẫy Bot vô hình (Honeypot Technique)** | Cài đặt các trường dữ liệu ẩn (hidden field - người dùng không thấy nhưng bot sẽ tự động điền). Nếu form submit có chứa dữ liệu ở trường này, hệ thống âm thầm hủy request mà không kích hoạt xử lý backend. | Tiêu diệt bot spam tự động ngay lập tức mà không làm phiền người dùng thực bằng captcha phức tạp. |
| **NFR-SPAM-04** | **Vùng đệm Hàng đợi xử lý đơn (Message Queue Buffer)** | Khi khách bấm "Gửi đơn hàng", backend **không ghi trực tiếp vào Database chính và không gửi email tức thì**. Dữ liệu được đẩy vào hàng đợi trung gian (Redis Queue / RabbitMQ / AWS SQS) để một Worker ngầm lấy ra xử lý tuần tự theo nhịp ổn định. | **Bảo vệ Database tuyệt đối:** Dù kẻ xấu có bypass để đẩy 10.000 đơn trong 1 giây, máy chủ CSDL vẫn không bị sập do không phải chịu tải tức thời; email server không bị đánh dấu là spam. |
| **NFR-SPAM-05** | **Bảo vệ cổng tìm kiếm (Search Endpoint Throttling)** | Tính năng tìm kiếm sản phẩm phải áp dụng Rate Limiting tối đa **20 truy vấn/phút/IP** và yêu cầu độ dài từ khóa tối thiểu 2 ký tự. | Ngăn ngừa việc spam các câu lệnh tìm kiếm nặng làm kiệt quệ tài nguyên quét Full-text search của Database. |
| **NFR-SPAM-06** | **Tự động đưa IP vào danh sách đen (Auto Blacklisting)** | Nếu 1 địa chỉ IP gửi request sai cú pháp liên tục hoặc vi phạm Rate Limit quá 3 lần liên tiếp, WAF sẽ tự động ban IP đó trong vòng 24 giờ. | Triệt tiêu tận gốc hành vi cố tình quấy phá hệ thống. |

### **9. Kiểm soát rủi ro theo mô hình phân tầng (Layered Security & Risk Mitigation Matrix)**

Bảng phân tích vector tấn công, điểm lỗi hệ thống (Single Point of Failure) và biện pháp kỹ thuật tương ứng từ Tầng 1 đến Tầng 7 của mô hình OSI:

| Phân tầng (OSI Layer) | Vector rủi ro kỹ thuật | Mức độ tác động | Cơ chế kiểm soát & Giải pháp kỹ thuật |
| :--- | :--- | :--- | :--- |
| **Layer 1: Physical** | Gián đoạn nguồn điện, đứt gãy kết nối mạng vật lý, sự cố phần cứng lưu trữ tại trung tâm dữ liệu. | Critical | Triển khai trên hạ tầng Tier-3+ Data Center; cấu hình dự phòng phần cứng chuẩn N+1; lưu trữ sử dụng RAID kép kết hợp sao lưu ngoài site (Off-site replication). |
| **Layer 2: Data Link** | Broadcast Storm, MAC Flooding, ARP Spoofing trong mạng nội bộ máy chủ. | High | Thiết lập Virtual Private Cloud (VPC) cô lập cụm máy chủ cơ sở dữ liệu; bật Dynamic ARP Inspection (DAI) và Port Security trên switch ảo. |
| **Layer 3: Network** | Tấn công cạn kiệt băng thông: ICMP Flood, UDP Amplification, IP Spoofing. | Critical | Sử dụng hạ tầng mạng Anycast; định tuyến lưu lượng qua hệ thống lọc biên (Edge Mitigation Infrastructure) của nhà cung cấp Cloud/CDN; kích hoạt cơ chế tự động hủy gói tin rác (BGP Blackholing). |
| **Layer 4: Transport** | Tấn công cạn kiệt tài nguyên phiên kết nối: SYN Flood, ACK Flood, TCP Connection Exhaustion. | High | Kích hoạt SYN Cookies trên nhân hệ điều hành máy chủ; cấu hình giảm TCP Keep-Alive Timeout; phân tách điểm kết thúc phiên (TCP Termination) tại tầng Load Balancer/Reverse Proxy. |
| **Layer 5: Session** | Tràn bộ nhớ phiên người dùng (Session Memory Exhaustion), Session Hijacking. | Medium | Quản lý phiên tập trung trên hệ thống phân tán (Distributed Cache - Redis) có thiết lập thời gian hết hạn (TTL 30 phút); tự động khởi tạo lại Session ID sau mỗi lần xác thực. |
| **Layer 6: Presentation** | Tấn công cạn kiệt tài nguyên xử lý mã hóa (SSL/TLS Exhaustion), tấn công qua tệp dữ liệu có kích thước bất thường (Large Body Payload). | High | Cấu hình TLS Offloading tại Reverse Proxy/CDN để giải phóng tải CPU cho máy chủ ứng dụng; thiết lập giới hạn kích thước gói tin gửi lên (Request Payload Limiting: $\le$ 2MB cho dữ liệu văn bản, $\le$ 10MB cho tệp đính kèm). |
| **Layer 7: Application** | - Tấn công từ chối dịch vụ tầng ứng dụng: HTTP Flood, Slowloris.<br>- Lạm dụng chức năng: Gửi biểu mẫu (Form submission) tần suất cao.<br>- Các lỗ hổng bảo mật tiêu chuẩn theo danh mục OWASP Top 10 (SQLi, XSS, CSRF). | Critical | - **Web Application Firewall (WAF):** Kiểm tra và lọc lưu lượng theo danh mục quy tắc (Rule set) phát hiện hành vi bất thường.<br>- **Rate Limiting:** Áp dụng giới hạn tần suất truy vấn theo địa chỉ IP và phiên làm việc.<br>- **Asynchronous Processing:** Sử dụng Message Queue (RabbitMQ/Redis Streams) làm vùng đệm cho các tác vụ ghi cơ sở dữ liệu và gửi thông báo qua email.<br>- **Phòng chống tự động hóa (Bot Management):** Tích hợp giải pháp đánh giá rủi ro tương tác (CAPTCHA phân tích rủi ro vô hình) và honeypot fields. |

## 5. Assumptions and Constraints (Giả định và Ràng buộc)

### **1. Assumptions (Giả định của dự án)**

Phần này ghi nhận các điều kiện được giả định là đúng và sẵn sàng trong suốt vòng đời dự án; nếu các giả định này thay đổi, tiến độ và phạm vi kỹ thuật có thể phải điều chỉnh tương ứng:

* **AS-01 (Cung cấp tư liệu & Bản dịch):** Doanh nghiệp (Vietcold Chain / Phan Bach Refrigeration) chịu trách nhiệm cung cấp đầy đủ thông số kỹ thuật máy móc, catalog sản phẩm sấy, hình ảnh chất lượng cao và nội dung văn bản chuẩn xác cho cả 2 ngôn ngữ (Tiếng Việt và Tiếng Anh).
* **AS-02 (Quy trình chốt đơn ngoài hệ thống):** Toàn bộ quy trình đàm phán giá, điều khoản Incoterms, ký kết hợp đồng, xuất hóa đơn và xử lý thanh toán tài chính được thực hiện độc lập bởi đội ngũ Sales/Kế toán bên ngoài hệ thống website.
* **AS-03 (Năng lực tiếp nhận của nhân sự):** Bộ phận kinh doanh cam kết theo dõi hòm thư và hệ thống quản trị định kỳ để phản hồi các yêu cầu báo giá/đơn hàng mới trong khung thời gian quy định (Service Level Agreement nội bộ: 24 - 48 giờ làm việc).
* **AS-04 (Môi trường mạng quốc tế):** Giả định người dùng cuối truy cập thông qua hạ tầng mạng Internet tiêu chuẩn; website không chịu trách nhiệm đối với các hạn chế do chính sách tường lửa quốc gia đặc thù (trừ khi có yêu cầu cấu hình riêng cho thị trường cụ thể).

---

### **2. Constraints (Ràng buộc của dự án)**

Các giới hạn mang tính bắt buộc mà giải pháp triển khai phải tuân thủ nghiêm ngặt:

* **CO-01 (Ràng buộc thanh toán & Giao vận):** Hệ thống không tích hợp cổng thanh toán trực tuyến (Payment Gateway) và không tích hợp API bên thứ ba để tính toán cước vận chuyển tự động trong giai đoạn này.
* **CO-02 (Ràng buộc phân quyền quản trị):** Giai đoạn hiện tại chỉ hỗ trợ một vai trò quản trị duy nhất (Administrator Role) với đầy đủ quyền hạn vận hành; chưa triển khai mô hình phân quyền nhiều nhánh phòng ban (Role-Based Access Control - RBAC chi tiết).
* **CO-03 (Ràng buộc hạ tầng & Vị trí máy chủ):** Máy chủ ứng dụng và cơ sở dữ liệu phải được đặt tại Data Center hỗ trợ tuyến băng thông quốc tế ổn định, bắt buộc tích hợp CDN đa điểm để giải quyết bài toán độ trễ cho người dùng ngoài lãnh thổ Việt Nam.
* **CO-04 (Ràng buộc bảo mật & Tuân thủ dữ liệu):** Dữ liệu khách hàng quốc tế gửi qua form liên hệ và đơn hàng phải được lưu trữ mã hóa và tuân thủ các nguyên tắc bảo vệ thông tin cá nhân cơ bản; không chia sẻ cho bên thứ ba.
* **CO-05 (Ràng buộc ngân sách & Giấy phép):** Giải pháp kỹ thuật ưu tiên tối ưu chi phí vận hành hạ tầng định kỳ; việc mở rộng thêm các dịch vụ Cloud tính phí nâng cao (WAF chuyên sâu, CDN băng thông lớn) sẽ phụ thuộc vào ngân sách được phê duyệt của từng giai đoạn.

---

## **Glossary (Bảng thuật ngữ)**

Bảng định nghĩa các thuật ngữ viết tắt, khái niệm kỹ thuật và nghiệp vụ được sử dụng xuyên suốt tài liệu:

| Thuật ngữ / Từ viết tắt | Tên đầy đủ (Tiếng Anh) | Định nghĩa & Ngữ cảnh sử dụng trong dự án |
| :--- | :--- | :--- |
| **BRD** | Business Requirements Document | Tài liệu đặc tả yêu cầu kinh doanh, làm căn cứ nghiệm thu phạm vi và tính năng hệ thống giữa doanh nghiệp và đội ngũ phát triển. |
| **B2B** | Business-to-Business | Mô hình kinh doanh thương mại giữa doanh nghiệp với doanh nghiệp (áp dụng cho xuất khẩu máy móc và đơn hàng nông sản số lượng lớn). |
| **B2C** | Business-to-Consumer | Mô hình kinh doanh trực tiếp đến người tiêu dùng cuối (áp dụng cho nhóm khách hàng lẻ mua sản phẩm sấy). |
| **RFQ** | Request for Quote | Quy trình gửi yêu cầu báo giá từ khách hàng tiềm năng đến bộ phận kinh doanh, thay thế cho cơ chế thanh toán giỏ hàng trực tiếp. |
| **IQF** | Individual Quick Freezing | Công nghệ cấp đông nhanh từng cá thể; nhóm dây chuyền máy móc công nghiệp cốt lõi của Phan Bach Refrigeration. |
| **Freeze Drying** | Freeze Drying Technology | Công nghệ sấy thăng hoa chân không ở nhiệt độ âm sâu; áp dụng cho dòng sản phẩm sầu riêng, xoài, thanh long, sữa chua. |
| **CDN** | Content Delivery Network | Mạng lưới máy chủ bộ nhớ đệm phân tán toàn cầu, tối ưu hóa tốc độ tải trang và giảm tải cho máy chủ gốc (Origin Server). |
| **WAF** | Web Application Firewall | Tường lửa tầng ứng dụng (Layer 7), kiểm soát và lọc các gói tin HTTP/HTTPS độc hại nhằm ngăn ngừa tấn công mạng và bot spam. |
| **Rate Limiting** | Rate Limiting | Cơ chế kiểm soát và giới hạn số lượng yêu cầu (requests) một địa chỉ IP hoặc tài khoản có thể gửi lên hệ thống trong một đơn vị thời gian. |
| **Queue / Message Queue** | Message Queue | Hàng đợi lưu trữ thông điệp bất đồng bộ (như RabbitMQ/Redis Streams), đóng vai trò vùng đệm tiếp nhận đơn hàng trước khi ghi vào cơ sở dữ liệu. |
| **RPO** | Recovery Point Objective | Giới hạn tổn thất dữ liệu tối đa chấp nhận được tính theo thời gian khi xảy ra sự cố kỹ thuật. |
| **RTO** | Recovery Time Objective | Khoảng thời gian mục tiêu tối đa để khôi phục toàn bộ dịch vụ website trở lại hoạt động bình thường sau sự cố. |
| **CRUD** | Create, Read, Update, Delete | Bốn thao tác dữ liệu cơ bản trên trang Quản trị (Admin Portal): Khởi tạo, Truy vấn, Cập nhật và Xóa. |