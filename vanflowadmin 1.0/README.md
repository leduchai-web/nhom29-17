# VănFlow — Bộ 6 màn hình Khách & Quản trị viên (Chạy độc lập)

Thư mục này trích xuất riêng **6 màn hình** thuộc nhóm **Khách** và **Quản trị viên** từ dự án `d:\code\web\vanflow`, kèm CSS/JS tối giản cần thiết để chạy độc lập trực tiếp trên trình duyệt (không cần server, không CDN).

## Danh sách 6 màn hình

### Khách (3 màn hình)
1. `index.html` — Trang chủ Khách (giới thiệu hệ thống, bản đồ tư duy "Chiếc lược ngà", học liệu nổi bật)
2. `visitor-preview.html` — Preview tác phẩm mẫu ("Vợ Nhặt" + bản đồ nhân vật SVG + dòng sự kiện + chú giải)
3. `register.html` — Đăng ký tài khoản học sinh / giáo viên (lưu vào LocalStorage)

### Quản trị viên (3 màn hình)
4. `admin-dashboard.html` — Dashboard Admin (thống kê người dùng, lớp, tác phẩm, bài viết, hoạt động hệ thống, khôi phục dữ liệu mẫu)
5. `admin-user-management.html` — Quản lý tài khoản & lớp học (CRUD, tìm kiếm không dấu, lọc, vô hiệu hóa/lưu trữ + hoàn tác)
6. `admin-config.html` — Cấu hình hệ thống (trọng số rubric, điểm đạt, bật/tắt phân hệ, thông tin nền tảng, CRUD thể loại)

## Cách chạy

- Mở trực tiếp `index.html` hoặc bất kỳ file nào trong 6 file `.html` trên bằng Chrome / Edge / Firefox.
- Các điều chỉnh giúp chạy độc lập:
  - Mở trực tiếp các trang `admin-*.html` sẽ tự động kích hoạt phiên Quản trị viên mẫu (không bị chuyển hướng sang `login.html` / `403.html`).
  - Nút **Đổi vai trò ▾** trên thanh điều hướng cho phép chuyển qua lại giữa **Khách** và **Quản trị viên**.
  - Đăng nhập, Thông báo và Hồ sơ tài khoản hoạt động trực tiếp qua Modal/Drawer ngay trong trang.
