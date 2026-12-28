/* VănFlow — dữ liệu mẫu (seed). Nạp vào LocalStorage qua api.js lần đầu mở trang. */
window.VANFLOW_SEED = {
  meta: { app: "VănFlow", version: 4, seededAt: "2026-12-24T07:00:00.000Z" },

  users: [
    { id: "u-admin", name: "Quản trị viên", email: "admin@vanflow.vn", password: "admin123", role: "admin", classId: null, status: "active", avatar: "QT", createdAt: "2026-09-01T02:00:00.000Z", updatedAt: "2026-12-10T02:00:00.000Z" },
    { id: "u-gv-b", name: "Phạm Thanh Hương", email: "tranthib@vanflow.vn", password: "giaovien123", role: "teacher", classId: "c-10a1", status: "active", avatar: "TH", createdAt: "2026-09-02T02:00:00.000Z", updatedAt: "2026-12-12T02:00:00.000Z" },
    { id: "u-gv-nam", name: "Lê Văn Nam", email: "levannam@vanflow.vn", password: "giaovien123", role: "teacher", classId: "c-12a3", status: "active", avatar: "LN", createdAt: "2026-09-03T02:00:00.000Z", updatedAt: "2026-12-08T02:00:00.000Z" },
    { id: "u-hs-anh", name: "Minh Anh", email: "minhanh@vanflow.vn", password: "hocsinh123", role: "student", classId: "c-9a2", status: "active", avatar: "MA", createdAt: "2026-09-05T02:00:00.000Z", updatedAt: "2026-12-14T02:00:00.000Z" },
    { id: "u-hs-binh", name: "Quốc Bình", email: "quocbinh@vanflow.vn", password: "hocsinh123", role: "student", classId: "c-9a2", status: "active", avatar: "QB", createdAt: "2026-09-05T02:00:00.000Z", updatedAt: "2026-12-13T02:00:00.000Z" },
    { id: "u-hs-chi", name: "Bảo Châu", email: "baochau@vanflow.vn", password: "hocsinh123", role: "student", classId: "c-10a1", status: "active", avatar: "BC", createdAt: "2026-09-06T02:00:00.000Z", updatedAt: "2026-12-11T02:00:00.000Z" },
    { id: "u-hs-duy", name: "Hoàng Duy", email: "hoangduy@vanflow.vn", password: "hocsinh123", role: "student", classId: "c-10a1", status: "disabled", avatar: "HD", createdAt: "2026-09-06T02:00:00.000Z", updatedAt: "2026-12-09T02:00:00.000Z" },
    { id: "u-hs-moi", name: "Học sinh mới", email: "hocsinhmoi@vanflow.vn", password: "hocsinh123", role: "student", classId: null, status: "active", avatar: "HM", createdAt: "2026-12-20T02:00:00.000Z", updatedAt: "2026-12-20T02:00:00.000Z" }
  ],

  classes: [
    { id: "c-9a2", name: "Lớp 9A2", grade: 9, teacherId: "u-gv-b", studentCount: 38, code: "K3F9QD", createdAt: "2026-09-01T02:00:00.000Z", updatedAt: "2026-12-01T02:00:00.000Z" },
    { id: "c-10a1", name: "Lớp 12A1", grade: 12, teacherId: "u-gv-b", studentCount: 41, code: "7XZP2M", createdAt: "2026-09-01T02:00:00.000Z", updatedAt: "2026-12-01T02:00:00.000Z" },
    { id: "c-12a3", name: "Lớp 12A3", grade: 12, teacherId: "u-gv-nam", studentCount: 35, code: "N5W8YT", createdAt: "2026-09-01T02:00:00.000Z", updatedAt: "2026-12-01T02:00:00.000Z" }
  ],

  genres: [
    { id: "g-truyen", name: "Truyện ngắn", slug: "truyen-ngan", description: "Tác phẩm tự sự cỡ nhỏ, xoay quanh một tình huống truyện.", color: "green", createdAt: "2026-09-01T02:00:00.000Z", updatedAt: "2026-12-01T02:00:00.000Z" },
    { id: "g-tho", name: "Thơ", slug: "tho", description: "Tác phẩm trữ tình, ngôn ngữ hàm súc, giàu nhạc điệu.", color: "amber", createdAt: "2026-09-01T02:00:00.000Z", updatedAt: "2026-12-01T02:00:00.000Z" },
    { id: "g-nghiluan", name: "Nghị luận", slug: "nghi-luan", description: "Văn bản lập luận, phân tích, chứng minh một vấn đề.", color: "blue", createdAt: "2026-09-01T02:00:00.000Z", updatedAt: "2026-12-01T02:00:00.000Z" }
  ],

  topics: [
    { id: "tp-1", name: "Tình cảm gia đình", grade: 9, description: "Tình cha con, tình mẫu tử và sự gắn bó trong gia đình.", workCount: 2, status: "active", createdAt: "2026-09-05T02:00:00.000Z", updatedAt: "2026-12-01T02:00:00.000Z" },
    { id: "tp-2", name: "Lòng yêu nước & người lính", grade: 9, description: "Vẻ đẹp tình đồng chí và tinh thần kháng chiến.", workCount: 2, status: "active", createdAt: "2026-09-05T02:00:00.000Z", updatedAt: "2026-12-01T02:00:00.000Z" },
    { id: "tp-3", name: "Số phận con người", grade: 12, description: "Khát vọng sống, tình người và niềm tin trong nghịch cảnh.", workCount: 1, status: "active", createdAt: "2026-09-06T02:00:00.000Z", updatedAt: "2026-12-01T02:00:00.000Z" },
    { id: "tp-4", name: "Kĩ năng nghị luận văn học", grade: 10, description: "Phương pháp xây dựng luận điểm, luận cứ và dẫn chứng.", workCount: 1, status: "active", createdAt: "2026-09-07T02:00:00.000Z", updatedAt: "2026-12-01T02:00:00.000Z" }
  ],

  works: [
    {
      id: "w-vo-nhat", title: "Vợ Nhặt", author: "Kim Lân", genreId: "g-truyen", year: 1962, grade: 12,
      badge: "TRUYỆN NGẮN", status: "published", featured: true,
      summary: "Truyện ngắn viết về nạn đói năm 1945. Tràng — người đàn ông nghèo xóm ngụ cư — 'nhặt' được vợ chỉ bằng mấy bát bánh đúc. Câu chuyện khẳng định khát vọng sống, khát vọng hạnh phúc và niềm tin vào tương lai ngay bên bờ vực cái chết.",
      question: "Vì sao Tràng 'nhặt' được vợ mà tác phẩm vẫn ấm áp tình người?",
      cover: { glyph: "🌾", tone: "amber" },
      sections: [
        { id: "s-vn-1", heading: "Cái đói và xóm ngụ cư", label: "Đoạn 01", text: "Năm ấy là năm đói mòn đói mỏi. Người chết như ngả rạ. Không buổi sáng nào người trong làng đi chợ, đi làm đồng về mà không gặp ba bốn cái thây nằm còng queo bên đường. Tràng đi làm về, mấy đứa trẻ con đang ngồi ủ rũ dưới những xó tường không buồn nhúc nhích.", note: "Bối cảnh nạn đói 1945 — cái chết rình rập từng ngày." },
        { id: "s-vn-2", heading: "Mấy bát bánh đúc và một lời nói đùa", label: "Đoạn 02", text: "Chỉ một câu nói đùa 'Có muốn theo tớ về nhà không?', người đàn bà xa lạ đã theo Tràng thật. Giữa lúc cái đói đang đe dọa mạng sống, mấy bát bánh đúc trở thành ranh giới giữa sống và chết. Tràng đãi người đàn bà xa lạ một bữa no.", note: "Chi tiết 'bánh đúc' — miếng ăn cứu mạng và sự cưu mang.", highlight: true },
        { id: "s-vn-3", heading: "Bà cụ Tứ và nồi cháo cám", label: "Đoạn 03", text: "Bà cụ Tứ ngạc nhiên, rồi tủi thân, rồi mừng lòng. Bà nói toàn chuyện vui, chuyện tương lai. Bữa cơm ngày đói đón nàng dâu mới chỉ có độc một nồi cháo cám. 'Ngon đáo để' — bà cụ nói vậy để các con khỏi tủi.", note: "Nồi cháo cám — hiện thực tàn khốc nhưng ấm tình mẫu tử.", highlight: true },
        { id: "s-vn-4", heading: "Lá cờ đỏ và niềm tin đổi đời", label: "Đoạn 04", text: "Trong óc Tràng vẫn hiện ra hình ảnh đoàn người đi phá kho thóc Nhật và lá cờ đỏ sao vàng bay phấp phới. Từ mái ấm nhỏ, Tràng nghĩ đến một ngày mai tươi sáng.", note: "Kết thúc mở — ánh sáng cách mạng gieo niềm tin." }
      ],
      annotations: [
        { id: "a-vn-1", sectionId: "s-vn-2", term: "bánh đúc", kind: "chi-tiet", text: "Món ăn dân dã, rẻ tiền. Trong nạn đói, nó quý hơn vàng — chi tiết nhỏ mà gánh cả tư tưởng nhân đạo của tác phẩm." },
        { id: "a-vn-2", sectionId: "s-vn-3", term: "cháo cám", kind: "chi-tiet", text: "Cám là thứ dành cho lợn. Nồi cháo cám tố cáo cái đói cùng cực, đồng thời làm nổi bật tình thương của bà cụ Tứ." },
        { id: "a-vn-3", sectionId: "s-vn-4", term: "lá cờ đỏ", kind: "bieu-tuong", text: "Biểu tượng của cách mạng và niềm tin vào tương lai, hé mở lối thoát cho những người cùng khổ." }
      ],
      themes: ["Khát vọng sống", "Tình người trong nạn đói", "Niềm tin tương lai"],
      createdAt: "2026-09-10T02:00:00.000Z", updatedAt: "2026-12-10T02:00:00.000Z"
    },
    {
      id: "w-luoc-nga", title: "Chiếc lược ngà", author: "Nguyễn Quang Sáng", genreId: "g-truyen", year: 1966, grade: 9,
      badge: "TRUYỆN NGẮN", status: "published", featured: true,
      summary: "Ông Sáu đi kháng chiến, tám năm sau mới về thăm nhà. Con gái — bé Thu — nhất định không nhận ba vì vết thẹo trên má ông khác người trong ảnh. Đến lúc Thu nhận ra và gọi 'Ba!', ông lại phải lên đường. Ở căn cứ, ông tỉ mẩn làm chiếc lược ngà gửi con, rồi hi sinh khi chưa kịp trao.",
      question: "Vì sao bé Thu thay đổi cách đối xử với ông Sáu trước lúc chia tay?",
      cover: { glyph: "🪮", tone: "green" },
      sections: [
        { id: "s-ln-1", heading: "Cuộc gặp lại sau tám năm xa cách", label: "Đoạn 01", text: "Sau tám năm ròng rã kháng chiến, ông Sáu được nghỉ phép ba ngày về thăm quê. Vừa đến đầu làng, ông đã thấy một đứa bé trạc tám tuổi đứng ở góc nhà. Ông không kìm được nỗi nhớ, vừa bước vừa kêu: 'Thu! Con'.", note: "Ngày trở về — niềm vui đoàn tụ tưởng chừng trọn vẹn." },
        { id: "s-ln-2", heading: "Bé Thu không nhận ba", label: "Đoạn 02", text: "Con bé thấy lạ quá, nó chớp mắt nhìn tôi như muốn hỏi đó là ai, mặt nó bỗng tái đi, rồi vụt chạy và kêu thét lên: 'Má! Má!'. Suốt ba ngày, Thu nhất định không gọi ông Sáu là ba. Vết thẹo dài trên má phải làm khuôn mặt ông khác hẳn người trong bức ảnh chụp chung với má.", note: "Vết thẹo — ranh giới vô hình giữa hai cha con.", highlight: true },
        { id: "s-ln-3", heading: "Tiếng gọi 'Ba!' xé lòng", label: "Đoạn 03", text: "Phút chia tay, khi ông Sáu cất bước, Thu bỗng chạy đến, ôm chầm lấy ba, hôn lên vết thẹo và kêu thét: 'Ba! Không cho ba đi nữa! Ba ở nhà với con!'. Tiếng gọi dồn nén tám năm bật ra đúng lúc phải xa nhau.", note: "Tiếng gọi 'Ba' — cao trào xúc động của truyện.", highlight: true },
        { id: "s-ln-4", heading: "Chiếc lược ngà ở căn cứ", label: "Đoạn 04", text: "Vào căn cứ, ông Sáu tìm mọi cách làm cho con một chiếc lược. Ông cưa từng chiếc răng lược từ ngà voi, tỉ mỉ, kiên nhẫn như một người thợ bạc. Chiếc lược chưa kịp gửi thì ông hi sinh. Bác Ba — người đồng đội — giữ lại kỉ vật và trao cho Thu sau ngày giải phóng.", note: "Chiếc lược ngà — kết tinh tình cha con bất tử.", highlight: true }
      ],
      annotations: [
        { id: "a-ln-1", sectionId: "s-ln-2", term: "vết thẹo", kind: "chi-tiet", text: "Vết thương chiến tranh trên má ông Sáu khiến bé Thu không nhận ra cha. Chi tiết vừa thực vừa mang ý nghĩa biểu tượng: chiến tranh chia cắt tình thân." },
        { id: "a-ln-2", sectionId: "s-ln-3", term: "tiếng gọi Ba", kind: "chi-tiet", text: "Tiếng gọi bị dồn nén suốt tám năm, bùng nổ đúng phút chia tay — đỉnh điểm của tình phụ tử và cũng là bi kịch của chiến tranh." },
        { id: "a-ln-3", sectionId: "s-ln-4", term: "chiếc lược ngà", kind: "bieu-tuong", text: "Kỉ vật kết tinh tình cha con sâu nặng. Chiếc lược chưa kịp trao đã thành di vật — biểu tượng của tình yêu thương vượt qua cái chết." }
      ],
      themes: ["Tình cha con", "Nỗi đau chiến tranh", "Lời hứa và kỉ vật"],
      createdAt: "2026-09-12T02:00:00.000Z", updatedAt: "2026-12-12T02:00:00.000Z"
    },
    {
      id: "w-dong-chi", title: "Đồng chí", author: "Chính Hữu", genreId: "g-tho", year: 1948, grade: 9,
      badge: "CẢM THỤ THƠ", status: "published", featured: false,
      summary: "Bài thơ viết về tình đồng chí, đồng đội của những người lính kháng chiến xuất thân từ làng quê nghèo. Hình ảnh 'Đầu súng trăng treo' là biểu tượng đẹp về sự hòa quyện giữa hiện thực và chất thơ, giữa chiến đấu và tâm hồn.",
      question: "Hình ảnh 'Đầu súng trăng treo' gợi cho em liên tưởng gì?",
      cover: { glyph: "🌙", tone: "blue" },
      sections: [
        { id: "s-dc-1", heading: "Quê hương và nỗi nhớ", label: "Khổ 1", text: "Quê hương anh nước mặn đồng chua / Làng tôi nghèo đất cày lên sỏi đá. Anh với tôi đôi người xa lạ / Tự phương trời chẳng hẹn quen nhau.", note: "Cơ sở hình thành tình đồng chí: cùng cảnh ngộ." },
        { id: "s-dc-2", heading: "Đêm rét chung chăn", label: "Khổ 2", text: "Đêm rét chung chăn thành đôi tri kỷ. / Đồng chí!", note: "Hai tiếng 'Đồng chí!' — nốt nhạc đặc biệt, bản lề cảm xúc." },
        { id: "s-dc-3", heading: "Đầu súng trăng treo", label: "Khổ 3", text: "Đêm nay rừng hoang sương muối / Đứng cạnh bên nhau chờ giặc tới / Đầu súng trăng treo.", note: "Biểu tượng: súng — hiện thực, trăng — chất thơ.", highlight: true }
      ],
      annotations: [
        { id: "a-dc-1", sectionId: "s-dc-3", term: "Đầu súng trăng treo", kind: "bieu-tuong", text: "Súng và trăng, gần và xa, thực và mộng, chất chiến đấu và chất trữ tình — tất cả hòa quyện trong một hình ảnh cô đọng, gợi vẻ đẹp tâm hồn người lính." }
      ],
      themes: ["Tình đồng chí", "Vẻ đẹp người lính", "Hiện thực và chất thơ"],
      createdAt: "2026-09-15T02:00:00.000Z", updatedAt: "2026-12-05T02:00:00.000Z"
    }
  ],

  characters: [
    { id: "ch-ong-sau", workId: "w-luoc-nga", name: "Ông Sáu", role: "Người cha đi kháng chiến", traits: ["Thương con sâu nặng", "Kiên nhẫn, tỉ mỉ", "Mang vết thẹo chiến tranh"], detail: "Đi kháng chiến tám năm, mang vết thẹo trên má khiến con không nhận ra. Ở căn cứ, ông cặm cụi làm chiếc lược ngà để gửi con, thể hiện tình cha con mãnh liệt. Ông hi sinh khi chưa kịp trao kỉ vật.", relations: [{ to: "ch-be-thu", label: "Tình cha con" }, { to: "ch-bac-ba", label: "Đồng đội — kể chuyện" }], createdAt: "2026-09-12T02:00:00.000Z", updatedAt: "2026-12-12T02:00:00.000Z" },
    { id: "ch-be-thu", workId: "w-luoc-nga", name: "Bé Thu", role: "Cô con gái ương bướng, thương ba sâu sắc", traits: ["Cá tính, bướng bỉnh", "Giàu tình cảm", "Nhất mực không nhận ba khi chưa hiểu"], detail: "Tám năm xa cha, Thu chỉ biết cha qua ảnh. Vết thẹo làm em không nhận ra ông Sáu. Khi hiểu ra, em gọi 'Ba!' và ôm hôn vết thẹo — tình yêu thương dồn nén bấy lâu bùng nổ.", relations: [{ to: "ch-ong-sau", label: "Tình cha con" }], createdAt: "2026-09-12T02:00:00.000Z", updatedAt: "2026-12-12T02:00:00.000Z" },
    { id: "ch-bac-ba", workId: "w-luoc-nga", name: "Bác Ba", role: "Người kể chuyện, giữ kỉ vật", traits: ["Đồng đội thủy chung", "Nhân chứng câu chuyện", "Trân trọng tình cảm đồng đội"], detail: "Người đồng đội kể lại toàn bộ câu chuyện, chứng kiến ông Sáu làm lược và hi sinh. Bác Ba giữ chiếc lược ngà và trao lại cho bé Thu sau ngày giải phóng — cầu nối của tình cha con bất tử.", relations: [{ to: "ch-ong-sau", label: "Đồng đội — kể chuyện" }, { to: "ch-be-thu", label: "Trao kỉ vật" }], createdAt: "2026-09-12T02:00:00.000Z", updatedAt: "2026-12-12T02:00:00.000Z" },
    { id: "ch-trang", workId: "w-vo-nhat", name: "Tràng", role: "Người nông dân nghèo xóm ngụ cư", traits: ["Hiền lành, tốt bụng", "Khát vọng hạnh phúc", "Dám cưu mang người xa lạ"], detail: "Giữa nạn đói, Tràng 'nhặt' vợ bằng mấy bát bánh đúc và một câu nói đùa. Từ ngạc nhiên đến ý thức về trách nhiệm và hạnh phúc, Tràng nghĩ đến tương lai, đến lá cờ đỏ.", relations: [{ to: "ch-vo-nhat", label: "Vợ chồng" }, { to: "ch-ba-cu-tu", label: "Mẹ con" }], createdAt: "2026-09-10T02:00:00.000Z", updatedAt: "2026-12-10T02:00:00.000Z" },
    { id: "ch-vo-nhat", workId: "w-vo-nhat", name: "Người vợ nhặt", role: "Người đàn bà xa lạ thành vợ Tràng", traits: ["Táo bạo vì cái đói", "Biết điều, hiền hậu", "Khát vọng sống"], detail: "Ban đầu chao chát, chỏng lỏn vì đói. Theo Tràng về nhà, chị trở nên hiền hậu, đúng mực — sự đổi thay cho thấy mái ấm và tình người đã 'cứu' con người.", relations: [{ to: "ch-trang", label: "Vợ chồng" }], createdAt: "2026-09-10T02:00:00.000Z", updatedAt: "2026-12-10T02:00:00.000Z" },
    { id: "ch-ba-cu-tu", workId: "w-vo-nhat", name: "Bà cụ Tứ", role: "Mẹ Tràng", traits: ["Nhân hậu, từng trải", "Thương con sâu sắc", "Lạc quan trong khổ đau"], detail: "Người mẹ nghèo hiểu nỗi khổ của các con, mừng lòng đón dâu, nói toàn chuyện tương lai để gieo niềm tin. Nồi cháo cám là hiện thực đau lòng nhưng ấm tình mẫu tử.", relations: [{ to: "ch-trang", label: "Mẹ con" }], createdAt: "2026-09-10T02:00:00.000Z", updatedAt: "2026-12-10T02:00:00.000Z" }
  ],

  workNodes: [
    { id: "n-ln-center", workId: "w-luoc-nga", map: "concept", kind: "center", label: "Chiếc lược ngà", sub: "Nguyễn Quang Sáng", detail: "Tác phẩm xoay quanh tình cha con ông Sáu — bé Thu trong chiến tranh.", x: 50, y: 50 },
    { id: "n-ln-tinhhuong", workId: "w-luoc-nga", map: "concept", kind: "branch", label: "Tình huống truyện", sub: "Cuộc gặp gỡ tình cờ", detail: "Tám năm xa cách, vết thẹo khiến con không nhận cha; phút chia tay mới gọi 'Ba'.", x: 18, y: 22 },
    { id: "n-ln-nhanvat", workId: "w-luoc-nga", map: "concept", kind: "branch", label: "Nhân vật", sub: "Ông Sáu và bé Thu", detail: "Ông Sáu thương con, bé Thu cá tính; bác Ba là người kể chuyện.", x: 18, y: 78 },
    { id: "n-ln-bieutuong", workId: "w-luoc-nga", map: "concept", kind: "branch", label: "Chi tiết biểu tượng", sub: "Chiếc lược ngà", detail: "Kỉ vật kết tinh tình cha con, làm bằng ngà voi ở căn cứ.", x: 82, y: 22 },
    { id: "n-ln-chude", workId: "w-luoc-nga", map: "concept", kind: "branch", label: "Chủ đề", sub: "Tình cha con trong chiến tranh", detail: "Ca ngợi tình phụ tử thiêng liêng, tố cáo chiến tranh chia cắt.", x: 82, y: 78 },

    { id: "n-ln-c-ongsau", workId: "w-luoc-nga", map: "character", kind: "center", label: "Ông Sáu", sub: "Người cha đi kháng chiến", detail: "Xem hồ sơ nhân vật Ông Sáu.", x: 50, y: 30, charId: "ch-ong-sau" },
    { id: "n-ln-c-thu", workId: "w-luoc-nga", map: "character", kind: "leaf", label: "Bé Thu", sub: "Đang chọn", detail: "Cô bé ương bướng, thương ba sâu sắc.", x: 22, y: 72, charId: "ch-be-thu" },
    { id: "n-ln-c-bacba", workId: "w-luoc-nga", map: "character", kind: "leaf", label: "Bác Ba", sub: "Người kể chuyện, giữ kỉ vật", detail: "Đồng đội, nhân chứng, người trao kỉ vật.", x: 78, y: 72, charId: "ch-bac-ba" },

    { id: "ev-ln-1", workId: "w-luoc-nga", map: "event", kind: "event", seq: 1, label: "Trở về sau 8 năm", sub: "Nghỉ phép 3 ngày", detail: "Ông Sáu về thăm nhà, khao khát gặp con.", sectionId: "s-ln-1" },
    { id: "ev-ln-2", workId: "w-luoc-nga", map: "event", kind: "event", seq: 2, label: "Không nhận ra", sub: "Vết thẹo làm Thu sợ", detail: "Bé Thu không nhận cha vì vết thẹo khác ảnh.", sectionId: "s-ln-2" },
    { id: "ev-ln-3", workId: "w-luoc-nga", map: "event", kind: "event", seq: 3, label: "Tiếng gọi 'Ba'", sub: "Niềm xúc động", detail: "Phút chia tay, Thu gọi 'Ba!' và ôm hôn vết thẹo.", sectionId: "s-ln-3" },
    { id: "ev-ln-4", workId: "w-luoc-nga", map: "event", kind: "event", seq: 4, label: "Chiếc lược ngà", sub: "Lời hứa của người cha", detail: "Ông Sáu làm lược ở căn cứ, hi sinh khi chưa kịp trao.", sectionId: "s-ln-4" },

    { id: "n-vn-center", workId: "w-vo-nhat", map: "concept", kind: "center", label: "Vợ Nhặt", sub: "Kim Lân", detail: "Nạn đói 1945 và khát vọng sống, hạnh phúc của người cùng khổ.", x: 50, y: 50 },
    { id: "n-vn-boidcanh", workId: "w-vo-nhat", map: "concept", kind: "branch", label: "Bối cảnh", sub: "Nạn đói năm 1945", detail: "Người chết như ngả rạ, cái đói đe dọa từng nhà.", x: 18, y: 22 },
    { id: "n-vn-tinhhuong", workId: "w-vo-nhat", map: "concept", kind: "branch", label: "Tình huống", sub: "'Nhặt' được vợ", detail: "Mấy bát bánh đúc và câu nói đùa thành duyên vợ chồng.", x: 18, y: 78 },
    { id: "n-vn-nhanvat", workId: "w-vo-nhat", map: "concept", kind: "branch", label: "Nhân vật", sub: "Tràng, vợ nhặt, bà cụ Tứ", detail: "Ba con người cùng khổ nương tựa nhau.", x: 82, y: 22 },
    { id: "n-vn-chude", workId: "w-vo-nhat", map: "concept", kind: "branch", label: "Chủ đề", sub: "Khát vọng sống & niềm tin", detail: "Tình người và niềm tin tương lai ngay bên bờ cái chết.", x: 82, y: 78 },

    { id: "n-vn-c-trang", workId: "w-vo-nhat", map: "character", kind: "center", label: "Tràng", sub: "Người chồng nghèo", detail: "Xem hồ sơ nhân vật Tràng.", x: 50, y: 30, charId: "ch-trang" },
    { id: "n-vn-c-vo", workId: "w-vo-nhat", map: "character", kind: "leaf", label: "Người vợ nhặt", sub: "Hiền hậu, biết điều", detail: "Từ chao chát vì đói đến hiền hậu trong mái ấm.", x: 22, y: 72, charId: "ch-vo-nhat" },
    { id: "n-vn-c-ba", workId: "w-vo-nhat", map: "character", kind: "leaf", label: "Bà cụ Tứ", sub: "Người mẹ nhân hậu", detail: "Gieo niềm tin bằng những câu chuyện tương lai.", x: 78, y: 72, charId: "ch-ba-cu-tu" },

    { id: "ev-vn-1", workId: "w-vo-nhat", map: "event", kind: "event", seq: 1, label: "Xóm ngụ cư ngày đói", sub: "Người chết như ngả rạ", detail: "Bối cảnh nạn đói khủng khiếp.", sectionId: "s-vn-1" },
    { id: "ev-vn-2", workId: "w-vo-nhat", map: "event", kind: "event", seq: 2, label: "Mấy bát bánh đúc", sub: "Câu nói đùa thành duyên", detail: "Tràng 'nhặt' vợ giữa chợ.", sectionId: "s-vn-2" },
    { id: "ev-vn-3", workId: "w-vo-nhat", map: "event", kind: "event", seq: 3, label: "Nồi cháo cám", sub: "Bữa cơm đón dâu", detail: "Bà cụ Tứ mừng lòng, nói chuyện tương lai.", sectionId: "s-vn-3" },
    { id: "ev-vn-4", workId: "w-vo-nhat", map: "event", kind: "event", seq: 4, label: "Lá cờ đỏ sao vàng", sub: "Niềm tin đổi đời", detail: "Tràng nghĩ đến đoàn người phá kho thóc.", sectionId: "s-vn-4" }
  ],

  workEdges: [
    { from: "n-ln-center", to: "n-ln-tinhhuong", label: "" },
    { from: "n-ln-center", to: "n-ln-nhanvat", label: "" },
    { from: "n-ln-center", to: "n-ln-bieutuong", label: "" },
    { from: "n-ln-center", to: "n-ln-chude", label: "" },
    { from: "n-ln-c-ongsau", to: "n-ln-c-thu", label: "Tình cha con" },
    { from: "n-ln-c-ongsau", to: "n-ln-c-bacba", label: "Đồng đội — kể chuyện" },
    { from: "n-vn-center", to: "n-vn-boidcanh", label: "" },
    { from: "n-vn-center", to: "n-vn-tinhhuong", label: "" },
    { from: "n-vn-center", to: "n-vn-nhanvat", label: "" },
    { from: "n-vn-center", to: "n-vn-chude", label: "" },
    { from: "n-vn-c-trang", to: "n-vn-c-vo", label: "Vợ chồng" },
    { from: "n-vn-c-trang", to: "n-vn-c-ba", label: "Mẹ con" }
  ],

  outlines: [
    {
      id: "ol-tinh-cha-con", workId: "w-luoc-nga", title: "Tình cha con", status: "published",
      prompt: "Phân tích ý nghĩa của hình ảnh chiếc lược ngà trong việc thể hiện tình cha con giữa ông Sáu và bé Thu.",
      suggestion: "Xem đoạn 04 để đối chiếu diễn biến ông Sáu làm lược và gửi lại kỉ vật.",
      sampleThesis: "Chiếc lược ngà là kỉ vật kết tinh tình cha con sâu nặng giữa ông Sáu và bé Thu.",
      tip: "Dùng lời kể ông Sáu làm trục thể hiện. Hãy nói chiếc lược cho thấy điều gì về tình cảm ông dành cho Thu.",
      steps: ["Luận điểm", "Luận cứ", "Rà soát"],
      nodes: [
        { id: "oln-1", type: "luan-diem", text: "Chiếc lược ngà là kỉ vật kết tinh tình cha con sâu nặng.", order: 0, children: [
          { id: "oln-1-1", type: "luan-cu", text: "Ông Sáu tỉ mẩn cưa từng răng lược từ ngà voi ở căn cứ.", order: 0, evidence: "Đoạn 04", children: [] },
          { id: "oln-1-2", type: "luan-cu", text: "Chiếc lược chưa kịp trao đã thành di vật khi ông hi sinh.", order: 1, evidence: "Đoạn 04", children: [] }
        ]},
        { id: "oln-2", type: "luan-diem", text: "Kỉ vật nối liền tình cha con vượt qua cả cái chết.", order: 1, children: [
          { id: "oln-2-1", type: "luan-cu", text: "Bác Ba giữ lược và trao cho Thu sau ngày giải phóng.", order: 0, evidence: "Đoạn 04", children: [] }
        ]}
      ],
      createdAt: "2026-09-20T02:00:00.000Z", updatedAt: "2026-12-12T02:00:00.000Z"
    }
  ],

  writingTasks: [
    { id: "wt-1", workId: "w-luoc-nga", outlineId: "ol-tinh-cha-con", title: "Tình cha con trong 'Chiếc lược ngà'", type: "Nghị luận văn học", minWords: 150, maxWords: 400, prompt: "Phân tích ý nghĩa của hình ảnh chiếc lược ngà trong việc thể hiện tình cha con giữa ông Sáu và bé Thu.", status: "open", dueAt: "2026-12-20T16:59:00.000Z", createdAt: "2026-12-01T02:00:00.000Z", updatedAt: "2026-12-12T02:00:00.000Z" },
    { id: "wt-2", workId: "w-vo-nhat", outlineId: null, title: "Chi tiết 'nồi cháo cám' trong 'Vợ Nhặt'", type: "Nghị luận văn học", minWords: 120, maxWords: 300, prompt: "Chọn một chi tiết trong tác phẩm và giải thích vì sao chi tiết ấy đáng nhớ.", status: "open", dueAt: "2026-12-22T16:59:00.000Z", createdAt: "2026-12-03T02:00:00.000Z", updatedAt: "2026-12-10T02:00:00.000Z" },
    { id: "wt-3", workId: "w-dong-chi", outlineId: null, title: "Cảm thụ hình ảnh 'Đầu súng trăng treo'", type: "Cảm thụ thơ", minWords: 100, maxWords: 250, prompt: "Hình ảnh 'Đầu súng trăng treo' gợi cho em liên tưởng gì?", status: "open", dueAt: "2026-12-25T16:59:00.000Z", createdAt: "2026-12-05T02:00:00.000Z", updatedAt: "2026-12-05T02:00:00.000Z" }
  ],

  essaySubmissions: [
    { id: "es-1", taskId: "wt-1", studentId: "u-hs-anh", status: "graded", content: "Chiếc lược ngà không chỉ là một kỉ vật mà còn là kết tinh của tình cha con sâu nặng. Ở căn cứ, ông Sáu đã tỉ mẩn cưa từng chiếc răng lược từ ngà voi, kiên nhẫn như một người thợ bạc. Hành động ấy cho thấy tình yêu thương dồn nén suốt tám năm xa con. Chiếc lược chưa kịp trao thì ông hi sinh, khiến nó trở thành di vật thiêng liêng. Bác Ba giữ lại và trao cho bé Thu sau ngày giải phóng — tình cha con nhờ thế vượt qua cả cái chết.", wordCount: 118, scores: { noiDung: 8.5, ketCau: 8, dienDat: 8 }, feedback: "Bài viết nắm chắc ý nghĩa biểu tượng của chiếc lược. Cần bổ sung dẫn chứng tiếng gọi 'Ba' để mạch lập luận đầy đủ hơn. Diễn đạt mạch lạc.", gradedBy: "u-gv-b", submittedAt: "2026-12-13T09:00:00.000Z", gradedAt: "2026-12-14T03:00:00.000Z", createdAt: "2026-12-12T08:00:00.000Z", updatedAt: "2026-12-14T03:00:00.000Z" },
    { id: "es-2", taskId: "wt-1", studentId: "u-hs-binh", status: "submitted", content: "Hình ảnh chiếc lược ngà thể hiện tình cha con giữa ông Sáu và bé Thu. Ông Sáu làm lược cho con ở căn cứ. Đây là chi tiết cảm động.", wordCount: 32, scores: null, feedback: null, gradedBy: null, submittedAt: "2026-12-15T10:00:00.000Z", gradedAt: null, createdAt: "2026-12-15T09:30:00.000Z", updatedAt: "2026-12-15T10:00:00.000Z" },
    { id: "es-3", taskId: "wt-2", studentId: "u-hs-chi", status: "draft", content: "Nồi cháo cám trong Vợ Nhặt là chi tiết đặc sắc. Giữa nạn đói, bữa cơm đón dâu chỉ có cháo cám...", wordCount: 24, scores: null, feedback: null, gradedBy: null, submittedAt: null, gradedAt: null, createdAt: "2026-12-14T08:00:00.000Z", updatedAt: "2026-12-15T08:00:00.000Z" }
  ],

  quizzes: [
    {
      id: "qz-luoc-nga", workId: "w-luoc-nga", title: "Quiz ôn tập — Chiếc lược ngà", status: "published",
      questions: [
        { id: "q-ln-1", text: "Vì sao bé Thu không nhận ông Sáu là ba khi ông mới về?", hint: "Nhớ lại chi tiết trên khuôn mặt ông Sáu so với bức ảnh.", options: [
          { id: "a", text: "Vì ông Sáu không mang quà về.", correct: false, explain: "Không phải. Món quà không phải lý do Thu từ chối; chi tiết quyết định nằm ở khuôn mặt ông." },
          { id: "b", text: "Vì vết thẹo khiến ông khác người trong ảnh.", correct: true, explain: "Đúng! Vết thẹo dài trên má phải do chiến tranh làm khuôn mặt ông khác bức ảnh chụp chung với má, khiến Thu không nhận ra cha." },
          { id: "c", text: "Vì ông Sáu chưa từng về thăm nhà.", correct: false, explain: "Sai. Ông đã về sau tám năm; chính lần về này mới xảy ra chuyện Thu không nhận." }
        ]},
        { id: "q-ln-2", text: "Chiếc lược ngà được ông Sáu làm từ vật liệu gì?", hint: "Đọc lại đoạn 04 — ông cưa từng chiếc răng lược.", options: [
          { id: "a", text: "Từ ngà voi.", correct: true, explain: "Đúng! Ông Sáu cưa từng chiếc răng lược từ ngà voi, tỉ mỉ như một người thợ bạc." },
          { id: "b", text: "Từ gỗ xoan.", correct: false, explain: "Chưa đúng. Tác phẩm nhấn mạnh chiếc lược làm bằng ngà — quý giá và bền lâu như tình cha con." },
          { id: "c", text: "Từ tre.", correct: false, explain: "Chưa đúng. Chất liệu là ngà voi, không phải tre." }
        ]},
        { id: "q-ln-3", text: "Ai là người giữ và trao lại chiếc lược ngà cho bé Thu?", hint: "Người đồng đội kể chuyện.", options: [
          { id: "a", text: "Bác Ba.", correct: true, explain: "Đúng! Bác Ba — người đồng đội, người kể chuyện — giữ kỉ vật và trao cho Thu sau ngày giải phóng." },
          { id: "b", text: "Má của Thu.", correct: false, explain: "Chưa đúng. Má không giữ lược; bác Ba mới là người trao kỉ vật." },
          { id: "c", text: "Ông Sáu tự trao trước khi hi sinh.", correct: false, explain: "Chưa đúng. Ông hi sinh khi chưa kịp trao; bác Ba là người trao lại." }
        ]}
      ],
      createdAt: "2026-09-25T02:00:00.000Z", updatedAt: "2026-12-12T02:00:00.000Z"
    },
    {
      id: "qz-vo-nhat", workId: "w-vo-nhat", title: "Quiz ôn tập — Vợ Nhặt", status: "published",
      questions: [
        { id: "q-vn-1", text: "Tràng 'nhặt' được vợ bằng gì?", hint: "Một món ăn dân dã giữa chợ ngày đói.", options: [
          { id: "a", text: "Mấy bát bánh đúc và một câu nói đùa.", correct: true, explain: "Đúng! Chỉ mấy bát bánh đúc cùng câu nói đùa 'Có muốn theo tớ về nhà không?' đã thành duyên vợ chồng." },
          { id: "b", text: "Một số tiền lớn.", correct: false, explain: "Chưa đúng. Tràng rất nghèo; thứ 'cưới' được vợ là mấy bát bánh đúc." },
          { id: "c", text: "Lời hứa của bà cụ Tứ.", correct: false, explain: "Chưa đúng. Bà cụ Tứ chỉ biết chuyện sau khi Tràng đã dẫn người về." }
        ]},
        { id: "q-vn-2", text: "Bữa cơm đón nàng dâu mới có món gì đặc biệt?", hint: "Một món tố cáo cái đói cùng cực.", options: [
          { id: "a", text: "Nồi cháo cám.", correct: true, explain: "Đúng! Nồi cháo cám — thứ dành cho lợn — tố cáo nạn đói, đồng thời ấm tình mẫu tử." },
          { id: "b", text: "Một mâm cỗ đầy đủ.", correct: false, explain: "Chưa đúng. Ngày đói không thể có mâm cỗ; chỉ có nồi cháo cám." },
          { id: "c", text: "Bánh đúc.", correct: false, explain: "Chưa đúng. Bánh đúc là ở chợ; bữa đón dâu là cháo cám." }
        ]}
      ],
      createdAt: "2026-09-26T02:00:00.000Z", updatedAt: "2026-12-10T02:00:00.000Z"
    }
  ],

  quizResults: [
    { id: "qr-1", quizId: "qz-luoc-nga", studentId: "u-hs-anh", answers: { "q-ln-1": "b", "q-ln-2": "a", "q-ln-3": "a" }, score: 3, total: 3, completedAt: "2026-12-14T04:00:00.000Z", createdAt: "2026-12-14T04:00:00.000Z", updatedAt: "2026-12-14T04:00:00.000Z" },
    { id: "qr-2", quizId: "qz-luoc-nga", studentId: "u-hs-binh", answers: { "q-ln-1": "a", "q-ln-2": "a", "q-ln-3": "b" }, score: 1, total: 3, completedAt: "2026-12-15T05:00:00.000Z", createdAt: "2026-12-15T05:00:00.000Z", updatedAt: "2026-12-15T05:00:00.000Z" }
  ],

  assignments: [
    { id: "as-1", teacherId: "u-gv-b", classId: "c-9a2", workId: "w-luoc-nga", title: "Đọc & khám phá 'Chiếc lược ngà'", type: "Đọc hiểu", description: "Đọc văn bản, xem bản đồ nhân vật và trả lời câu hỏi gợi ý.", status: "open", dueAt: "2026-12-18T16:59:00.000Z", createdAt: "2026-12-08T02:00:00.000Z", updatedAt: "2026-12-12T02:00:00.000Z" },
    { id: "as-2", teacherId: "u-gv-b", classId: "c-9a2", workId: "w-luoc-nga", title: "Lập dàn ý 'Tình cha con'", type: "Dàn ý", description: "Dùng trình lập dàn ý 3 bước để xây luận điểm, luận cứ.", status: "open", dueAt: "2026-12-19T16:59:00.000Z", createdAt: "2026-12-09T02:00:00.000Z", updatedAt: "2026-12-12T02:00:00.000Z" },
    { id: "as-3", teacherId: "u-gv-b", classId: "c-10a1", workId: "w-vo-nhat", title: "Quiz ôn tập 'Vợ Nhặt'", type: "Quiz", description: "Hoàn thành quiz 2 câu, xem giải thích từng đáp án.", status: "open", dueAt: "2026-12-21T16:59:00.000Z", createdAt: "2026-12-10T02:00:00.000Z", updatedAt: "2026-12-10T02:00:00.000Z" },
    { id: "as-4", teacherId: "u-gv-nam", classId: "c-12a3", workId: "w-vo-nhat", title: "Nghị luận: chi tiết đáng nhớ trong 'Vợ Nhặt'", type: "Viết", description: "Viết đoạn văn 120–300 chữ về một chi tiết.", status: "archived", dueAt: "2026-12-05T16:59:00.000Z", createdAt: "2026-11-28T02:00:00.000Z", updatedAt: "2026-12-06T02:00:00.000Z" }
  ],

  notifications: [
    { id: "nt-1", userId: "u-hs-anh", title: "Bài viết đã được chấm", body: "Cô Phạm Thanh Hương đã chấm bài 'Tình cha con'. Xem điểm và phản hồi.", kind: "success", read: false, link: "student-writing.html", createdAt: "2026-12-14T03:00:00.000Z", updatedAt: "2026-12-14T03:00:00.000Z" },
    { id: "nt-2", userId: "u-hs-anh", title: "Bài tập mới: Lập dàn ý", body: "Hạn nộp 19/12. Dùng trình lập dàn ý 3 bước.", kind: "info", read: false, link: "student-outline.html", createdAt: "2026-12-12T02:00:00.000Z", updatedAt: "2026-12-12T02:00:00.000Z" },
    { id: "nt-3", userId: "u-gv-b", title: "2 bài viết chờ chấm", body: "Lớp 9A1 và 9A2 có bài nộp mới môn Ngữ văn.", kind: "warning", read: false, link: "teacher-grading.html", createdAt: "2026-12-15T10:00:00.000Z", updatedAt: "2026-12-15T10:00:00.000Z" },
    { id: "nt-4", userId: "u-admin", title: "Tài khoản bị vô hiệu hóa", body: "Hoàng Duy (12A1) đã được chuyển sang trạng thái vô hiệu.", kind: "info", read: true, link: "admin-user-management.html", createdAt: "2026-12-09T02:00:00.000Z", updatedAt: "2026-12-09T02:00:00.000Z" }
  ],

  config: {
    rubric: { noiDung: 40, ketCau: 30, dienDat: 30 },
    features: { mindMap: true, outlineBuilder: true, quiz: true, writing: true, grading: true },
    allowRegistration: true,
    announcement: "",
    passingScore: 5,
    siteName: "VănFlow",
    tagline: "Nền tảng dạy và học Ngữ văn"
  }
};
