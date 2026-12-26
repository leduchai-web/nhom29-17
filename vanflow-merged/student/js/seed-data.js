/* Tự động đồng bộ từ db.json (9 thực thể) để hỗ trợ chạy offline file:// và GitHub Pages */
window.VANFLOW_SEED_DATA = {
  "users": [
    {
      "id": "u-sv-01",
      "name": "Trần Đức Bảo",
      "studentCode": "2551271125",
      "classId": "cls-12a1",
      "className": "67ANM2",
      "role": "student",
      "email": "bao.2551271125@tlu.edu.vn",
      "avatarInitials": "TB",
      "streakDays": 6,
      "targetScore": 8.5
    },
    {
      "id": "u-gv-01",
      "name": "Thầy Hiếu",
      "role": "teacher",
      "classId": "cls-12a1",
      "email": "hieu.gv@vanflow.edu.vn",
      "avatarInitials": "TH"
    },
    {
      "id": "u-ad-01",
      "name": "Lê Đức Hải",
      "role": "admin",
      "email": "hai.admin@vanflow.edu.vn",
      "avatarInitials": "LH"
    }
  ],
  "classes": [
    {
      "id": "cls-12a1",
      "name": "Ngữ văn – Lớp 67ANM2 (Demo)",
      "teacherId": "u-gv-01",
      "semester": "HK1 – 2026–2027",
      "studentCount": 36
    }
  ],
  "works": [
    {
      "id": "w-chi-pheo",
      "contentVersion": 2,
      "title": "Chí Phèo",
      "author": "Nam Cao",
      "year": 1941,
      "genre": "Truyện ngắn hiện thực phê phán",
      "period": "Văn học 1930–1945",
      "difficulty": "Trọng tâm",
      "readingTime": "18 phút",
      "progress": 85,
      "dueDate": "2026-12-28",
      "summary": "Tác phẩm khắc họa bi kịch bị cự tuyệt quyền làm người của người nông dân lương thiện Chí Phèo trong xã hội thực dân nửa phong kiến, đồng thời lên án sâu sắc thế lực cường hào áp bức và khẳng định niềm tin nhân đạo vào bản chất lương thiện của con người.",
      "theme": "Bi kịch tha hóa, khát vọng hoàn lương và tiếng kêu cứu cho nhân phẩm người nông dân nghèo.",
      "context": "Truyện ngắn Chí Phèo (tên ban đầu là Cái lò gạch cũ, sau đổi thành Đôi lứa xứng đôi rồi mới lấy tên Chí Phèo) được sáng tác năm 1941, dựa trên hiện thực đời sống làng Đại Hoàng (Hà Nam) trước Cách mạng tháng Tám. Đây là kiệt tác đỉnh cao của Nam Cao và văn xuôi hiện thực phê phán Việt Nam giai đoạn 1930–1945.",
      "artisticFeatures": [
        "Nghệ thuật xây dựng nhân vật điển hình trong hoàn cảnh điển hình (Chí Phèo, Bá Kiến).",
        "Miêu tả diễn biến tâm lý nhân vật sắc sảo, tinh tế, đặc biệt ở chặng thức tỉnh nhân tính.",
        "Kết cấu truyện vòng tròn (mở đầu và kết thúc đều gợi đến hình ảnh cái lò gạch cũ).",
        "Ngôn ngữ trần thuật linh hoạt, hòa quyện giữa lời kể khách quan và lời nửa trực tiếp đầy giọng điệu châm biếm lẫn xót thương."
      ],
      "excerpt": [
        {
          "heading": "1. Tiếng chửi mở đầu – lời độc thoại của kẻ bị gạt khỏi cộng đồng",
          "kind": "quote",
          "text": "Hắn vừa đi vừa chửi. Bao giờ cũng thế, cứ rượu xong là hắn chửi. Bắt đầu hắn chửi trời. Có hề gì? Trời có của riêng nhà nào? Rồi hắn chửi đời. Thế cũng chẳng sao: đời là tất cả nhưng chẳng là ai. Tức mình, hắn chửi ngay tất cả làng Vũ Đại. Nhưng cả làng Vũ Đại ai cũng nhủ: 'Chắc nó trừ mình ra!'",
          "devices": [
            {
              "phrase": "cứ rượu xong là hắn chửi",
              "type": "Chi tiết nghệ thuật",
              "note": "Tiếng chửi mở đầu mang tính độc thoại cô độc, báo hiệu bi kịch bị tách khỏi cộng đồng."
            },
            {
              "phrase": "Chắc nó trừ mình ra!",
              "type": "Giọng điệu châm biếm",
              "note": "Phơi bày thái độ thờ ơ, vô cảm của cả làng Vũ Đại trước bi kịch một con người."
            }
          ],
          "analysis": "Nam Cao không mở đầu theo trình tự thời gian mà đưa thẳng tiếng chửi của Chí Phèo vào câu đầu tiên. Càng chửi, phạm vi càng thu hẹp (trời → đời → làng Vũ Đại → kẻ không chửi nhau với hắn → người đẻ ra hắn), nhưng đáp lại chỉ là sự im lặng. Tiếng chửi thực chất là tiếng kêu cứu tuyệt vọng của một tâm hồn khát khao được giao tiếp."
        },
        {
          "heading": "2. Nguồn gốc lương thiện và quá trình tha hóa",
          "kind": "narrative",
          "text": "Chí Phèo vốn là đứa trẻ mồ côi bị bỏ rơi bên cái lò gạch cũ, được người làng truyền tay nhau nuôi lớn. Lớn lên làm canh điền cho nhà Bá Kiến, Chí hiền lành, chịu khó và từng có một ước mơ rất đỗi bình dị: có một gia đình nhỏ, chồng cuốc mướn cày thuê, vợ dệt vải, nuôi lợn rồi mua dăm ba sào ruộng. Thế nhưng, chỉ vì cơn ghen tuông vô cớ của Bá Kiến, Chí bị đẩy vào nhà tù thực dân bảy, tám năm. Nhà tù đã nhào nặn anh canh điền hiền lành thành một kẻ lưu manh khác hẳn: đầu trọc lốc, răng cạo trắng hớn, mặt đầy những vết sẹo chằng chịt, quanh năm uống rượu và rạch mặt ăn vạ.",
          "devices": [
            {
              "phrase": "ước mơ rất đỗi bình dị",
              "type": "Tương phản số phận",
              "note": "Làm nổi bật bi kịch: một con người từng lương thiện, giản dị bị thế lực cường hào và nhà tù thực dân bóp méo."
            },
            {
              "phrase": "mặt đầy những vết sẹo chằng chịt",
              "type": "Miêu tả ngoại hình",
              "note": "Ngoại hình quái dị phản chiếu vết thương sâu thẳm của nhân phẩm bị chà đạp."
            }
          ],
          "analysis": "Quá trình tha hóa của Chí Phèo diễn ra ở hai cấp độ: bị hủy hoại cả nhân hình (diện mạo dữ tợn) lẫn nhân tính (đánh mất ý thức về bản thân, trở thành công cụ trong tay Bá Kiến). Qua đó, Nam Cao chỉ thẳng thủ phạm thật sự là xã hội thực dân nửa phong kiến tàn bạo."
        },
        {
          "heading": "3. Mối quan hệ với Bá Kiến – con quỷ dữ của làng Vũ Đại",
          "kind": "narrative",
          "text": "Ra tù, Chí tìm đến nhà Bá Kiến để trả thù, nhưng với bản chất cáo già 'mềm nắn rắn buông', Bá Kiến không đối đầu trực diện mà dùng lời lẽ ngọt ngào, tiền bạc và rượu thịt để thu phục hắn. Hắn khéo léo biến Chí Phèo thành con dao sắc để trị những kẻ đối nghịch như đội Tảo, còn Chí trượt dài trong những cơn say triền miên: hắn say rồi làm bất cứ điều gì người ta sai hắn làm. Cả làng Vũ Đại khiếp sợ, gọi hắn là 'con quỷ dữ', tránh mặt mỗi khi hắn đi qua.",
          "devices": [
            {
              "phrase": "mềm nắn rắn buông",
              "type": "Thành ngữ đặc sắc",
              "note": "Khái quát bản chất nham hiểm, lọc lõi của tầng lớp cường hào thống trị."
            },
            {
              "phrase": "con dao sắc",
              "type": "Ẩn dụ",
              "note": "Chí Phèo bị lợi dụng như một công cụ đâm chém, mất hoàn toàn quyền làm chủ cuộc đời mình."
            }
          ],
          "analysis": "Xung đột giữa Chí Phèo và Bá Kiến là xung đột giai cấp sâu sắc ở nông thôn Việt Nam xưa. Bá Kiến càng tinh vi bao nhiêu, số phận của Chí Phèo càng bi đát bấy nhiêu vì hắn trở thành kẻ thù của chính những người nông dân cùng cảnh ngộ."
        },
        {
          "heading": "4. Cuộc gặp gỡ định mệnh với Thị Nở",
          "kind": "narrative",
          "text": "Bước ngoặt của truyện bắt đầu từ một đêm trăng sáng bên bờ sông, khi Chí Phèo say khước đi về và bắt gặp Thị Nở – người đàn bà xấu đến ma chê quỷ hờn lại hơi dở hơi – ngủ quên dưới gốc chuối. Tình huống bất ngờ ấy đã mở ra một mối duyên mộc mạc, không vụ lợi, không toan tính. Lần đầu tiên sau bao năm sống như một cái bóng ngoài rìa xã hội, Chí Phèo ở cạnh một con người đối xử với hắn bằng bản năng dịu dàng, không hề run sợ hay khinh miệt.",
          "devices": [
            {
              "phrase": "một mối duyên mộc mạc, không vụ lợi",
              "type": "Bút pháp nhân đạo",
              "note": "Đặt hai con người ở đáy cùng xã hội cạnh nhau để tôn vinh vẻ đẹp thuần khiết của tình người."
            }
          ],
          "analysis": "Nam Cao cố tình chọn Thị Nở – một người xấu xí và dở hơi – để chứng minh rằng: tình thương chân thành không cần đến vẻ đẹp hình thức hay địa vị xã hội. Chính sự vô tư của Thị Nở đã xuyên qua lớp vỏ gai góc của Chí Phèo."
        },
        {
          "heading": "5. Buổi sáng tỉnh dậy – những âm thanh đời sống thức tỉnh nhân tính",
          "kind": "quote",
          "text": "Từ hôm gặp Thị Nở, Chí Phèo bỗng nghe thấy những âm thanh quen thuộc của đời sống thường ngày: tiếng chim hót ngoài kia vui vẻ quá, tiếng cười nói của những người đi chợ, tiếng anh thuyền chài gõ mái chèo đuổi cá. Những âm thanh ấy hôm nào chả có, nhưng hôm nay hắn mới nghe thấy.",
          "devices": [
            {
              "phrase": "tiếng chim hót ngoài kia vui vẻ quá",
              "type": "Miêu tả tâm lý",
              "note": "Sự thức tỉnh của phần người lương thiện qua thính giác sau giấc mơ say kéo dài."
            },
            {
              "phrase": "hôm nay hắn mới nghe thấy",
              "type": "Nhấn mạnh chuyển biến",
              "note": "Đánh dấu ranh giới giữa những ngày sống mê muội như loài vật và khoảnh khắc trở về với ý thức làm người."
            }
          ],
          "analysis": "Những âm thanh hết sức bình thường của làng quê bỗng trở thành bản giao hưởng kỳ diệu đối với Chí Phèo. Hắn tỉnh rượu, tỉnh cả tâm trí, bắt đầu cảm nhận thế giới xung quanh bằng đôi tai và trái tim của một con người."
        },
        {
          "heading": "6. Nỗi buồn cô độc và sự thức tỉnh ý thức về thời gian",
          "kind": "narrative",
          "text": "Khi đã tỉnh táo, Chí Phèo lần đầu tiên cảm thấy sợ cô độc và suy nghĩ về chính cuộc đời mình. Hắn bàng hoàng nhận ra mình đã già, đang đứng ở 'cái dốc bên kia của đời', không có gia đình, không có người thân, tuổi già và bệnh tật, cô độc đang đợi sẵn phía trước. Cảm giác buồn bã, hoang mang và sợ hãi ấy nghe tưởng tiêu cực, nhưng thật ra là dấu hiệu quý giá nhất: Chí Phèo đã thoát khỏi cơn say triền miên và bắt đầu biết nghĩ như một con người bình thường.",
          "devices": [
            {
              "phrase": "cái dốc bên kia của đời",
              "type": "Hình ảnh ẩn dụ",
              "note": "Gợi cảm giác chênh vênh, xót xa khi Chí nhận ra tuổi trẻ đã bị đánh cắp hoàn toàn."
            }
          ],
          "analysis": "Nam Cao đã chạm vào tầng sâu nhất của tâm lý con người: nỗi sợ cô độc chỉ đến với những ai còn có khát khao gắn kết và được yêu thương."
        },
        {
          "heading": "7. Bát cháo hành của Thị Nở – kết tinh của tình người",
          "kind": "quote",
          "text": "Bát cháo hành của Thị Nở làm hắn vừa ăn vừa rơm rớm nước mắt. Lần đầu tiên hắn được một người đàn bà cho. Hắn thấy lòng thành trẻ con, ước ao được làm hòa với mọi người biết bao.",
          "devices": [
            {
              "phrase": "Bát cháo hành",
              "type": "Biểu tượng nghệ thuật",
              "note": "Hình ảnh giản dị kết tinh tình người chân thành, đánh thức bản tính lương thiện của Chí Phèo."
            },
            {
              "phrase": "vừa ăn vừa rơm rớm nước mắt",
              "type": "Chi tiết tâm lý",
              "note": "Giọt nước mắt hiếm hoi thể hiện sự xúc động nghẹn ngào của người đàn ông lần đầu nhận được sự chăm sóc."
            },
            {
              "phrase": "ước ao được làm hòa với mọi người",
              "type": "Khát vọng hoàn lương",
              "note": "Chí muốn khép lại quá khứ tội lỗi, quay về sống bình dị trong vòng tay cộng đồng."
            }
          ],
          "analysis": "Bát cháo hành chỉ là món ăn dân dã để giải cảm, nhưng trong truyện nó mang sức mạnh thần kỳ như 'liều thuốc giải độc tâm hồn'. Nó đánh thức ở Chí Phèo phần trẻ thơ trong sáng nhất – khao khát được yêu thương và chấp nhận."
        },
        {
          "heading": "8. Bức tường định kiến từ bà cô Thị Nở",
          "kind": "narrative",
          "text": "Giữa lúc Chí Phèo đang mơ về một cuộc sống lương thiện với Thị Nở ('Thị Nở sẽ mở đường cho hắn'), thì bà cô của Thị – hiện thân của thành kiến hẹp hòi làng Vũ Đại – kiên quyết ngăn cản. Bà gạt phắt bằng những lời lẽ cay nghiệt: đàn ông không thiếu, ai đời lại đi lấy một thằng không cha, chuyên rạch mặt ăn vạ. Trước lời cấm đoán ấy, Thị Nở ngoan ngoãn nghe theo và chạy sang nhà Chí Phèo trút hết mọi lời chì chiết của bà cô lên đầu hắn.",
          "devices": [
            {
              "phrase": "hiện thân của thành kiến hẹp hòi",
              "type": "Vai trò nhân vật",
              "note": "Bà cô Thị Nở không chỉ là một cá nhân mà là tiếng nói lạnh lùng của định kiến xã hội cũ."
            }
          ],
          "analysis": "Cánh cửa hoàn lương vừa hé mở đã bị đóng sập lại. Nam Cao chỉ ra rằng bi kịch của Chí Phèo không chỉ do Bá Kiến tạo ra, mà còn do chính sự định kiến tàn nhẫn của xã hội không chịu tin vào sự thay đổi của con người."
        },
        {
          "heading": "9. Bi kịch bị cự tuyệt quyền làm người – 'Ai cho tao lương thiện?'",
          "kind": "quote",
          "text": "Đau đớn đến tuyệt vọng, Chí Phèo uống rượu nhưng càng uống càng tỉnh, càng nghe thấy hơi cháo hành thoang thoảng đâu đây. Hắn ôm mặt khóc rưng rức, rồi xách dao đi đến nhà Bá Kiến. Đứng trước mặt kẻ đã hủy hoại cả cuộc đời mình, Chí hét lên những lời xé lòng: 'Tao muốn làm người lương thiện!... Không được! Ai cho tao lương thiện? Làm thế nào cho mất được những vết mảnh chai trên mặt này? Tao không thể là người lương thiện nữa!'",
          "devices": [
            {
              "phrase": "càng uống càng tỉnh",
              "type": "Nghịch lý tâm lý",
              "note": "Rượu không còn giúp Chí quên đi nỗi đau, vì lý trí và lương tâm đã hoàn toàn thức tỉnh."
            },
            {
              "phrase": "Ai cho tao lương thiện?",
              "type": "Câu hỏi tu từ bi phẫn",
              "note": "Đỉnh điểm tố cáo xã hội thực dân nửa phong kiến đã tước đoạt quyền làm người của nông dân nghèo."
            }
          ],
          "analysis": "Lời gào thét của Chí Phèo không còn là tiếng chửi vu vơ đầu truyện nữa, mà là bản án đanh thép kết tội xã hội cũ. Chí giết Bá Kiến rồi tự sát vì nhận ra rằng ngay cả khi kẻ thù đã chết, những vết sẹo trên mặt và định kiến người đời vẫn không cho phép hắn quay lại làm người."
        },
        {
          "heading": "10. Kết thúc đầy ám ảnh – hình ảnh cái lò gạch cũ",
          "kind": "narrative",
          "text": "Chí Phèo chết trong vũng máu ở ngay ngưỡng cửa nhà Bá Kiến. Cả làng Vũ Đại xôn xao bàn tán, riêng Thị Nở nhìn xuống bụng mình và thoáng nghĩ đến hình ảnh một cái lò gạch cũ bỏ không, xa nhà cửa và vắng người qua lại. Kết cấu vòng tròn ấy gợi lên nỗi lo âu day dứt: khi cơ chế áp bức và định kiến vẫn còn tồn tại, bi kịch 'Chí Phèo' liệu có tiếp tục lặp lại với một thế hệ mới hay không?",
          "devices": [
            {
              "phrase": "cái lò gạch cũ bỏ không",
              "type": "Kết cấu vòng tròn",
              "note": "Khép lại truyện bằng đúng nơi Chí Phèo sinh ra, nhấn mạnh tính bức thiết phải thay đổi thực tại xã hội."
            }
          ],
          "analysis": "Kết thúc mở giàu ám ảnh khiến người đọc không thể ngừng suy nghĩ về giá trị của lòng bao dung và trách nhiệm của cộng đồng trước những số phận lầm lỡ."
        }
      ],
      "readingQuestions": [
        "Vì sao nói tiếng chửi mở đầu của Chí Phèo là tiếng kêu cứu cô độc chứ không đơn thuần là hành động say xỉn?",
        "Những giác quan nào đã đánh thức ý thức làm người của Chí Phèo vào buổi sáng sau đêm gặp Thị Nở?",
        "Nếu không có lời ngăn cản của bà cô Thị Nở, em nghĩ số phận Chí Phèo có thay đổi hay không? Vì sao?"
      ],
      "writingPrompt": "Phân tích ý nghĩa chi tiết bát cháo hành và quá trình thức tỉnh nhân tính của nhân vật Chí Phèo trong truyện ngắn cùng tên của Nam Cao.",
      "keyPoints": [
        "Tiếng chửi mở đầu phản ánh bi kịch bị cô lập và cự tuyệt khỏi cộng đồng làng Vũ Đại.",
        "Chí Phèo bị đẩy vào con đường tha hóa cả nhân hình lẫn nhân tính bởi sự câu kết giữa Bá Kiến và nhà tù thực dân.",
        "Buổi sáng sau đêm gặp Thị Nở: âm thanh đời sống quen thuộc đánh thức thính giác và ý thức làm người.",
        "Bát cháo hành mộc mạc của Thị Nở là chất xúc tác nhân đạo kỳ diệu khơi dậy khát vọng hoàn lương.",
        "Câu hỏi 'Ai cho tao lương thiện?' là đỉnh điểm bi kịch bị cự tuyệt quyền làm người và bản án tố cáo xã hội cũ.",
        "Kết cấu vòng tròn với hình ảnh 'cái lò gạch cũ' gửi gắm nỗi trăn trở day dứt về vòng lặp bi kịch."
      ]
    },
    {
      "id": "w-truyen-kieu",
      "contentVersion": 2,
      "title": "Truyện Kiều (Trích: Trao duyên)",
      "author": "Nguyễn Du",
      "year": 1820,
      "genre": "Truyện thơ Nôm (lục bát)",
      "period": "Văn học trung đại",
      "difficulty": "Trọng tâm",
      "readingTime": "16 phút",
      "progress": 60,
      "dueDate": "2027-01-02",
      "summary": "Đoạn trích tái hiện nỗi giằng xé tột cùng của Thúy Kiều trong đêm trước khi phải bán mình chuộc cha: nàng nhờ em gái là Thúy Vân thay mình trả nghĩa cho Kim Trọng, vừa lý trí, khéo léo, vừa đớn đau, tuyệt vọng.",
      "theme": "Vẻ đẹp nhân cách, đức hi sinh và bi kịch tình yêu tan vỡ của người phụ nữ tài hoa trong xã hội cũ.",
      "context": "Đoạn trích Trao duyên gồm 34 câu thơ lục bát (từ câu 723 đến câu 756 trong Truyện Kiều). Trước đó, gia đình họ Vương bị thằng bán tơ vu oan, cha và em trai bị bắt giam đánh đập. Thúy Kiều buộc phải chọn bán mình để cứu cha, đành gạt nước mắt ngồi lại trong đêm thâu nhờ Thúy Vân thay mình trả nghĩa cho Kim Trọng.",
      "artisticFeatures": [
        "Nghệ thuật sử dụng từ ngữ giàu sức biểu cảm và sắc thái tâm lý tinh tế ('cậy', 'chịu', 'lạy', 'thưa', 'của chung').",
        "Sự vận dụng sáng tạo các thành ngữ dân gian và điển cố văn học ('tơ thừa', 'keo loan', 'trâm gãy gương tan', 'lời nước non').",
        "Diễn biến tâm lý chân thực, đi từ đối thoại lý trí với Thúy Vân sang độc thoại nội tâm hướng về Kim Trọng.",
        "Nhịp điệu lục bát uyển chuyển, hòa quyện giọng kể tha thiết với tiếng khóc uất nghẹn."
      ],
      "excerpt": [
        {
          "heading": "1. Lời nhờ cậy tha thiết và trang trọng (4 câu đầu)",
          "kind": "quote",
          "isVerse": true,
          "text": "Cậy em, em có chịu lời / Ngồi lên cho chị lạy rồi sẽ thưa. / Giữa đường đứt gánh tương tư / Keo loan chắp mối tơ thừa mặc em.",
          "devices": [
            {
              "phrase": "Cậy em, em có chịu lời",
              "type": "Dùng từ đắt giá",
              "note": "Từ 'cậy' vừa gửi gắm tin tưởng, vừa mang sắc thái nài ép; 'chịu' đặt Thúy Vân vào thế khó chối từ."
            },
            {
              "phrase": "Ngồi lên cho chị lạy rồi sẽ thưa",
              "type": "Hành động đảo ngôi",
              "note": "Chị lại cúi lạy em thể hiện sự hệ trọng tột độ của lời gửi gắm, biến cuộc trò chuyện thành lời ủy thác thiêng liêng."
            },
            {
              "phrase": "Keo loan chắp mối tơ thừa",
              "type": "Điển tích – khiêm nhường",
              "note": "'Keo loan' gợi sự gắn kết vợ chồng; cách nói 'tơ thừa' thể hiện sự nhún nhường, tinh tế của Kiều với em gái."
            }
          ],
          "analysis": "Chỉ với 4 câu thơ ngắn, Nguyễn Du đã khắc họa trọn vẹn tư thế đầy giằng xé của Thúy Kiều: nàng vừa nhẫn nhịn, khéo léo để thuyết phục em, vừa đau đớn khi tự gọi mối tình sâu nặng của mình là 'đứt gánh', 'tơ thừa'."
        },
        {
          "heading": "2. Kể lại tình cảnh và lời thề nguyện với Kim Trọng (4 câu tiếp)",
          "kind": "quote",
          "isVerse": true,
          "text": "Kể từ khi gặp chàng Kim / Khi ngày quạt ước khi đêm chén thề. / Sự đâu sóng gió bất kì / Hiếu tình khôn lẽ hai bề vẹn hai.",
          "devices": [
            {
              "phrase": "Khi ngày quạt ước khi đêm chén thề",
              "type": "Phép đối cân xứng",
              "note": "Nhắc lại kỷ niệm tình yêu sâu đậm, son sắt giữa hai người để Thúy Vân hiểu giá trị của mối duyên sắp nhận."
            },
            {
              "phrase": "Hiếu tình khôn lẽ hai bề vẹn hai",
              "type": "Xung đột bi kịch",
              "note": "Thể hiện hoàn cảnh tiến thoái lưỡng nan: Kiều buộc phải hi sinh chữ tình để giữ trọn chữ hiếu."
            }
          ],
          "analysis": "Từ giọng điệu tha thiết, Kiều trình bày lý lẽ rõ ràng, rành mạch: nàng không phụ bạc mà vì 'sóng gió bất kì' ập xuống gia đình nên không thể vẹn cả hiếu lẫn tình."
        },
        {
          "heading": "3. Lời thuyết phục bằng tình máu mủ (4 câu tiếp)",
          "kind": "quote",
          "isVerse": true,
          "text": "Ngày xuân em hãy còn dài / Xót tình máu mủ thay lời nước non. / Chị dù thịt nát xương mòn / Ngậm cười chín suối hãy còn thơm lây.",
          "devices": [
            {
              "phrase": "Ngày xuân em hãy còn dài",
              "type": "Ẩn dụ thời gian",
              "note": "'Ngày xuân' chỉ tuổi trẻ tươi đẹp của Thúy Vân, đồng thời khéo léo gợi cảm giác em vẫn còn tương lai để mở lòng."
            },
            {
              "phrase": "Chị dù thịt nát xương mòn",
              "type": "Thành ngữ dân gian",
              "note": "Thúy Kiều lấy cả cái chết để nhấn mạnh ân tình, khiến lời nhờ cậy mang sức nặng không thể chối từ."
            }
          ],
          "analysis": "12 câu thơ đầu cho thấy vẻ đẹp trí tuệ và đức hi sinh lớn lao của Thúy Kiều: dẫu đang trong tuyệt vọng vẫn luôn nghĩ cho em gái, đặt tình nghĩa và chữ hiếu lên trên hạnh phúc riêng mình."
        },
        {
          "heading": "4. Trao kỷ vật và nỗi giằng xé 'của chung' (8 câu tiếp)",
          "kind": "quote",
          "isVerse": true,
          "text": "Chiếc vành với bức tờ mây / Duyên này thì giữ vật này của chung. / Dù em nên vợ nên chồng / Xót người mệnh bạc ắt lòng chẳng quên. / Mất người còn chút của tin / Phím đàn với mảnh hương nguyền ngày xưa. / Mai sau dù có bao giờ / Đốt lò hương ấy so tơ phím này.",
          "devices": [
            {
              "phrase": "Duyên này thì giữ vật này của chung",
              "type": "Nghệ thuật đối lập",
              "note": "Sự giằng xé giữa lý trí trao duyên ('thì giữ') và tình cảm còn vấn vương không nỡ buông bỏ ('của chung')."
            },
            {
              "phrase": "Mất người còn chút của tin",
              "type": "Ẩn dụ kỷ vật",
              "note": "Những vật nhỏ bé (chiếc vành, tờ mây, phím đàn, mảnh hương) kết tinh trọn vẹn lời hẹn thề cũ."
            }
          ],
          "analysis": "Khi chuyển từ lời nói sang trao kỷ vật cụ thể, lớp vỏ lý trí bắt đầu rạn nứt. Kiều chỉ có thể trao 'duyên' chứ không thể trao hết 'tình'. Nàng gọi mình là 'người mệnh bạc', là 'mất người', như thể đang tự viết lời tiễn biệt cho chính số phận mình."
        },
        {
          "heading": "5. Tâm thế dự cảm cái chết và nỗi day dứt cõi âm (6 câu tiếp)",
          "kind": "quote",
          "isVerse": true,
          "text": "Trông ra ngọn cỏ lá cây / Thấy hiu hiu gió thì hay chị về. / Hồn còn mang nặng lời thề / Nát thân bồ liễu đền nghì trúc mai. / Dạ đài cách mặt khuất lời / Rưới xin giọt nước cho người thác oan.",
          "devices": [
            {
              "phrase": "Thấy hiu hiu gió thì hay chị về",
              "type": "Hình ảnh linh thiêng",
              "note": "Tạo không khí u uất, huyền ảo: Kiều hình dung linh hồn mình luôn vấn vương quanh người thân và người yêu."
            },
            {
              "phrase": "người thác oan",
              "type": "Từ ngữ đau xót",
              "note": "Nhấn mạnh nỗi oan ức và ý thức bi kịch sâu sắc khi Kiều tự coi cuộc đời sắp tới như đã chấm dứt."
            }
          ],
          "analysis": "Trong 6 câu thơ này, thời gian chuyển dần sang 'mai sau', không gian mở ra cõi 'dạ đài' (âm phủ). Kiều nói với em gái mà như đang trăng trối. Tâm lý nhân vật đã vượt qua ranh giới của cuộc trao đổi bình thường."
        },
        {
          "heading": "6. Nỗi đau vỡ òa – từ đối thoại sang độc thoại (8 câu cuối)",
          "kind": "quote",
          "isVerse": true,
          "text": "Bây giờ trâm gãy gương tan / Kể làm sao xiết muôn vàn ái ân! / Trăm nghìn gửi lạy tình quân / Tơ duyên ngắn ngủi có ngần ấy thôi. / Phận sao phận bạc như vôi / Đã đành nước chảy hoa trôi lỡ làng. / Ôi Kim Lang! Hỡi Kim Lang! / Thôi thôi thiếp đã phụ chàng từ đây!",
          "devices": [
            {
              "phrase": "trâm gãy gương tan",
              "type": "Thành ngữ bi thương",
              "note": "Gợi sự đổ vỡ hoàn toàn của hạnh phúc lứa đôi, không cách nào hàn gắn lại được."
            },
            {
              "phrase": "phận bạc như vôi",
              "type": "So sánh dân gian",
              "note": "Đúc kết nỗi cay đắng của người phụ nữ tài hoa trước số phận trớ trêu, bất công."
            },
            {
              "phrase": "Ôi Kim Lang! Hỡi Kim Lang!",
              "type": "Câu cảm thán",
              "note": "Tiếng gọi bật lên từ tận cùng đau đớn khi Kiều quên mất sự có mặt của Thúy Vân, hướng thẳng về Kim Trọng."
            }
          ],
          "analysis": "Ở 8 câu cuối, nhịp thơ dồn dập, ngắt nhịp liên tục với những câu cảm thán ('Ôi Kim Lang! Hỡi Kim Lang!'). Từ việc trao duyên cho em, Kiều bỗng hoàn toàn chìm vào nỗi đau riêng và tự nhận lỗi về phía mình ('thiếp đã phụ chàng'). Đây là biểu hiện cao nhất của tấm lòng vị tha và tình yêu chung thủy son sắt."
        },
        {
          "heading": "7. Giá trị nhân đạo và sức sống của đoạn trích",
          "kind": "narrative",
          "text": "Trao duyên không chỉ kể về một cuộc chia ly đầy nước mắt mà còn là khúc ca cảm thông sâu sắc với thân phận người phụ nữ trong xã hội phong kiến. Dưới ngòi bút của Nguyễn Du, Thúy Kiều hiện lên vừa giàu lý trí, trọng chữ hiếu, vừa nồng nàn, chung thủy trong tình yêu – một con người bằng xương bằng thịt biết đau, biết giằng xé và dám hi sinh hạnh phúc bản thân vì người mình thương.",
          "devices": [
            {
              "phrase": "một con người bằng xương bằng thịt",
              "type": "Khái quát nhân vật",
              "note": "Làm nổi bật chiều sâu nhân văn: Nguyễn Du không thần thánh hóa nhân vật mà trân trọng trọn vẹn nỗi đau rất người."
            }
          ],
          "analysis": "Sự đồng cảm của đại thi hào Nguyễn Du với bi kịch của Thúy Kiều chính là giá trị nhân đạo vượt thời gian của Truyện Kiều."
        }
      ],
      "readingQuestions": [
        "Em hiểu thế nào về sự thay đổi trong sắc thái nghĩa khi Nguyễn Du chọn 'cậy', 'chịu' thay vì 'nhờ', 'nhận'?",
        "Vì sao Kiều trao duyên cho Thúy Vân nhưng lại dặn 'vật này của chung'?",
        "Dòng thơ nào cho thấy Thúy Kiều đã quên mất mình đang đối thoại với Thúy Vân?"
      ],
      "writingPrompt": "Cảm nhận bi kịch tình yêu và vẻ đẹp tâm hồn của Thúy Kiều qua 12 câu đầu và đoạn trao kỷ vật trong trích đoạn Trao duyên.",
      "keyPoints": [
        "Bối cảnh bi kịch: gia đình gặp nạn oan, Kiều buộc phải hi sinh chữ tình để giữ trọn chữ hiếu.",
        "Nghệ thuật dùng từ 'cậy', 'chịu', 'lạy', 'thưa' thể hiện tâm lý khéo léo, tha thiết và trang trọng.",
        "12 câu đầu: lý trí tỉnh táo thuyết phục em gái bằng cả tình yêu sâu nặng lẫn tình máu mủ.",
        "Mâu thuẫn tâm lý sâu sắc khi trao kỷ vật: trao 'duyên' nhưng vẫn giữ 'vật này của chung'.",
        "Sự trượt dần về cõi âm ('hiu hiu gió', 'dạ đài', 'người thác oan') thể hiện nỗi tuyệt vọng tận cùng.",
        "8 câu cuối chuyển từ đối thoại với Thúy Vân sang độc thoại đau đớn hướng về Kim Trọng ('Ôi Kim Lang! Hỡi Kim Lang!')."
      ]
    },
    {
      "id": "w-hai-dua-tre",
      "contentVersion": 2,
      "title": "Hai đứa trẻ",
      "author": "Thạch Lam",
      "year": 1938,
      "genre": "Truyện ngắn trữ tình",
      "period": "Văn học 1930–1945",
      "difficulty": "Trung bình",
      "readingTime": "15 phút",
      "progress": 40,
      "dueDate": "2027-01-05",
      "summary": "Qua điểm nhìn dịu dàng của cô bé Liên nơi phố huyện nghèo lúc chiều tàn, Thạch Lam gợi lên nỗi buồn man mác về những kiếp sống tù đọng nhưng vẫn âm thầm hướng về ánh sáng của chuyến tàu đêm đi qua phố huyện.",
      "theme": "Sự cảm thông sâu sắc với những kiếp người nhỏ bé và niềm khát khao ánh sáng đổi thay.",
      "context": "Truyện ngắn Hai đứa trẻ in trong tập Nắng trong vườn (1938). Khác với văn phong kịch tính của Ngô Tất Tố hay Nam Cao, Thạch Lam chọn lối viết 'truyện không có cốt truyện', tập trung khơi gợi những rung cảm mong manh và vẻ đẹp trữ tình đượm buồn trong đời sống thường nhật.",
      "artisticFeatures": [
        "Truyện hầu như không có cốt truyện kịch tính, vận động theo dòng thời gian chiều tàn → đêm khuya → đoàn tàu đến → đêm tĩnh mịch.",
        "Nghệ thuật tương phản tinh tế giữa ánh sáng và bóng tối, giữa quá khứ tươi sáng và hiện tại tù đọng.",
        "Ngôn ngữ giàu chất thơ, nhịp điệu chậm rãi, khoan thai như lời tâm tình.",
        "Điểm nhìn trần thuật đặt qua đôi mắt nhạy cảm, giàu lòng trắc ẩn của cô bé Liên."
      ],
      "excerpt": [
        {
          "heading": "1. Bức tranh phố huyện lúc chiều tàn",
          "kind": "quote",
          "text": "Tiếng trống thu không trên cái chòi của huyện nhỏ; từng tiếng một vang ra để gọi buổi chiều. Phương tây đỏ rực như lửa cháy và những đám mây ánh hồng như hòn than sắp tàn.",
          "devices": [
            {
              "phrase": "đỏ rực như lửa cháy",
              "type": "So sánh giàu hình ảnh",
              "note": "Gợi cảnh chiều tàn rực rỡ mà buồn bã, báo hiệu bóng tối dần bao trùm phố huyện."
            },
            {
              "phrase": "hòn than sắp tàn",
              "type": "So sánh gợi cảm",
              "note": "Nhấn mạnh cảm giác lụi tàn, tẻ nhạt của không gian lẫn nhịp sống nơi phố huyện nghèo."
            }
          ],
          "analysis": "Chỉ hai câu mở đầu đã hội tụ đủ âm thanh (tiếng trống thu không), màu sắc (đỏ rực, ánh hồng) và tâm trạng (buồn man mác). Không gian gợi vẻ bình dị rất Việt Nam nhưng thấm đẫm nỗi hiu hắt."
        },
        {
          "heading": "2. Phố huyện chợ tàn và mùi riêng của đất quê",
          "kind": "narrative",
          "text": "Chợ họp giữa phố đã vãn từ lâu. Trên đất chỉ còn lại rác rưởi, vỏ bưởi, vỏ thị, lá nhãn và lá mía. Mấy đứa trẻ con nhà nghèo ở ven chợ cúi lom khom trên mặt đất đi lại tìm tòi những gì còn sót lại. Trước khung cảnh ấy, Liên không hiểu sao lòng mình buồn man mác. Cô ngửi thấy mùi âm ẩm bốc lên, trộn lẫn với hơi nóng của ban ngày – cái mùi quen thuộc khiến Liên tin đó là mùi riêng của đất, của quê hương này.",
          "devices": [
            {
              "phrase": "cúi lom khom trên mặt đất",
              "type": "Chi tiết hiện thực",
              "note": "Gợi dáng vẻ lam lũ, tội nghiệp của những đứa trẻ nghèo phải mót nhặt sau phiên chợ tàn."
            },
            {
              "phrase": "mùi riêng của đất, của quê hương này",
              "type": "Cảm giác tinh tế",
              "note": "Thể hiện tâm hồn nhạy cảm và tình yêu thầm lặng của Liên dành cho vùng quê nghèo."
            }
          ],
          "analysis": "Thạch Lam không kể lể nỗi khổ bằng lời lớn tiếng, mà để người đọc tự xót xa trước những mảnh vỏ thị, vỏ bưởi và dáng đi lom khom của trẻ nhỏ. Tác giả nâng niu cả những mùi hương dân dã nhất của quê hương."
        },
        {
          "heading": "3. Màn đêm buông xuống và các kiếp người quanh phố huyện",
          "kind": "narrative",
          "text": "Trời tối dần, bóng tối bao phủ khắp con đường, chỉ còn lại những khe sáng nhỏ lọt ra từ mấy gian nhà và quầng sáng yếu ớt của những gánh hàng rong. Trong bóng tối ấy, những mảnh đời quen thuộc lại hiện lên: mẹ con chị Tí ngày mò cua bắt tép, tối dọn hàng nước chè chẳng bán được mấy đồng; bác phở Siêu với gánh phở là thứ quà xa xỉ của phố huyện; vợ chồng bác Xẩm ngồi trên manh chiếu rách gảy đàn; và cụ Thi điên cười khanh khách rồi chìm dần vào đêm đen.",
          "devices": [
            {
              "phrase": "quầng sáng yếu ớt",
              "type": "Đối lập sáng – tối",
              "note": "Ánh đèn dầu nhỏ bé làm nổi bật sự mênh mông lạnh lẽo của bóng tối và kiếp sống lay lắt."
            }
          ],
          "analysis": "Bức tranh phố huyện về đêm được vẽ bằng những nét chấm phá nhẹ nhàng nhưng đầy ám ảnh. Mọi nhân vật đều lặp lại công việc quen thuộc trong sự thiếu thốn và tĩnh lặng đến quẩn quanh."
        },
        {
          "heading": "4. Cửa hàng nhỏ của hai chị em và nỗi nhớ Hà Nội",
          "kind": "narrative",
          "text": "Trước kia gia đình Liên còn ở Hà Nội, nơi có nhiều ánh sáng rực rỡ, những cốc nước lạnh xanh đỏ bên hồ Gươm và phố phường tấp nập. Từ khi thầy Liên mất việc, cả nhà phải về mở cửa hàng tạp hóa nhỏ ở phố huyện này. Ngồi trên chõng tre trông hàng trong đêm tĩnh, chị em Liên ngước nhìn bầu trời đêm thăm thẳm đầy những ngôi sao lấp lánh, trong lòng dâng lên nỗi tiếc nuối mơ hồ về một vùng sáng đã xa.",
          "devices": [
            {
              "phrase": "bầu trời đêm thăm thẳm",
              "type": "Không gian trữ tình",
              "note": "Làm nổi bật sự nhỏ bé, cô quạnh nhưng cũng đầy chất thơ của hai đứa trẻ nơi phố huyện."
            }
          ],
          "analysis": "Nỗi nhớ Hà Nội không phải nỗi nuối tiếc vật chất tầm thường, mà là ký ức đẹp về một thế giới sống động, đối lập hoàn toàn với sự mòn mỏi nơi phố huyện."
        },
        {
          "heading": "5. Chuyến tàu đêm xuất hiện – đỉnh điểm ánh sáng và âm thanh",
          "kind": "quote",
          "text": "Chị em Liên cố thức chờ chuyến tàu đêm đi qua. Một chấm lửa nhỏ và xanh biếc của đoàn tàu dần sáng rực lên, mang theo thế giới khác ồn ào và sáng sủa hơn trước khi chìm lại vào màn đêm tĩnh mịch.",
          "devices": [
            {
              "phrase": "Một chấm lửa nhỏ và xanh biếc",
              "type": "Đối lập sáng – tối",
              "note": "Biểu tượng của hy vọng mong manh giữa bóng tối bao trùm đời sống phố huyện."
            },
            {
              "phrase": "thế giới khác ồn ào và sáng sủa hơn",
              "type": "Ý nghĩa biểu tượng",
              "note": "Gợi khát vọng đổi thay, hướng về một cuộc sống tươi sáng và giàu sức sống hơn."
            }
          ],
          "analysis": "Việc chị em Liên cố thức đợi tàu không phải để mua bán – khách trên tàu hiếm khi xuống mua hàng – mà để được nhìn thấy ánh sáng và nghe thấy âm thanh của một thế giới khác. Đó là nhu cầu tinh thần thiết yếu giúp tuổi thơ không bị bóng tối nuốt chửng."
        },
        {
          "heading": "6. Phố huyện chìm lại vào màn đêm tĩnh mịch",
          "kind": "narrative",
          "text": "Đoàn tàu rầm rộ lướt qua trong giây lát rồi nhanh chóng khuất dạng, chỉ còn lại tiếng dội khe khẽ và những đốm than đỏ bay tung trên đường sắt. Đêm ở phố huyện lại trở về với vẻ vắng lặng, tối tăm vốn có. Hai chị em Liên dọn hàng, dắt nhau đi ngủ; trong giấc mơ yên tĩnh, dư âm của chuyến tàu sáng rực dường như vẫn còn đọng lại đâu đây.",
          "devices": [
            {
              "phrase": "những đốm than đỏ bay tung",
              "type": "Hình ảnh dư âm",
              "note": "Ánh sáng vụt tắt nhanh chóng gợi cảm giác tiếc nuối nhưng vẫn giữ lại tia hy vọng âm ỉ."
            }
          ],
          "analysis": "Khép lại truyện là bóng tối, nhưng người đọc không cảm thấy tuyệt vọng đen tối. Bởi chừng nào hai chị em còn thức đợi tàu, chừng đó niềm tin về một ngày mai sáng sủa hơn vẫn còn tồn tại."
        },
        {
          "heading": "7. Giá trị nhân đạo thầm lặng của Thạch Lam",
          "kind": "narrative",
          "text": "Thạch Lam không đặt ra những xung đột nảy lửa hay cái kết dữ dội, nhưng Hai đứa trẻ vẫn lay động lòng người bằng tình thương kín đáo mà sâu sắc. Nhà văn xót thương những kiếp người nhỏ bé phải sống âm thầm trong bóng tối, đồng thời trân trọng khát vọng vươn tới ánh sáng dù là mong manh nhất của con người.",
          "devices": [
            {
              "phrase": "tình thương kín đáo mà sâu sắc",
              "type": "Đánh giá nghệ thuật",
              "note": "Đặc trưng nổi bật của phong cách văn xuôi Tự Lực Văn Đoàn ở nhánh trữ tình hiện thực Thạch Lam."
            }
          ],
          "analysis": "Tác phẩm giúp người đọc học cách lắng nghe những cảm xúc nhỏ bé, trân trọng vẻ đẹp của lòng trắc ẩn trong cuộc sống hàng ngày."
        }
      ],
      "readingQuestions": [
        "Tại sao có thể nói ánh sáng và bóng tối là cặp hình ảnh biểu tượng xuyên suốt truyện ngắn Hai đứa trẻ?",
        "Chuyến tàu đêm có ý nghĩa gì đối với đời sống tinh thần của chị em Liên?",
        "Điểm khác biệt trong cách xây dựng cốt truyện của Thạch Lam so với Nam Cao (Chí Phèo) là gì?"
      ],
      "writingPrompt": "Phân tích ý nghĩa biểu tượng của ánh sáng và bóng tối trong truyện ngắn Hai đứa trẻ của Thạch Lam.",
      "keyPoints": [
        "Bức tranh phố huyện lúc chiều tàn giàu chất thơ nhưng đượm nỗi buồn hiu hắt.",
        "Điểm nhìn trần thuật qua cô bé Liên nhạy cảm, tinh tế và giàu lòng trắc ẩn.",
        "Nghệ thuật tương phản giữa ánh sáng nhỏ bé (ngọn đèn dầu, bếp lửa) với bóng tối mênh mông.",
        "Những kiếp người lam lũ lặp lại vòng đời tù đọng (chị Tí, bác phở Siêu, bác Xẩm, cụ Thi).",
        "Nỗi nhớ Hà Nội xa xăm gợi khát vọng mơ hồ thoát khỏi thực tại quẩn quanh.",
        "Chuyến tàu đêm là biểu tượng của ánh sáng, niềm tin và ước vọng đổi thay cho hai chị em Liên."
      ]
    },
    {
      "id": "w-tat-den",
      "contentVersion": 2,
      "title": "Tắt đèn (Trích: Tức nước vỡ bờ)",
      "author": "Ngô Tất Tố",
      "year": 1939,
      "genre": "Tiểu thuyết hiện thực",
      "period": "Văn học 1930–1945",
      "difficulty": "Cơ bản",
      "readingTime": "14 phút",
      "progress": 25,
      "dueDate": "2027-01-09",
      "summary": "Đoạn trích tái hiện cảnh bọn tay sai cai lệ xông vào nhà bắt anh Dậu đang ốm liệt giường vì món sưu thuế vô lý, làm bùng lên sức phản kháng mạnh mẽ của chị Dậu.",
      "theme": "Vạch trần ách sưu thuế tàn bạo và ca ngợi sức sống, tình thương chồng con của người phụ nữ nông dân.",
      "context": "Đoạn trích Tức nước vỡ bờ nằm ở chương XVIII của tiểu thuyết Tắt đèn (1939). Trong những ngày sưu thuế ngột ngạt, gia đình chị Dậu rơi vào cảnh khánh kiệt: chị phải bán chó, bán khoai, thậm chí đứt ruột bán cả đứa con gái đầu lòng (cái Tý) để nộp sưu cho chồng. Thế nhưng bọn quan lại vẫn đòi thêm suất sưu của người em chồng đã mất từ năm ngoái.",
      "artisticFeatures": [
        "Xây dựng tình huống truyện giàu kịch tính, đẩy xung đột từ âm ỉ lên cao trào vỡ òa.",
        "Nghệ thuật khắc họa nhân vật sắc nét qua hành động, cử chỉ và lời thoại đối đáp.",
        "Sử dụng tinh tế sự biến đổi đại từ xưng hô của chị Dậu ('cháu – ông' → 'tôi – ông' → 'mày – bà').",
        "Ngôn ngữ dân dã, chân thực, giàu sức tố cáo hiện thực nông thôn trước Cách mạng tháng Tám."
      ],
      "excerpt": [
        {
          "heading": "1. Tình làng nghĩa xóm giữa cảnh khốn cùng",
          "kind": "narrative",
          "text": "Sáng hôm sau, anh Dậu bị đánh trói ngoài đình mới được khiêng về nhà, nằm rũ rượi như sắp chết. Trong nhà không còn lấy một hạt gạo. Đúng lúc ấy, bà lão hàng xóm nghèo mang sang cho gia đình chị Dậu một bát gạo để nấu cháo. Hơi cháo vừa bốc khói, chị Dậu ân cần múc ra bát, quạt cho nguội rồi bưng đến giường mời chồng ăn lấy lại sức. Khung cảnh ấm áp tình nghĩa ấy càng tương phản dữ dội với cơn bão tố sắp ập vào ngôi nhà tranh.",
          "devices": [
            {
              "phrase": "một bát gạo để nấu cháo",
              "type": "Chi tiết nhân đạo",
              "note": "Thể hiện tình làng nghĩa xóm cưu mang nhau trong cơn cùng quẫn."
            },
            {
              "phrase": "tương phản dữ dội",
              "type": "Bố cục kịch tính",
              "note": "Khung cảnh bình yên ngắn ngủi làm nền cho xung đột bùng nổ ngay sau đó."
            }
          ],
          "analysis": "Ngô Tất Tố đặt một nét sáng của tình thương ngay trước cảnh đàn áp tàn bạo để người đọc càng thấy rõ phẩm chất dịu dàng, hết lòng vì chồng con của chị Dậu."
        },
        {
          "heading": "2. Bọn tay sai xông vào nhà đòi sưu",
          "kind": "narrative",
          "text": "Anh Dậu còn chưa kịp húp thìa cháo nóng, tiếng trống, tiếng quát tháo đã ầm ĩ ngoài cổng. Tên cai lệ và người nhà lý trưởng sầm sập xông vào với roi song, tay thước và dây thừng. Hắn hạch sách, quát mắng ầm ĩ, đòi bắt trói anh Dậu đem ra đình vì chưa nộp xong suất sưu. Cả ngôi nhà nhỏ bỗng chốc ngập trong không khí hung hãn và ngột ngạt.",
          "devices": [
            {
              "phrase": "roi song, tay thước và dây thừng",
              "type": "Hình ảnh công cụ áp bức",
              "note": "Hiện thân cụ thể của bạo lực tay sai cường hào đè nặng lên lưng người nông dân."
            }
          ],
          "analysis": "Sự xuất hiện hung bạo của cai lệ phơi bày bản chất tàn nhẫn, vô nhân tính của bộ máy sưu thuế thực dân nửa phong kiến – coi mạng người rẻ hơn mấy đồng tiền thuế."
        },
        {
          "heading": "3. Lời van xin nhẫn nhịn ban đầu của chị Dậu",
          "kind": "quote",
          "text": "Chị Dậu xám mặt, vội vàng đặt con xuống đất, chạy đến đỡ lấy tay hắn: 'Cháu van ông, nhà cháu vừa mới tỉnh được một lúc, ông tha cho!'",
          "devices": [
            {
              "phrase": "Cháu van ông",
              "type": "Thay đổi cách xưng hô",
              "note": "Khởi đầu nhún nhường cam chịu, tạo đà tương phản mạnh khi chị Dậu chuyển sang 'mày – bà'."
            },
            {
              "phrase": "xám mặt",
              "type": "Miêu tả sắc thái",
              "note": "Bộc lộ nỗi lo sợ tột độ cho tính mạng của người chồng vừa thoát chết."
            }
          ],
          "analysis": "Ban đầu, chị Dậu chọn cách hạ mình thấp nhất ('cháu – ông'), chấp nhận nhẫn nhục và thiết tha van xin để bảo vệ chồng. Điều đó cho thấy người phụ nữ nông dân vốn hiền lành, chỉ mong sống yên ổn."
        },
        {
          "heading": "4. Cơn hung hãn đến cùng cực của tên cai lệ",
          "kind": "narrative",
          "text": "Lời van xin khẩn thiết chẳng những không mảy may lay động tên cai lệ, mà còn khiến hắn thêm hung hăng. Hắn trợn ngược hai mắt, quát lớn rằng tiền sưu là lệnh của nhà nước, 'tha làm sao được!'. Rồi hắn đẩy ngã chị Dậu, giật phắt sợi dây thừng, xồng xộc chạy thẳng vào chỗ anh Dậu đang nằm thoi thóp. Người nhà lý trưởng cũng a dua xông tới, chuẩn bị trói chặt người đàn ông kiệt sức.",
          "devices": [
            {
              "phrase": "lệnh của nhà nước",
              "type": "Chi tiết tố cáo",
              "note": "Bọn tay sai núp bóng pháp luật thực dân để thẳng tay chà đạp người cùng khổ."
            }
          ],
          "analysis": "Càng lạnh lùng tàn ác bao nhiêu, tên cai lệ càng đẩy lòng căm phẫn của chị Dậu dâng cao bấy nhiêu – giống như dòng nước lũ đang dồn ứ sau con đê mỏng."
        },
        {
          "heading": "5. Bước chuyển tâm lý – từ van xin sang lý lẽ đanh thép",
          "kind": "narrative",
          "text": "Bị xô ngã và chứng kiến chồng sắp bị đánh trói tới chết, nỗi sợ hãi trong chị Dậu bắt đầu nhường chỗ cho sự phẫn nộ. Chị nghiến hai hàm răng, đứng dậy đối diện với tên cai lệ và đổi cách xưng hô sang 'tôi – ông': chị khẳng định rõ chồng mình đang ốm, ông không được phép hành hạ! Đây là bước chuyển ngang hàng đầy bản lĩnh của người phụ nữ từ thế yếu sang thế chủ động bảo vệ công lý.",
          "devices": [
            {
              "phrase": "nghiến hai hàm răng",
              "type": "Chi tiết hành động",
              "note": "Dấu hiệu kìm nén đã chạm tới ngưỡng giới hạn, chuẩn bị cho sự bùng nổ."
            },
            {
              "phrase": "tôi – ông",
              "type": "Biến đổi đại từ",
              "note": "Chị Dậu không còn van xin hèn yếu nữa mà đòi lại quyền đối thoại bình đẳng trước kẻ ác."
            }
          ],
          "analysis": "Chuỗi thay đổi cách xưng hô (cháu – ông → tôi – ông → bà – mày) được Ngô Tất Tố sắp xếp như những nấc thang tâm lý cực kỳ hợp lý và giàu sức thuyết phục."
        },
        {
          "heading": "6. Đỉnh điểm xung đột – 'Tức nước vỡ bờ'",
          "kind": "quote",
          "text": "Mày trói ngay chồng bà đi, bà cho mày xem! Rồi chị túm lấy cổ hắn, ấn dúi ra cửa.",
          "devices": [
            {
              "phrase": "Mày trói ngay chồng bà đi, bà cho mày xem!",
              "type": "Đỉnh điểm xung đột",
              "note": "Minh chứng cho quy luật 'tức nước vỡ bờ': có áp bức, ắt có đấu tranh."
            },
            {
              "phrase": "túm lấy cổ hắn, ấn dúi ra cửa",
              "type": "Động từ mạnh liên tiếp",
              "note": "Nhấn mạnh sức mạnh bất ngờ và sự quyết liệt của người phụ nữ khi bảo vệ gia đình."
            }
          ],
          "analysis": "Chỉ trong tích tắc, sức mạnh tiềm tàng của người phụ nữ nông dân đã quật ngã cả tên cai lệ lẫn người nhà lý trưởng – những kẻ vốn quen thị uy trên đầu trên cổ người nghèo. Tiếng thách thức 'bà cho mày xem!' vang lên sảng khoái và đanh thép."
        },
        {
          "heading": "7. Ý nghĩa hiện thực và giá trị tư tưởng",
          "kind": "narrative",
          "text": "Dù cuộc phản kháng của chị Dậu mang tính tự phát và chỉ giải thoát cho chồng trong giây lát, đoạn trích Tức nước vỡ bờ vẫn mang giá trị tư tưởng lớn lao. Ngô Tất Tố đã chứng minh một chân lý bền vững của lịch sử: khi con người bị dồn vào đường cùng không còn gì để mất, chính tình yêu thương và lòng tự trọng sẽ biến sự nhẫn nhịn thành sức mạnh vùng lên mạnh mẽ.",
          "devices": [
            {
              "phrase": "chính tình yêu thương và lòng tự trọng",
              "type": "Giá trị nhân văn",
              "note": "Lý giải nguồn gốc chân chính của sức mạnh phản kháng nơi chị Dậu."
            }
          ],
          "analysis": "Nhan đề 'Tức nước vỡ bờ' vì thế vừa giàu hình ảnh dân gian vừa thể hiện quy luật tất yếu: ở đâu có áp bức bóc lột tàn bạo, ở đó sớm muộn ắt có đấu tranh."
        }
      ],
      "readingQuestions": [
        "Hãy chỉ ra ba nấc thang trong cách xưng hô của chị Dậu với tên cai lệ và phân tích sự biến đổi tâm lý tương ứng.",
        "Vì sao chị Dậu đang rất hiền lành, nhẫn nhịn lại có đủ sức mạnh quật ngã cả hai tên tay sai?",
        "Theo em, nhan đề 'Tức nước vỡ bờ' phù hợp với nội dung đoạn trích ở những khía cạnh nào?"
      ],
      "writingPrompt": "Phân tích diễn biến tâm lý và sự thay đổi cách xưng hô của nhân vật chị Dậu trong đoạn trích Tức nước vỡ bờ.",
      "keyPoints": [
        "Tình huống mở đầu đầy xót xa: anh Dậu ốm liệt giường nhưng vẫn bị bọn tay sai truy bắt vì món sưu thuế vô lý.",
        "Bát gạo của bà lão hàng xóm thể hiện tình làng nghĩa xóm ấm áp giữa nghịch cảnh.",
        "Bản chất hung hãn, vô nhân tính của tên cai lệ và người nhà lý trưởng.",
        "Sự biến đổi tâm lý và cách xưng hô mẫu mực: 'cháu – ông' (van xin) → 'tôi – ông' (lý lẽ) → 'mày – bà' (phản kháng).",
        "Hành động túm cổ, ấn dúi cai lệ khẳng định sức mạnh quật khởi của người phụ nữ nông dân.",
        "Ý nghĩa hiện thực và quy luật 'Tức nước vỡ bờ': có áp bức tàn bạo, ắt có đấu tranh."
      ]
    }
  ],
  "characters": [
    {
      "id": "c-cp-1",
      "workId": "w-chi-pheo",
      "name": "Chí Phèo",
      "role": "Nhân vật chính",
      "x": 280,
      "y": 155,
      "color": "#1B3B2B",
      "traits": "Từ nông dân lương thiện bị tha hóa thành kẻ lưu manh; khát khao hoàn lương mãnh liệt.",
      "relations": [
        {
          "to": "c-cp-2",
          "label": "Yêu thương / Thức tỉnh"
        },
        {
          "to": "c-cp-3",
          "label": "Bị đẩy vào tù / Báo thù"
        },
        {
          "to": "c-cp-4",
          "label": "Xa lánh / Cự tuyệt"
        }
      ]
    },
    {
      "id": "c-cp-2",
      "workId": "w-chi-pheo",
      "name": "Thị Nở",
      "role": "Chất xúc tác nhân đạo",
      "x": 115,
      "y": 75,
      "color": "#B8862D",
      "traits": "Xấu xí, dở hơi nhưng giàu tình người; mang đến bát cháo hành đánh thức phần người.",
      "relations": [
        {
          "to": "c-cp-5",
          "label": "Ngăn cản duyên số"
        }
      ]
    },
    {
      "id": "c-cp-3",
      "workId": "w-chi-pheo",
      "name": "Bá Kiến",
      "role": "Phản diện",
      "x": 455,
      "y": 80,
      "color": "#8E3A32",
      "traits": "Cường hào gian xảo, mềm nắn rắn buông, lợi dụng Chí Phèo để giữ thế lực làng Vũ Đại.",
      "relations": []
    },
    {
      "id": "c-cp-4",
      "workId": "w-chi-pheo",
      "name": "Làng Vũ Đại",
      "role": "Không gian xã hội",
      "x": 430,
      "y": 240,
      "color": "#55645A",
      "traits": "Thờ ơ, định kiến, khép chặt cánh cửa hoàn lương trước Chí Phèo.",
      "relations": []
    },
    {
      "id": "c-cp-5",
      "workId": "w-chi-pheo",
      "name": "Bà cô Thị Nở",
      "role": "Đại diện định kiến",
      "x": 115,
      "y": 240,
      "color": "#745D36",
      "traits": "Gắn chặt với thành kiến xã hội cũ, gián tiếp dập tắt hy vọng cuối cùng của Chí.",
      "relations": []
    },
    {
      "id": "c-tk-1",
      "workId": "w-truyen-kieu",
      "name": "Thúy Kiều",
      "role": "Nhân vật chính",
      "x": 280,
      "y": 155,
      "color": "#1B3B2B",
      "traits": "Tài sắc vẹn toàn, hiếu thảo, trọng tình nghĩa, giàu đức hi sinh.",
      "relations": [
        {
          "to": "c-tk-2",
          "label": "Trao duyên / Cậy nhờ"
        },
        {
          "to": "c-tk-3",
          "label": "Tình yêu dở dang"
        },
        {
          "to": "c-tk-4",
          "label": "Bán mình báo hiếu"
        }
      ]
    },
    {
      "id": "c-tk-2",
      "workId": "w-truyen-kieu",
      "name": "Thúy Vân",
      "role": "Em gái",
      "x": 115,
      "y": 95,
      "color": "#B8862D",
      "traits": "Đoan trang, phúc hậu, vâng lời chị nhận lời nối duyên.",
      "relations": []
    },
    {
      "id": "c-tk-3",
      "workId": "w-truyen-kieu",
      "name": "Kim Trọng",
      "role": "Người yêu",
      "x": 445,
      "y": 95,
      "color": "#2C5D72",
      "traits": "Chung tình, hào hoa; Kiều mang mặc cảm 'phụ chàng'.",
      "relations": []
    },
    {
      "id": "c-tk-4",
      "workId": "w-truyen-kieu",
      "name": "Gia đình họ Vương",
      "role": "Cội nguồn hiếu nghĩa",
      "x": 280,
      "y": 255,
      "color": "#55645A",
      "traits": "Lý do khiến Kiều quyết định hi sinh mối tình đầu.",
      "relations": []
    },
    {
      "id": "c-hdt-1",
      "workId": "w-hai-dua-tre",
      "name": "Liên",
      "role": "Nhân vật trung tâm",
      "x": 270,
      "y": 145,
      "color": "#1B3B2B",
      "traits": "Nhạy cảm, nhân hậu, biết thương những kiếp người nghèo xung quanh.",
      "relations": [
        {
          "to": "c-hdt-2",
          "label": "Chị em gắn bó"
        },
        {
          "to": "c-hdt-3",
          "label": "Chứng kiến & xót thương"
        },
        {
          "to": "c-hdt-4",
          "label": "Thức đợi hy vọng"
        }
      ]
    },
    {
      "id": "c-hdt-2",
      "workId": "w-hai-dua-tre",
      "name": "An",
      "role": "Em trai",
      "x": 120,
      "y": 95,
      "color": "#B8862D",
      "traits": "Ngây thơ, luôn háo hức chờ chuyến tàu đêm.",
      "relations": []
    },
    {
      "id": "c-hdt-3",
      "workId": "w-hai-dua-tre",
      "name": "Cư dân phố huyện",
      "role": "Cộng đồng",
      "x": 440,
      "y": 95,
      "color": "#55645A",
      "traits": "Chị Tí, bác phở Siêu, cụ Thi… mưu sinh lặng lẽ trong bóng tối.",
      "relations": []
    },
    {
      "id": "c-hdt-4",
      "workId": "w-hai-dua-tre",
      "name": "Chuyến tàu đêm",
      "role": "Biểu tượng ánh sáng",
      "x": 270,
      "y": 250,
      "color": "#2C5D72",
      "traits": "Đem theo âm thanh và ánh sáng của một thế giới khác tươi sáng hơn.",
      "relations": []
    },
    {
      "id": "c-td-1",
      "workId": "w-tat-den",
      "name": "Chị Dậu",
      "role": "Nhân vật chính",
      "x": 280,
      "y": 150,
      "color": "#1B3B2B",
      "traits": "Yêu thương chồng con hết mực; tiềm ẩn sức mạnh phản kháng mãnh liệt.",
      "relations": [
        {
          "to": "c-td-2",
          "label": "Hết lòng bảo vệ"
        },
        {
          "to": "c-td-3",
          "label": "Đối đầu trực diện"
        },
        {
          "to": "c-td-4",
          "label": "Tác động tình thế"
        }
      ]
    },
    {
      "id": "c-td-2",
      "workId": "w-tat-den",
      "name": "Anh Dậu",
      "role": "Chồng",
      "x": 120,
      "y": 110,
      "color": "#B8862D",
      "traits": "Ốm yếu vì bị đánh đập, là tâm điểm của sự áp bức sưu thuế.",
      "relations": []
    },
    {
      "id": "c-td-3",
      "workId": "w-tat-den",
      "name": "Cai lệ & Người nhà lý trưởng",
      "role": "Phản diện",
      "x": 450,
      "y": 110,
      "color": "#8E3A32",
      "traits": "Hung hãn, tàn nhẫn, đại diện cho bộ máy tay sai bóc lột.",
      "relations": []
    },
    {
      "id": "c-td-4",
      "workId": "w-tat-den",
      "name": "Bà lão hàng xóm",
      "role": "Tình làng nghĩa xóm",
      "x": 280,
      "y": 250,
      "color": "#55645A",
      "traits": "Tặng bát gạo nấu cháo, làm nổi bật tình người giữa cảnh cơ cực.",
      "relations": []
    }
  ],
  "outlines": [
    {
      "id": "ol-cp-01",
      "workId": "w-chi-pheo",
      "userId": "u-sv-01",
      "title": "Dàn ý: Ý nghĩa bát cháo hành trong Chí Phèo",
      "updatedAt": "2026-12-21T20:15:00+07:00",
      "items": [
        {
          "id": "oi-1",
          "section": "intro",
          "title": "Giới thiệu Nam Cao & truyện ngắn Chí Phèo",
          "note": "Khái quát phong cách hiện thực nhân đạo và nêu luận đề: chi tiết bát cháo hành."
        },
        {
          "id": "oi-2",
          "section": "body",
          "title": "Hoàn cảnh trước khi gặp Thị Nở",
          "note": "Chí Phèo bị tước đoạt nhân tính, sống bằng tiếng chửi cô độc."
        },
        {
          "id": "oi-3",
          "section": "body",
          "title": "Phân tích chi tiết bát cháo hành",
          "note": "Món quà tình thương đầu đời: vị ngọt của tình người, khiến Chí 'rơm rớm nước mắt'."
        },
        {
          "id": "oi-4",
          "section": "body",
          "title": "Nghệ thuật miêu tả tâm lý tinh tế",
          "note": "Âm thanh đời thường buổi sáng (chim hót, tiếng cười đi chợ) đối chiếu sự tỉnh thức."
        },
        {
          "id": "oi-5",
          "section": "conclusion",
          "title": "Khẳng định giá trị nhân đạo của Nam Cao",
          "note": "Niềm tin vào phần người lương thiện; liên hệ thông điệp lòng trắc ẩn hôm nay."
        }
      ]
    },
    {
      "id": "ol-tk-01",
      "workId": "w-truyen-kieu",
      "userId": "u-sv-01",
      "title": "Dàn ý: Bi kịch tình yêu trong Trao duyên",
      "updatedAt": "2026-12-20T14:30:00+07:00",
      "items": [
        {
          "id": "oi-21",
          "section": "intro",
          "title": "Vị trí đoạn trích Trao duyên",
          "note": "Sau biến cố gia đình họ Vương, Kiều phải bán mình chuộc cha."
        },
        {
          "id": "oi-22",
          "section": "body",
          "title": "Lời nhờ cậy giàu sức thuyết phục",
          "note": "Phân tích từ 'cậy', 'chịu', 'lạy', 'thưa'."
        },
        {
          "id": "oi-23",
          "section": "body",
          "title": "Nỗi giằng xé khi trao kỷ vật",
          "note": "'Duyên này thì giữ vật này của chung' – mâu thuẫn lý trí và tình cảm."
        },
        {
          "id": "oi-24",
          "section": "conclusion",
          "title": "Giá trị nhân đạo và nghệ thuật lục bát",
          "note": "Bút pháp miêu tả nội tâm bậc thầy của Nguyễn Du."
        }
      ]
    }
  ],
  "essays": [
    {
      "id": "es-01",
      "workId": "w-chi-pheo",
      "userId": "u-sv-01",
      "outlineId": "ol-cp-01",
      "title": "Phân tích ý nghĩa bát cháo hành trong Chí Phèo",
      "content": "Trong bức tranh văn học hiện thực 1930–1945, Nam Cao luôn dành mối quan tâm sâu sắc cho số phận người nông dân bị vùi dập cả về thể xác lẫn tinh thần. Trong truyện ngắn Chí Phèo, chi tiết bát cháo hành của Thị Nở là một điểm sáng nhân đạo đặc sắc, đánh dấu bước ngoặt hồi sinh nhân tính của nhân vật chính.\n\nTrước đó, Chí Phèo hiện lên như con quỷ dữ của làng Vũ Đại, chìm trong những cơn say triền miên và tiếng chửi chẳng ai đáp lời. Giữa lúc tưởng chừng không còn đường quay lại, sự xuất hiện mộc mạc của Thị Nở đã mang đến cho hắn lần đầu tiên trong đời được chăm sóc bởi một bàn tay người.\n\nBát cháo hành giản dị không chỉ giải cảm rượu mà còn sưởi ấm tâm hồn lạnh giá của kẻ bị xã hội khước từ. Giọt nước mắt rơm rớm và nỗi ước ao được làm hòa với mọi người là minh chứng thuyết phục cho niềm tin bền bỉ của Nam Cao: sâu thẳm bên trong vẻ ngoài tha hóa, con người vẫn giữ nguyên bản chất lương thiện.",
      "status": "submitted",
      "updatedAt": "2026-12-21T21:40:00+07:00",
      "checkedRubric": [
        "rb-1",
        "rb-2",
        "rb-3",
        "rb-4"
      ],
      "teacherFeedback": {
        "score": 8.5,
        "comment": "Lập luận mạch lạc, cảm nhận tinh tế về ý nghĩa nhân đạo của bát cháo hành. Em nên bổ sung thêm phân tích âm thanh buổi sáng để luận điểm sâu hơn.",
        "reviewer": "Thầy Hiếu",
        "reviewedAt": "2026-12-22T09:15:00+07:00"
      }
    }
  ],
  "rubrics": [
    {
      "id": "rb-1",
      "label": "Mở bài đúng trọng tâm & nêu rõ luận đề",
      "maxPoints": 1.5,
      "hint": "Giới thiệu ngắn gọn tác giả, tác phẩm và vấn đề nghị luận."
    },
    {
      "id": "rb-2",
      "label": "Hệ thống luận điểm & dẫn chứng văn bản chính xác",
      "maxPoints": 3.5,
      "hint": "Trích dẫn đúng từ ngữ, chi tiết tiêu biểu trong tác phẩm."
    },
    {
      "id": "rb-3",
      "label": "Phân tích nghệ thuật (tâm lý, ngôn từ, biểu tượng)",
      "maxPoints": 2.0,
      "hint": "Không chỉ kể lại cốt truyện mà cần chỉ ra hiệu quả nghệ thuật."
    },
    {
      "id": "rb-4",
      "label": "Bố cục mạch lạc, liên kết đoạn tự nhiên",
      "maxPoints": 1.5,
      "hint": "Dùng từ nối hợp lý giữa các luận điểm và phần kết."
    },
    {
      "id": "rb-5",
      "label": "Diễn đạt giàu cảm xúc, không lỗi chính tả",
      "maxPoints": 1.5,
      "hint": "Soát lại câu văn dài, dấu câu và tính thống nhất ngôi kể."
    }
  ],
  "quizzes": [
    {
      "id": "qz-chi-pheo",
      "workId": "w-chi-pheo",
      "title": "Kiểm tra nhanh: Chí Phèo (Nam Cao)",
      "durationMinutes": 5,
      "questions": [
        {
          "id": "q-cp-1",
          "question": "Mở đầu truyện ngắn Chí Phèo, Nam Cao khắc họa nhân vật bằng hành động nào?",
          "options": [
            "Vừa đi vừa hát",
            "Vừa đi vừa chửi",
            "Vừa đi vừa khóc",
            "Đứng im trước cổng Bá Kiến"
          ],
          "correctIndex": 1,
          "explanation": "Cụm từ 'Hắn vừa đi vừa chửi' mở đầu tác phẩm trực tiếp giới thiệu trạng thái cô độc, bị đẩy ra bên lề xã hội của Chí Phèo."
        },
        {
          "id": "q-cp-2",
          "question": "Chi tiết nào đánh thức trực tiếp phần người lương thiện trong Chí Phèo?",
          "options": [
            "Chuyến đi đòi nợ nhà đội Tảo",
            "Bát cháo hành của Thị Nở",
            "Tờ giấy phạt của lý trưởng",
            "Rượu tại quán bà Tư"
          ],
          "correctIndex": 1,
          "explanation": "Bát cháo hành mộc mạc chứa đựng tình thương chân thành lần đầu tiên Chí nhận được, khiến hắn 'rơm rớm nước mắt' và muốn làm hòa với mọi người."
        },
        {
          "id": "q-cp-3",
          "question": "Ai là người trực tiếp ngăn cản mối quan hệ giữa Thị Nở và Chí Phèo?",
          "options": [
            "Bá Kiến",
            "Lý Cường",
            "Bà cô Thị Nở",
            "Binh Chức"
          ],
          "correctIndex": 2,
          "explanation": "Bà cô Thị Nở đại diện cho định kiến xã hội làng Vũ Đại, kiên quyết cấm cháu lấy 'thằng không cha' chuyên rạch mặt ăn vạ."
        },
        {
          "id": "q-cp-4",
          "question": "Câu hỏi bi phẫn cuối đời của Chí Phèo 'Ai cho tao lương thiện?' mang ý nghĩa gì?",
          "options": [
            "Chí muốn rời làng đi làm ăn xa",
            "Thể hiện sự bế tắc của người nông dân bị tước quyền làm người",
            "Trách Thị Nở không quay lại",
            "Phàn nàn về giá rượu tăng"
          ],
          "correctIndex": 1,
          "explanation": "Đó là tiếng kêu cứu tuyệt vọng tố cáo xã hội thực dân nửa phong kiến đã đẩy con người vào bước đường cùng."
        }
      ]
    },
    {
      "id": "qz-truyen-kieu",
      "workId": "w-truyen-kieu",
      "title": "Kiểm tra nhanh: Đoạn trích Trao duyên",
      "durationMinutes": 5,
      "questions": [
        {
          "id": "q-tk-1",
          "question": "Trong câu 'Cậy em, em có chịu lời', vì sao Nguyễn Du dùng từ 'cậy' thay cho 'nhờ'?",
          "options": [
            "Vì vần luật bắt buộc",
            "Diễn tả sự gửi gắm tha thiết kèm tin tưởng tuyệt đối",
            "Vì Kiều là chị cả",
            "Gợi vẻ trang nghiêm nơi cửa Phật"
          ],
          "correctIndex": 1,
          "explanation": "'Cậy' hàm ý tin cậy và nài ép khẩn thiết, làm nổi bật tâm thế bế tắc và sự trân trọng mối duyên của Thúy Kiều."
        },
        {
          "id": "q-tk-2",
          "question": "Từ 'của chung' trong 'Duyên này thì giữ vật này của chung' cho thấy tâm lý gì của Thúy Kiều?",
          "options": [
            "Bình thản buông bỏ hoàn toàn",
            "Mâu thuẫn giằng xé: trao duyên nhưng lòng còn vấn vương",
            "Trách móc Kim Trọng phụ bạc",
            "Vui mừng khi em gái nhận lời"
          ],
          "correctIndex": 1,
          "explanation": "Kiều dùng lý trí để trao duyên cho em, nhưng trái tim vẫn giữ kỷ vật làm 'của chung' giữa ba người."
        },
        {
          "id": "q-tk-3",
          "question": "Ở cuối đoạn trích, câu 'Ôi Kim Lang! Hỡi Kim Lang!' đánh dấu sự chuyển đổi nào?",
          "options": [
            "Từ tự sự sang miêu tả thiên nhiên",
            "Từ đối thoại với Thúy Vân sang độc thoại đau đớn hướng về Kim Trọng",
            "Từ hồi tưởng sang dự đoán tương lai",
            "Từ giọng buồn sang giọng hóm hỉnh"
          ],
          "correctIndex": 1,
          "explanation": "Kiều quên mất sự có mặt của Thúy Vân, vỡ òa trong tiếng gọi thẳng tên người yêu với nỗi tự trách xót xa."
        }
      ]
    },
    {
      "id": "qz-tong-hop",
      "workId": "w-hai-dua-tre",
      "title": "Ôn tập: Hai đứa trẻ & Tắt đèn",
      "durationMinutes": 5,
      "questions": [
        {
          "id": "q-th-1",
          "question": "Hình ảnh chuyến tàu đêm trong 'Hai đứa trẻ' của Thạch Lam biểu trưng cho điều gì?",
          "options": [
            "Nỗi sợ hãi chiến tranh",
            "Ánh sáng và niềm hy vọng về một cuộc sống tươi sáng hơn",
            "Sự ồn ào vô nghĩa",
            "Bóng tối kéo dài vô tận"
          ],
          "correctIndex": 1,
          "explanation": "Chuyến tàu mang theo ánh sáng rực rỡ và âm thanh náo nhiệt từ Hà Nội, gợi khát vọng thoát khỏi cảnh tù đọng của chị em Liên."
        },
        {
          "id": "q-th-2",
          "question": "Trong 'Tức nước vỡ bờ', cách xưng hô của chị Dậu với cai lệ chuyển biến theo trình tự nào?",
          "options": [
            "Bà – mày -> Cháu – ông",
            "Cháu – ông -> Tôi – ông -> Bà – mày",
            "Em – anh -> Bà – mày",
            "Tôi – bác -> Cháu – ông"
          ],
          "correctIndex": 1,
          "explanation": "Sự thay đổi ngôi xưng phản ánh rõ quá trình tích tụ phẫn uất từ van xin nhẫn nhịn đến vùng lên phản kháng."
        },
        {
          "id": "q-th-3",
          "question": "Phong cách nghệ thuật nổi bật của Thạch Lam trong 'Hai đứa trẻ' là gì?",
          "options": [
            "Châm biếm sắc lạnh",
            "Truyện không có cốt truyện ly kỳ, giàu chất thơ và phân tích tâm lý tinh tế",
            "Trào phúng phóng đại",
            "Kịch tính hóa đấu tranh giai cấp gay gắt"
          ],
          "correctIndex": 1,
          "explanation": "Thạch Lam khai thác thế giới nội tâm mong manh và vẻ đẹp trữ tình đượm buồn của đời sống thường nhật."
        }
      ]
    }
  ],
  "quizResults": [
    {
      "id": "qr-01",
      "quizId": "qz-chi-pheo",
      "userId": "u-sv-01",
      "score": 10,
      "correctCount": 4,
      "total": 4,
      "durationSec": 72,
      "takenAt": "2026-12-20T19:30:00+07:00"
    },
    {
      "id": "qr-02",
      "quizId": "qz-truyen-kieu",
      "userId": "u-sv-01",
      "score": 6.7,
      "correctCount": 2,
      "total": 3,
      "durationSec": 85,
      "takenAt": "2026-12-21T16:12:00+07:00"
    }
  ],
  "readingProgress": [
    {
      "id": "rp-01",
      "userId": "u-sv-01",
      "workId": "w-chi-pheo",
      "progress": 85,
      "updatedAt": "2026-12-21T21:00:00+07:00"
    },
    {
      "id": "rp-02",
      "userId": "u-sv-01",
      "workId": "w-truyen-kieu",
      "progress": 60,
      "updatedAt": "2026-12-20T10:00:00+07:00"
    },
    {
      "id": "rp-03",
      "userId": "u-sv-01",
      "workId": "w-hai-dua-tre",
      "progress": 40,
      "updatedAt": "2026-12-18T10:00:00+07:00"
    },
    {
      "id": "rp-04",
      "userId": "u-sv-01",
      "workId": "w-tat-den",
      "progress": 25,
      "updatedAt": "2026-12-15T10:00:00+07:00"
    }
  ]
};