# Cổng học tập Khoa học tự nhiên – Trường THCS Nguyễn Trãi

Trang web tĩnh, mã nguồn mở, giao diện tiếng Việt, tương thích điện thoại/máy tính.

## Tính năng
- Học sinh không cần Gmail, email, mật khẩu hay tạo tài khoản.
- Nhập họ tên, lớp theo định dạng `x/y`, chọn khối 6–9 và chọn bài học.
- Danh mục bài học theo bộ sách Kết nối tri thức với cuộc sống.
- Logo trường được lấy từ tệp PowerPoint do giáo viên cung cấp.
- Giao diện responsive, có kiểm tra định dạng lớp và lưu thông tin lần nhập gần nhất trên trình duyệt (localStorage).
- Không gửi thông tin học sinh lên máy chủ trong phiên bản mặc định.

## Chạy thử
Mở `index.html` bằng trình duyệt. Để chạy trên localhost:
```bash
python -m http.server 8000
```
Sau đó truy cập `http://localhost:8000`.

## Đưa website lên mạng miễn phí
### GitHub Pages
1. Tạo repository GitHub mới, ví dụ `cong-hoc-tap-khtn`.
2. Tải toàn bộ thư mục này lên repository (giữ nguyên thư mục `assets`).
3. Vào **Settings → Pages**, chọn nhánh `main` và thư mục `/root`.
4. GitHub Pages sẽ cấp đường dẫn công khai để gửi học sinh.

### Cloudflare Pages
1. Đưa thư mục này lên GitHub.
2. Trong Cloudflare chọn **Workers & Pages → Create → Pages → Connect to Git**.
3. Chọn repository, Build command để trống, Build output directory là `/`.
4. Deploy để nhận đường dẫn `*.pages.dev`.

## Chỉnh sửa danh mục bài học
Mở `app.js`, chỉnh mảng `CURRICULUM` theo từng khối. Mỗi nhóm có dạng:
```js
["Tên chương", "Bài 1. ...", "Bài 2. ..."]
```

## Lưu ý về dữ liệu
Đây là bản frontend độc lập. Thông tin học sinh chỉ được lưu trong bộ nhớ trình duyệt của thiết bị hiện tại; giáo viên không xem được dữ liệu tập trung. Nếu cần thống kê kết quả, nộp bài, bảng điểm hoặc quản lý lớp từ nhiều thiết bị, cần bổ sung backend/database (ví dụ Supabase hoặc Cloudflare D1) và cơ chế bảo vệ dữ liệu phù hợp. Không nên yêu cầu học sinh nhập thông tin nhạy cảm.
