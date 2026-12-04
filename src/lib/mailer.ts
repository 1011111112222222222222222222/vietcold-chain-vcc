import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: Number(process.env.SMTP_PORT) === 465,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const vnd = (n: unknown) =>
  new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(
    Number(n) || 0
  );

const esc = (s: unknown) =>
  String(s ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!)
  );

const PAYMENT_LABEL: Record<string, string> = {
  rfq: "Báo giá theo yêu cầu",
  cod: "Thanh toán khi nhận hàng (COD)",
  vietqr: "Chuyển khoản VietQR",
  shopee: "Shopee",
};

function buildHtml(o: any, forAdmin = false) {
  const isRetail = o.orderType === "B2C_RETAIL";
  const td = "padding:8px;border:1px solid #ddd";
  const items: any[] = Array.isArray(o.items) ? o.items : [];

  const rows = items
    .map((i) => {
      const detail = [i.optionLabel, i.packaging, i.customNotes]
        .filter(Boolean)
        .map(esc)
        .join(" · ");
      return `
      <tr>
        <td style="${td}">${esc(i.productTitleVi)}
          ${detail ? `<br/><small style="color:#666">${detail}</small>` : ""}
        </td>
        <td style="${td};text-align:center">${esc(i.quantity)}${i.unit ? " " + esc(i.unit) : ""}</td>
        ${
          isRetail
            ? `<td style="${td};text-align:right">${vnd(i.price)}</td>
               <td style="${td};text-align:right">${vnd(Number(i.price) * Number(i.quantity))}</td>`
            : ""
        }
      </tr>`;
    })
    .join("");

  const totals = isRetail
    ? `
    <table style="width:100%;margin-top:8px">
      <tr><td align="right">Tạm tính: ${vnd(o.subtotal)}</td></tr>
      <tr><td align="right">Phí vận chuyển: ${vnd(o.shippingFee)}</td></tr>
      ${Number(o.discount) > 0 ? `<tr><td align="right">Giảm giá: -${vnd(o.discount)}</td></tr>` : ""}
      <tr><td align="right" style="font-size:16px"><b>Tổng cộng: ${vnd(o.total)}</b></td></tr>
    </table>`
    : `<p style="color:#555">Đây là yêu cầu báo giá. Đội ngũ kinh doanh sẽ liên hệ và gửi báo giá chi tiết cho bạn sớm nhất.</p>`;

  const title = forAdmin
    ? `Đơn hàng mới #${esc(o.orderNumber)}`
    : isRetail
    ? "Cảm ơn bạn đã đặt hàng!"
    : "Chúng tôi đã nhận yêu cầu báo giá của bạn!";

  return `
  <div style="font-family:Arial,sans-serif;max-width:640px;margin:auto;color:#222">
    <h2>${title}</h2>
    <p>Mã đơn: <b>#${esc(o.orderNumber)}</b></p>
    <table style="border-collapse:collapse;width:100%">
      <thead>
        <tr style="background:#f5f5f5">
          <th style="${td}">Sản phẩm</th>
          <th style="${td}">Số lượng</th>
          ${isRetail ? `<th style="${td}">Đơn giá</th><th style="${td}">Thành tiền</th>` : ""}
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
    ${totals}
    <h3>Thông tin khách hàng</h3>
    <p>
      Họ tên: ${esc(o.customerName)}<br/>
      Email: ${esc(o.customerEmail) || "(không cung cấp)"}<br/>
      SĐT: ${esc(o.customerPhone)}<br/>
      ${o.customerCompany ? `Công ty: ${esc(o.customerCompany)}<br/>` : ""}
      ${o.customerTaxId ? `MST: ${esc(o.customerTaxId)}<br/>` : ""}
      ${o.address ? `Địa chỉ: ${esc(o.address)}<br/>` : ""}
      ${o.incoterms ? `Incoterms: ${esc(o.incoterms)}<br/>` : ""}
      ${o.paymentMethod ? `Thanh toán: ${esc(PAYMENT_LABEL[o.paymentMethod] ?? o.paymentMethod)}<br/>` : ""}
      ${o.notes ? `Ghi chú: ${esc(o.notes)}` : ""}
    </p>
  </div>`;
}

