# webcongtybanbongden — Đèn Việt

Website bán hàng **hoàn chỉnh** cho công ty bóng đèn / thiết bị chiếu sáng
**Đèn Việt**. Gồm hai phần:

- **Cửa hàng (khách hàng):** xem sản phẩm theo danh mục, thêm vào giỏ, đặt hàng.
- **Trang quản trị (`/admin`):** đăng nhập, quản lý sản phẩm, danh mục, đơn hàng,
  và tuỳ biến gần như toàn bộ nội dung/giao diện trang (tên công ty, màu sắc,
  hero, giới thiệu, liên hệ, thanh thông báo…).

Dữ liệu được lưu bền vững trong file JSON (`server/data/db.json`) — **chỉ cần
nhập liệu trong trang admin là dùng được ngay**, không cần cài đặt cơ sở dữ liệu.

## Công nghệ

- Frontend: [Vite](https://vitejs.dev/) + [React 18](https://react.dev/) +
  TypeScript + [React Router](https://reactrouter.com/)
- Backend: [Express](https://expressjs.com/) (API REST)
- Lưu trữ: file JSON (atomic write) — dễ bàn giao, sao lưu bằng cách copy file
- Đăng nhập admin: JWT + mật khẩu băm bằng bcrypt

## Yêu cầu

- Node.js 20+ (khuyến nghị Node 22)
- npm 10+

## Chạy ở môi trường phát triển

```bash
npm ci      # cài dependencies
npm run dev # chạy đồng thời frontend (5173) + backend API (3001)
```

Mở cửa hàng tại http://localhost:5173 và trang quản trị tại
http://localhost:5173/admin

> Frontend (Vite) tự động proxy các request `/api` sang backend cổng 3001.

### Tài khoản admin mặc định

| Tên đăng nhập | Mật khẩu   |
| ------------- | ---------- |
| `admin`       | `admin123` |

**Hãy đổi mật khẩu ngay sau khi đăng nhập** tại `Admin → Tài khoản`.

## Chạy ở môi trường thật (production / bàn giao)

```bash
npm ci
npm run build   # build frontend ra thư mục dist/
npm start       # 1 server duy nhất phục vụ cả API và giao diện
```

Sau đó truy cập http://localhost:3001 (đổi cổng bằng biến môi trường `PORT`).
Backend sẽ tự động phục vụ giao diện đã build trong `dist/`.

### Biến môi trường (tuỳ chọn)

| Biến             | Mặc định       | Ý nghĩa                                  |
| ---------------- | -------------- | ---------------------------------------- |
| `PORT`           | `3001`         | Cổng của server                          |
| `JWT_SECRET`     | (khoá dev)     | Khoá ký JWT — **nên đặt lại khi deploy** |
| `ADMIN_USERNAME` | `admin`        | Tên đăng nhập admin khi khởi tạo lần đầu  |
| `ADMIN_PASSWORD` | `admin123`     | Mật khẩu admin khi khởi tạo lần đầu       |
| `DATA_FILE`      | `server/data/db.json` | Đường dẫn file dữ liệu             |

## Có thể tuỳ biến những gì trong Admin?

- **Sản phẩm:** thêm/sửa/xoá, giá, giá khuyến mãi, tồn kho, công suất, quang
  thông, nhiệt độ màu, ảnh (URL) hoặc emoji, đánh dấu nổi bật, ẩn/hiện.
- **Danh mục:** thêm/đổi tên/xoá (đổi tên tự đồng bộ sang sản phẩm).
- **Đơn hàng:** xem chi tiết, đổi trạng thái (Mới → Đã xác nhận → Đang giao →
  Hoàn thành / Đã huỷ), xoá.
- **Giao diện & Nội dung:** tên công ty, tagline, logo emoji, **màu chủ đạo &
  màu nền**, thanh thông báo, toàn bộ khu vực hero (tiêu đề, mô tả, nút, thống
  kê), phần giới thiệu + các điểm nổi bật, thông tin liên hệ chân trang.
- **Tài khoản:** đổi tên đăng nhập và mật khẩu.

## Cấu trúc dự án

```
server/                Backend Express + lưu trữ JSON
  index.js             Khởi tạo server, mount API, phục vụ dist/ khi production
  config.js            Cấu hình (cổng, JWT, đường dẫn dữ liệu, admin mặc định)
  db.js                Lớp lưu trữ JSON (đọc/ghi atomic) + seed dữ liệu
  seed.js              Dữ liệu & cấu hình mặc định ban đầu
  middleware/auth.js   Xác thực JWT
  routes/              API: auth, products, categories, orders, settings
src/
  api/client.ts        Gọi API từ frontend
  store/               Nạp dữ liệu cửa hàng (settings/products/categories)
  cart/                Trạng thái giỏ hàng
  components/          Thành phần cửa hàng (header, grid, giỏ hàng, checkout)
  storefront/          Trang cửa hàng
  admin/               Trang quản trị (đăng nhập, layout, các trang con)
  utils/               Tiện ích (định dạng tiền, theme màu)
```

## Sao lưu & khôi phục dữ liệu

Toàn bộ dữ liệu nằm trong `server/data/db.json`. Sao lưu = copy file này;
khôi phục = ghi đè lại file. Xoá file → hệ thống tự tạo lại dữ liệu mẫu ban đầu.

## Các lệnh npm

| Lệnh                | Mô tả                                         |
| ------------------- | --------------------------------------------- |
| `npm run dev`       | Chạy frontend + backend cho phát triển        |
| `npm run build`     | Build frontend production                      |
| `npm start`         | Chạy server production (API + giao diện)       |
| `npm run preview`   | Xem thử bản build của Vite                      |
| `npm run lint`      | Kiểm tra ESLint                                |
| `npm run typecheck` | Kiểm tra kiểu TypeScript                        |

## Môi trường Cursor Cloud Agent

`.cursor/environment.json` cấu hình môi trường: `install` chạy `npm ci`, terminal
`dev` chạy `npm run dev` (frontend 5173 + API 3001).
