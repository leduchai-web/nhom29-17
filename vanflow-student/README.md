# VănFlow – Hệ thống hỗ trợ giảng dạy và học tập môn Ngữ văn (BTL-08 - CSE122)

## 1. Giới thiệu
VănFlow là ứng dụng web Frontend đa vai trò (Khách, Học sinh, Giáo viên, Quản trị viên) hỗ trợ dạy và học Ngữ văn THPT trực quan qua bản đồ tác phẩm/nhân vật, dàn ý tương tác và quiz ôn tập.

## 2. Phân công thành viên & Tệp phụ trách
* **SV1 (Khách + Học sinh):** `index.html`, `pages/visitor-preview.html`, `pages/register.html`, `pages/student-dashboard.html`, `pages/student-work-view.html`, `pages/student-outline.html`, `pages/student-writing.html`, `pages/student-quiz.html`
* **SV2 (Giáo viên):** `pages/teacher-dashboard.html`, `pages/teacher-work-manage.html`, `pages/teacher-outline-build.html`, `pages/teacher-assignment.html`, `pages/teacher-grading.html`
* **SV3 (Quản trị viên + Khung hệ thống):** `pages/admin-dashboard.html`, `pages/admin-user-management.html`, `pages/admin-config.html`, `css/`, `js/api.js`, `js/main.js`, điều hướng chung & tích hợp.

## 3. Cấu trúc thư mục
* `docs/`: Tài liệu đề xuất, danh sách màn hình (`screen-list.md`), phân công nhóm (`team-assignment.md`), báo cáo khai báo AI (`ai-usage-report.md`).
* `design/`: Link Figma và ảnh mockup đối chiếu.
* `pages/`: Các trang HTML chức năng theo vai trò (trang chủ `index.html` đặt ở gốc).
* `css/`: `style.css` (biến màu, font Noto Serif & Inter, component dùng chung), `responsive.css`.
* `js/`: `main.js` (điều hướng, thông báo dùng chung), `api.js` (mock API qua LocalStorage).
* `db.json`: Dữ liệu mẫu dùng chung cho toàn hệ thống.

## 4. Quy ước Git & Commit
* Nhánh chính: `main` (sản phẩm hoàn chỉnh), `dev` (tích hợp).
* Mỗi chức năng tạo nhánh riêng: `feature/ten-chuc-nang` -> tạo Pull Request vào `dev`.
* Tiền tố commit chuẩn: `feat:`, `fix:`, `style:`, `refactor:`, `docs:`.

## 5. Hướng dẫn chạy thử nghiệm trên máy cá nhân
1. Clone repository về máy hoặc giải nén thư mục dự án.
2. Mở thư mục dự án bằng VS Code / Antigravity.
3. Mở file `index.html` bằng tiện ích **Live Server** (hoặc mở trực tiếp trên trình duyệt).
4. Dữ liệu mặc định tự động nạp vào `LocalStorage` ở lần chạy đầu tiên; có thể dùng nút **Khôi phục dữ liệu mẫu** trên thanh công cụ Admin để reset.