export async function sendOrderEmails(order: any) {
  const isRetail = order.orderType === "B2C_RETAIL";
  const adminEmail = process.env.ADMIN_EMAIL || process.env.SMTP_USER;
  const customerEmail = String(order.customerEmail ?? "").trim();
  const hasCustomerEmail = EMAIL_REGEX.test(customerEmail);

  console.log(">>> [mailer] bắt đầu. Khách:", customerEmail || "(trống)", "| Admin:", adminEmail || "(CHƯA CẤU HÌNH)");
  console.log(">>> [mailer] SMTP:", process.env.SMTP_HOST, process.env.SMTP_PORT, "| user:", process.env.SMTP_USER ? "có" : "THIẾU", "| pass:", process.env.SMTP_PASS ? "có" : "THIẾU", "| from:", process.env.MAIL_FROM ? "có" : "THIẾU");

  const tasks: Promise<unknown>[] = [];

  if (hasCustomerEmail) {
    tasks.push(
      transporter.sendMail({
        from: process.env.MAIL_FROM,
        to: customerEmail,
        subject: isRetail
          ? `Xác nhận đơn hàng #${order.orderNumber}`
          : `Đã nhận yêu cầu báo giá #${order.orderNumber}`,
        html: buildHtml(order),
      })
    );
  }

  if (adminEmail) {
    tasks.push(
      transporter.sendMail({
        from: process.env.MAIL_FROM,
        to: adminEmail,
        ...(hasCustomerEmail ? { replyTo: customerEmail } : {}),
        subject: `[Đơn mới] #${order.orderNumber} - ${order.customerName}`,
        html: buildHtml(order, true),
      })
    );
  }

  if (tasks.length === 0) {
    console.error(">>> [mailer] KHÔNG có người nhận nào (thiếu ADMIN_EMAIL/SMTP_USER và khách không nhập email)");
    return;
  }

  const results = await Promise.allSettled(tasks);
  results.forEach((r, idx) => {
    if (r.status === "rejected") console.error(`>>> [mailer] mail #${idx + 1} LỖI:`, r.reason);
    else console.log(`>>> [mailer] mail #${idx + 1} gửi OK`);
  });
}

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

const RETAIL_STEPS = [
  { key: "pending", label: "Đã đặt hàng" },
  { key: "confirmed", label: "Đã xác nhận" },
  { key: "preparing", label: "Đang chuẩn bị" },
  { key: "shipping", label: "Đang giao" },
  { key: "delivered", label: "Đã giao" },
];

const STATUS_MAIL: Record<string, { subject: string; title: string; message: string }> = {
  confirmed: {
    subject: "Đơn hàng #{code} đã được xác nhận",
    title: "Đơn hàng đã được xác nhận",
    message: "Vietcold Chain đã xác nhận đơn hàng và đang chuẩn bị hàng cho bạn.",
  },
  preparing: {
    subject: "Đơn hàng #{code} đang được chuẩn bị",
    title: "Đơn hàng đang được chuẩn bị",
    message: "Hàng hóa của bạn đã được xác nhận và đang được đóng gói cẩn thận.",
  },
  shipping: {
    subject: "Đơn hàng #{code} đang được giao",
    title: "Đơn hàng đang trên đường giao đến bạn",
    message: "Vui lòng giữ điện thoại để nhận cuộc gọi từ đơn vị vận chuyển.",
  },
  delivered: {
    subject: "Đơn hàng #{code} đã giao thành công",
    title: "Giao hàng thành công",
    message: "Cảm ơn bạn đã mua sắm tại Vietcold Chain. Hẹn gặp lại bạn!",
  },
  cancelled: {
    subject: "Đơn hàng #{code} đã bị hủy",
    title: "Đơn hàng đã bị hủy",
    message: "Nếu bạn cần hỗ trợ, vui lòng liên hệ hotline hoặc trả lời email này.",
  },
  contacting: {
    subject: "Yêu cầu báo giá #{code} đang được tiếp nhận",
    title: "Nhân viên kinh doanh đã tiếp nhận báo giá",
    message: "Chúng tôi đang tổng hợp nhu cầu và chuẩn bị thông tin báo giá phù hợp cho bạn.",
  },
  quoted: {
    subject: "Vietcold Chain đã gửi báo giá #{code}",
    title: "Báo giá của bạn đã sẵn sàng",
    message: "Vui lòng xem báo giá trong email hoặc liên hệ nhân viên kinh doanh để xác nhận.",
  },
  closed: {
    subject: "Yêu cầu báo giá #{code} đã hoàn tất",
    title: "Yêu cầu báo giá đã hoàn tất",
    message: "Cảm ơn bạn đã quan tâm đến Vietcold Chain.",
  },
};

