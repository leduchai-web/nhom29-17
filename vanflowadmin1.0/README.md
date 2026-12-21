# VănFlow — Bộ 9 màn hình Khách, Dùng chung & Quản trị viên (Chạy độc lập)

Thư mục này chứa đầy đủ cụm màn hình **Khách**, **Dùng chung (Đăng nhập / 403 / 404)** và **Quản trị viên** của dự án VănFlow (BTL-08 — CSE122, Nhóm 29), kèm CSS/JS chạy trực tiếp trên trình duyệt (không cần server, không CDN).

## Danh sách 9 màn hình

### Khách (3 màn hình)
1. `index.html` — Trang chủ Khách (giới thiệu hệ thống, bản đồ tư duy "Chiếc lược ngà", học liệu nổi bật)
2. `visitor-preview.html` — Preview tác phẩm mẫu (lọc theo thể loại, chuyển đổi Vợ Nhặt / Chiếc lược ngà / Đồng chí, bản đồ SVG có zoom + phân tích nhanh, nghe đọc, dòng sự kiện, chặn thao tác cần tài khoản)
3. `register.html` — Đăng ký tài khoản (layout split theo Figma `64:2` / `64:3`, chọn vai trò Học sinh / Giáo viên dạng thẻ, kiểm tra mật khẩu ≥ 8 ký tự, chặn tự gán Admin, tôn trọng cấu hình bật/tắt đăng ký, chuyển hướng sang `login.html`)

### Dùng chung tối thiểu (3 màn hình — bổ sung theo `VF-CH-01`)
4. `login.html` — Đăng nhập (layout split theo Figma, đối chiếu LocalStorage, chặn tài khoản bị khóa, chuyển hướng đúng vai trò, 3 nút điền nhanh tài khoản demo)
5. `403.html` — Trang từ chối quyền truy cập (khi Học sinh/Giáo viên mở trang Quản trị)
6. `404.html` — Trang không tìm thấy đường dẫn hoặc mã tác phẩm (`visitor-preview.html?work=khong-ton-tai`)

### Quản trị viên (3 màn hình)
7. `admin-dashboard.html` — Dashboard Admin (sidebar Figma, KPI tài khoản/tác phẩm/thể loại/bài nộp/quiz, cảnh báo cần xử lý, tác phẩm nổi bật, biểu đồ hoạt động tuần, khôi phục dữ liệu mẫu)
8. `admin-user-management.html` — Quản lý tài khoản & lớp học (CRUD đầy đủ, tìm kiếm không dấu, lọc, khóa/mở khóa, lưu trữ + hoàn tác, **xóa vĩnh viễn có xác nhận**, chặn Admin tự khóa/lưu trữ/xóa chính mình)
9. `admin-config.html` — Cấu hình nội dung & hệ thống (CRUD thể loại + chặn xóa khi đang được tham chiếu, CRUD chủ đề chương trình theo khối lớp, rubric chấm điểm, bật/tắt đăng ký mới, thông báo toàn hệ thống, bật/tắt phân hệ, khôi phục dữ liệu mẫu)

## Tài khoản demo
- **Quản trị viên:** `admin@vanflow.vn` / `admin123`
- **Giáo viên:** `tranthib@vanflow.vn` / `giaovien123`
- **Học sinh:** `minhanh@vanflow.vn` / `hocsinh123`

## Cách chạy & kiểm thử nhanh
- Mở trực tiếp `index.html` bằng Chrome / Edge / Firefox (hoặc chạy qua Live Server).
- Vào các trang `admin-*.html` khi chưa đăng nhập sẽ tự động chuyển về `login.html`.
- Đăng nhập bằng **Học sinh** hoặc **Giáo viên** rồi mở `admin-dashboard.html` sẽ chuyển về `403.html`.
- Mở `visitor-preview.html?work=abc` sẽ chuyển về `404.html`.
- Nút **Đổi vai trò ▾** trên thanh điều hướng giúp chuyển nhanh giữa các vai trò demo.
