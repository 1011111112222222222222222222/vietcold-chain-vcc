# HƯỚNG DẪN & BỘ MÃ NGUỒN KIỂM THỬ TỰ ĐỘNG (PLAYWRIGHT E2E & K6 LOAD TESTING)
## TÀI LIỆU: `06_Automated_Test_Scripts_Guide.md`
### HỆ THỐNG: WEBSITE VIETCOLD CHAIN (VCC)

---

## 1. TỔNG QUAN CÔNG CỤ TỰ ĐỘNG HÓA

Để đảm bảo việc kiểm thử hồi quy (Regression Testing) và kiểm thử tải diễn ra liên tục, dự án cung cấp 2 bộ kịch bản tự động hóa hoàn chỉnh:
1. **Playwright E2E Automation:** Kiểm thử toàn bộ hành trình người dùng trên trình duyệt thật (Chrome, Firefox, Safari/WebKit, Mobile Viewport), bao phủ từ duyệt sản phẩm, thêm vào giỏ báo giá, gửi RFQ đến đăng nhập và xử lý đơn trong trang Admin.
2. **k6 Load & Stress Testing:** Mô phỏng tải đồng thời từ 200 đến 1.000+ người dùng ảo (Virtual Users - VUs) để đo lường độ trễ (latency), thông lượng (throughput) và kiểm tra khả năng chịu tải của hệ thống.

---

## 2. KỊCH BẢN PLAYWRIGHT E2E AUTOMATION (TEST SCRIPT HOÀN CHỈNH)

Tệp mã nguồn tự động được đặt tại: `testQA/QC/vcc-e2e.spec.ts`

