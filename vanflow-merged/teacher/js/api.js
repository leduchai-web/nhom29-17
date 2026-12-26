/**
 * Mock API Layer cho VănFlow (BTL-08 - CSE122)
 * Dữ liệu mẫu được nạp một lần vào LocalStorage, sau đó mọi thao tác CRUD đọc/ghi trực tiếp trên LocalStorage.
 * Phiên đăng nhập (session) lưu riêng để không bị mất khi reset dữ liệu nghiệp vụ.
 */
const STORAGE_KEY = "vanflow_mock_db_v9";
const SESSION_KEY = "vanflow_session_user_id";

/* Mã lớp: giáo viên dùng mã này để chia sẻ cho học sinh. */
const CLASS_CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // bỏ ký tự dễ nhầm: I, O, 0, 1
function genClassCode(len) {
  len = len || 6;
  var s = "";
  for (var i = 0; i < len; i += 1) s += CLASS_CODE_CHARS[Math.floor(Math.random() * CLASS_CODE_CHARS.length)];
  return s;
}

const DEFAULT_DB = {
  "users": [
    { "id": 1, "name": "Nguyễn Minh Anh", "email": "anh.nm@vanflow.edu.vn", "role": "student", "className": "12A1", "status": "active", "essayAvg": 8.2, "createdAt": "2026-12-01" },
    { "id": 2, "name": "Trần Quốc Bảo", "email": "bao.tq@vanflow.edu.vn", "role": "student", "className": "12A1", "status": "active", "essayAvg": 7.5, "createdAt": "2026-12-01" },
    { "id": 3, "name": "Lê Thu Hà", "email": "ha.lt@vanflow.edu.vn", "role": "student", "className": "12A2", "status": "inactive", "essayAvg": 6.8, "createdAt": "2026-12-02" },
    { "id": 4, "name": "Phạm Thanh Hương", "email": "huong.pt@vanflow.edu.vn", "role": "teacher", "className": "12A1", "classCode": "7F3QK2", "status": "active", "essayAvg": 0, "createdAt": "2026-11-28" },
    { "id": 5, "name": "Đỗ Hoàng Nam", "email": "nam.dh@vanflow.edu.vn", "role": "teacher", "className": "12A2", "classCode": "N8R2WZ", "status": "active", "essayAvg": 0, "createdAt": "2026-11-29" },
    { "id": 6, "name": "Quản trị VănFlow", "email": "admin@vanflow.edu.vn", "role": "admin", "className": "Hệ thống", "status": "active", "essayAvg": 0, "createdAt": "2026-11-25" }
  ],

  "genres": [
    { "id": 1, "name": "Truyện ngắn hiện đại", "grade": "Lớp 12", "description": "Tập trung phân tích tình huống truyện, diễn biến tâm lý nhân vật và giá trị nhân đạo.", "status": "active" },
    { "id": 2, "name": "Thơ trữ tình kháng chiến", "grade": "Lớp 12", "description": "Khai thác hình tượng nghệ thuật, bút pháp lãng mạn kết hợp bi tráng và nhạc điệu thơ.", "status": "active" },
    { "id": 3, "name": "Kịch văn học", "grade": "Lớp 12", "description": "Phân tích xung đột kịch, lời thoại và bi kịch nhận thức của con người.", "status": "active" },
    { "id": 4, "name": "Ký và Tùy bút", "grade": "Lớp 12", "description": "Tìm hiểu cái tôi trữ tình tài hoa, uyên bác và vẻ đẹp thiên nhiên, văn hóa.", "status": "active" },
    { "id": 5, "name": "Nghị luận xã hội", "grade": "Lớp 10-12", "description": "Rèn kỹ năng lập luận về tư tưởng đạo lý và hiện tượng đời sống.", "status": "archived" }
  ],

  "works": [
    { "id": 1, "genreId": 1, "title": "Vợ chồng A Phủ", "author": "Tô Hoài", "grade": "Lớp 12", "theme": "Sức sống tiềm tàng và khát vọng tự do của người lao động miền núi.", "summary": "Tác phẩm khắc họa hành trình từ kiếp sống nô lệ bị đè nén đến sự thức tỉnh và vùng lên tự giải phóng của nhân vật Mị và A Phủ.", "status": "published" },
    { "id": 2, "genreId": 1, "title": "Vợ nhặt", "author": "Kim Lân", "grade": "Lớp 12", "theme": "Tình người ấm áp và niềm tin vào sự sống ngay trên bờ vực cái chết.", "summary": "Giữa bối cảnh nạn đói khủng khiếp năm 1945, câu chuyện anh Tràng nhặt được vợ làm nổi bật vẻ đẹp tâm hồn và khát vọng hạnh phúc của người nông dân.", "status": "published" },
    { "id": 3, "genreId": 2, "title": "Tây Tiến", "author": "Quang Dũng", "grade": "Lớp 12", "theme": "Nỗi nhớ da diết về thiên nhiên Tây Bắc hùng vĩ và vẻ đẹp bi tráng của người lính.", "summary": "Bài thơ tái hiện chặng đường hành quân gian khổ mà hào hoa của đoàn quân Tây Tiến bằng cảm hứng lãng mạn và chất nhạc, chất họa đặc sắc.", "status": "published" },
    { "id": 4, "genreId": 2, "title": "Sóng", "author": "Xuân Quỳnh", "grade": "Lớp 11", "theme": "Vẻ đẹp tâm hồn người phụ nữ trong tình yêu thủy chung, khát vọng vĩnh cửu.", "summary": "Mượn hình tượng sóng biển đa trạng thái, bài thơ diễn tả những cung bậc tinh tế, nồng nàn và khát khao vượt qua giới hạn thời gian của tình yêu.", "status": "published" },
    { "id": 5, "genreId": 3, "title": "Hồn Trương Ba, da hàng thịt", "author": "Lưu Quang Vũ", "grade": "Lớp 12", "theme": "Cuộc đấu tranh nội tâm để được sống là chính mình, hài hòa thể xác và tâm hồn.", "summary": "Thông qua bi kịch trú nhờ thân xác kẻ khác, vở kịch đặt ra triết lý sâu sắc về lẽ sống chân chính và nhân cách con người.", "status": "draft" },
    { "id": 6, "genreId": 1, "title": "Chiếc lược ngà", "author": "Nguyễn Quang Sáng", "grade": "Lớp 9", "theme": "Tình cha con sâu nặng trong cảnh ngộ chia cắt của chiến tranh.", "summary": "Ba ngày ông Sáu được về thăm nhà và chiếc lược ngà người cha làm dở ở chiến khu trở thành biểu tượng cho tình phụ tử không bao giờ đứt nối.", "status": "published" },
    { "id": 7, "genreId": 1, "title": "Làng", "author": "Kim Lân", "grade": "Lớp 9", "theme": "Tình yêu làng hòa quyện và mở rộng thành tình yêu đất nước.", "summary": "Ông Hai bị dồn vào thế mâu thuẫn giữa niềm tự hào làng Chợ Dầu và tin đồn làng theo giặc, qua đó bộc lộ lòng yêu nước chân thành của người nông dân.", "status": "published" },
    { "id": 8, "genreId": 2, "title": "Đồng chí", "author": "Chính Hữu", "grade": "Lớp 9", "theme": "Cơ sở của tình đồng chí và vẻ đẹp người lính cách mạng.", "summary": "Từ những con người khác quê hương cùng chung cảnh ngộ và lý tưởng, bài thơ dựng lên tình đồng đội giản dị mà bền chặt nơi tuyến đầu.", "status": "published" },
    { "id": 9, "genreId": 2, "title": "Việt Bắc", "author": "Tố Hữu", "grade": "Lớp 12", "theme": "Nghĩa tình thủy chung của cách mạng và kháng chiến.", "summary": "Lời đối thoại mình - ta trong buổi chia tay gợi lại mười lăm năm gắn bó giữa Việt Bắc và miền xuôi.", "status": "published" },
    { "id": 10, "genreId": 4, "title": "Người lái đò sông Đà", "author": "Nguyễn Tuân", "grade": "Lớp 12", "theme": "Vẻ đẹp của thiên nhiên và người lao động trí dũng.", "summary": "Con sông Đà vừa hung bạo vừa trữ tình, nổi bật giữa bối cảnh là ông lái đò làm chủ ghềnh thác bằng trí tuệ và kinh nghiệm.", "status": "published" }
  ],

  "characters": [
    { "id": 1, "workId": 1, "name": "Mị", "role": "Nhân vật trung tâm", "traits": "Hiếu thảo, yêu đời, cam chịu nhưng ẩn chứa sức sống mãnh liệt." },
    { "id": 2, "workId": 1, "name": "A Phủ", "role": "Nhân vật chính", "traits": "Gan góc, thẳng thắn, yêu tự do, tiêu biểu cho tinh thần phản kháng." },
    { "id": 3, "workId": 2, "name": "Tràng", "role": "Nhân vật chính", "traits": "Thô kệch bề ngoài nhưng nhân hậu, khao khát mái ấm gia đình." },
    { "id": 4, "workId": 2, "name": "Bà cụ Tứ", "role": "Nhân vật tiêu biểu", "traits": "Người mẹ nghèo giàu lòng bao dung, thấu hiểu và luôn truyền niềm tin cho con." },
    { "id": 5, "workId": 1, "name": "Thống lí Pá Tra", "role": "Nhân vật phản diện", "traits": "Đại diện cho quyền lực phong kiến miền núi tàn bạo, coi con người như tài sản." },
    { "id": 6, "workId": 6, "name": "Ông Sáu", "role": "Nhân vật trung tâm", "traits": "Người cha xa cách tám năm, yêu con sâu nặng nhưng vụng về trong biểu đạt." },
    { "id": 7, "workId": 6, "name": "Bé Thu", "role": "Nhân vật chính", "traits": "Cá tính mạnh mẽ, yêu ghét rõ ràng, chỉ yêu thương khi chắc chắn đó là cha mình." },
    { "id": 8, "workId": 7, "name": "Ông Hai", "role": "Nhân vật trung tâm", "traits": "Nông dân yêu làng, tự hào về làng Chợ Dầu, day dứt khi nghe tin làng theo giặc." },
    { "id": 9, "workId": 3, "name": "Người lính Tây Tiến", "role": "Hình tượng tập thể", "traits": "Lãng mạn, hào hoa mà cũng bi tráng, mang vẻ đẹp của tuổi trẻ thời kháng chiến." }
  ],

  "workNodes": [
    { "id": 1, "workId": 1, "type": "character", "label": "Mị", "detail": "Từ cô gái trẻ yêu đời bị biến thành con dâu gạt nợ, dần hồi sinh qua đêm tình mùa xuân." },
    { "id": 2, "workId": 1, "type": "event", "label": "Đêm tình mùa xuân", "detail": "Tiếng sáo gọi bạn và men rượu đánh thức khát vọng sống tưởng chừng đã tắt." },
    { "id": 3, "workId": 1, "type": "event", "label": "Đêm đông cắt dây trói", "detail": "Từ thương người đồng cảnh ngộ dẫn đến hành động tự giải thoát bản thân." },
    { "id": 4, "workId": 1, "type": "theme", "label": "Khát vọng tự do", "detail": "Chủ đề xuyên suốt: sức sống con người không thể bị giam hãm mãi trong nô lệ." },
    { "id": 5, "workId": 1, "type": "character", "label": "A Phủ", "detail": "Người đàn ông tự trọng, từ thân phận nô lệ trở thành người cùng Mị vượt khỏi Hồng Ngài." },
    { "id": 6, "workId": 2, "type": "event", "label": "Bữa cơm ngày đói", "detail": "Chi tiết nồi cháo cám tượng trưng cho tình thương và sự đùm bọc trong khốn khó." },
    { "id": 7, "workId": 2, "type": "event", "label": "Cuộc 'nhặt' vợ", "detail": "Hai câu nói tầm phào giữa nạn đói đã nên duyên vợ chồng, tình huống truyện độc đáo." },
    { "id": 8, "workId": 2, "type": "theme", "label": "Khát vọng hạnh phúc", "detail": "Ngay bên bờ vực cái chết, con người vẫn hướng về tổ ấm và sự sống." },
    { "id": 9, "workId": 3, "type": "event", "label": "Chặng đường hành quân", "detail": "'Dốc lên khúc khuỷu dốc thăm thẳm' - thiên nhiên Tây Bắc hiện ra dữ dội mà nên thơ." },
    { "id": 10, "workId": 3, "type": "character", "label": "Đoàn quân Tây Tiến", "detail": "Hình tượng tập thể kiêu bạc, lãng mạn mà bi tráng: 'Rải rác biên cương mồ viễn xứ / Chiến trường đi chẳng tiếc đời xanh'." },
    { "id": 11, "workId": 3, "type": "theme", "label": "Chất bi tráng", "detail": "Cái chết được nói đến mà không bi lụy, biến thành sự bất tử của tuổi trẻ." },
    { "id": 12, "workId": 6, "type": "character", "label": "Bé Thu", "detail": "Nhất quyết không nhận ông Sáu vì vết sẹo trên mặt - cá tính trẻ con nhưng logic." },
    { "id": 13, "workId": 6, "type": "event", "label": "Cuộc gặp lại sau tám năm", "detail": "Niềm mong chờ vỡ òa thành sự cự tuyệt, tạo xung đột mở đầu truyện." },
    { "id": 14, "workId": 6, "type": "event", "label": "Giây phút nhận cha", "detail": "Tiếng 'Ba' xé lòng trước giờ chia tay - nút thắt được mở bằng nước mắt." },
    { "id": 15, "workId": 6, "type": "theme", "label": "Chiếc lược ngà", "detail": "Biểu tượng của tình phụ tử được bồi đắp bằng thời gian và cả máu." },
    { "id": 16, "workId": 7, "type": "event", "label": "Tin làng Chợ Dầu theo giặc", "detail": "Cú sốc khiến ông Hai âm thầm chịu đựng, không dám nhắc đến làng nữa." },
    { "id": 17, "workId": 7, "type": "character", "label": "Ông Hai", "detail": "Nhân vật được đặt vào tình huống thử thách để bộc lộ chiều sâu nội tâm." },
    { "id": 18, "workId": 7, "type": "theme", "label": "Yêu làng hóa yêu nước", "detail": "Cái làng chỉ đáng tự hào khi làng là làng kháng chiến." },
    { "id": 19, "workId": 8, "type": "image", "label": "Đầu súng trăng treo", "detail": "Hình ảnh kết tinh chất thơ và chất chiến sĩ trong bài thơ." },
    { "id": 20, "workId": 8, "type": "theme", "label": "Đồng chí", "detail": "Tình đồng đội hình thành từ chung cảnh ngộ và chung lý tưởng." },
    { "id": 21, "workId": 4, "type": "character", "label": "Nhân vật trữ tình 'em'", "detail": "Không có chân dung cụ thể: 'em' hiện ra qua nhịp sóng, tức là qua trạng thái cảm xúc." },
    { "id": 22, "workId": 4, "type": "event", "label": "Đi tìm khởi nguồn của sóng", "detail": "'Sóng bắt đầu từ gió / gió bắt đầu từ đâu' - khát vọng lý giải nguồn cội của tình yêu nhưng bất lực." },
    { "id": 23, "workId": 4, "type": "event", "label": "Bờ và bến", "detail": "'Con nào chẳng tới bờ / dù muôn vàn cách trở' - niềm tin vào sự thủy chung dù xa cách." },
    { "id": 24, "workId": 4, "type": "theme", "label": "Khát vọng vượt giới hạn", "detail": "'Tan ra trăm con sóng nhỏ / giữa biển lớn tình yêu' - mong muốn được bất tử hoá trong tình yêu lớn." },
    { "id": 25, "workId": 9, "type": "character", "label": "Ta - mình", "detail": "Cặp đại từ phiếm chỉ, lúc là người ở - người đi, lúc là chính mình tự phân thân để đối thoại." },
    { "id": 26, "workId": 9, "type": "event", "label": "Buổi chia tay tháng Mười 1954", "detail": "Trung ương rời chiến khu về Hà Nội, hoàn cảnh lịch sử khơi lên mạch hồi tưởng." },
    { "id": 27, "workId": 9, "type": "event", "label": "Mười lăm năm ấy", "detail": "'Mười lăm năm ấy thiết tha mặn nồng' - quãng thời gian gắn bó bó chặt nghĩa tình Việt Bắc - miền xuôi." },
    { "id": 28, "workId": 9, "type": "image", "label": "Trăng lên đầu núi", "detail": "'Nhớ gì như nhớ người yêu / trăng lên đầu núi, nắng chiều lưng nương' - nỗi nhớ được đo bằng nhịp của thiên nhiên." },
    { "id": 29, "workId": 9, "type": "theme", "label": "Nghĩa tình thủy chung", "detail": "Chủ đề chính: lòng biết ơn cội nguồn cách mạng cũng là đạo lý 'uống nước nhớ nguồn'." },
    { "id": 30, "workId": 10, "type": "character", "label": "Ông lái đò", "detail": "Người lao động bình thường hoá thành nghệ sĩ: 'nắm chắc binh pháp của thần sông thần đá'." },
    { "id": 31, "workId": 10, "type": "event", "label": "Ba trùng vi thạch trận", "detail": "Sông Đà bày ba tuyến cổng đá với cửa sinh - cửa tử thay đổi liên tục, đòi hỏi ông đò phải ứng biến." },
    { "id": 32, "workId": 10, "type": "image", "label": "Áng tóc trữ tình", "detail": "'Con sông Đà tuôn dài tuôn dài như một áng tóc trữ tình' - vẻ đẹp trữ tình đối lập với chất hung bạo." },
    { "id": 33, "workId": 10, "type": "theme", "label": "Vẻ đẹp người lao động", "detail": "Nguyễn Tuân tìm thấy chất 'vàng mười' của con người trong cuộc chiến đấu với thiên nhiên." },

    { "id": 34, "workId": 1, "type": "character", "label": "Thống lí Pá Tra", "detail": "Chúa đất Hồng Ngài: cho vay rồi biến người nợ thành 'con dâu gạt nợ', coi con người như công cụ." },
    { "id": 35, "workId": 1, "type": "image", "label": "Căn buồng của Mị", "detail": "Buồng kín mít chỉ có một lỗ vuông bằng bàn tay - không gian giam hãm tuổi trẻ và trí nhớ." },
    { "id": 36, "workId": 1, "type": "image", "label": "Bếp lửa đêm xuân", "detail": "Mị xoè tay bên bếp lửa, hơi ấm đánh thức kí ức về những ngày còn tự do." },

    { "id": 37, "workId": 2, "type": "character", "label": "Tràng", "detail": "Dân ngụ cư thô kệch, ế vợ, nhưng chính sự cộc tua lại là tấm lòng không đắn đo khi nuôi thêm người." },
    { "id": 38, "workId": 2, "type": "character", "label": "Bà cụ Tứ", "detail": "Người mẹ nghèo vừa mừng vừa lo; bà toàn nói chuyện vui, chuyện ngày sau để con cái yên lòng." },
    { "id": 39, "workId": 2, "type": "character", "label": "Người vợ nhặt", "detail": "Từ 'thị' cong cớn vì đói đến người đàn bà hiền hậu, biết vun vén cho tổ ấm vừa nhặt được." },
    { "id": 40, "workId": 2, "type": "image", "label": "Nồi cháo cám", "detail": "Bữa cơm đầu tiên có món 'chè' đắng chát - vị đắng của cái đói và vị bùi của tình người." },
    { "id": 41, "workId": 2, "type": "event", "label": "Dọn dẹp căn nhà", "detail": "Sân nhà, góc vườn được quét sạch sẽ; chi tiết nhỏ nói về sự hồi sinh của một gia đình." },

    { "id": 42, "workId": 3, "type": "image", "label": "Pha Luông mưa xa khơi", "detail": "'Nhà ai Pha Luông mưa xa khơi' - câu thơ toàn thanh bằng mở ra khoảng mưa dàn trải, dịu lại sau chặng dốc." },
    { "id": 43, "workId": 3, "type": "character", "label": "Đoàn binh không mọc tóc", "detail": "'Tây Tiến đoàn binh không mọc tóc / Quân xanh màu lá dữ oai hùm' - bệnh tật và thiếu thốn được biến thành tư thế oai phong." },
    { "id": 44, "workId": 3, "type": "image", "label": "Sông Mã gầm khúc độc hành", "detail": "'Áo bào thay chiếu anh về đất / Sông Mã gầm lên khúc độc hành' - thiên nhiên cử hành khúc ca đưa người liệt sĩ." },
    { "id": 45, "workId": 3, "type": "event", "label": "Châu Mộc chiều sương", "detail": "'Người đi Châu Mộc chiều sương ấy / Có thấy hồn lau nẻo bến bờ' - cảnh chia tay mờ ảo, nhuốm hoài niệm." },
    { "id": 46, "workId": 3, "type": "theme", "label": "Chất hoạ và chất nhạc", "detail": "Thiên nhiên Tây Bắc được nhìn bằng mắt hội hoạ; nỗi nhớ vang lên theo nhịp thơ bảy chữ." },

    { "id": 47, "workId": 6, "type": "character", "label": "Ông Sáu", "detail": "Tám năm xa nhà, nhảy xuống xuồng chạy lại ôm con, bị con đẩy ra; vết thẹo làm em không nhận." },
    { "id": 48, "workId": 6, "type": "character", "label": "Bà ngoại", "detail": "Người giải thích vết sẹo là do giặc bắn - mắt xích đưa Thu tới giây phút nhận cha." },
    { "id": 49, "workId": 6, "type": "image", "label": "Tấm ảnh chụp chung với má", "detail": "Trong trí nhớ của bé Thu, 'ba' là người đàn ông trong ảnh, không có vết sẹo đỏ trên má." },
    { "id": 50, "workId": 6, "type": "image", "label": "Dòng chữ khắc trên lược", "detail": "'Yêu nhớ tặng Thu con của ba' - lời của người cha không kịp nói thành câu." },

    { "id": 51, "workId": 7, "type": "character", "label": "Ông Hai", "detail": "Yêu làng đến mức 'ngon nhất là được nói về làng'; rời làng đi tản cư mà ngày nào cũng nhắc chuyện làng." },
    { "id": 52, "workId": 7, "type": "character", "label": "Bà Hai", "detail": "Người vợ cùng chồng lo lắng chuyện làng; hai vợ chồng không còn dám nói to chữ 'Chợ Dầu'." },
    { "id": 53, "workId": 7, "type": "character", "label": "Thằng Cu", "detail": "Đứa con được ông Hai hỏi đi hỏi lại 'Nhà ta ở đâu?' để giữ lấy gốc làng trong trí nhớ." },
    { "id": 54, "workId": 7, "type": "event", "label": "Tin làng theo Tây", "detail": "'Cổ ông lão nghẹn ắng hẳn lại, da mặt tê rần rần' - cú đánh vào đúng chỗ tự hào nhất của ông." },
    { "id": 55, "workId": 7, "type": "theme", "label": "Thù làng hay thù giặc", "detail": "'Làng thì yêu thật, nhưng làng theo Tây mất rồi thì phải thù' - tình làng đặt dưới tình nước." },

    { "id": 56, "workId": 8, "type": "character", "label": "Những người lính nghèo", "detail": "'Quê hương anh nước mặn đồng chua / Làng tôi nghèo đất cày lên sỏi đá' - cái nghèo là điểm gặp đầu tiên." },
    { "id": 57, "workId": 8, "type": "event", "label": "Đêm rét chung chăn", "detail": "'Súng bên súng, đầu sát bên đầu / Đêm rét chung chăn thành đôi tri kỉ' - hai tiếng 'Đồng chí' bật thành câu thơ riêng." },
    { "id": 58, "workId": 8, "type": "image", "label": "Áo rách, chân không giày", "detail": "'Miệng cười buốt giá / Chân không giày / Thương nhau tay nắm lấy bàn tay' - thiếu thốn làm nền cho hơi ấm." },
    { "id": 59, "workId": 8, "type": "image", "label": "Đầu súng trăng treo", "detail": "Hai hình ảnh cách nhau một chữ 'treo' mà thành biểu tượng của thơ kháng chiến." },
    { "id": 60, "workId": 8, "type": "event", "label": "Đêm phục kích", "detail": "'Rừng hoang sương muối' - ba người lính chờ giặc trong cái giá cắt của đêm." },
    { "id": 61, "workId": 8, "type": "theme", "label": "Cơ sở tình đồng chí", "detail": "Cùng cảnh ngộ, cùng nhiệm vụ, cùng lý tưởng: đồng chí bắt đầu từ đồng hoàn cảnh." }
  ],

  "outlines": [
    {
      "id": 1, "workId": 1, "title": "Phân tích diễn biến tâm lý nhân vật Mị trong đêm tình mùa xuân",
      "sections": [
        { "id": 1, "label": "Mở bài", "point": "Giới thiệu Tô Hoài, tác phẩm và vị trí đoạn trích.", "evidence": "Tô Hoài viết Vợ chồng A Phủ năm 1952 sau chuyến đi thực tế Tây Bắc; đoạn trích tả cuộc sống ở Hồng Ngài.", "explain": "Hoàn cảnh sáng tác lý giải vì sao ngòi bút Tô Hoài vừa am hiểu vừa thấm đẫm cảm thương với người miền núi." },
        { "id": 2, "label": "Thân bài 1", "point": "Hoàn cảnh sống tăm tối của Mị trước đêm tình mùa xuân.", "evidence": "Căn buồng 'kín mít, có một chiếc cửa sổ một lỗ bằng bàn tay', Mị 'làm lùi lũi như con rùa nuôi trong xó cửa'.", "explain": "Không gian ngục thất là hiện thực phi nhân hoá con người - cái nền tương phản để sự hồi sinh phía sau có sức nặng." },
        { "id": 3, "label": "Thân bài 2", "point": "Những tác nhân đánh thức sức sống tiềm tàng trong Mị.", "evidence": "Tiếng sáo 'ai ơi, ta đợi chết mất', hơi rượu uống ừng ực từng bát, quá khứ tuổi trẻ ùa về trong đêm.", "explain": "Mị hồi sinh theo một trình tự tâm lý: nghe - nhớ - khao khát - hành động 'sửa lại tóc, với lấy chiếc áo'. Đó là bút pháp miêu tả nội tâm tinh tế của Tô Hoài." },
        { "id": 4, "label": "Kết bài", "point": "Đánh giá nghệ thuật và giá trị nhân đạo của tác phẩm.", "evidence": "Mị 'đến ngồi bên bếp lửa như cái thân xác không hồn rồi vùng dậy', chi tiết nắm lá ngón trên tay A Sử.", "explain": "Nhà văn tin ở bản chất lương thiện: bạo tàn có thể giam thể xác nhưng không giết được khát vọng sống." }
      ]
    },
    {
      "id": 2, "workId": 6, "title": "Phân tích tình cha con trong đoạn trích Chiếc lược ngà",
      "sections": [
        { "id": 1, "label": "Mở bài", "point": "Giới thiệu Nguyễn Quang Sáng và hoàn cảnh sáng tác truyện.", "evidence": "Truyện viết năm 1966 giữa bối cảnh chiến trường Nam Bộ, ngôi kể là ông Ba - người chứng kiến toàn bộ câu chuyện.", "explain": "Hoàn cảnh ra đời lý giải vì sao tình cha con được đặt trong thử thách chia lìa, làm nền cho diễn biến tâm lý phía sau." },
        { "id": 2, "label": "Thân bài 1", "point": "Bé Thu nhất quyết không nhận cha trong ba ngày ông Sáu về thăm.", "evidence": "Đẩy chén trứng cá kho, gọi trống không 'Vô ăn cơm!', nói 'Sao mà kỳ' khi ông Sáu gắp miếng trứng vào bát.", "explain": "Sự cứng cỏi không phải vô lễ: với logic của trẻ lên tám, người đàn ông có vết thẹo không phải 'ba trong ảnh', nên em bảo vệ hình ảnh người cha mình yêu." },
        { "id": 3, "label": "Thân bài 2", "point": "Giây phút Thu nhận cha cũng là lúc ông Sáu phải lên đường.", "evidence": "Tiếng 'Ba... a... a... ba!' như xé tâm can, ôm chặt lấy cổ ba, hôn lên vết sẹo dài trên má ông.", "explain": "Cao trào cảm xúc đảo ngược toàn bộ hành vi ở thân bài 1: tình yêu cha được giải phóng sau khi em hiểu nguồn gốc vết thương - dấu tích của kẻ thù chứ không của cha." },
        { "id": 4, "label": "Kết bài", "point": "Chiếc lược ngà - sự nối tiếp tình cha con qua cái chết.", "evidence": "Ông Sáu cưa mài chiếc lược giữa chiến khu, hy sinh khi vừa kịp trao cho con; sau này Bé làm thợ lược, tiếp tục cha.", "explain": "Kỷ vật chuyển hóa nỗi ân hận thành lời hứa được thực hiện, khẳng định tình phụ tử không bị chiến tranh cắt đứt." }
      ]
    },
    {
      "id": 3, "workId": 2, "title": "Vẻ đẹp tình người trong truyện ngắn Vợ nhặt",
      "sections": [
        { "id": 1, "label": "Mở bài", "point": "Đặt tác phẩm trong bối cảnh nạn đói năm 1945.", "evidence": "Kim Lân viết về người nông dân Việt Nam trong 'năm Ất Dậu', cái bóng chết đói hiện diện ở mọi trang văn.", "explain": "Bối cảnh càng khắc nghiệt thì ánh sáng của tình người càng tỏa rõ - đó là dụng ý nghệ thuật của nhà văn." },
        { "id": 2, "label": "Thân bài 1", "point": "Việc 'nhặt vợ' giữa chợ đói: câu chuyện khôi hài mà đắng xót.", "evidence": "Tràng bốn câu 'nói liều' cùng vài bát bánh đúc đã có vợ; thị 'đứng sảo' ăn thẳng bốn bát bánh đúc.", "explain": "Nhân mạng bị hạ xuống mức rẻ rúng đến mức nhặt được như nhặt cọng rơm - tiếng cười lướt qua rồi để lại ám ảnh." },
        { "id": 3, "label": "Thân bài 2", "point": "Mái nhà tranh thức dậy hơi ấm tổ ấm.", "evidence": "Bà cụ Tứ dọn dẹp sân vườn sạch sẽ, bữa cơm ngày đói với 'cháo cám' và nồi chè cám, giọng bà vui vẻ kể chuyện sang năm.", "explain": "Chính người mẹ - người thấm nhất nỗi lo - lại là người thắp hy vọng; niềm tin vào sự sống mạnh hơn cái đói." },
        { "id": 4, "label": "Kết bài", "point": "Liên hệ hình ảnh lá cờ đỏ trong đoạn kết.", "evidence": "Tràng nhớ về 'dòng người phá kho Nhật' và lá cờ đỏ bay trong tâm trí khi cùng vợ đi làm.", "explain": "Khát vọng sống của cá nhân được mở rộng thành hướng đi tập thể - giá trị nhân đạo của tác phẩm chạm tới đổi đời." }
      ]
    },
    {
      "id": 4, "workId": 3, "title": "Vẻ đẹp bi tráng của người lính Tây Tiến qua đoạn thơ đầu",
      "sections": [
        { "id": 1, "label": "Mở bài", "point": "Giới thiệu Quang Dũng, hoàn cảnh sáng tác và vị trí đoạn thơ.", "evidence": "Bài thơ viết năm 1948 tại Phù Lưu Chanh, khi đoàn quân Tây Tiến đã chia tay; mở đầu bằng nỗi nhớ 'chơi vơi'.", "explain": "Nỗi nhớ là mạch cảm xúc xuyên suốt, chi phối toàn bộ bút pháp dựng thiên nhiên và chân dung người lính." },
        { "id": 2, "label": "Thân bài 1", "point": "Chặng đường hành quân gian khổ in trên nền thiên nhiên dữ dội.", "evidence": "'Dốc lên khúc khuỷu dốc thăm thẳm', 'heo hút cồn mây súng ngửi trời', 'ngàn thước lên cao ngàn thước xuống'.", "explain": "Nhịp thơ trắc trở, điệp từ và tưởng tượng giác quan biến cái khắc nghiệt thành vẻ hùng vĩ - gian khổ được mỹ lệ hóa." },
        { "id": 3, "label": "Thân bài 2", "point": "Chất hào hoa, lãng mạn của những tâm hồn trẻ.", "evidence": "'Mừng ai đêm hôi lửa trại', 'đến tận Hà Nội', 'kén tóc', 'mắt trừng gửi mộng'.", "explain": "Cái bi không nhấn chìm cái tráng: tinh thần lạc quan và khát vọng tuổi trẻ là sức mạnh tinh thần của đoàn binh." },
        { "id": 4, "label": "Kết bài", "point": "Đánh giá bút pháp lãng mạn và hiện thực bi tráng.", "evidence": "'Anh bạn dãi dầu không bước nữa / gục lên súng mũ bỏ quên đời' - cái chết được nói nhẹ giọng 'bỏ quên đời'.", "explain": "Cách nói giảm nói tránh biến mất mát thành sự lựa chọn thanh thản, tạo âm hưởng bi mà không lụy." }
      ]
    },
    {
      "id": 5, "workId": 7, "title": "Tình yêu làng của ông Hai và bài học về lòng yêu nước",
      "sections": [
        { "id": 1, "label": "Mở bài", "point": "Khẳng định vị trí truyện ngắn 'Làng' của Kim Lân.", "evidence": "Kim Lân am hiểu nông thôn Việt Nam; truyện viết 1948, đặt tình làng trong quan hệ với tình nước buổi đầu kháng chiến.", "explain": "Đề tài nhỏ - một ông lão buộc phải rời làng - nhưng chứa vấn đề lớn: người nông dân đến với cách mạng từ quyền lợi và danh dự nào." },
        { "id": 2, "label": "Thân bài 1", "point": "Nỗi nhớ làng và thói kể chuyện 'say sưa' nơi tản cư.", "evidence": "Ông Hai 'ngon nhất là được nói về làng', ra phòng thông tin nghe trộm tin kháng chiến, trong lòng 'kỉ niệm về làng' ùa ra.", "explain": "Tình yêu làng hiện ra ở nhu cầu được kể, được tự hào - một nhu cầu tinh thần không gì dứt bỏ được." },
        { "id": 3, "label": "Thân bài 2", "point": "Cú sốc khi nghe tin đồn làng theo giặc.", "evidence": "'Cổ ông lão nghẹn ắng hẳn lại, da mặt tê rần rần', ngồi cả buổi 'nghiến hai hàm răng', phải nói chữa thẹn 'Làng thì yêu thật, nhưng làng theo Tây mất rồi thì phải thù'.", "explain": "Cuộc xung đột nội tâm được đẩy đến đỉnh: yêu làng và yêu nước mâu thuẫn gay gắt, và ông Hai chọn dứt khoát theo cách mạng." },
        { "id": 4, "label": "Kết bài", "point": "Tin cải chính và sự mở rộng từ tình làng sang tình nước.", "evidence": "Ông Hai 'mở cờ trong bụng', chạy đi khoe khắp nơi, nói với con về làng Chợ Dầu 'toạ độ' và về cụ Hồ.", "explain": "Nghệ thuật miêu tả tâm lý qua ngôn ngữ độc thoại và hành động; tư tưởng: lòng yêu nước bao trùm và dẫn đường cho tình làng." }
      ]
    },
    {
      "id": 6, "workId": 8, "title": "Cơ sở và biểu hiện của tình đồng chí trong bài thơ 'Đồng chí'",
      "sections": [
        { "id": 1, "label": "Mở bài", "point": "Giới thiệu Chính Hữu và thơ ca kháng chiến.", "evidence": "Chính Hữu làm thơ về người lính sau chiến dịch Việt Bắc 1947; 'Đồng chí' cô đúc trải nghiệm của chính ông.", "explain": "Bài thơ bỏ bớt tính trang sức, hướng vào cái thật của đời lính - đó là lý do chất thơ giản dị mà sâu." },
        { "id": 2, "label": "Thân bài 1", "point": "Cơ sở của tình đồng chí: cùng cảnh ngộ và cùng lý tưởng.", "evidence": "'Quê hương anh nước mặn đồng chua / Làng tôi nghèo đất cày lên sỏi đá', 'Súng bên súng, đầu sát bên đầu / Đêm rét chung chăn thành đôi tri kỉ'.", "explain": "Sự tương đồng về giai cấp và chungchung gánh nặng biến người xa lạ thành tri kỉ; hai tiếng 'Đồng chí!' đứng riêng thành câu thơ bản lề." },
        { "id": 3, "label": "Thân bài 2", "point": "Biểu hiện cảm động của tình đồng đội trong gian lao.", "evidence": "'Áo anh rách vai / Quần tôi có vài mảnh vá / Miệng cười buốt giá / Chân không giày / Thương nhau tay nắm lấy bàn tay'.", "explain": "Chi tiết trần trụi về cái thiếu thốn đặt cạnh nụ cười và cái nắm tay: hiện thực không làm mất chất thơ, nó làm nền cho hơi ấm người." },
        { "id": 4, "label": "Kết bài", "point": "Hình ảnh kết thư: 'Đầu súng trăng treo'.", "evidence": "Ba câu kết dựng bức tranh đêm phục kích - 'Cành cây lâm thâm sương / Rừng hoang sương muối / Đầu súng trăng treo'.", "explain": "Súng - hiện thực chiến đấu, trăng - lãng mạn hòa bình; phép đối nén toàn bộ vẻ đẹp người lính vào một hình ảnh bất hủ." }
      ]
    }
  ],

  "writingTasks": [
    { "id": 1, "workId": 1, "title": "Nghị luận về sức sống tiềm tàng của nhân vật Mị", "dueDate": "2026-12-25", "status": "open" },
    { "id": 2, "workId": 2, "title": "Cảm nhận vẻ đẹp tình người trong truyện ngắn Vợ nhặt", "dueDate": "2026-12-28", "status": "open" },
    { "id": 3, "workId": 6, "title": "Phân tích diễn biến tâm lý bé Thu để làm nổi bật tình phụ tử", "dueDate": "2026-12-30", "status": "open" },
    { "id": 4, "workId": 3, "title": "Vẻ đẹp bi tráng của người lính Tây Tiến qua đoạn thơ đầu", "dueDate": "2027-01-04", "status": "open" },
    { "id": 5, "workId": 7, "title": "Tình yêu làng của ông Hai và bài học về lòng yêu nước", "dueDate": "2026-12-10", "status": "closed" }
  ],

  "essaySubmissions": [
    {
      "id": 1, "taskId": 1, "studentId": 1, "studentName": "Nguyễn Minh Anh",
      "submittedAt": "2026-12-14", "score": 8.5,
      "rubric": { "content": 3.4, "structure": 2.4, "evidence": 2.7 },
      "feedback": "Luận điểm rõ ràng, phân tích sâu diễn biến tâm lý qua chi tiết tiếng sáo.",
      "content": "Trong 'Vợ chồng A Phủ', Tô Hoài không để Mị vùng lên ngay từ đầu. Sức sống của nhân vật âm ỉ dưới lớp tro của kiếp nô lệ và chỉ bùng lên trong đêm tình mùa xuân. Tiếng sáo gọi bạn yêu văng vẳng ngoài đầu núi là tác nhân thứ nhất: nó đánh thức ký ức của một cô gái từng trẻ, từng yêu, từng được người ta men rượu làm cho say. Mị nhẩm theo bài hát, tay buông lơ không kịp dừng lại. Tác nhân thứ hai là hơi rượu. Mị uống ừng ực bát rượu như uống cả những năm tháng bị giam hãm, và trong hơi men, căn buồng kín mít hiện ra đúng như nó vốn có: một ngục thất. Chi tiết Mị bước đến bên chiếc đèn, nghĩ rằng mình cũng có thể đi chơi như người khác, cho thấy ý thức về quyền sống chưa chết hẳn. Tô Hoài miêu tả tâm lý bằng hành động nhỏ và câu văn ngắn, không bình luận thay người đọc. Chính vì sức sống bị nén xuống tận đáy, quá trình hồi sinh của Mị mới hợp lý và giàu sức thuyết phục.",
      "status": "graded"
    },
    { "id": 2, "taskId": 1, "studentId": 2, "studentName": "Trần Quốc Bảo", "submittedAt": "2026-12-15", "score": null, "feedback": "", "content": "Mị vốn là cô gái yêu đời, bị nhà thống lí biến thành con dâu gạt nợ...", "status": "pending" },
    {
      "id": 3, "taskId": 2, "studentId": 1, "studentName": "Nguyễn Minh Anh",
      "submittedAt": "2026-12-11", "score": 8.0,
      "rubric": { "content": 3.2, "structure": 2.3, "evidence": 2.5 },
      "feedback": "Nắm đúng tình huống truyện; phần thân bài nên tách rõ diễn biến bữa cơm và chi tiết cháo cám.",
      "content": "Nạn đói năm 1945 là phông nền cho một câu chuyện tưởng như vô lý: Tràng 'nhặt' được vợ chỉ bằng vài câu nói tầm phào. Nhưng chính cái vô lý ấy làm nổi bật tình người. Tràng thô kệch, dân ngụ cư, ế vợ vì nghèo; vậy mà giữa lúc ai cũng đói, hắn vẫn chi bốn bát bánh đúc và một câu đùa để có người đàn bà theo về. Bà cụ Tứ đón con dâu trong tâm thế của một người mẹ nghèo: vừa thương, vừa lo, câu nói toàn 'may ra', 'rồi ra' — những chữ ấy cho thấy bà chọn tin vào sự sống thay vì sợ cái chết. Bữa cơm ngày đói chỉ có cháo cám, bà gọi là 'chè khoán', vừa ăn vừa kể chuyện làm ăn, nuôi gà, trồng rau. Nồi cháo cám đắng chát mà ba mẹ con ăn ngon lành là dẫn chứng đắt nhất: trong cảnh ngộ bị cái đói bủa vây, con người vẫn giữ lấy hơi ấm của một gia đình. Kim Lân chọn chi tiết đời thường và giọng cảm thông để khẳng định khát vọng sống, khát vọng hạnh phúc.",
      "status": "graded"
    },
    {
      "id": 4, "taskId": 3, "studentId": 1, "studentName": "Nguyễn Minh Anh",
      "submittedAt": "2026-12-08", "score": 9.0,
      "rubric": { "content": 3.6, "structure": 2.7, "evidence": 2.7 },
      "feedback": "Bài viết giàu cảm xúc, chọn đúng chi tiết đắt. Cách liên hệ chiếc lược ngà ở kết bài rất thuyết phục.",
      "content": "Bé Thu không nhận cha không phải vì vô lễ, mà vì em trung thành với ký ức về người cha trong bức ảnh. Suốt tám năm, Thu chỉ biết ba qua một gương mặt lành lặn; vì thế vết sẹo dài trên má ông Sáu khi vừa về tới nhà trở thành bằng chứng rằng đây là người lạ. Cách em phản ứng rất trẻ con và rất logic: gọi 'chủ yếu' chứ không gọi 'ba', đẩy chén xoài ra, nói 'Sao mà kỳ'. Nguyễn Quang Sáng để ông Sáu càng tìm cách gần thì Thu càng lùi xa, xung đột căng dần. Nút thắt chỉ mở trong buổi chia tay, khi ngoại giải thích vết sẹo là do giặc: tiếng 'Ba' của Thu 'như xé tâm can', em ôm chặt cổ ba, hôn lên cả vết sẹo. Giây phút ấy đảo ngược toàn bộ hành vi trước đó và cho thấy tình yêu thương chưa từng mất đi, chỉ bị chắn bởi một hiểu lầm. Chiếc lược ngà ông Sáu làm ở chiến khu, trao lại cho bác Ba rồi hi sinh, là chi tiết kết tinh: tình cha con không chết được.",
      "status": "graded"
    },
    {
      "id": 5, "taskId": 5, "studentId": 1, "studentName": "Nguyễn Minh Anh",
      "submittedAt": "2026-12-05", "score": 8.5,
      "rubric": { "content": 3.4, "structure": 2.4, "evidence": 2.7 },
      "feedback": "Xác định đúng vấn đề nghị luận. Nên bổ sung dẫn chứng đoạn ông Hai nói chuyện với đứa con út.",
      "content": "Ông Hai yêu làng Chợ Dầu bằng một niềm tự hào gần như trẻ con, mỗi lần kể về làng là lại 'phấn khởi, rung động'. Tình yêu ấy bị đặt vào thử thách khi tin làng theo giặc lan tới. Kim Lân không để ông Hai phản ứng bằng hành động lớn mà bằng diễn biến nội tâm: ông cúi gằm mặt xuống mà đi, về nhà nằm vật ra giường, nghe đâu cũng tưởng người ta nói làng mình. Cái đáng sợ nằm ở câu ông tự hỏi: làng thì yêu thật, nhưng làng theo Tây mất rồi thì phải thù. Mâu thuẫn được giải toả trong trò chuyện với đứa con út, khi ông hỏi con theo ai và đứa trẻ trả lời theo ông Hai, tức theo làng, theo cụ Hồ. Chi tiết nhỏ nhưng mở ra chiều sâu: tình yêu làng chỉ bền khi nó nằm trong tình yêu đất nước. Đến khi tin làng cải chính, ông chạy đi khoe 'Tây nó đốt nhà tôi rồi bác ạ' — niềm vui trên mất mát, vì cái bị đốt là bằng chứng cho danh dự của làng.",
      "status": "graded"
    },
    {
      "id": 6, "taskId": 4, "studentId": 1, "studentName": "Nguyễn Minh Anh",
      "submittedAt": "2026-12-15", "score": null, "feedback": "",
      "content": "Quang Dũng mở đầu Tây Tiến bằng một nỗi nhớ: 'Sông Mã xa rồi Tây Tiến ơi / Nhớ về rừng núi nhớ chơi vơi'. Nỗi nhớ ấy không trừu tượng mà hiện thành địa hình. Nhịp thơ trúc trắc ở 'Dốc lên khúc khuỷu dốc thăm thẳm / Heo hút cồn mây súng ngửi trời' khiến người đọc mệt theo bước chân hành quân; chữ 'ngửi' đặt mũi súng chạm vào trời cao, vừa khoẻ vừa tinh nghịch. Thiên nhiên dữ dội nhưng không bít bùng: 'Nhà ai Pha Luông mưa xa khơi' nguyên một câu toàn thanh bằng, như khoảng lặng mở ra sau chặng dốc. Trên phông nền ấy, người lính hiện ra bằng bi tráng chứ không bi luỵ. 'Tây Tiến đoàn binh không mọc tóc / Quân xanh màu lá dữ oai hờ' nói thẳng cái đói và cái sốt rét, không che. Nhưng họ vẫn 'đêm đêm mơ Hà Nội dáng kiều thơm'. Chính sự song song giữa khắc nghiệt và lãng mạn làm nên vẻ đẹp đoàn quân, và cũng là điều Quang Dũng muốn nhớ.",
      "status": "pending"
    },
    {
      "id": 7, "taskId": 2, "studentId": 1, "studentName": "Nguyễn Minh Anh",
      "submittedAt": "2026-11-28", "score": 7.5,
      "rubric": { "content": 3.0, "structure": 2.1, "evidence": 2.4 },
      "feedback": "Ý tốt nhưng còn liệt kê, thiếu bước giải thích vì sao chi tiết ấy gợi tình người.",
      "content": "Bà cụ Tứ nhận con dâu trong ngày đói, lời bà nói toàn chuyện 'may ra', 'rồi ra'...",
      "status": "graded"
    },
    {
      "id": 8, "taskId": 1, "studentId": 1, "studentName": "Nguyễn Minh Anh",
      "submittedAt": "2026-11-20", "score": 8.0,
      "rubric": { "content": 3.2, "structure": 2.4, "evidence": 2.4 },
      "feedback": "Bản nháp đầu: bố cục đã đủ nhưng luận cứ chưa gắn chặt với dẫn chứng.",
      "content": "Mị là linh hồn của Vợ chồng A Phủ, qua nhân vật này Tô Hoài thể hiện niềm tin vào sức sống con người...",
      "status": "graded"
    },
    {
      "id": 9, "taskId": 3, "studentId": 1, "studentName": "Nguyễn Minh Anh",
      "submittedAt": "2026-11-15", "score": 9.0,
      "rubric": { "content": 3.6, "structure": 2.7, "evidence": 2.7 },
      "feedback": "Bài mẫu của lớp về cách dựng đoạn nghị luận: mở ý - dẫn chi tiết - giải thích.",
      "content": "Chi tiết cái tát của bà ngoại và tiếng 'Ba' của Thu đặt cạnh nhau cho thấy Nguyễn Quang Sáng hiểu trẻ con đến đâu...",
      "status": "graded"
    }
  ],

  "quizQuestions": [
    { "id": 1, "workId": 1, "question": "Chi tiết nghệ thuật nào đánh thức khát vọng sống của Mị trong đêm tình mùa xuân?", "options": ["Tiếng sáo gọi bạn tình", "Ngọn đèn dầu trong buồng", "Mảnh giấy dán trên tường", "Tiếng chó sủa ngoài đường"], "correctIndex": 0, "explanation": "Tiếng sáo là 'liều thuốc thử' của ký ức: nó đưa Mị trở lại những đêm xuân trước, khi Mị còn là cô gái thổi lá biết yêu và biết khát vọng.", "tag": "Chi tiết nghệ thuật" },
    { "id": 2, "workId": 1, "question": "Vì sao Mị định tự tử bằng lá ngón nhưng không chết?", "options": ["Vì A Phủ can ngăn", "Vì thương cha, không đành chết mà món nợ vẫn còn", "Vì thống lí tha nợ", "Vì muốn chờ mùa xuân sang"], "correctIndex": 1, "explanation": "Mị không chết vì món nợ truyền kiếp: chết thì nhà thống lí vẫn buộc nợ lên người khác. Đây là cái nhìn hiện thực sâu sắc của Tô Hoài về kiếp nô lệ.", "tag": "Tình huống truyện" },
    { "id": 3, "workId": 1, "question": "Hành động cắt dây trói cho A Phủ diễn ra trong bối cảnh nào?", "options": ["Đêm hội mùa xuân", "Đêm đông, khi Mị nhìn dòng nước mắt chảy xuống lỗ miệng A Phủ", "Lúc A Phủ bị đưa ra xử", "Khi vợ chồng A Phủ bỏ trốn về Phiềng Sa"], "correctIndex": 1, "explanation": "Chính 'dòng nước mắt lấp lánh bò xuống hai hóm má đã xám đen lại' làm Mị nhận ra mình và A Phủ cùng chung một cảnh ngộ. Thương người dẫn tới thương mình.", "tag": "Diễn biến tâm lý" },
    { "id": 4, "workId": 1, "question": "Nghệ thuật miêu tả tâm lý nhân vật của Tô Hoài trong tác phẩm thể hiện rõ nhất ở đâu?", "options": ["Lời đối thoại trực tiếp", "Các khoảng lặng, hành động nhỏ và dòng ý thức", "Thư của nhân vật", "Lời người dẫn chuyện bình luận"], "correctIndex": 1, "explanation": "Tô Hoài ít để Mị tự nói về mình. Tâm lý được bộc lộ qua 'lật đật bước ra ngoài', 'đứng sững lại', qua hành động thổi lửa - cách viết rất điện ảnh.", "tag": "Nghệ thuật" },
    { "id": 5, "workId": 1, "question": "Giá trị nhân đạo của 'Vợ chồng A Phủ' tập trung ở luận điểm nào?", "options": ["Ca ngợi phong cảnh Hồng Ngài", "Khẳng định sức sống và khả năng tự giải phóng của người lao động", "Phê phán tục lệ cưới hỏi", "Mô tả đời sống sinh hoạt của người Mèo"], "correctIndex": 1, "explanation": "Tác phẩm vừa tố cáo chế độ phong kiến - thực dân, vừa phát hiện ở người nông dân miền núi một sức sống không thể bị hủy diệt. Hai mặt ấy thống nhất.", "tag": "Chủ đề" },
    { "id": 6, "workId": 6, "question": "Vì sao bé Thu nhất quyết không nhận ông Sáu là cha?", "options": ["Vì em giận ba đi lâu không về", "Vì vết sẹo làm ông Sáu khác bức ảnh trong nhà", "Vì ông Sáu tát em", "Vì bà ngoại không cho nhận"], "correctIndex": 1, "explanation": "Với trẻ con, hình ảnh trong bức ảnh là 'chứng minh thư' duy nhất. Logic ấy rất trẻ con nhưng rất chặt chẽ - đó là cách Nguyễn Quang Sáng tôn trọng trẻ thơ.", "tag": "Tình huống truyện" },
    { "id": 7, "workId": 6, "question": "Hình ảnh chiếc lược ngà xuất hiện ở phần cuối truyện có ý nghĩa gì?", "options": ["Vật chứng minh ông Sáu đã hi sinh", "Kết tinh tình phụ tử được bồi đắp bằng thời gian, công sức và cả máu", "Quà tặng bà ngoại dành cho Thu", "Biểu tượng của chiến tranh"], "correctIndex": 1, "explanation": "Chiếc lược được mài bằng 'ngón tay tỉ mỉ, thận trọng', rồi 'dính máu' - tình cha không trọn vẹn ở hiện tại nên gửi lại vào một đồ vật bền hơn cả cái chết.", "tag": "Chi tiết biểu tượng" },
    { "id": 8, "workId": 6, "question": "Việc chọn ông Ba làm người kể chuyện ngôi thứ nhất mang lại điều gì?", "options": ["Tăng tính khách quan quan sát và độ tin cậy của cảm xúc", "Để ông Ba có thể tham gia vào mọi sự việc", "Tránh phải miêu tả nội tâm", "Rút ngắn dung lượng truyện"], "correctIndex": 0, "explanation": "Ông Ba vừa là người trong cuộc vừa là người chứng kiến, nên kể được chi tiết mà vẫn giữ khoảng lùi để xúc động và suy ngẫm.", "tag": "Nghệ thuật" },
    { "id": 9, "workId": 2, "question": "Tình huống truyện độc đáo của 'Vợ nhặt' nằm ở chi tiết nào?", "options": ["Tràng lấy vợ trong nạn đói", "Bà cụ Tứ đồng ý cuộc hôn nhân", "Thị theo không Tràng về", "Mọi người cùng ăn cháo cám"], "correctIndex": 0, "explanation": "'Nhặt' được vợ như nhặt cọng rơm - mạng người rẻ rúng đến mức ấy chính là bản cáo trạng, đồng thời làm nổi bật khát vọng sống.", "tag": "Tình huống truyện" },
    { "id": 10, "workId": 2, "question": "Hình ảnh 'cờ đỏ sao vàng' và tiếng trống thúc thuế ở cuối truyện có tác dụng gì?", "options": ["Mô tả không khí làng quê", "Mở ra hướng thoát khỏi nạn đói, đổi đời thành cách mạng", "Thể hiện sự tuyệt vọng", "Minh họa cho phong tục"], "correctIndex": 1, "explanation": "Kim Lân không để nhân vật chìm trong cái đói. Hình ảnh cuối tác phẩm là niềm tin: người nông dân tìm đường sống trong đứng lên.", "tag": "Chủ đề" },

    { "id": 11, "workId": 3, "question": "Câu thơ nào thể hiện rõ nhất chất bi tráng của đoàn quân Tây Tiến?", "options": ["Rải rác biên cương mồ viễn xứ / Chiến trường đi chẳng tiếc đời xanh", "Doanh trại bừng lên hội đuốc hoa", "Người đi Châu Mộc chiều sương ấy", "Mường Lát hoa về trong đêm hơi"], "correctIndex": 0, "explanation": "Cái chết được nói thẳng, không né tránh; nhưng 'chẳng tiếc đời xanh' biến cái bi thành cái tráng — đó là dấu ấn riêng của Quang Dũng.", "tag": "Chi tiết nghệ thuật" },
    { "id": 12, "workId": 3, "question": "Đoạn 'Doanh trại bừng lên hội đuốc hoa' giữ vai trò gì trong mạch cảm xúc?", "options": ["Kể lại một trận đánh", "Khoảng lặng lãng mạn, trả người lính về tuổi mười tám đôi mươi", "Miêu tả thiên nhiên hoang sơ", "Tóm tắt chặng đường hành quân"], "correctIndex": 1, "explanation": "'Dọc trời ánh lửa như sao sa' và 'kìa em xiêm áo tự bao giờ' cho thấy đằng sau vẻ dữ oai hờ vẫn là những tâm hồn khao khát cái đẹp.", "tag": "Kết cấu" },
    { "id": 13, "workId": 3, "question": "'Sông Mã xa rồi Tây Tiến ơi' đặt cả bài thơ trong trạng thái nào?", "options": ["Nỗi nhớ", "Niềm vui chiến thắng", "Sự hoài nghi", "Lời thề quyết tử"], "correctIndex": 0, "explanation": "Tiếng gọi 'ơi' cùng chữ 'nhớ chơi vơi' ngay câu sau biến nỗi nhớ thành điểm nhìn bao trùm: mọi hình ảnh đều là hồi tưởng.", "tag": "Tình huống trữ tình" },

    { "id": 14, "workId": 7, "question": "Tình huống truyện của 'Làng' buộc ông Hai phải đối mặt với điều gì?", "options": ["Mất nhà", "Tin làng Chợ Dầu theo giặc", "Xa gia đình", "Đói rét"], "correctIndex": 1, "explanation": "Kim Lân dồn nhân vật vào thế phải chọn giữa tự hào về làng và lòng yêu nước; chính tình huống ấy làm bộc lộ chiều sâu nội tâm.", "tag": "Tình huống truyện" },
    { "id": 15, "workId": 7, "question": "Chi tiết ông Hai trò chuyện với đứa con út có ý nghĩa gì?", "options": ["Ông dặn con nhớ đường về quê", "Ông tự xác nhận lập trường: yêu làng phải theo kháng chiến", "Ông nói chuyện cho khuây khoả", "Ông kể chuyện xưa cho con nghe"], "correctIndex": 1, "explanation": "Câu trả lời 'theo ba' của đứa trẻ khiến ông vững lòng. Tình yêu làng từ đây hoà vào lòng trung thành với cách mạng.", "tag": "Diễn biến tâm lý" },
    { "id": 16, "workId": 7, "question": "Vì sao ông Hai lại hồ hởi khoe việc Tây đốt nhà mình?", "options": ["Vì ông không còn thương con", "Vì nhà không quan trọng", "Vì đó là bằng chứng làng ông không theo giặc", "Vì ông muốn dựng nhà mới"], "correctIndex": 2, "explanation": "Niềm vui đặt trên mất mát vật chất cho thấy với ông Hai, danh dự của làng quý hơn tài sản — đó là cách nhà văn nâng tình làng lên tầm dân tộc.", "tag": "Chủ đề" },

    { "id": 17, "workId": 8, "question": "Cơ sở nào hình thành tình đồng chí trong bài thơ?", "options": ["Cùng chung cảnh ngộ và chung lý tưởng", "Cùng làng", "Cùng tuổi", "Cùng họ"], "correctIndex": 0, "explanation": "'Quê hương anh nước mặn đồng chua / Làng tôi nghèo đất cày lên sỏi đá' — sự tương đồng về xuất thân nghèo khó là gốc rễ của tình đồng đội.", "tag": "Chủ đề" },
    { "id": 18, "workId": 8, "question": "Hình ảnh 'Thương nhau tay nắm lấy bàn tay' biểu đạt điều gì?", "options": ["Lời thề tác chiến", "Sự cảm thông không cần lời nói", "Kiểu chào hỏi của bộ đội", "Sự chia tay"], "correctIndex": 1, "explanation": "Giữa cái lạnh và cái thiếu, bàn tay trở thành ngôn ngữ. Chính Hữu chọn chi tiết cụ thể, giản dị thay cho diễn giải trừu tượng.", "tag": "Chi tiết nghệ thuật" },
    { "id": 19, "workId": 8, "question": "Vì sao 'Đầu súng trăng treo' được coi là hình ảnh kết tinh của bài thơ?", "options": ["Vì tả đúng cảnh đêm", "Vì gợi sự nguy hiểm", "Vì gom hai thế giới chiến sĩ và thi sĩ vào một hình ảnh", "Vì làm dịu không khí chiến tranh"], "correctIndex": 2, "explanation": "Súng là hiện thực chiến đấu, trăng là thi mộng. Khoảng cách giữa hai đầu ấy chính là khoảng không của tâm hồn người lính.", "tag": "Chi tiết biểu tượng" },

    { "id": 20, "workId": 4, "question": "Vì sao Xuân Quỳnh chọn 'sóng' làm hình tượng trung tâm?", "options": ["Vì sóng là hình ảnh quen thuộc của biển", "Vì mọi trạng thái của sóng tương ứng với từng cung bậc của tình yêu", "Vì bà gắn bó với Sầm Sơn", "Vì sóng dễ miêu tả"], "correctIndex": 1, "explanation": "'Dữ dội và dịu êm / Ồn ào và lặng lẽ' — tính đa trạng thái cho phép sóng hoá thân trọn vẹn vào 'em' mà không cần lý giải.", "tag": "Hình tượng" },
    { "id": 21, "workId": 4, "question": "Cặp câu 'Con sóng dưới lòng sâu / con sóng trên mặt nước' nhấn mạnh điều gì?", "options": ["Độ sâu của lòng biển", "Tình yêu hiện diện ở cả ý thức lẫn tiềm thức", "Cảnh biển lúc động", "Nỗi buồn chia cắt"], "correctIndex": 1, "explanation": "Sóng 'ngủ cũng không nghĩ bờ nổi gió' — cặp dưới/trên mở biên độ của nỗi nhớ ra cả chiều sâu tâm hồn, không chỉ mặt nước.", "tag": "Chi tiết nghệ thuật" },

    { "id": 22, "workId": 9, "question": "Việc mượn thể thơ và lối đối đáp của dân gian giúp Việt Bắc đạt điều gì?", "options": ["Tạo không khí hội hè", "Biến cuộc chia tay chính trị thành một mối tình nghĩa khó quên", "Miêu tả phong cảnh thuần tuý", "Rút ngắn dung lượng"], "correctIndex": 1, "explanation": "Thất ngôn trường thiên cùng cặp 'mình - ta' của ca dao khiến lý tưởng cách mạng được nói bằng giọng của tình cảm, nên thấm hơn.", "tag": "Nghệ thuật" },
    { "id": 23, "workId": 9, "question": "Bức tranh tứ bình trong Việt Bắc được tổ chức theo trình tự nào?", "options": ["Sáng - trưa - chiều - tối", "Xuân - hạ - thu - đông", "Rừng - núi - sông - làng", "Từ màu nhạt đến màu đậm"], "correctIndex": 1, "explanation": "Mỗi mùa một màu và một bóng người: hoa mơ trắng, rừng phách vàng, trăng thu, mùa đông — thiên nhiên và con người luôn xuất hiện cặp đôi.", "tag": "Kết cấu" },

    { "id": 24, "workId": 10, "question": "Nguyễn Tuân tổ chức 'Người lái đò sông Đà' theo thủ pháp nổi bật nào?", "options": ["Đối lập giữa sông Đà hung bạo và sông Đà trữ tình", "Đồng nhất một giọng điệu", "Phóng đại toàn bộ", "Luận chứng - luận cứ"], "correctIndex": 0, "explanation": "Hai phần đối lập làm nổi bật triết lý của tuỳ bút: muốn thấy vẻ đẹp thật của con người, phải đặt họ trước thử thách lớn.", "tag": "Kết cấu" },
    { "id": 25, "workId": 10, "question": "Vì sao ông lái đò được Nguyễn Tuân coi là một nghệ sĩ?", "options": ["Vì ông biết vẽ sông", "Vì ông nắm chắc quy luật của dòng sông, mỗi lần vượt thác là một sáng tạo", "Vì ông thích làm thơ", "Vì ông nổi tiếng khắp vùng"], "correctIndex": 1, "explanation": "'Nắm chắc binh pháp của thần sông thần đá' — sự thành thạo tới mức hoá nghệ thuật, đó là cách Nguyễn Tuân quan niệm về tài hoa.", "tag": "Nhân vật" }
  ],

  "readingProgress": [
    { "id": 1, "workId": 3, "studentId": 1, "progress": 100, "status": "done", "lastOpenedAt": "2026-12-12" },
    { "id": 2, "workId": 6, "studentId": 1, "progress": 100, "status": "done", "lastOpenedAt": "2026-12-08" },
    { "id": 3, "workId": 2, "studentId": 1, "progress": 65, "status": "learning", "lastOpenedAt": "2026-12-15" },
    { "id": 4, "workId": 1, "studentId": 1, "progress": 45, "status": "learning", "lastOpenedAt": "2026-12-14" },
    { "id": 5, "workId": 7, "studentId": 1, "progress": 20, "status": "learning", "lastOpenedAt": "2026-12-10" },
    { "id": 6, "workId": 8, "studentId": 1, "progress": 100, "status": "done", "lastOpenedAt": "2026-12-02" },
    { "id": 7, "workId": 9, "studentId": 1, "progress": 0, "status": "todo", "lastOpenedAt": null },
    { "id": 8, "workId": 10, "studentId": 1, "progress": 0, "status": "todo", "lastOpenedAt": null }
  ],

  "quizResults": [
    { "id": 1, "workId": 1, "studentId": 1, "score": 4, "total": 5, "completedAt": "2026-12-13" },
    { "id": 2, "workId": 6, "studentId": 1, "score": 3, "total": 3, "completedAt": "2026-12-09" },
    { "id": 3, "workId": 2, "studentId": 1, "score": 1, "total": 2, "completedAt": "2026-12-11" },
    { "id": 4, "workId": 8, "studentId": 1, "score": 3, "total": 3, "completedAt": "2026-12-03" },
    { "id": 5, "workId": 3, "studentId": 1, "score": 2, "total": 3, "completedAt": "2026-12-12" },
    { "id": 6, "workId": 7, "studentId": 1, "score": 2, "total": 3, "completedAt": "2026-12-10" }
  ],

  "systemConfig": {
    "siteName": "VănFlow – Học Ngữ Văn Trực Quan",
    "academicYear": "2026 - 2027",
    "allowSelfRegister": true,
    "enableAiHintMock": true,
    "maxUploadSizeMb": 10
  }
};

