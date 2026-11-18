import { test, expect } from '@playwright/test';

const BASE_URL = 'http://localhost:3000';

test.describe('VIETCOLD CHAIN (VCC) - E2E AUTOMATION SUITE', () => {

  // Test 1: Trang chủ & Các chỉ số năng lực
  test('TC-AUTO-01: Verify Homepage, Navigation & Metrics Bar', async ({ page }) => {
    await page.goto(BASE_URL);
    await expect(page).toHaveTitle(/Vietcold Chain/);

    // Kiểm tra logo VCC Header
    const logo = page.locator('header img[alt="Vietcold Chain (VCC)"]').first();
    await expect(logo).toBeVisible();

    // Kiểm tra liên kết Hotline
    const hotline = page.locator('header a[href="tel:0963543039"]').first();
    await expect(hotline).toBeVisible();

    // Kiểm tra các chỉ số KPI
    await expect(page.locator('text=15.000 m²')).toBeVisible();
    await expect(page.locator('text=120 Tấn / tháng')).toBeVisible();
    await expect(page.locator('text=< 5.0%').first()).toBeVisible();
    await expect(page.locator('text=24 - 48 Giờ').first()).toBeVisible();
  });

  // Test 2: Chuyển đổi ngôn ngữ song ngữ VI/EN
  test('TC-AUTO-02: Verify i18n Language Toggle & Context Persistence', async ({ page }) => {
    await page.goto(`${BASE_URL}/products/durian-fd`);

    // Kiểm tra tiêu đề tiếng Việt ban đầu
    const h1 = page.locator('h1');
    await expect(h1).toContainText('Sầu Riêng Sấy Thăng Hoa');

    // Chuyển đổi sang EN
    await page.locator('button:text-is("EN")').first().click();
    await expect(h1).toContainText('Freeze-Dried Whole Durian');

    // Kiểm tra URL giữ nguyên
    expect(page.url()).toContain('/products/durian-fd');

    // Tải lại trang kiểm tra tính bền vững
    await page.reload();
    await expect(h1).toContainText('Freeze-Dried Whole Durian');

    // Đổi lại VI
    await page.locator('button:text-is("VI")').first().click();
    await expect(h1).toContainText('Sầu Riêng Sấy Thăng Hoa');
  });

  // Test 3: Giỏ hàng RFQ Drawer & Thêm sản phẩm
  test('TC-AUTO-03: Verify RFQ Basket, Drawer & Navigation to Checkout', async ({ page }) => {
    await page.goto(`${BASE_URL}/products/durian-fd`);

    // Bấm nút thêm vào báo giá trên trang chi tiết sản phẩm
    const addBtn = page.locator('button:has-text("Thêm vào giỏ báo giá"), button:has-text("Thêm báo giá")').first();
    await addBtn.click();

    // Drawer xuất hiện
    const drawerTitle = page.locator('h3:has-text("Danh sách Yêu cầu Báo giá"), h3:has-text("RFQ Basket")');
    await expect(drawerTitle).toBeVisible();

    // Bấm nút chuyển sang trang checkout
    const checkoutBtn = page.locator('button:has-text("Tiến hành gửi yêu cầu báo giá")');
    await checkoutBtn.click();

    await expect(page).toHaveURL(`${BASE_URL}/rfq`);
  });

  // Test 4: Điền thông tin RFQ & Tiếp nhận vào hàng đợi
  test('TC-AUTO-04: Verify RFQ Checkout Submission & Priority Queue Screen', async ({ page }) => {
    // Thêm 1 sản phẩm trước
    await page.goto(`${BASE_URL}/products/durian-fd`);
    await page.click('button:has-text("Thêm vào giỏ báo giá")');
    
    // Vào trang RFQ
    await page.goto(`${BASE_URL}/rfq`);

    // Điền form thông tin (chỉ điền các ô visible, bỏ qua honeypot ẩn)
    await page.locator('input[type="text"]:visible').first().fill('Nguyễn Văn QA');
    await page.locator('input[type="text"]:visible').nth(1).fill('Công ty TNHH Phân Phối Toàn Cầu');
    await page.locator('input[type="email"]:visible').fill('qa.buyer@globalfood.com');
    await page.locator('input[type="tel"]:visible').fill('0963543039');
    await page.locator('textarea:visible').first().fill('Báo giá CIF cảng Singapore 500kg đóng thùng carton.');

    // Bấm gửi yêu cầu
    const submitBtn = page.locator('button[type="submit"]:has-text("Gửi Yêu Cầu Báo Giá B2B")');
    await submitBtn.click();

    // Màn hình xác nhận thành công xuất hiện
    const successTitle = page.locator('text=Yêu Cầu Báo Giá Đã Vào Hàng Đợi Ưu Tiên');
    await expect(successTitle).toBeVisible({ timeout: 8000 });

    // Kiểm tra hiển thị mã RFQ
    const rfqCode = page.locator('text=Mã RFQ: #RFQ-');
    await expect(rfqCode).toBeVisible();
  });

  // Test 5: Cổng Quản trị Admin: Đăng nhập & Xử lý trạng thái đơn
  test('TC-AUTO-05: Verify Admin Authentication & Order Status Updating', async ({ page }) => {
    await page.goto(`${BASE_URL}/admin`);

    // Đăng nhập
    await page.fill('input[type="email"]', process.env.E2E_ADMIN_EMAIL || '');
    await page.fill('input[type="password"]', process.env.E2E_ADMIN_PASSWORD || '');
    await page.click('button[type="submit"]:has-text("Đăng nhập")');

    // Kiểm tra vào được giao diện Admin
    await expect(page.locator('text=ADMIN CONSOLE')).toBeVisible();

    // Bấm xử lý đơn hàng đầu tiên
    const processBtn = page.locator('button:has-text("Xử lý đơn")').first();
    await processBtn.click();

    // Cập nhật trạng thái
    await page.locator('select').last().selectOption('quoted');
    await page.locator('textarea').last().fill('Đã gửi báo giá FOB Cát Lái 19.5 USD/kg ngày 22/10.');
    await page.click('button:has-text("Lưu ghi chú")');

    // Đóng popup
    await page.click('button:has-text("✕")');
  });

  // Test 6: Kiểm tra Chống Tràn Khung (Zero Horizontal Overflow) trên Mobile 360px
  test('TC-AUTO-06: Verify Zero Horizontal Overflow at 360px Mobile Viewport', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto(BASE_URL);

    // Chạy kiểm tra overflow ngang
    const hasHorizontalOverflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth;
    });

    expect(hasHorizontalOverflow).toBe(false);

    // Kiểm tra thanh Mobile Bottom Bar xuất hiện
    const bottomBar = page.locator('div.fixed.bottom-0');
    await expect(bottomBar).toBeVisible();
  });

  // Test 7: Kiểm tra Gian hàng Bán lẻ (/shop) & Thêm vào giỏ hàng bán lẻ
  test('TC-AUTO-07: Verify Retail Store /shop Page & Add To Cart', async ({ page }) => {
    await page.goto(`${BASE_URL}/shop`);

    // Kiểm tra tab Mua hàng đang active
    await expect(page.locator('header a[href="/shop"]')).toBeVisible();

    // Kiểm tra tiêu đề trang bán lẻ
    await expect(page.locator('text=Nông sản sấy giòn tan')).toBeVisible();

    // Kiểm tra danh sách sản phẩm bán lẻ
    await expect(page.locator('text=Sầu Riêng Ri6 Sấy Thăng Hoa Nguyên Múi')).toBeVisible();

    // Thêm sản phẩm vào giỏ hàng bán lẻ
    const addBtn = page.locator('button:has-text("Thêm vào giỏ")').first();
    await addBtn.click();

    // Toast thông báo xuất hiện
    await expect(page.locator('text=Đã thêm').first()).toBeVisible();
  });

});