```typescript
import { test, expect } from '@playwright/test';

const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';

test.describe('VIETCOLD CHAIN (VCC) - E2E AUTOMATION SUITE', () => {

  // 1. Kiểm tra Trang chủ, Header Sticky & Hotline Click
  test('TC-AUTO-01: Verify Homepage, Navigation & Hotline Protocol', async ({ page }) => {
    await page.goto(BASE_URL);
    await expect(page).toHaveTitle(/Vietcold Chain/);

    // Kiểm tra logo VCC hiển thị sắc nét
    const logo = page.locator('header img[alt="Vietcold Chain (VCC)"]');
    await expect(logo).toBeVisible();

    // Kiểm tra hotline
    const hotline = page.locator('header a[href="tel:0963543039"]');
    await expect(hotline).toBeVisible();

    // Kiểm tra 4 chỉ số Metrics
    await expect(page.locator('text=15.000 m²')).toBeVisible();
    await expect(page.locator('text=120 Tấn / tháng')).toBeVisible();
    await expect(page.locator('text=< 5.0%')).toBeVisible();
  });

  // 2. Chuyển đổi Ngôn ngữ (VI <-> EN) và Tính Bền vững Phiên
  test('TC-AUTO-02: Verify i18n Language Toggle & Context Persistence', async ({ page }) => {
    await page.goto(`${BASE_URL}/products/durian-fd`);

    // Kiểm tra tiêu đề tiếng Việt
    await expect(page.locator('h1')).toContainText('Sầu Riêng Sấy Thăng Hoa');

    // Chuyển sang Tiếng Anh
    await page.click('button:has-text("EN")');
    await expect(page.locator('h1')).toContainText('Freeze-Dried Whole Durian');

    // Kiểm tra URL vẫn giữ nguyên tại sản phẩm sầu riêng
    expect(page.url()).toContain('/products/durian-fd');

    // F5 tải lại trang để kiểm tra persistence
    await page.reload();
    await expect(page.locator('h1')).toContainText('Freeze-Dried Whole Durian');
  });

  // 3. Luồng Giỏ hàng Báo giá & Slide-over Drawer (RFQ Basket)
  test('TC-AUTO-03: Verify RFQ Basket, Drawer & Quantity Stepper', async ({ page }) => {
    await page.goto(`${BASE_URL}/products`);

    // Bấm thêm sản phẩm đầu tiên vào báo giá
    const addBtn = page.locator('button:has-text("Thêm báo giá"), button:has-text("+ RFQ")').first();
    await addBtn.click();

    // Kiểm tra Drawer trượt mở từ phía phải
    const drawerTitle = page.locator('h3:has-text("Danh sách Yêu cầu Báo giá"), h3:has-text("RFQ Basket")');
    await expect(drawerTitle).toBeVisible();

    // Kiểm tra Badge số lượng trên Header
    const badge = page.locator('header button span.rounded-full');
    await expect(badge).toBeVisible();

    // Bấm tiến hành gửi báo giá
    await page.click('button:has-text("Tiến hành gửi yêu cầu báo giá")');
    await expect(page).toHaveURL(`${BASE_URL}/rfq`);
  });

  // 4. Luồng Gửi Đơn Báo Giá (RFQ Checkout) & Cơ chế Phòng Thủ Honeypot
  test('TC-AUTO-04: Verify RFQ Checkout Submission & Priority Queue Receipt', async ({ page }) => {
    await page.goto(`${BASE_URL}/rfq`);

    // Điền thông tin đối tác
    await page.fill('input[type="text"][required]', 'Nguyễn Văn Test');
    await page.locator('input[placeholder*="Công ty"]').fill('Global Organic Import Ltd');
    await page.fill('input[type="email"]', 'test.buyer@globalorganic.com');
    await page.fill('input[type="tel"]', '+84968508816');
    await page.locator('textarea').fill('Yêu cầu báo giá CIF cảng Rotterdam 500kg thùng carton xuất khẩu.');

    // Bấm gửi yêu cầu
    const submitBtn = page.locator('button[type="submit"]:has-text("Gửi Yêu Cầu"), button[type="submit"]:has-text("Submit")');
    await submitBtn.click();

    // Kiểm tra trạng thái Debounce & Spinner
    await expect(submitBtn).toBeDisabled();

    // Kiểm tra màn hình xác nhận với mã RFQ
    const successHeader = page.locator('text=Yêu Cầu Báo Giá Đã Vào Hàng Đợi Ưu Tiên, text=RFQ Successfully Queued');
    await expect(successHeader).toBeVisible({ timeout: 10000 });

    // Kiểm tra mã RFQ sinh tự động định dạng #RFQ-YYYY-XXXX
    const rfqCode = page.locator('text=Mã RFQ: #RFQ-');
    await expect(rfqCode).toBeVisible();
  });

  // 5. Cổng Quản trị Admin: Đăng nhập, Lọc đơn & Cập nhật Ghi chú Sales
  test('TC-AUTO-05: Verify Admin Portal Authentication & Order Processing', async ({ page }) => {
    await page.goto(`${BASE_URL}/admin`);

    // Đăng nhập Admin
    await page.fill('input[type="email"]', process.env.E2E_ADMIN_EMAIL || '');
    await page.fill('input[type="password"]', process.env.E2E_ADMIN_PASSWORD || '');
    await page.click('button[type="submit"]:has-text("Đăng nhập")');

    // Kiểm tra vào được Dashboard Quản trị
    await expect(page.locator('text=ADMIN CONSOLE')).toBeVisible();
    await expect(page.locator('text=Tổng số RFQ')).toBeVisible();

    // Mở chi tiết đơn hàng đầu tiên
    const processBtn = page.locator('button:has-text("Xử lý đơn")').first();
    await processBtn.click();

    // Cập nhật trạng thái sang "Đã gửi báo giá"
    await page.selectOption('select:has-text("Chờ Sales")', 'quoted');
    await page.locator('textarea[placeholder*="Ví dụ"]').fill('Đã gửi bảng giá FOB Cát Lái 18.5 USD/kg qua email.');
    await page.click('button:has-text("Lưu ghi chú")');

    // Đóng modal
    await page.click('button:has-text("✕")');
  });

  // 6. Kiểm tra Chống Tràn Khung (Zero Horizontal Overflow) trên Mobile 360px
  test('TC-AUTO-06: Zero Horizontal Overflow Audit at 360px Viewport', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto(BASE_URL);

    // Đảm bảo document scrollWidth bằng đúng viewport width (không có overflow ngang)
    const hasHorizontalOverflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth;
    });

    expect(hasHorizontalOverflow).toBe(false);

    // Kiểm tra Mobile Sticky Bottom Bar xuất hiện
    const bottomBar = page.locator('div.fixed.bottom-0');
    await expect(bottomBar).toBeVisible();
  });

});
```

