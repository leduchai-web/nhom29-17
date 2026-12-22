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
      "excerpt": [
        {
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
          ]
        },
        {
          "text": "Từ hôm gặp Thị Nở, Chí Phèo bỗng nghe thấy những âm thanh quen thuộc của đời sống thường ngày: tiếng chim hót ngoài kia vui vẻ quá, tiếng cười nói của những người đi chợ, tiếng anh thuyền chài gõ mái chèo đuổi cá. Những âm thanh ấy hôm nào chả có, nhưng hôm nay hắn mới nghe thấy.",
          "devices": [
            {
              "phrase": "tiếng chim hót ngoài kia vui vẻ quá",
              "type": "Miêu tả tâm lý",
              "note": "Sự thức tỉnh của phần người lương thiện qua thính giác sau giấc mơ say kéo dài."
            }
          ]
        },
        {
          "text": "Bát cháo hành của Thị Nở làm hắn vừa ăn vừa rơm rớm nước mắt. Lần đầu tiên hắn được một người đàn bà cho. Hắn thấy lòng thành trẻ con, ước ao được làm hòa với mọi người biết bao.",
          "devices": [
            {
              "phrase": "Bát cháo hành",
              "type": "Biểu tượng nghệ thuật",
              "note": "Hình ảnh giản dị kết tinh tình người chân thành, đánh thức bản tính lương thiện của Chí Phèo."
            }
          ]
        }
      ],
      "writingPrompt": "Phân tích ý nghĩa chi tiết bát cháo hành và quá trình thức tỉnh nhân tính của nhân vật Chí Phèo trong truyện ngắn cùng tên của Nam Cao.",
      "keyPoints": [
        "Tiếng chửi mở đầu và bi kịch bị cự tuyệt khỏi xã hội làng Vũ Đại.",
        "Tình thương mộc mạc của Thị Nở và bát cháo hành như chất xúc tác nhân đạo.",
        "Âm thanh đời sống buổi sáng phản chiếu sự trở về của ý thức và khát vọng hoàn lương."
      ]
    },
    {
      "id": "w-truyen-kieu",
      "title": "Truyện Kiều (Trích: Trao duyên)",
      "author": "Nguyễn Du",
      "year": 1820,
      "genre": "Truyện thơ Nôm (lục bát)",
      "period": "Văn học trung đại",
      "difficulty": "Trọng tâm",
      "readingTime": "15 phút",
      "progress": 60,
      "dueDate": "2027-01-02",
      "summary": "Đoạn trích tái hiện nỗi giằng xé tột cùng của Thúy Kiều trong đêm trước khi phải bán mình chuộc cha: nàng nhờ em gái là Thúy Vân thay mình trả nghĩa cho Kim Trọng, vừa lý trí, khéo léo, vừa đớn đau, tuyệt vọng.",
      "theme": "Vẻ đẹp nhân cách, đức hi sinh và bi kịch tình yêu tan vỡ của người phụ nữ tài hoa trong xã hội cũ.",
      "excerpt": [
        {
          "text": "Cậy em, em có chịu lời / Ngồi lên cho chị lạy rồi sẽ thưa. / Giữa đường đứt gánh tương tư / Keo loan chắp mối tơ thừa mặc em.",
          "devices": [
            {
              "phrase": "Cậy em, em có chịu lời",
              "type": "Dùng từ đắt giá",
              "note": "Từ 'cậy' vừa gửi gắm tin tưởng, vừa mang sắc thái nài ép; 'chịu' đặt Thúy Vân vào thế khó chối từ."
            }
          ]
        },
        {
          "text": "Chiếc vành với bức tờ mây / Duyên này thì giữ vật này của chung. / Dù em nên vợ nên chồng / Xót người mệnh bạc ắt lòng chẳng quên.",
          "devices": [
            {
              "phrase": "Duyên này thì giữ vật này của chung",
              "type": "Nghệ thuật đối lập",
              "note": "Sự giằng xé giữa lý trí trao duyên và tình cảm còn vấn vương không nỡ buông bỏ."
            }
          ]
        },
        {
          "text": "Ôi Kim Lang! Hỡi Kim Lang! / Thôi thôi thiếp đã phụ chàng từ đây!",
          "devices": [
            {
              "phrase": "Ôi Kim Lang! Hỡi Kim Lang!",
              "type": "Câu cảm thán",
              "note": "Tiếng gọi bật lên từ tận cùng đau đớn khi Kiều nhận thức rõ thực tại chia ly."
            }
          ]
        }
      ],
      "writingPrompt": "Cảm nhận bi kịch tình yêu và vẻ đẹp tâm hồn của Thúy Kiều qua 12 câu đầu và đoạn trao kỷ vật trong trích đoạn Trao duyên.",
      "keyPoints": [
        "Nghệ thuật sử dụng từ ngữ 'cậy', 'chịu', 'lạy', 'thưa' thể hiện tâm lý tinh tế.",
        "Mâu thuẫn giữa hành động trao kỷ vật và tâm thế níu giữ 'của chung'.",
        "Sự chuyển biến từ đối thoại với Thúy Vân sang độc thoại hướng về Kim Trọng."
      ]
    },
    {
      "id": "w-hai-dua-tre",
      "title": "Hai đứa trẻ",
      "author": "Thạch Lam",
      "year": 1938,
      "genre": "Truyện ngắn trữ tình",
      "period": "Văn học 1930–1945",
      "difficulty": "Trung bình",
      "readingTime": "14 phút",
      "progress": 40,
      "dueDate": "2027-01-05",
      "summary": "Qua điểm nhìn dịu dàng của cô bé Liên nơi phố huyện nghèo lúc chiều tàn, Thạch Lam gợi lên nỗi buồn man mác về những kiếp sống tù đọng nhưng vẫn âm thầm hướng về ánh sáng của chuyến tàu đêm đi qua phố huyện.",
      "theme": "Sự cảm thông sâu sắc với những kiếp người nhỏ bé và niềm khát khao ánh sáng đổi thay.",
      "excerpt": [
        {
          "text": "Tiếng trống thu không trên cái chòi của huyện nhỏ; từng tiếng một vang ra để gọi buổi chiều. Phương tây đỏ rực như lửa cháy và những đám mây ánh hồng như hòn than sắp tàn.",
          "devices": [
            {
              "phrase": "đỏ rực như lửa cháy",
              "type": "So sánh giàu hình ảnh",
              "note": "Gợi cảnh chiều tàn rực rỡ mà buồn bã, báo hiệu bóng tối dần bao trùm phố huyện."
            }
          ]
        },
        {
          "text": "Chị em Liên cố thức chờ chuyến tàu đêm đi qua. Một chấm lửa nhỏ và xanh biếc của đoàn tàu dần sáng rực lên, mang theo thế giới khác ồn ào và sáng sủa hơn trước khi chìm lại vào màn đêm tĩnh mịch.",
          "devices": [
            {
              "phrase": "một chấm lửa nhỏ và xanh biếc",
              "type": "Đối lập sáng – tối",
              "note": "Biểu tượng của hy vọng mong manh giữa bóng tối bao trùm đời sống phố huyện."
            }
          ]
        }
      ],
      "writingPrompt": "Phân tích ý nghĩa biểu tượng của ánh sáng và bóng tối trong truyện ngắn Hai đứa trẻ của Thạch Lam.",
      "keyPoints": [
        "Bức tranh phố huyện lúc chiều tàn và sự đối lập ánh sáng nhỏ bé với bóng tối mênh mông.",
        "Tâm trạng tinh tế, giàu lòng trắc ẩn của Liên trước các kiếp người nghèo.",
        "Ý nghĩa nhân văn của việc đợi chuyến tàu đêm."
      ]
    },
    {
      "id": "w-tat-den",
      "title": "Tắt đèn (Trích: Tức nước vỡ bờ)",
      "author": "Ngô Tất Tố",
      "year": 1939,
      "genre": "Tiểu thuyết hiện thực",
      "period": "Văn học 1930–1945",
      "difficulty": "Cơ bản",
      "readingTime": "12 phút",
      "progress": 25,
      "dueDate": "2027-01-09",
      "summary": "Đoạn trích tái hiện cảnh bọn tay sai cai lệ xông vào nhà bắt anh Dậu đang ốm liệt giường vì món sưu thuế vô lý, làm bùng lên sức phản kháng mạnh mẽ của chị Dậu.",
      "theme": "Vạch trần ách sưu thuế tàn bạo và ca ngợi sức sống, tình thương chồng con của người phụ nữ nông dân.",
      "excerpt": [
        {
          "text": "Chị Dậu xám mặt, vội vàng đặt con xuống đất, chạy đến đỡ lấy tay hắn: 'Cháu van ông, nhà cháu vừa mới tỉnh được một lúc, ông tha cho!'",
          "devices": [
            {
              "phrase": "Cháu van ông",
              "type": "Thay đổi cách xưng hô",
              "note": "Khởi đầu nhún nhường cam chịu, tạo đà tương phản mạnh khi chị Dậu chuyển sang 'mày – bà'."
            }
          ]
        },
        {
          "text": "Mày trói ngay chồng bà đi, bà cho mày xem! Rồi chị túm lấy cổ hắn, ấn dúi ra cửa.",
          "devices": [
            {
              "phrase": "Mày trói ngay chồng bà đi, bà cho mày xem!",
              "type": "Đỉnh điểm xung đột",
              "note": "Minh chứng cho quy luật 'tức nước vỡ bờ': có áp bức, ắt có đấu tranh."
            }
          ]
        }
      ],
      "writingPrompt": "Phân tích diễn biến tâm lý và sự thay đổi cách xưng hô của nhân vật chị Dậu trong đoạn trích Tức nước vỡ bờ.",
      "keyPoints": [
        "Tình thế ngặt nghèo và bản chất tàn nhẫn của cai lệ.",
        "Quá trình chuyển hóa từ nhẫn nhịn ('cháu – ông') sang phản kháng ('mày – bà').",
        "Ý nghĩa hiện thực của nhan đề 'Tức nước vỡ bờ'."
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
  ]
};
