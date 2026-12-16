/**
 * Tương tác cho màn hình Trang chủ VănFlow (index.html)
 */
(function () {
  const ROLE_DETAILS = {
    teacher: {
      kicker: "KHU VỰC GIÁO VIÊN",
      title: "Soạn học liệu & Quản lý lớp học",
      description:
        "Không gian dành cho giáo viên xây dựng bản đồ tác phẩm, khung dàn ý mẫu, giao bài nghị luận và chấm phản hồi trực tiếp.",
      points: [
        "Bản đồ tác phẩm: Trực quan hóa tình huống, nhân vật và chi tiết biểu tượng.",
        "Gợi ý dàn ý: Thiết kế khung luận điểm – luận cứ theo từng tác phẩm.",
        "Phân tích nhân vật & Gallery minh họa: Tổ chức tư liệu sinh động dùng trên lớp."
      ],
      primaryLabel: "Xem thử học liệu mẫu",
      primaryTarget: "#xem-truoc"
    },
    student: {
      kicker: "KHU VỰC HỌC SINH",
      title: "Học trực quan & Ôn tập chủ động",
      description:
        "Học sinh nắm nhanh mạch truyện qua sơ đồ tư duy, rèn cách viết đoạn văn có dẫn chứng và tự kiểm tra bằng quiz ngắn.",
      points: [
        "Bản đồ tư duy: Nhìn tổng quan nhân vật, xung đột và chủ đề chính.",
        "Dàn ý tương tác: Triển khai luận điểm theo cấu trúc Nêu ý / Dẫn chi tiết / Giải thích.",
        "Quiz ôn tập: Kiểm tra nhanh mức độ hiểu chi tiết nghệ thuật trong tác phẩm."
      ],
      primaryLabel: "Thử ngay với Chiếc lược ngà",
      primaryTarget: "#xem-truoc"
    }
  };

  const MINDMAP_NODES = {
    center: {
      kicker: "TÁC PHẨM TRỌNG TÂM",
      title: "Chiếc lược ngà — Nguyễn Quang Sáng",
      body: "Sáng tác năm 1966 tại chiến trường Nam Bộ, truyện ngắn khắc họa sâu sắc tình cha con thiêng liêng, bất diệt trong hoàn cảnh chiến tranh khốc liệt."
    },
    situation: {
      kicker: "NHÁNH 01 · TÌNH HUỐNG TRUYỆN",
      title: "Cuộc gặp lại rồi chia xa",
      body: "Ông Sáu về thăm nhà sau 8 năm xa cách, nhưng bé Thu không nhận cha vì vết sẹo trên má. Đến lúc em nhận ra và gọi tiếng 'Ba' cũng là giây phút ông phải lên đường."
    },
    characters: {
      kicker: "NHÁNH 02 · NHÂN VẬT",
      title: "Ông Sáu và bé Thu",
      body: "Ông Sáu giàu tình thương, nhẫn nại và khắc khoải nỗi nhớ con; bé Thu hồn nhiên, bướng bỉnh nhưng có tình yêu cha mãnh liệt, dứt khoát và sâu sắc."
    },
    symbol: {
      kicker: "NHÁNH 03 · CHI TIẾT BIỂU TƯỢNG",
      title: "Chiếc lược ông Sáu làm",
      body: "Chiếc lược ngà được ông Sáu tỉ mỉ cưa, mài và khắc dòng chữ 'Yêu nhớ tặng Thu con của ba' là kỷ vật kết tinh nỗi ân hận, tình yêu thương và lời hứa chưa kịp trao."
    },
    theme: {
      kicker: "NHÁNH 04 · CHỦ ĐỀ",
      title: "Tình cha con trong chiến tranh",
      body: "Chiến tranh có thể chia cắt hình hài và tạo nên mất mát, nhưng tình phụ tử sâu nặng vẫn vượt lên mọi gian khổ để tỏa sáng."
    }
  };

  const PRACTICE_DETAILS = {
    outline: {
      kicker: "01 · DÀN Ý TƯƠNG TÁC",
      title: "Đoạn văn 6–8 câu: Chiếc lược ngà làm nổi bật tình cha con",
      description:
        "Khung gợi ý giúp học sinh triển khai đoạn văn nghị luận văn học mạch lạc theo 3 bước:",
      steps: [
        "Nêu ý: Giới thiệu kỷ vật chiếc lược ngà như biểu tượng kết tinh tình phụ tử thiêng liêng của ông Sáu.",
        "Dẫn chi tiết: Ông Sáu vui mừng khi nhặt được khúc ngà voi, tỉ mỉ cưa từng chiếc răng lược và khắc dòng chữ gửi con.",
        "Giải thích: Chiếc lược xoa dịu nỗi day dứt vì đã lỡ tay đánh con, đồng thời nối dài tình cha con bất tử ngay cả khi ông hy sinh."
      ]
    },
    quiz: {
      kicker: "02 · QUIZ ÔN TẬP MẪU",
      title: "Vì sao bé Thu không nhận ông Sáu là cha khi ông mới về thăm nhà?",
      options: [
        {
          label: "A. Vì bé Thu giận ông Sáu không gửi quà về nhà.",
          correct: false
        },
        {
          label: "B. Vì vết thẹo dài trên má khiến ông Sáu không giống người cha trong tấm ảnh chụp chung với má.",
          correct: true
        },
        {
          label: "C. Vì bà ngoại dặn bé Thu không được nói chuyện với người lạ.",
          correct: false
        }
      ],
      explanation:
        "Chính xác! Trong tâm trí cô bé 8 tuổi, ba là người trong bức ảnh chụp chung với má — không có vết thẹo dài đỏ ửng trên má. Khi nghe bà ngoại giải thích nguồn gốc vết sẹo do giặc bắn, bé Thu mới vỡ òa nhận cha."
    }
  };

  const MATERIAL_DETAILS = {
    "chiec-luoc-nga": {
      kicker: "ĐỌC HIỂU · TRUYỆN NGẮN",
      title: "Chiếc lược ngà — Nguyễn Quang Sáng",
      description:
        "Câu hỏi trọng tâm: Vì sao bé Thu thay đổi cách đối xử với ông Sáu trước lúc chia tay?",
      points: [
        "Đêm trước khi ông Sáu đi, bà ngoại giải thích vết thẹo trên mặt ba là dấu tích chiến tranh.",
        "Bé Thu nhận ra tình yêu với ba trỗi dậy mạnh mẽ, chuyển từ bướng bỉnh sang níu giữ, ôm chặt cổ ba.",
        "Chi tiết tiếng gọi 'Ba... a... a... ba!' thể hiện cao trào cảm xúc và giá trị nhân văn của tác phẩm."
      ]
    },
    "dong-chi": {
      kicker: "CẢM THỤ THƠ · KHÁNG CHIẾN",
      title: "Đồng chí — Chính Hữu",
      description:
        "Câu hỏi trọng tâm: Hình ảnh “Đầu súng trăng treo” gợi cho em liên tưởng gì?",
      points: [
        "Kết hợp hài hòa giữa hiện thực khắc nghiệt (súng – nhiệm vụ chiến đấu) và vẻ đẹp lãng mạn (trăng – hòa bình, tâm hồn thi sĩ).",
        "Gợi sự gần gũi kỳ lạ giữa người lính với thiên nhiên trong đêm phục kích chờ giặc.",
        "Trở thành biểu tượng bất hủ cho tinh thần lạc quan và tình đồng chí cao đẹp."
      ]
    },
    "viet-doan": {
      kicker: "LUYỆN VIẾT · KĨ NĂNG LÀM VĂN",
      title: "Viết đoạn nghị luận từ một chi tiết nghệ thuật",
      description:
        "Đề bài gợi ý: Chọn một chi tiết trong tác phẩm và giải thích vì sao chi tiết ấy đáng nhớ.",
      points: [
        "Bước 1 — Xác định chi tiết đắt giá (ví dụ: cái bóng trên tường, chiếc lược ngà, nồi cháo cám).",
        "Bước 2 — Đặt chi tiết vào ngữ cảnh xuất hiện và tâm trạng nhân vật.",
        "Bước 3 — Khái quát ý nghĩa nghệ thuật và thông điệp tư tưởng của tác giả."
      ]
    }
  };

  const modalBackdrop = document.getElementById("vfModalBackdrop");
  const modalKicker = document.getElementById("vfModalKicker");
  const modalTitle = document.getElementById("vfModalTitle");
  const modalBody = document.getElementById("vfModalBody");
  const modalActions = document.getElementById("vfModalActions");
  const modalCloseBtn = document.getElementById("vfModalClose");

  function escapeText(value) {
    if (typeof escapeHTML === "function") return escapeHTML(value);
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function closeModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove("is-open");
    modalBackdrop.setAttribute("aria-hidden", "true");
  }

  function openModal({ kicker, title, bodyHTML, actionsHTML }) {
    if (!modalBackdrop) return;
    modalKicker.textContent = kicker || "";
    modalTitle.textContent = title || "";
    modalBody.innerHTML = bodyHTML || "";
    modalActions.innerHTML =
      actionsHTML ||
      '<button type="button" class="vf-btn vf-btn-outline" data-close-modal>Đóng</button>';
    modalBackdrop.classList.add("is-open");
    modalBackdrop.setAttribute("aria-hidden", "false");
  }

  function openRoleModal(roleKey) {
    const role = ROLE_DETAILS[roleKey];
    if (!role) return;
    const listItems = role.points
      .map((item) => `<li>${escapeText(item)}</li>`)
      .join("");
    openModal({
      kicker: role.kicker,
      title: role.title,
      bodyHTML: `<p>${escapeText(role.description)}</p><ul class="vf-modal-list">${listItems}</ul>`,
      actionsHTML: `
        <a href="pages/admin-dashboard.html" class="vf-btn vf-btn-outline">Khu vực Quản trị (Admin)</a>
        <a href="${role.primaryTarget}" class="vf-btn vf-btn-primary" data-close-modal>
          <span>${escapeText(role.primaryLabel)}</span>
          <span class="vf-btn-arrow" aria-hidden="true">→</span>
        </a>
      `
    });
  }

  function openMindmapModal(nodeKey, buttonEl) {
    document
      .querySelectorAll(".vf-mindmap-node")
      .forEach((node) => node.classList.remove("is-selected"));
    if (buttonEl && buttonEl.classList.contains("vf-mindmap-node")) {
      buttonEl.classList.add("is-selected");
    }
    const info = MINDMAP_NODES[nodeKey];
    if (!info) return;
    openModal({
      kicker: info.kicker,
      title: info.title,
      bodyHTML: `<p>${escapeText(info.body)}</p>`,
      actionsHTML:
        '<button type="button" class="vf-btn vf-btn-primary" data-close-modal>Đã hiểu</button>'
    });
  }

  function openPracticeModal(type) {
    if (type === "outline") {
      const data = PRACTICE_DETAILS.outline;
      const stepsHTML = data.steps
        .map((step) => `<li>${escapeText(step)}</li>`)
        .join("");
      openModal({
        kicker: data.kicker,
        title: data.title,
        bodyHTML: `<p>${escapeText(data.description)}</p><ul class="vf-modal-list">${stepsHTML}</ul>`,
        actionsHTML:
          '<button type="button" class="vf-btn vf-btn-primary" data-close-modal>Đóng gợi ý</button>'
      });
      return;
    }

    if (type === "quiz") {
      const data = PRACTICE_DETAILS.quiz;
      const optionsHTML = data.options
        .map(
          (opt, idx) =>
            `<button type="button" class="vf-quiz-option" data-quiz-idx="${idx}">${escapeText(opt.label)}</button>`
        )
        .join("");
      openModal({
        kicker: data.kicker,
        title: data.title,
        bodyHTML: `
          <div class="vf-quiz-options">${optionsHTML}</div>
          <div class="vf-quiz-feedback" id="vfQuizFeedback"></div>
        `,
        actionsHTML:
          '<button type="button" class="vf-btn vf-btn-outline" data-close-modal>Đóng</button>'
      });

      modalBody.querySelectorAll(".vf-quiz-option").forEach((btn) => {
        btn.addEventListener("click", function () {
          const idx = Number(this.getAttribute("data-quiz-idx"));
          const selected = data.options[idx];
          const feedbackEl = document.getElementById("vfQuizFeedback");
          modalBody.querySelectorAll(".vf-quiz-option").forEach((item, i) => {
            item.classList.remove("is-correct", "is-wrong");
            if (data.options[i].correct) {
              item.classList.add("is-correct");
            }
          });
          if (!selected.correct) {
            this.classList.add("is-wrong");
            feedbackEl.textContent =
              "Chưa chính xác. Gợi ý: Hãy chú ý chi tiết ngoại hình ông Sáu sau chiến tranh.";
          } else {
            feedbackEl.textContent = data.explanation;
          }
          feedbackEl.classList.add("is-visible");
        });
      });
    }
  }

  function openMaterialModal(materialKey) {
    const item = MATERIAL_DETAILS[materialKey];
    if (!item) return;
    const pointsHTML = item.points
      .map((p) => `<li>${escapeText(p)}</li>`)
      .join("");
    openModal({
      kicker: item.kicker,
      title: item.title,
      bodyHTML: `<p>${escapeText(item.description)}</p><ul class="vf-modal-list">${pointsHTML}</ul>`,
      actionsHTML:
        '<button type="button" class="vf-btn vf-btn-primary" data-close-modal>Đóng xem trước</button>'
    });
  }

  function initHomePage() {
    const menuToggle = document.getElementById("vfMenuToggle");
    const navMenu = document.getElementById("vfNav");

    if (menuToggle && navMenu) {
      menuToggle.addEventListener("click", function () {
        const isOpen = navMenu.classList.toggle("is-open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
      });
    }

    document.querySelectorAll("[data-role-trigger]").forEach((el) => {
      el.addEventListener("click", function (e) {
        e.preventDefault();
        openRoleModal(this.getAttribute("data-role-trigger"));
      });
    });

    document.querySelectorAll("[data-mindmap-node]").forEach((el) => {
      el.addEventListener("click", function () {
        openMindmapModal(this.getAttribute("data-mindmap-node"), this);
      });
    });

    document.querySelectorAll("[data-practice]").forEach((el) => {
      el.addEventListener("click", function () {
        openPracticeModal(this.getAttribute("data-practice"));
      });
    });

    document.querySelectorAll("[data-material]").forEach((el) => {
      el.addEventListener("click", function () {
        openMaterialModal(this.getAttribute("data-material"));
      });
    });

    document.querySelectorAll('.vf-nav-link, .vf-footer-links a, [data-scroll-target]').forEach((link) => {
      link.addEventListener("click", function () {
        if (navMenu && navMenu.classList.contains("is-open")) {
          navMenu.classList.remove("is-open");
          if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
        }
      });
    });

    if (modalCloseBtn) {
      modalCloseBtn.addEventListener("click", closeModal);
    }

    if (modalBackdrop) {
      modalBackdrop.addEventListener("click", function (e) {
        if (e.target === modalBackdrop || e.target.closest("[data-close-modal]")) {
          closeModal();
        }
      });
    }

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeModal();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initHomePage);
  } else {
    initHomePage();
  }
})();