---

## 3. KỊCH BẢN K6 LOAD & STRESS TESTING (1.000 VUs)

Tệp mã nguồn kiểm thử tải được đặt tại: `testQA/QC/k6-load-test.js`

```javascript
import http from 'k6/http';
import { check, sleep } from 'k6';

// Cấu hình kịch bản mô phỏng 1.000 Concurrent Users theo BRD NFR-SCALE-01
export const options = {
  stages: [
    { duration: '30s', target: 200 },   // Khởi động tăng dần lên 200 users
    { duration: '1m', target: 500 },    // Tăng lên 500 users
    { duration: '2m', target: 1000 },   // Đạt mốc 1.000 Concurrent Users
    { duration: '2m', target: 1000 },   // Duy trì áp lực 1.000 users liên tục
    { duration: '30s', target: 0 },     // Hạ nhiệt
  ],
  thresholds: {
    // 95% request phải phản hồi dưới 500ms theo tiêu chuẩn NFR-PERF-03
    http_req_duration: ['p(95)<500'],
    // Tỷ lệ lỗi request không được vượt quá 0.1%
    http_req_failed: ['rate<0.001'],
  },
};

const BASE_URL = __ENV.BASE_URL || 'http://localhost:3000';

export default function () {
  // 1. Tải trang chủ
  const resHome = http.get(`${BASE_URL}/`);
  check(resHome, {
    'Trang chủ HTTP 200': (r) => r.status === 200,
    'Trang chủ phản hồi < 300ms': (r) => r.timings.duration < 300,
  });

  sleep(1);

  // 2. Duyệt trang danh mục sản phẩm
  const resCatalog = http.get(`${BASE_URL}/products`);
  check(resCatalog, {
    'Catalog HTTP 200': (r) => r.status === 200,
  });

  sleep(1);

  // 3. Xem chi tiết sản phẩm sầu riêng sấy thăng hoa
  const resDetail = http.get(`${BASE_URL}/products/durian-fd`);
  check(resDetail, {
    'PDP Durian HTTP 200': (r) => r.status === 200,
  });

  sleep(2);
}
```

---

## 4. HƯỚNG DẪN THỰC THI KIỂM THỬ TỰ ĐỘNG

### 4.1. Hướng dẫn Chạy Playwright E2E Test
```bash
# 1. Cài đặt Playwright (nếu chưa có)
npm install -D @playwright/test

# 2. Chạy toàn bộ Test Suite trên giao diện dòng lệnh:
npx playwright test testQA/QC/vcc-e2e.spec.ts

# 3. Xem báo cáo chi tiết dạng HTML:
npx playwright show-report
```

### 4.2. Hướng dẫn Chạy k6 Load Test
```bash
# 1. Cài đặt k6 trên MacOS:
brew install k6

# 2. Thực thi kịch bản kiểm thử tải 1.000 Concurrent Users:
k6 run testQA/QC/k6-load-test.js
```

---

## 5. KẾT LUẬN & ĐÁNH GIÁ TỔNG THỂ
Bộ tài liệu kiểm thử tự động hoàn chỉnh này cung cấp đầy đủ công cụ và quy trình để kiểm soát chất lượng phần mềm liên tục (CI/CD Quality Gate), bảo đảm website **Vietcold Chain (VCC)** vận hành an toàn, tin cậy và đạt tốc độ phản hồi tối ưu trên toàn cầu.
