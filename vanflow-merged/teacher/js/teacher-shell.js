/**
 * VănFlow · Khu vực Giáo viên (SV2)
 * Tiện ích dùng chung cho 5 màn: Dashboard / Quản lý tác phẩm /
 * Quản lý dàn ý / Giao bài viết / Chấm bài viết.
 *
 * TỰ CHỦ: file này không yêu cầu hàm mới nào từ js/api.js.
 * Danh tính giáo viên lấy từ session, nếu chưa có session thì tự suy ra
 * người dùng đầu tiên có role === "teacher" — nhờ đó mở teacher-*.html
 * trực tiếp bằng file:// vẫn chạy, không cần trang đăng nhập của SV khác.
 */
window.VT = (function () {
  function escapeHTML(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /** type: "ok" | "error" | "reject" — reject dùng cho quy tắc bị từ chối. */
  function toast(message, type) {
    let el = document.querySelector(".vf-t-toast");
    if (!el) {
      el = document.createElement("div");
      el.className = "vf-t-toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.toggle("vf-t-toast--error", type === "error");
    el.classList.toggle("vf-t-toast--reject", type === "reject");
    el.classList.add("is-show");
    clearTimeout(el.__timer);
    el.__timer = setTimeout(() => el.classList.remove("is-show"), 3000);
  }

  function fmtDate(iso) {
    if (!iso) return "—";
    const parts = String(iso).split("-");
    if (parts.length !== 3) return iso;
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
  }

  function daysLeft(iso) {
    if (!iso) return null;
    const due = new Date(`${iso}T23:59:59`);
    if (Number.isNaN(due.getTime())) return null;
    return Math.ceil((due - new Date()) / 86400000);
  }

  function initials(name) {
    const words = String(name || "").trim().split(/\s+/);
    if (!words.length || !words[0]) return "GV";
    const last = words[words.length - 1];
    const middle = words.length > 1 ? words[words.length - 2] : "";
    return (middle.charAt(0) + last.charAt(0)).toUpperCase();
  }

  function countWords(text) {
    const t = String(text || "").trim();
    return t ? t.split(/\s+/).length : 0;
  }

  /* ---------- Danh tính & phạm vi dữ liệu ---------- */

  function teachers() {
    return VanFlowAPI.getAll("users").filter((u) => u.role === "teacher");
  }

  function getTeacher() {
    const session = VanFlowAPI.getSession();
    if (session && session.role === "teacher") return session;
    return teachers()[0] || null;
  }

  /**
   * Kiểm tra phân quyền phiên đăng nhập.
   * - Nếu chưa có phiên (chạy độc lập qua file://): tự dùng GV demo đầu tiên.
   * - Nếu có phiên nhưng sai vai trò (student/admin): trả về false để hiện cảnh báo 403.
   */
  function guardTeacherRole() {
    const session = VanFlowAPI.getSession();
    if (!session || session.role === "teacher") return true;
    const main = document.querySelector("main");
    if (!main) return false;
    const rootPrefix = /\/pages\//.test(location.pathname) ? "../../" : "../";
    const homeHref = session.role === "admin"
      ? rootPrefix + "admin-dashboard.html"
      : rootPrefix + "student/pages/student-dashboard.html";
    main.innerHTML =
      '<div class="vf-container"><section class="vf-t-panel" style="max-width:620px;margin:2rem auto">' +
      '<div class="vf-t-state vf-t-state--error">' +
      '<div class="vf-t-state-icon" aria-hidden="true">403</div>' +
      '<h1 class="vf-t-state-title">Không có quyền truy cập khu vực Giáo viên</h1>' +
      `<p class="vf-t-state-text">Tài khoản đang đăng nhập là <b>${escapeHTML(session.name)}</b> (vai trò: ${escapeHTML(session.role)}). Chỉ tài khoản giáo viên mới xem và chỉnh sửa được màn hình này.</p>` +
      '<div style="display:flex;gap:0.5rem;justify-content:center;flex-wrap:wrap;margin-top:1.1rem">' +
      `<a class="vf-t-btn vf-t-btn--primary" href="${homeHref}">Về trang vai trò của tôi</a>` +
      '<button type="button" class="vf-t-btn" id="vtSwitchTeacherBtn">Chuyển sang tài khoản GV demo</button>' +
      "</div></div></section></div>";
    const btn = main.querySelector("#vtSwitchTeacherBtn");
    if (btn) {
      btn.addEventListener("click", () => {
        const first = teachers()[0];
        if (first) VanFlowAPI.setSession(first.id);
        else VanFlowAPI.clearSession();
        location.reload();
      });
    }
    return false;
  }

  /* ---------- Modal & hộp thoại xác nhận accessible ---------- */

  let __modalEl = null;
  let __modalPrevFocus = null;
  let __modalOnClose = null;

  function closeModal() {
    if (!__modalEl) return;
    document.removeEventListener("keydown", __onModalKey);
    const prev = __modalPrevFocus;
    const cb = __modalOnClose;
    __modalEl.remove();
    __modalEl = null;
    __modalPrevFocus = null;
    __modalOnClose = null;
    document.body.style.overflow = "";
    if (typeof cb === "function") cb();
    if (prev && typeof prev.focus === "function") prev.focus();
  }

  function __onModalKey(e) {
    if (e.key === "Escape") closeModal();
  }

  function openModal(opts) {
    closeModal();
    __modalPrevFocus = document.activeElement;
    __modalOnClose = opts.onClose || null;
    const sizeCls = opts.size === "sm" ? " vf-t-modal--sm" : opts.size === "lg" ? " vf-t-modal--lg" : "";
    const backdrop = document.createElement("div");
    backdrop.className = "vf-t-modal-backdrop";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.setAttribute("aria-labelledby", "vtModalTitle");
    backdrop.innerHTML =
      `<div class="vf-t-modal${sizeCls}">` +
      '<div class="vf-t-modal-head">' +
      `<div><h2 class="vf-t-modal-title" id="vtModalTitle">${escapeHTML(opts.title || "")}</h2>` +
      (opts.subtitle ? `<p class="vf-t-modal-sub">${escapeHTML(opts.subtitle)}</p>` : "") +
      "</div>" +
      '<button type="button" class="vf-t-modal-close" id="vtModalClose" aria-label="Đóng hộp thoại">×</button>' +
      "</div>" +
      (opts.tabsHTML ? `<div class="vf-t-tabs" role="tablist">${opts.tabsHTML}</div>` : "") +
      `<div class="vf-t-modal-body" id="vtModalBody">${opts.bodyHTML || ""}</div>` +
      (opts.footHTML ? `<div class="vf-t-modal-foot" id="vtModalFoot">${opts.footHTML}</div>` : "") +
      "</div>";
    document.body.appendChild(backdrop);
    __modalEl = backdrop;
    document.body.style.overflow = "hidden";
    backdrop.querySelector("#vtModalClose").addEventListener("click", closeModal);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal();
    });
    document.addEventListener("keydown", __onModalKey);
    const firstBtn = backdrop.querySelector("#vtModalClose");
    if (firstBtn) firstBtn.focus();
    return backdrop;
  }

  function confirmDialog(opts) {
    const dlg = openModal({
      size: "sm",
      title: opts.title || "Xác nhận thao tác",
      subtitle: opts.subtitle || "",
      bodyHTML: `<p style="font-size:0.9rem;color:var(--vf-forest-ink);line-height:1.6">${escapeHTML(opts.message || "")}</p>`,
      footHTML:
        `<button type="button" class="vf-t-btn" id="vtConfirmCancel">${escapeHTML(opts.cancelLabel || "Hủy")}</button>` +
        `<button type="button" class="vf-t-btn ${opts.danger ? "vf-t-btn--danger" : "vf-t-btn--primary"}" id="vtConfirmOk">${escapeHTML(opts.confirmLabel || "Xác nhận")}</button>`
    });
    dlg.querySelector("#vtConfirmCancel").addEventListener("click", closeModal);
    const okBtn = dlg.querySelector("#vtConfirmOk");
    okBtn.addEventListener("click", () => {
      closeModal();
      if (typeof opts.onConfirm === "function") opts.onConfirm();
    });
    okBtn.focus();
  }

  /** Học sinh thuộc lớp mà giáo viên đang phụ trách. */
  function studentsOf(teacher) {
    if (!teacher) return [];
    return VanFlowAPI.getAll("users").filter(
      (u) => u.role === "student" && u.className === teacher.className
    );
  }

  function hashParams() {
    return new URLSearchParams(location.hash.replace(/^#/, ""));
  }

  /* ---------- Nhãn trạng thái (đề bài yêu cầu đủ 9 trạng thái UI) ---------- */

  const STATUS_LABEL = {
    published: ["Đã xuất bản", "green"],
    draft: ["Bản nháp", "muted"],
    archived: ["Đã lưu trữ", "muted"],
    active: ["Đang hoạt động", "green"],
    inactive: ["Đã tạm ngưng", "muted"],
    open: ["Đang mở", "green"],
    closed: ["Đã đóng", "muted"],
    pending: ["Đang chờ chấm", "gold"],
    graded: ["Đã hoàn thành", "green"],
    rejected: ["Bị từ chối", "danger"],
    cancelled: ["Đã hủy", "danger"]
  };

  function statusTag(status) {
    const hit = STATUS_LABEL[status] || [status || "—", "muted"];
    return `<span class="vf-t-tag vf-t-tag--${hit[1]}">${escapeHTML(hit[0])}</span>`;
  }

  function dueTag(dueDate, status) {
    if (status === "closed") return '<span class="vf-t-tag vf-t-tag--muted">Đã khóa</span>';
    const left = daysLeft(dueDate);
    if (left === null) return '<span class="vf-t-tag vf-t-tag--muted">Chưa hẹn</span>';
    if (left < 0) return '<span class="vf-t-tag vf-t-tag--danger">Quá hạn</span>';
    if (left <= 5) return `<span class="vf-t-tag vf-t-tag--gold">Còn ${left} ngày</span>`;
    return `<span class="vf-t-tag vf-t-tag--green">Còn ${left} ngày</span>`;
  }

  /* ---------- 4 trạng thái bắt buộc ---------- */

  function renderLoading(container, rows, variant) {
    const n = rows || 3;
    const cls = variant === "card" ? "vf-t-skeleton-card" : "vf-t-skeleton-row";
    let html = "";
    for (let i = 0; i < n; i += 1) html += `<div class="vf-t-skeleton ${cls}"></div>`;
    container.innerHTML = html;
  }

  function renderEmpty(container, title, text, actionHTML) {
    container.innerHTML =
      '<div class="vf-t-state">' +
      '<div class="vf-t-state-icon" aria-hidden="true">∅</div>' +
      `<p class="vf-t-state-title">${escapeHTML(title)}</p>` +
      `<p class="vf-t-state-text">${escapeHTML(text)}</p>` +
      (actionHTML ? `<div style="margin-top:0.9rem">${actionHTML}</div>` : "") +
      "</div>";
  }

  function renderError(container, message, onRetry, retryLabel) {
    container.innerHTML =
      '<div class="vf-t-state vf-t-state--error">' +
      '<div class="vf-t-state-icon" aria-hidden="true">!</div>' +
      '<p class="vf-t-state-title">Không thực hiện được</p>' +
      `<p class="vf-t-state-text">${escapeHTML(message)}</p>` +
      (typeof onRetry === "function"
        ? `<div style="margin-top:0.9rem"><button type="button" class="vf-t-btn vf-t-btn--sm" id="vtRetryBtn">${escapeHTML(retryLabel || "Thử lại")}</button></div>`
        : "") +
      "</div>";
    const btn = container.querySelector("#vtRetryBtn");
    if (btn && typeof onRetry === "function") btn.addEventListener("click", onRetry);
  }

  /** Mock API là LocalStorage nên thêm độ trễ nhân tạo để thấy trạng thái "đang tải". */
  function withLoading(container, rows, work, variant) {
    renderLoading(container, rows, variant);
    setTimeout(() => {
      try {
        work();
      } catch (err) {
        console.error(err);
        renderError(container, err.message || "Dữ liệu không hợp lệ.", () =>
          withLoading(container, rows, work, variant)
        );
      }
    }, 300);
  }

  /* ---------- Shell điều hướng ---------- */

  const TEACHER_LINKS = [
    { href: "teacher-dashboard.html", label: "Dashboard" },
    { href: "teacher-work-manage.html", label: "Tác phẩm" },
    { href: "teacher-outline-build.html", label: "Dàn ý" },
    { href: "teacher-assignment.html", label: "Giao bài" },
    { href: "teacher-grading.html", label: "Chấm bài" }
  ];

  function renderNav() {
    const host = document.querySelector(".vf-teacher-nav-inner");
    if (!host) return;
    const here = location.pathname.split("/").pop() || "teacher-dashboard.html";
    const teacher = getTeacher();
    const opts = teachers()
      .map((t) => `<option value="${t.id}"${teacher && t.id === teacher.id ? " selected" : ""}>${escapeHTML(t.name)} · ${escapeHTML(t.className)}</option>`)
      .join("");

    host.innerHTML =
      '<a class="vf-teacher-brand" href="teacher-dashboard.html">' +
      '<span class="vf-teacher-brand-mark" aria-hidden="true">GV</span>' +
      '<span class="vf-teacher-brand-text"><span class="vf-teacher-brand-name">VănFlow</span>' +
      '<span class="vf-teacher-brand-tag">Khu vực Giáo viên</span></span></a>' +
      '<nav class="vf-teacher-links" id="vfTeacherLinks" aria-label="Điều hướng giáo viên">' +
      TEACHER_LINKS.map(
        (l) =>
          `<a class="vf-teacher-link${l.href === here ? " is-active" : ""}" href="${l.href}"${
            l.href === here ? ' aria-current="page"' : ""
          }>${l.label}</a>`
      ).join("") +
      "</nav>" +
      '<div class="vf-teacher-nav-actions">' +
      '<label class="vf-t-chip" style="gap:0.4rem"><span class="vf-t-visually-hidden">Chuyển giáo viên</span>' +
      `<span class="vf-t-user-switch-label" style="opacity:0.75">GV</span>` +
      `<select class="vf-t-role-switch" id="vfTeacherSwitch" title="Xem thử dữ liệu theo giáo viên khác">${opts}</select></span>` +
      '<span class="vf-t-chip vf-t-chip--name"><span class="vf-t-chip-avatar">' + initials(teacher && teacher.name) + "</span>" +
      '<span class="vf-t-chip-text">' + escapeHTML(teacher ? teacher.name : "Giáo viên") + "</span></span>" +
      '<button type="button" class="vf-nav-toggle" aria-expanded="false" aria-controls="vfTeacherLinks" aria-label="Mở menu">☰</button>' +
      "</div>";

    const toggle = host.querySelector(".vf-nav-toggle");
    const links = host.querySelector("#vfTeacherLinks");
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    links.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        links.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      })
    );

    host.querySelector("#vfTeacherSwitch").addEventListener("change", (e) => {
      VanFlowAPI.setSession(Number(e.target.value));
      location.reload();
    });
  }

  /** Footer chung: link về khu học sinh + nút khôi phục dữ liệu mẫu. */
  function renderFooter(extraHTML) {
    const foot = document.querySelector(".vf-t-foot-inner");
    if (!foot) return;
    foot.innerHTML =
      "<span>VănFlow · Nhóm 29 + 17 · CSE122 – Phát triển ứng dụng web cơ bản</span>" +
      "<span>" +
      (extraHTML || "") +
      ' <a href="#" id="vfResetDemo">Khôi phục dữ liệu mẫu</a>' +
      " </span>";
    foot.querySelector("#vfResetDemo").addEventListener("click", (e) => {
      e.preventDefault();
      resetDemo();
    });
  }

  function resetDemo() {
    VanFlowAPI.resetDB();
    toast("Đã khôi phục dữ liệu mẫu ban đầu. Đang tải lại trang…");
    setTimeout(() => location.reload(), 700);
  }

  return {
    escapeHTML,
    toast,
    fmtDate,
    daysLeft,
    initials,
    countWords,
    teachers,
    getTeacher,
    guardTeacherRole,
    openModal,
    closeModal,
    confirmDialog,
    studentsOf,
    hashParams,
    statusTag,
    dueTag,
    renderLoading,
    renderEmpty,
    renderError,
    withLoading,
    renderNav,
    renderFooter,
    resetDemo
  };
})();

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", VT.renderNav);
} else {
  VT.renderNav();
}

(function loadVanFlowHub() {
  if (window.__VANFLOW_HUB_MOUNTED__ || document.getElementById("vf-hub-script")) return;
  const p = window.location.pathname.replace(/\\/g, "/");
  const prefix = p.includes("/pages/") ? "../../" : "../";
  const s = document.createElement("script");
  s.id = "vf-hub-script";
  s.src = prefix + "js/vanflow-hub.js";
  document.head.appendChild(s);
})();
