VĂNFlow · KHU VỰC GIÁO VIÊN (SV2) — BẢN CHẠY ĐỘC LẬP
Nhóm 29 + 17 · CSE122 – Phát triển ứng dụng web cơ bản
Ngày xuất: 17/12/2026

====================================================
1. CÁCH CHẠY
====================================================
- Giải nén, mở file "index.html" bằng Chrome/Edge (nháy đúp, không cần server,
  không cần npm, không cần PHP).
- Hoặc mở trực tiếp "pages/teacher-dashboard.html".
- Lần chạy đầu, ứng dụng tự nạp dữ liệu mẫu từ db.json (được nhúng sẵn trong
  js/api.js) vào LocalStorage với khóa "vanflow_mock_db_v9".
- Muốn quay lại dữ liệu gốc: bấm link "Khôi phục dữ liệu mẫu" ở chân trang.

====================================================
2. CẤU TRÚC
====================================================
index.html                         trang chuyển tiếp vào dashboard GV
pages/teacher-dashboard.html       [R]  Dashboard giáo viên (có KPI + bài chờ chấm + kết quả quiz)
pages/teacher-work-manage.html     [C/R/U/D] Quản lý tác phẩm, bản đồ kiến thức & nhân vật
pages/teacher-outline-build.html   [C/R/U/D] Quản lý dàn ý gốc (ý nhỏ, tách/gộp, xem trước)
pages/teacher-assignment.html      [C/R/U/D] Giao bài viết (dàn ý đính kèm, gia hạn, theo dõi nộp)
pages/teacher-grading.html         [R/U] Chấm bài viết (rubric 4+3+3, checklist, lưu nháp, trả bài)
css/teacher.css                    tự khai báo design token, modal/tab/mindmap, không import file khác
js/teacher-shell.js                navigation + toast + 4 trạng thái UI + modal + guard phân quyền GV
js/api.js                          mock API trên LocalStorage (hợp đồng dữ liệu chung)
db.json                            bản sao dữ liệu mẫu, đồng bộ với DEFAULT_DB

KHÔNG phụ thuộc trang nào của khu Học sinh (SV1) hay Quản trị (SV3).
js/teacher-shell.js tự lấy giáo viên đầu tiên có role === "teacher" khi chưa có
phiên đăng nhập, nên mở file là chạy.

====================================================
3. DANH TÍNH & PHẠM VI DỮ LIỆU
====================================================
- Mặc định đăng nhập là "Phạm Thanh Hương" (GV lớp 12A1).
- Bấm danh sách ở góc trên bên phải để đổi sang "Đỗ Hoàng Nam" (12A2):
  toàn bộ số liệu, hàng đợi chấm bài và danh sách học sinh thay đổi theo lớp.
  Lớp 12A2 chưa có bài nộp → thấy ngay trạng thái "rỗng".

====================================================
4. QUY TẮC NGHIỆP VỤ (TRẠNG THÁI "BỊ TỪ CHỐI")
====================================================
- Không xóa được tác phẩm còn đề bài gắn kèm (trang Quản lý tác phẩm).
- Xóa tác phẩm không còn đề bài sẽ xóa kèm nút bản đồ, nhân vật, dàn ý, lượt đọc.
- Không xóa dàn ý gốc khi còn bản sao của học sinh tham chiếu.
- Không giao đề bài cho tác phẩm đang ở trạng thái nháp.
- Không xóa đề bài đã có bài nộp — phải "Đóng đề" để giữ hồ sơ.
- Không lưu điểm khi thiếu nhận xét (>= 15 ký tự) hoặc tổng điểm bằng 0.
- Đề đã đóng thì bảng điểm khóa lại, chỉ xem (trạng thái vô hiệu hóa).

====================================================
5. RUBRIC CHẤM BÀI
====================================================
Nội dung & lập luận (4) + Kết cấu & diễn đạt (3) + Dẫn chứng & chi tiết (3) = 10.
Ba con số này trùng với thang hiển thị ở trang Viết bài của học sinh.
Khi lưu điểm, điểm trung bình của học sinh (users.essayAvg) tự tính lại.

====================================================
6. GHI CHÚ
====================================================
- Điều hướng sâu dùng hash (không dùng ?query) vì chạy trên file:// sẽ bị
  trình duyệt cắt query string:  #work=5, #detail=1&tab=nodes, #task=3,
  #submission=2, #new=1.
- Nếu phiên đăng nhập (sessionStorage) thuộc vai trò học sinh/admin,
  khu giáo viên hiển thị màn hình 403 chặn truy cập; mở trực tiếp không
  có phiên sẽ tự nạp tài khoản giáo viên demo đầu tiên.
- Một số link trong trang trỏ sang "student-*.html" để đối chiếu trải nghiệm
  học sinh; những link đó chỉ hoạt động khi đặt thư mục này cạnh khu SV1.
- Toàn bộ dữ liệu nằm trong LocalStorage của trình duyệt, không gửi đi đâu.