function buildTimeline(status: string) {
  if (status === "cancelled") return "";
  const current = RETAIL_STEPS.findIndex((s) => s.key === status);
  if (current < 0) return "";
  return `
  <table style="width:100%;margin:16px 0;text-align:center;font-size:12px"><tr>
    ${RETAIL_STEPS.map((s, i) => {
      const done = i <= current;
      return `<td style="width:20%">
        <div style="width:28px;height:28px;line-height:28px;border-radius:50%;margin:0 auto 6px;
          background:${done ? "#ee4d2d" : "#ddd"};color:#fff;font-weight:bold">${done ? "✓" : i + 1}</div>
        <span style="color:${done ? "#222" : "#999"}">${s.label}</span></td>`;
    }).join("")}
  </tr></table>`;
}

function trackUrl(o: any) {
  return `${SITE_URL}/shop/track?code=${encodeURIComponent(o.orderNumber)}`;
}

export async function sendOrderStatusEmail(order: any) {
  const info = STATUS_MAIL[order.status];
  const to = String(order.customerEmail ?? "").trim();
  if (!info || !EMAIL_REGEX.test(to)) return;

  const html = `
  <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;color:#222">
    <h2 style="color:#ee4d2d">${esc(info.title)}</h2>
    <p>Xin chào <b>${esc(order.customerName)}</b>,</p>
    <p>${esc(info.message)}</p>
    ${buildTimeline(order.status)}
    <p>Mã đơn hàng: <b>#${esc(order.orderNumber)}</b><br/>
       Tổng thanh toán: <b>${vnd(order.total)}</b><br/>
       ${order.address ? `Giao đến: ${esc(order.address)}` : ""}</p>
    ${order.orderType === "B2C_RETAIL" ? `<p style="text-align:center;margin:24px 0">
      <a href="${trackUrl(order)}" style="background:#ee4d2d;color:#fff;padding:12px 24px;
         border-radius:4px;text-decoration:none;font-weight:bold">Xem chi tiết đơn hàng</a>
    </p>` : ""}
  </div>`;

  await transporter.sendMail({
    from: process.env.MAIL_FROM,
    to,
    subject: info.subject.replace("{code}", order.orderNumber),
    html,
  });
}

export type EmailTemplateParams = {
  to: string;
  subject: string;
  title: string;
  intro?: string;
  lines?: Array<{ label: string; value: string }>;
  ctaUrl?: string;
  ctaLabel?: string;
  template?: string;
  eventType?: string;
  payload?: Record<string, unknown>;
};

export async function sendTemplateEmail(params: EmailTemplateParams) {
  if (!EMAIL_REGEX.test(String(params.to ?? '').trim())) {
    return { success: false, reason: 'INVALID_RECIPIENT' };
  }

  const lineRows = (params.lines ?? []).map((line) => `
    <tr><td style="padding:7px 0;color:#64748b;width:150px">${esc(line.label)}</td>
    <td style="padding:7px 0;font-weight:700;color:#0f172a">${esc(line.value)}</td></tr>`).join('');

  const html = `
  <div style="font-family:Arial,sans-serif;max-width:640px;margin:auto;color:#222;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden">
    <div style="background:#b91c1c;padding:20px 24px;color:#fff;font-size:18px;font-weight:bold">VIETCOLD CHAIN</div>
    <div style="padding:24px">
      <h2 style="margin-top:0;color:#b91c1c">${esc(params.title)}</h2>
      ${params.intro ? `<p style="line-height:1.6">${esc(params.intro)}</p>` : ''}
      ${lineRows ? `<table style="width:100%;border-collapse:collapse;margin:16px 0">${lineRows}</table>` : ''}
      ${params.ctaUrl ? `<p style="text-align:center;margin:24px 0"><a href="${esc(params.ctaUrl)}" style="display:inline-block;background:#b91c1c;color:#fff;padding:12px 24px;border-radius:8px;text-decoration:none;font-weight:bold">${esc(params.ctaLabel || 'Xem chi tiết')}</a></p>` : ''}
      <p style="font-size:12px;color:#64748b;margin-bottom:0">Email được gửi tự động bởi Vietcold Chain.</p>
    </div>
  </div>`;

  try {
    const result = await transporter.sendMail({
      from: process.env.MAIL_FROM,
      to: params.to,
      subject: params.subject,
      html,
    });
    return { success: true, providerId: result.messageId };
  } catch (error: any) {
    console.error(`[mailer] ${params.template || params.eventType || 'EMAIL'} failed:`, error?.message || error);
    return { success: false, reason: error?.message || 'SEND_FAILED' };
  }
}

export async function sendAccountEmail(email: string, type: 'VERIFY' | 'RESET' | 'RESET_DONE' | 'LOGIN_ALERT' | 'PROFILE_UPDATED', tokenOrLink?: string) {
  const copy: Record<string, { subject: string; title: string; intro: string }> = {
    VERIFY: { subject: 'Xác thực địa chỉ email Vietcold Chain', title: 'Xác thực email của bạn', intro: 'Vui lòng xác thực địa chỉ email để hoàn tất đăng ký tài khoản.' },
    RESET: { subject: 'Đặt lại mật khẩu Vietcold Chain', title: 'Yêu cầu đặt lại mật khẩu', intro: 'Liên kết đặt lại mật khẩu chỉ có hiệu lực trong thời gian giới hạn.' },
    RESET_DONE: { subject: 'Mật khẩu Vietcold Chain đã thay đổi', title: 'Mật khẩu đã được cập nhật', intro: 'Nếu bạn không thực hiện thao tác này, vui lòng liên hệ bộ phận hỗ trợ ngay.' },
    LOGIN_ALERT: { subject: 'Thông báo đăng nhập tài khoản Vietcold Chain', title: 'Tài khoản vừa đăng nhập', intro: 'Có một đăng nhập mới vào tài khoản của bạn. Nếu không phải bạn, hãy đổi mật khẩu ngay.' },
    PROFILE_UPDATED: { subject: 'Thông tin tài khoản Vietcold Chain đã thay đổi', title: 'Thông tin tài khoản đã cập nhật', intro: 'Thông tin tài khoản của bạn đã được thay đổi thành công.' },
  };
  const info = copy[type];
  return sendTemplateEmail({
    to: email,
    subject: info.subject,
    title: info.title,
    intro: info.intro,
    ctaUrl: tokenOrLink,
    ctaLabel: type === 'VERIFY' ? 'Xác thực email' : type === 'RESET' ? 'Đặt lại mật khẩu' : 'Mở Vietcold Chain',
    template: `ACCOUNT_${type}`,
  });
}

export async function sendPaymentEmail(order: any) {
  const status = order.paymentStatus === 'paid' ? 'THÀNH CÔNG' : order.paymentStatus === 'refunded' ? 'ĐÃ HOÀN TIỀN' : 'CHƯA THANH TOÁN';
  return sendTemplateEmail({
    to: order.customerEmail,
    subject: `Thông báo thanh toán đơn hàng #${order.orderNumber}: ${status}`,
    title: `Thanh toán ${status.toLowerCase()}`,
    intro: `Cập nhật thanh toán cho đơn hàng #${order.orderNumber}.`,
    lines: [
      { label: 'Mã đơn hàng', value: order.orderNumber },
      { label: 'Số tiền', value: vnd(order.total) },
      { label: 'Trạng thái', value: status },
    ],
    template: 'PAYMENT_STATUS',
  });
}

