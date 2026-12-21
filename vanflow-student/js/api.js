/**
 * Mock API Layer cho VănFlow (BTL-08 - CSE122)
 * Tự động đồng bộ dữ liệu từ db.json vào LocalStorage để hỗ trợ CRUD đầy đủ không cần backend.
 */
const STORAGE_KEY = "vanflow_mock_db_v1";

const DEFAULT_DB = {"users": [{"id": 1, "name": "Nguyễn Minh Anh", "email": "anh.nm@vanflow.edu.vn", "role": "student", "className": "12A1", "status": "active", "essayAvg": 8.2, "createdAt": "2026-12-01"}, {"id": 2, "name": "Trần Quốc Bảo", "email": "bao.tq@vanflow.edu.vn", "role": "student", "className": "12A1", "status": "active", "essayAvg": 7.5, "createdAt": "2026-12-01"}, {"id": 3, "name": "Lê Thu Hà", "email": "ha.lt@vanflow.edu.vn", "role": "student", "className": "12A2", "status": "inactive", "essayAvg": 6.8, "createdAt": "2026-12-02"}, {"id": 4, "name": "Phạm Thanh Hương", "email": "huong.pt@vanflow.edu.vn", "role": "teacher", "className": "12A1", "status": "active", "essayAvg": 0, "createdAt": "2026-11-28"}, {"id": 5, "name": "Đỗ Hoàng Nam", "email": "nam.dh@vanflow.edu.vn", "role": "teacher", "className": "12A2", "status": "active", "essayAvg": 0, "createdAt": "2026-11-29"}, {"id": 6, "name": "Quản trị VănFlow", "email": "admin@vanflow.edu.vn", "role": "admin", "className": "Hệ thống", "status": "active", "essayAvg": 0, "createdAt": "2026-11-25"}], "genres": [{"id": 1, "name": "Truyện ngắn hiện đại", "grade": "Lớp 12", "description": "Tập trung phân tích tình huống truyện, diễn biến tâm lý nhân vật và giá trị nhân đạo.", "status": "active"}, {"id": 2, "name": "Thơ trữ tình kháng chiến", "grade": "Lớp 12", "description": "Khai thác hình tượng nghệ thuật, bút pháp lãng mạn kết hợp bi tráng và nhạc điệu thơ.", "status": "active"}, {"id": 3, "name": "Kịch văn học", "grade": "Lớp 12", "description": "Phân tích xung đột kịch, lời thoại và bi kịch nhận thức của con người.", "status": "active"}, {"id": 4, "name": "Ký và Tùy bút", "grade": "Lớp 12", "description": "Tìm hiểu cái tôi trữ tình tài hoa, uyên bác và vẻ đẹp thiên nhiên, văn hóa.", "status": "active"}, {"id": 5, "name": "Nghị luận xã hội", "grade": "Lớp 10-12", "description": "Rèn kỹ năng lập luận về tư tưởng đạo lý và hiện tượng đời sống.", "status": "archived"}], "works": [{"id": 1, "genreId": 1, "title": "Vợ chồng A Phủ", "author": "Tô Hoài", "grade": "Lớp 12", "theme": "Sức sống tiềm tàng và khát vọng tự do của người lao động miền núi.", "summary": "Tác phẩm khắc họa hành trình từ kiếp sống nô lệ bị đè nén đến sự thức tỉnh và vùng lên tự giải phóng của nhân vật Mị và A Phủ.", "status": "published"}, {"id": 2, "genreId": 1, "title": "Vợ nhặt", "author": "Kim Lân", "grade": "Lớp 12", "theme": "Tình người ấm áp và niềm tin vào sự sống ngay trên bờ vực cái chết.", "summary": "Giữa bối cảnh nạn đói khủng khiếp năm 1945, câu chuyện anh Tràng nhặt được vợ làm nổi bật vẻ đẹp tâm hồn và khát vọng hạnh phúc của người nông dân.", "status": "published"}, {"id": 3, "genreId": 2, "title": "Tây Tiến", "author": "Quang Dũng", "grade": "Lớp 12", "theme": "Nỗi nhớ da diết về thiên nhiên Tây Bắc hùng vĩ và vẻ đẹp bi tráng của người lính.", "summary": "Bài thơ tái hiện chặng đường hành quân gian khổ mà hào hoa của đoàn quân Tây Tiến bằng cảm hứng lãng mạn và chất nhạc, chất họa đặc sắc.", "status": "published"}, {"id": 4, "genreId": 2, "title": "Sóng", "author": "Xuân Quỳnh", "grade": "Lớp 11", "theme": "Vẻ đẹp tâm hồn người phụ nữ trong tình yêu thủy chung, khát vọng vĩnh cửu.", "summary": "Mượn hình tượng sóng biển đa trạng thái, bài thơ diễn tả những cung bậc tinh tế, nồng nàn và khát khao vượt qua giới hạn thời gian của tình yêu.", "status": "published"}, {"id": 5, "genreId": 3, "title": "Hồn Trương Ba, da hàng thịt", "author": "Lưu Quang Vũ", "grade": "Lớp 12", "theme": "Cuộc đấu tranh nội tâm để được sống là chính mình, hài hòa thể xác và tâm hồn.", "summary": "Thông qua bi kịch trú nhờ thân xác kẻ khác, vở kịch đặt ra triết lý sâu sắc về lẽ sống chân chính và nhân cách con người.", "status": "draft"}], "characters": [{"id": 1, "workId": 1, "name": "Mị", "role": "Nhân vật trung tâm", "traits": "Hiếu thảo, yêu đời, cam chịu nhưng ẩn chứa sức sống mãnh liệt."}, {"id": 2, "workId": 1, "name": "A Phủ", "role": "Nhân vật chính", "traits": "Gan góc, thẳng thắn, yêu tự do, tiêu biểu cho tinh thần phản kháng."}, {"id": 3, "workId": 2, "name": "Tràng", "role": "Nhân vật chính", "traits": "Thô kệch bề ngoài nhưng nhân hậu, khao khát mái ấm gia đình."}, {"id": 4, "workId": 2, "name": "Bà cụ Tứ", "role": "Nhân vật tiêu biểu", "traits": "Người mẹ nghèo giàu lòng bao dung, thấu hiểu và luôn truyền niềm tin cho con."}], "workNodes": [{"id": 1, "workId": 1, "type": "character", "label": "Mị", "detail": "Từ cô gái trẻ yêu đời bị biến thành con dâu gạt nợ, dần hồi sinh qua đêm tình mùa xuân."}, {"id": 2, "workId": 1, "type": "event", "label": "Đêm tình mùa xuân", "detail": "Tiếng sáo gọi bạn và men rượu đánh thức khát vọng sống tưởng chừng đã tắt."}, {"id": 3, "workId": 1, "type": "event", "label": "Đêm đông cắt dây trói", "detail": "Từ thương người đồng cảnh ngộ dẫn đến hành động tự giải thoát bản thân."}, {"id": 4, "workId": 2, "type": "event", "label": "Bữa cơm ngày đói", "detail": "Chi tiết nồi cháo cám tượng trưng cho tình thương và sự đùm bọc trong khốn khó."}], "outlines": [{"id": 1, "workId": 1, "title": "Phân tích diễn biến tâm lý nhân vật Mị trong đêm tình mùa xuân", "sections": [{"id": 1, "point": "Mở bài: Giới thiệu tác giả Tô Hoài, tác phẩm và vị trí đoạn trích.", "evidence": "Nêu khái quát sự hồi sinh sức sống tiềm tàng của Mị."}, {"id": 2, "point": "Thân bài 1: Hoàn cảnh sống tăm tối của Mị trước đêm tình mùa xuân.", "evidence": "Căn buồng kín mít như ngục thất, sự tê liệt tinh thần."}, {"id": 3, "point": "Thân bài 2: Tác nhân đánh thức tâm hồn Mị (tiếng sáo, hơi rượu, không khí xuân).", "evidence": "Nhớ lại quá khứ tươi đẹp, ý thức về tuổi trẻ và khát vọng đi chơi."}, {"id": 4, "point": "Kết bài: Đánh giá nghệ thuật miêu tả tâm lý và giá trị nhân đạo.", "evidence": "Khẳng định niềm tin của nhà văn vào bản chất lương thiện, sức sống con người."}]}], "writingTasks": [{"id": 1, "workId": 1, "title": "Nghị luận về sức sống tiềm tàng của nhân vật Mị", "dueDate": "2026-12-25", "status": "open"}, {"id": 2, "workId": 2, "title": "Cảm nhận vẻ đẹp tình người trong truyện ngắn Vợ nhặt", "dueDate": "2026-12-28", "status": "open"}], "essaySubmissions": [{"id": 1, "taskId": 1, "studentId": 1, "studentName": "Nguyễn Minh Anh", "submittedAt": "2026-12-14", "score": 8.5, "feedback": "Luận điểm rõ ràng, phân tích sâu diễn biến tâm lý qua chi tiết tiếng sáo.", "status": "graded"}, {"id": 2, "taskId": 1, "studentId": 2, "studentName": "Trần Quốc Bảo", "submittedAt": "2026-12-15", "score": null, "feedback": "", "status": "pending"}], "quizResults": [{"id": 1, "workId": 1, "studentId": 1, "score": 9, "total": 10, "completedAt": "2026-12-13"}], "systemConfig": {"siteName": "VănFlow – Học Ngữ Văn Trực Quan", "academicYear": "2026 - 2027", "allowSelfRegister": true, "enableAiHintMock": true, "maxUploadSizeMb": 10}};

const VanFlowAPI = {
  init() {
    if (!localStorage.getItem(STORAGE_KEY)) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_DB));
    }
    return this.getDB();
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
  }
};

VanFlowAPI.init();
