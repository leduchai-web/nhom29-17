# VănFlow — Bản hợp nhất (Nhóm 29 · BTL-08)

Bản này ghép 3 phân hệ từ `nhom29-17-main.zip` (học phần CSE122) thành một cấu trúc duy nhất, loại bỏ thư mục trùng lặp `vanflow-student/vanflow-student/`, đồng thời sửa các đường dẫn chuyển hướng sau đăng nhập và các liên kết chéo giữa phân hệ Giáo viên, Học sinh và Quản trị viên.

## Cấu trúc thư mục
- `/` (Trang chủ Khách, Dùng chung & Quản trị — từ `vanflowadmin1.0/`):
  - `index.html`: Trang chủ Khách
  - `visitor-preview.html`: Xem trước tác phẩm mẫu (có lọc, bản đồ SVG, dòng sự kiện)
  - `register.html`: Đăng ký tài khoản (mật khẩu ≥ 8 ký tự, chặn tự gán Admin)
  - `login.html`: Đăng nhập (tự động chuyển hướng theo vai trò, 3 nút điền nhanh tài khoản demo)
  - `admin-dashboard.html`: Tổng quan Quản trị viên
  - `admin-user-management.html`: Quản lý tài khoản & lớp học
  - `admin-config.html`: Cấu hình nội dung & hệ thống
  - `403.html`, `404.html`: Trang thông báo lỗi quyền & không tìm thấy đường dẫn
- `/student/` (Phân hệ Học sinh — từ `vanflow-student/`):
  - `student/index.html`
  - `student/pages/student-dashboard.html`
  - `student/pages/student-work-view.html`
  - `student/pages/student-outline.html`
  - `student/pages/student-writing.html`
  - `student/pages/student-quiz.html`
- `/teacher/` (Phân hệ Giáo viên — từ `vanflow-teacher/`):
  - `teacher/index.html`
  - `teacher/pages/teacher-dashboard.html`
  - `teacher/pages/teacher-work-manage.html`
  - `teacher/pages/teacher-outline-build.html`
  - `teacher/pages/teacher-assignment.html`
  - `teacher/pages/teacher-grading.html`

## Các chỉnh sửa đã áp dụng
1. **Gộp cấu trúc & dọn trùng lặp:** Đưa `vanflowadmin1.0/` ra thư mục gốc, chuyển `vanflow-student/` → `student/`, `vanflow-teacher/` → `teacher/`, và loại bỏ 44 tệp trùng lặp trong `vanflow-student/vanflow-student/`.
2. **`js/main.js`:** Cập nhật bảng `HOME` chuyển hướng sau đăng nhập đúng phân hệ:
   - `student` → `student/pages/student-dashboard.html`
   - `teacher` → `teacher/pages/teacher-dashboard.html`
   - `admin` → `admin-dashboard.html`
3. **Liên kết chéo từ `teacher/pages/*.html` sang phân hệ Học sinh:** Sửa toàn bộ đường dẫn tương đối (`student-writing.html`, `student-dashboard.html`, `student-outline.html`, `student-work-view.html`) sang `../../student/pages/...`:
   - `teacher/pages/teacher-assignment.html`
   - `teacher/pages/teacher-dashboard.html`
   - `teacher/pages/teacher-grading.html`
   - `teacher/pages/teacher-outline-build.html`
   - `teacher/pages/teacher-work-manage.html`
4. **`teacher/js/teacher-shell.js`:** Sửa đường dẫn nút quay về trang vai trò khi gặp lỗi 403 (`guardTeacherRole`) để tự tính đường dẫn tương đối chính xác từ cả `teacher/index.html` lẫn `teacher/pages/*.html` tới `admin-dashboard.html` và `student/pages/student-dashboard.html`.
5. **`student/js/home.js`:** Sửa đường dẫn `pages/admin-dashboard.html` → `../admin-dashboard.html` (tệp này hiện chưa được nhúng vào HTML nào).

## Tài khoản demo
- **Quản trị viên:** `admin@vanflow.vn` / `admin123`
- **Giáo viên:** `tranthib@vanflow.vn` / `giaovien123`
- **Học sinh:** `minhanh@vanflow.vn` / `hocsinh123`

## Cách chạy & kiểm thử nhanh
Mở trực tiếp `index.html` ở thư mục gốc bằng Chrome / Edge / Firefox (hoặc Live Server). Khi đăng nhập tại `login.html`:
- **Quản trị (Admin)** → `admin-dashboard.html`
- **Giáo viên (Teacher)** → `teacher/pages/teacher-dashboard.html`
- **Học sinh (Student)** → `student/pages/student-dashboard.html`

Các kịch bản kiểm thử nhanh:
- Mở `admin-*.html` khi chưa đăng nhập sẽ tự chuyển về `login.html`.
- Đăng nhập **Học sinh** hoặc **Giáo viên** rồi mở `admin-dashboard.html` sẽ chuyển về `403.html`.
- Mở `visitor-preview.html?work=abc` sẽ chuyển về `404.html`.
- Dùng nút **Đổi vai trò ▾** trên thanh điều hướng để chuyển nhanh vai trò demo.

## Lưu ý kỹ thuật khi chạy bản hợp nhất
- Các phân hệ vẫn sử dụng khóa `localStorage` riêng từ mã nguồn gốc (`vanflow_standalone_db_v1` cho gốc/Admin, `vanflow_mock_db_v9` + `vanflow_session_user_id` cho Giáo viên, `vanflow_api_mode` cho Học sinh, `vanflow_theme` cho giao diện Học sinh) nên dữ liệu và phiên đăng nhập chưa đồng bộ xuyên suốt 3 phân hệ.
- Hai tài liệu riêng `student/README.md` và `teacher/README-GV.txt` được giữ nguyên trong thư mục con để tham khảo.