const VanFlowAPI = {
  init() {
    if (!localStorage.getItem(STORAGE_KEY)) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_DB));
    }
    this.ensureClassCodes();
    return this.getDB();
  },

  /** Di trú: gán mã lớp cho các giáo viên đã có trong LocalStorage từ trước nhưng chưa có classCode. */
  ensureClassCodes() {
    const db = this.getDB();
    const used = new Set((db.users || []).filter((u) => u.classCode).map((u) => u.classCode));
    let changed = false;
    (db.users || []).forEach((u) => {
      if (u.role === "teacher" && !u.classCode) {
        let code;
        do { code = genClassCode(); } while (used.has(code));
        u.classCode = code;
        used.add(code);
        changed = true;
      }
    });
    if (changed) this.saveDB(db);
  },

  /** Tạo lại mã lớp mới cho một giáo viên (mã cũ sẽ ngừng dùng được). */
  regenerateClassCode(teacherId) {
    const db = this.getDB();
    const t = (db.users || []).find((u) => Number(u.id) === Number(teacherId) && u.role === "teacher");
    if (!t) return null;
    const used = new Set((db.users || []).filter((u) => u.classCode).map((u) => u.classCode));
    let code;
    do { code = genClassCode(); } while (used.has(code));
    t.classCode = code;
    this.saveDB(db);
    return t;
  },

  getDB() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : JSON.parse(JSON.stringify(DEFAULT_DB));
    } catch (e) {
      console.error("Lỗi đọc dữ liệu LocalStorage:", e);
      return JSON.parse(JSON.stringify(DEFAULT_DB));
    }
  },

  saveDB(db) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  },

  resetDB() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_DB));
    return this.getDB();
  },

  getAll(entity) {
    const db = this.init();
    return Array.isArray(db[entity]) ? [...db[entity]] : [];
  },

  findById(entity, id) {
    return this.getAll(entity).find((x) => Number(x.id) === Number(id)) || null;
  },

  create(entity, item) {
    const db = this.init();
    if (!Array.isArray(db[entity])) db[entity] = [];
    const nextId = db[entity].reduce((max, x) => Math.max(max, Number(x.id) || 0), 0) + 1;
    const newItem = {
      ...item,
      id: nextId,
      createdAt: new Date().toISOString().slice(0, 10)
    };
    db[entity].push(newItem);
    this.saveDB(db);
    return newItem;
  },

  update(entity, id, patch) {
    const db = this.init();
    if (!Array.isArray(db[entity])) return null;
    const idx = db[entity].findIndex((x) => Number(x.id) === Number(id));
    if (idx === -1) return null;
    db[entity][idx] = { ...db[entity][idx], ...patch };
    this.saveDB(db);
    return db[entity][idx];
  },

  remove(entity, id) {
    const db = this.init();
    if (!Array.isArray(db[entity])) return false;
    db[entity] = db[entity].filter((x) => Number(x.id) !== Number(id));
    this.saveDB(db);
    return true;
  },

  getConfig() {
    const db = this.init();
    return db.systemConfig || DEFAULT_DB.systemConfig;
  },

  updateConfig(patch) {
    const db = this.init();
    db.systemConfig = { ...(db.systemConfig || DEFAULT_DB.systemConfig), ...patch };
    this.saveDB(db);
    return db.systemConfig;
  },

  /** ---- Phiên đăng nhập (mock auth) ---- */
  setSession(userId) {
    sessionStorage.setItem(SESSION_KEY, String(userId));
    return this.findById("users", userId);
  },

  getSession() {
    const id = sessionStorage.getItem(SESSION_KEY);
    return id ? this.findById("users", id) : null;
  },

  /** Trả về học sinh trong phiên; nếu chưa đăng nhập thì lấy học sinh demo (id 1). */
  getCurrentStudent() {
    const s = this.getSession();
    if (s && s.role === "student") return s;
    return this.findById("users", 1) || this.getAll("users").find((u) => u.role === "student");
  },

  clearSession() {
    sessionStorage.removeItem(SESSION_KEY);
  }
};

VanFlowAPI.init();
