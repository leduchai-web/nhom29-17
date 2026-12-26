/**
 * VănFlow Hub — Nút chuyển đổi nhanh vai trò (Học sinh / Giáo viên / Quản trị viên / Khách)
 * Hoạt động xuyên suốt toàn bộ hệ thống (Trang chủ, Khách, Học sinh, Giáo viên, Quản trị).
 */
(function () {
  if (window.__VANFLOW_HUB_MOUNTED__) return;
  window.__VANFLOW_HUB_MOUNTED__ = true;

  const ROOT_SESSION_KEY = "vanflow_standalone_session_v1";
  const TEACHER_SESSION_KEY = "vanflow_session_user_id";
  const ROOT_DB_KEY = "vanflow_standalone_db_v1";

  function getRootPrefix() {
    const p = window.location.pathname.replace(/\\/g, "/");
    if (p.includes("/student/pages/") || p.includes("/teacher/pages/")) return "../../";
    if (p.includes("/student/") || p.includes("/teacher/")) return "../";
    return "./";
  }

  function detectCurrentRole() {
    const p = window.location.pathname.replace(/\\/g, "/");
    let rootUid = null;
    try { rootUid = localStorage.getItem(ROOT_SESSION_KEY); } catch (_) {}

    if (rootUid) {
      // Try reading role from standalone db if available
      try {
        const raw = localStorage.getItem(ROOT_DB_KEY);
        if (raw) {
          const db = JSON.parse(raw);
          const u = (db.users || []).find((x) => x.id === rootUid);
          if (u && u.role) return { role: u.role, name: u.name };
        }
      } catch (_) {}
      if (rootUid.includes("admin")) return { role: "admin", name: "Quản trị viên" };
      if (rootUid.includes("gv")) return { role: "teacher", name: "Giáo viên" };
      if (rootUid.includes("hs")) return { role: "student", name: "Học sinh" };
    }

    // Fallback: infer from teacher session or current URL area
    try {
      const tid = localStorage.getItem(TEACHER_SESSION_KEY);
      if (tid === "4" || tid === "5") return { role: "teacher", name: "Giáo viên" };
      if (tid === "6") return { role: "admin", name: "Quản trị viên" };
      if (tid === "1" || tid === "2") return { role: "student", name: "Học sinh" };
    } catch (_) {}

    if (p.includes("/teacher/")) return { role: "teacher", name: "Giáo viên (Demo)" };
    if (p.includes("/student/")) return { role: "student", name: "Học sinh (Demo)" };
    if (p.includes("admin-")) return { role: "admin", name: "Quản trị viên" };
    return { role: "guest", name: "Khách (Chưa đăng nhập)" };
  }

  function pickUserIdForRole(role, fallbackId) {
    try {
      const raw = localStorage.getItem(ROOT_DB_KEY);
      if (raw) {
        const db = JSON.parse(raw);
        const found = (db.users || []).find((u) => u.role === role && u.status === "active");
        if (found) return found.id;
      }
    } catch (_) {}
    return fallbackId;
  }

  function switchToRole(role) {
    const root = getRootPrefix();
    try {
      if (role === "guest") {
        localStorage.removeItem(ROOT_SESSION_KEY);
        localStorage.removeItem(TEACHER_SESSION_KEY);
        window.location.href = root + "index.html";
        return;
      }
      if (role === "student") {
        const uid = pickUserIdForRole("student", "u-hs-anh");
        localStorage.setItem(ROOT_SESSION_KEY, uid);
        localStorage.setItem(TEACHER_SESSION_KEY, "1");
        window.location.href = root + "student/pages/student-dashboard.html";
        return;
      }
      if (role === "teacher") {
        const uid = pickUserIdForRole("teacher", "u-gv-b");
        localStorage.setItem(ROOT_SESSION_KEY, uid);
        localStorage.setItem(TEACHER_SESSION_KEY, "4");
        window.location.href = root + "teacher/pages/teacher-dashboard.html";
        return;
      }
      if (role === "admin") {
        const uid = pickUserIdForRole("admin", "u-admin");
        localStorage.setItem(ROOT_SESSION_KEY, uid);
        localStorage.setItem(TEACHER_SESSION_KEY, "6");
        window.location.href = root + "admin-dashboard.html";
        return;
      }
    } catch (err) {
      console.error("[VănFlow Hub] Không thể chuyển vai trò:", err);
    }
  }

  function injectStyles() {
    if (document.getElementById("vf-hub-styles")) return;
    const style = document.createElement("style");
    style.id = "vf-hub-styles";
    style.textContent = `
      .vf-hub-root {
        position: fixed;
        right: 20px;
        bottom: 20px;
        z-index: 9999;
        font-family: "Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      }
      .vf-hub-trigger {
        display: inline-flex;
        align-items: center;
        gap: 9px;
        padding: 10px 15px;
        border-radius: 999px;
        border: 1px solid rgba(250, 246, 238, 0.22);
        background: #1B3B2B;
        color: #FAF6EE;
        font-size: 13.5px;
        font-weight: 600;
        cursor: pointer;
        box-shadow: 0 10px 26px rgba(19, 42, 30, 0.28);
        transition: transform 150ms ease, background-color 150ms ease, box-shadow 150ms ease;
      }
      .vf-hub-trigger:hover {
        background: #264E3B;
        transform: translateY(-2px);
        box-shadow: 0 14px 30px rgba(19, 42, 30, 0.34);
      }
      .vf-hub-trigger:focus-visible {
        outline: 2.5px solid #D4A84B;
        outline-offset: 2px;
      }
      .vf-hub-trigger-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: #D4A84B;
        flex-shrink: 0;
      }
      .vf-hub-role-pill {
        font-size: 11px;
        font-weight: 700;
        padding: 2px 8px;
        border-radius: 999px;
        background: rgba(250, 246, 238, 0.16);
        color: #F7EDD8;
      }
      .vf-hub-panel {
        position: absolute;
        right: 0;
        bottom: calc(100% + 12px);
        width: 316px;
        max-width: calc(100vw - 32px);
        background: #FFFDF9;
        color: #1B3B2B;
        border: 1px solid #DDD3C0;
        border-radius: 16px;
        box-shadow: 0 18px 42px rgba(19, 42, 30, 0.22);
        padding: 14px;
        display: none;
        transform-origin: bottom right;
      }
      .vf-hub-panel.open {
        display: block;
        animation: vfHubPop 170ms cubic-bezier(0.22, 1, 0.36, 1);
      }
      @keyframes vfHubPop {
        from { opacity: 0; transform: translateY(8px) scale(0.96); }
        to { opacity: 1; transform: translateY(0) scale(1); }
      }
      .vf-hub-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding-bottom: 10px;
        margin-bottom: 10px;
        border-bottom: 1px solid #E7DCC8;
      }
      .vf-hub-head-title {
        font-weight: 700;
        font-size: 14px;
        color: #1B3B2B;
      }
      .vf-hub-head-sub {
        font-size: 11.5px;
        color: #636D66;
        margin-top: 1px;
      }
      .vf-hub-close {
        width: 28px;
        height: 28px;
        border-radius: 8px;
        border: 1px solid transparent;
        background: transparent;
        color: #636D66;
        font-size: 16px;
        line-height: 1;
        cursor: pointer;
        display: grid;
        place-items: center;
      }
      .vf-hub-close:hover {
        background: #F2EBDD;
        color: #1B3B2B;
      }
      .vf-hub-list {
        display: flex;
        flex-direction: column;
        gap: 7px;
      }
      .vf-hub-item {
        width: 100%;
        display: flex;
        align-items: center;
        gap: 11px;
        padding: 9px 11px;
        border-radius: 11px;
        border: 1px solid #E7DCC8;
        background: #FAF6EE;
        color: #1B3B2B;
        text-align: left;
        cursor: pointer;
        transition: border-color 140ms ease, background-color 140ms ease, transform 120ms ease;
      }
      .vf-hub-item:hover {
        border-color: #B8862D;
        background: #F7EDD8;
        transform: translateX(2px);
      }
      .vf-hub-item.active {
        border-color: #1B3B2B;
        background: #E6EFEA;
      }
      .vf-hub-ico {
        width: 34px;
        height: 34px;
        border-radius: 9px;
        background: #FFFDF9;
        border: 1px solid #DDD3C0;
        display: grid;
        place-items: center;
        font-size: 16px;
        flex-shrink: 0;
      }
      .vf-hub-item.active .vf-hub-ico {
        background: #1B3B2B;
        border-color: #1B3B2B;
        color: #FAF6EE;
      }
      .vf-hub-item-body {
        flex: 1;
        min-width: 0;
      }
      .vf-hub-item-name {
        font-size: 13px;
        font-weight: 700;
        color: #1B3B2B;
        display: flex;
        align-items: center;
        gap: 6px;
      }
      .vf-hub-item-desc {
        font-size: 11.5px;
        color: #636D66;
        margin-top: 1px;
      }
      .vf-hub-cur-tag {
        font-size: 10px;
        font-weight: 700;
        padding: 1px 6px;
        border-radius: 999px;
        background: #1B3B2B;
        color: #FAF6EE;
      }
      [data-theme="dark"] .vf-hub-panel {
        background: #18251E;
        color: #F4EFE4;
        border-color: #2A3D32;
      }
      [data-theme="dark"] .vf-hub-head {
        border-bottom-color: #2A3D32;
      }
      [data-theme="dark"] .vf-hub-head-title,
      [data-theme="dark"] .vf-hub-item-name {
        color: #F4EFE4;
      }
      [data-theme="dark"] .vf-hub-head-sub,
      [data-theme="dark"] .vf-hub-item-desc {
        color: #98A69D;
      }
      [data-theme="dark"] .vf-hub-item {
        background: #141F19;
        border-color: #2A3D32;
        color: #F4EFE4;
      }
      [data-theme="dark"] .vf-hub-item:hover {
        background: #203128;
        border-color: #D4A84B;
      }
      [data-theme="dark"] .vf-hub-item.active {
        background: #203128;
        border-color: #D4A84B;
      }
      [data-theme="dark"] .vf-hub-ico {
        background: #18251E;
        border-color: #2A3D32;
      }
      [data-theme="dark"] .vf-hub-trigger {
        background: #D4A84B;
        color: #111A15;
        border-color: rgba(255, 255, 255, 0.16);
      }
      [data-theme="dark"] .vf-hub-trigger-dot {
        background: #111A15;
      }
      [data-theme="dark"] .vf-hub-role-pill {
        background: rgba(17, 26, 21, 0.16);
        color: #111A15;
      }
      @media (max-width: 520px) {
        .vf-hub-root { right: 14px; bottom: 14px; }
        .vf-hub-trigger { padding: 9px 12px; font-size: 12.5px; }
      }
    `;
    document.head.appendChild(style);
  }

  function mount() {
    if (document.getElementById("vf-hub-root")) return;
    injectStyles();

    const cur = detectCurrentRole();
    const roleLabels = {
      student: "Học sinh",
      teacher: "Giáo viên",
      admin: "Quản trị viên",
      guest: "Khách"
    };

    const roles = [
      {
        key: "student",
        icon: "🎓",
        title: "Học sinh",
        desc: "Đọc hiểu, lập dàn ý, viết bài & làm Quiz"
      },
      {
        key: "teacher",
        icon: "👩‍🏫",
        title: "Giáo viên",
        desc: "Quản lý lớp, giao bài viết & chấm điểm"
      },
      {
        key: "admin",
        icon: "🛡️",
        title: "Quản trị viên",
        desc: "Quản lý tài khoản, lớp học & cấu hình"
      },
      {
        key: "guest",
        icon: "🌐",
        title: "Khách",
        desc: "Chế độ chưa đăng nhập · Trang giới thiệu"
      }
    ];

    const rootEl = document.createElement("div");
    rootEl.id = "vf-hub-root";
    rootEl.className = "vf-hub-root";
    rootEl.innerHTML = `
      <div class="vf-hub-panel" id="vf-hub-panel" role="dialog" aria-modal="false" aria-label="VănFlow Hub - Chuyển đổi vai trò">
        <div class="vf-hub-head">
          <div>
            <div class="vf-hub-head-title">❖ VănFlow Hub</div>
            <div class="vf-hub-head-sub">Đang ở vai trò: <strong>${roleLabels[cur.role] || "Khách"}</strong></div>
          </div>
          <button type="button" class="vf-hub-close" id="vf-hub-close" aria-label="Đóng VănFlow Hub">×</button>
        </div>
        <div class="vf-hub-list">
          ${roles.map((r) => `
            <button type="button" class="vf-hub-item ${cur.role === r.key ? "active" : ""}" data-hub-role="${r.key}">
              <span class="vf-hub-ico" aria-hidden="true">${r.icon}</span>
              <span class="vf-hub-item-body">
                <span class="vf-hub-item-name">
                  <span>${r.title}</span>
                  ${cur.role === r.key ? '<span class="vf-hub-cur-tag">Hiện tại</span>' : ""}
                </span>
                <span class="vf-hub-item-desc">${r.desc}</span>
              </span>
            </button>
          `).join("")}
        </div>
      </div>
      <button type="button" class="vf-hub-trigger" id="vf-hub-trigger" aria-expanded="false" aria-controls="vf-hub-panel" title="Mở VănFlow Hub để đổi vai trò">
        <span class="vf-hub-trigger-dot" aria-hidden="true"></span>
        <span>VănFlow Hub</span>
        <span class="vf-hub-role-pill">${roleLabels[cur.role] || "Khách"}</span>
      </button>
    `;

    document.body.appendChild(rootEl);

    const trigger = document.getElementById("vf-hub-trigger");
    const panel = document.getElementById("vf-hub-panel");
    const closeBtn = document.getElementById("vf-hub-close");

    function setOpen(open) {
      panel.classList.toggle("open", open);
      trigger.setAttribute("aria-expanded", String(open));
    }

    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      setOpen(!panel.classList.contains("open"));
    });

    closeBtn.addEventListener("click", () => setOpen(false));

    panel.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-hub-role]");
      if (!btn) return;
      switchToRole(btn.dataset.hubRole);
    });

    document.addEventListener("click", (e) => {
      if (panel.classList.contains("open") && !rootEl.contains(e.target)) {
        setOpen(false);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && panel.classList.contains("open")) {
        setOpen(false);
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
