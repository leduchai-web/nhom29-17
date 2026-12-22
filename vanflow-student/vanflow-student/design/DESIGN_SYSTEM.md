# Hệ thống thiết kế VănFlow (Phân hệ Học sinh)

## 1. Bảng màu (Color Tokens)
Tối ưu cảm giác trang giấy học thuật, ấm mắt khi đọc văn bản dài, đạt chuẩn tương phản WCAG AA (>= 4.5:1):

| Token | Mã màu (Light) | Vai trò |
| :--- | :--- | :--- |
| `--bg-page` | `#FAF6EE` | Nền trang kem dịu mắt |
| `--bg-surface` | `#FFFDF9` | Nền thẻ nội dung, trình soạn thảo |
| `--bg-sidebar` | `#F4EFE4` | Nền thanh điều hướng trái |
| `--text-primary` | `#1B3B2B` | Chữ xanh rừng đậm cho tiêu đề & điều hướng |
| `--brand-accent` | `#B8862D` | Vàng đất tạo điểm nhấn, viền trích dẫn, trạng thái chọn |

Chế độ tối (`[data-theme="dark"]`) sử dụng `color-mix()` với nền xanh rừng sẫm `#111A15` và điểm nhấn vàng đất sáng `#D4A84B`.

## 2. Phông chữ (Typography)
- **Noto Serif**: Tiêu đề, tên tác phẩm, đoạn trích văn học, trình viết bài luận.
- **Inter**: Thanh điều hướng, nhãn biểu mẫu, bảng dữ liệu, số liệu KPI.
- Cỡ chữ co giãn mượt mà qua `clamp()` (từ `320px` đến `1440px`).

## 3. Bộ biểu tượng
Toàn bộ icon đặt tại `assets/svg/` theo chuẩn kích thước `20×20px`, nét vẽ `stroke="currentColor"` (`1.7px`) để tự động đổi màu theo chế độ sáng/tối.

## 4. Khả năng tiếp cận (Accessibility)
- Hỗ trợ skip-link nhảy thẳng vào `#main-content`.
- Điều hướng bàn phím (`:focus-visible`, `aria-current="page"`, nút di chuyển Lên/Xuống thay thế kéo thả trong `student-outline.html`).
- Nhãn `<label for>` gắn rõ ràng cho mọi trường nhập liệu.