export async function sendAdminEmail(subject: string, title: string, lines: Array<{ label: string; value: string }>) {
  const recipients = String(process.env.ADMIN_EMAIL || process.env.SMTP_USER || '').split(',').map((v) => v.trim()).filter(Boolean);
  const results = await Promise.all(recipients.map((to) => sendTemplateEmail({ to, subject, title, lines, template: 'ADMIN_NOTIFICATION' })));
  return results;
}

export async function sendSystemAlert(title: string, details: string) {
  return sendAdminEmail(`[VCC Hệ thống] ${title}`, 'Cảnh báo hệ thống Vietcold Chain', [{ label: 'Chi tiết', value: details }, { label: 'Thời gian', value: new Date().toISOString() }]);
}

export async function sendCartReminder(email: string, cartSummary: Array<{ label: string; value: string }>) {
  return sendTemplateEmail({
    to: email,
    subject: 'Giỏ hàng của bạn vẫn đang chờ thanh toán',
    title: 'Đừng bỏ lỡ giỏ hàng của bạn',
    intro: 'Sản phẩm bạn quan tâm vẫn đang được giữ trong giỏ hàng.',
    lines: cartSummary,
    ctaUrl: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/shop`,
    ctaLabel: 'Tiếp tục thanh toán',
    template: 'CART_REMINDER',
  });
}

export async function sendRfqAcceptedEmail(order: any) {
  return sendTemplateEmail({
    to: order.customerEmail,
    subject: `Báo giá #${order.orderNumber} đã được nhân viên tiếp nhận`,
    title: 'Yêu cầu báo giá đang được xử lý',
    intro: 'Nhân viên kinh doanh Vietcold Chain đã tiếp nhận yêu cầu và đang chuẩn bị báo giá.',
    lines: [
      { label: 'Mã yêu cầu', value: order.orderNumber },
      { label: 'Khách hàng', value: order.customerName },
      { label: 'Trạng thái', value: 'Đang xử lý' },
    ],
    template: 'RFQ_ACCEPTED',
  });
}

export async function sendRfqReminderEmail(order: any) {
  return sendTemplateEmail({
    to: String(process.env.SALES_EMAIL || process.env.ADMIN_EMAIL || process.env.SMTP_USER || ''),
    subject: `Nhắc: Báo giá #${order.orderNumber} cần xử lý`,
    title: 'Yêu cầu báo giá quá hạn xử lý',
    intro: 'Vui lòng kiểm tra và liên hệ khách hàng hoặc cập nhật trạng thái báo giá.',
    lines: [
      { label: 'Mã yêu cầu', value: order.orderNumber },
      { label: 'Khách hàng', value: order.customerName },
      { label: 'Email', value: order.customerEmail },
      { label: 'Ngày tạo', value: new Date(order.createdAt || Date.now()).toLocaleString('vi-VN') },
    ],
    template: 'RFQ_OVERDUE',
  });
}