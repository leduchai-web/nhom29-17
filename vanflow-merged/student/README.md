# VănFlow – Hệ thống hỗ trợ giảng dạy và học tập môn Ngữ văn (BTL-08)

> **Phân hệ Học sinh (`vanflow-student/`)** — Thực hiện bởi **Trần Đức Bảo** (MSV: `2551271125`, Lớp `67ANM2`, Nhóm 29 – Repo `nhom29-17`).

## Cấu trúc thư mục
```text
vanflow-student/
├── assets/svg/          # 20 biểu tượng SVG sạch (20×20) và logo thương hiệu
├── css/
│   ├── tokens.css       # Design tokens (nền kem, xanh rừng, vàng đất, dark mode)
│   ├── main.css         # Bố cục khung app, điều hướng, card, form, responsive
│   └── admin.css        # Style dùng chung cho Reading View, Character Map, Outline, Writing, Quiz
├── design/
│   ├── DESIGN_SYSTEM.md
│   └── wireframe-overview.svg
├── docs/
│   ├── SCREENS.md
│   ├── TEAM_ASSIGNMENT.md
│   └── AI_DECLARATION.md
├── js/
│   ├── seed-data.js     # Bản sao dữ liệu db.json để chạy offline (file://) & GitHub Pages
│   ├── api.js           # Lớp VanFlowAPI (CRUD qua localStorage / db.json / json-server)
│   ├── main.js          # Điều hướng, theme sáng/tối, drawer mobile, toast thông báo
│   ├── dashboard.js     # Logic student-dashboard.html
│   ├── work-view.js     # Logic student-work-view.html (sơ đồ nhân vật SVG + ghi chú)
│   ├── outline.js       # Logic student-outline.html (kéo thả + bàn phím + xuất Markdown)
│   ├── writing.js       # Logic student-writing.html (đối chiếu dàn ý + Rubric + đếm từ)
│   └── quiz.js          # Logic student-quiz.html (trắc nghiệm bấm giờ + giải thích + lịch sử)
├── pages/
│   ├── student-dashboard.html
│   ├── student-work-view.html
│   ├── student-outline.html
│   ├── student-writing.html
│   └── student-quiz.html
├── db.json              # Dữ liệu giả lập 9 thực thể chính
└── index.html           # Trang giới thiệu & cổng vào phân hệ Học sinh
```

## Cách chạy nhanh
1. **Chạy trực tiếp / GitHub Pages (Không cần cài đặt):**
   Mở `index.html` bằng trình duyệt hoặc tải lên nhánh `main` của GitHub Pages. `VanFlowAPI` tự động nạp dữ liệu từ `db.json` (hoặc `js/seed-data.js` khi mở `file://`) và lưu thay đổi vào `localStorage`.
2. **Chạy kèm Mock REST API (`json-server`):**
   ```bash
   npx json-server --watch db.json --port 3000
   ```
   Sau đó bật chế độ REST trong Console trình duyệt: `localStorage.setItem('vanflow_api_mode', 'rest')` và tải lại trang.

## Tính năng nổi bật
- **Tổng quan học tập:** Theo dõi tiến độ đọc tác phẩm, số dàn ý, bài luận đã nộp, điểm trung bình Quiz và hạn nộp gần nhất.
- **Đọc hiểu tương tác:** Điều chỉnh cỡ chữ đọc, đánh dấu biện pháp tu từ, xem sơ đồ quan hệ nhân vật bằng SVG có thể bấm chọn và lưu ghi chú cá nhân.
- **Lập dàn ý kéo thả:** Hỗ trợ HTML5 Drag & Drop lẫn nút Lên/Xuống cho bàn phím giữa 3 phần Mở bài – Thân bài – Kết bài, xuất file `.md`.
- **Viết bài theo Rubric:** Hiển thị dàn ý song song khi viết, tự động đếm từ/lưu nháp, tự kiểm tra theo tiêu chí Rubric và lưu trạng thái nộp bài.
- **Ôn tập trắc nghiệm:** Bộ đề theo từng tác phẩm, đồng hồ đếm giờ, giải thích chi tiết từng câu, lưu lịch sử điểm và chế độ làm lại câu sai.
