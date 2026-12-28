/* VănFlow — khung giao diện chung (phiên bản chạy độc lập 6 màn hình Khách & Quản trị). */
window.VF = (function () {
  const qs = (s, r) => (r || document).querySelector(s);
  const qsa = (s, r) => Array.from((r || document).querySelectorAll(s));

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function debounce(fn, ms) { let t; return function (...a) { clearTimeout(t); t = setTimeout(() => fn.apply(this, a), ms || 250); }; }
  function pad(n) { return String(n).padStart(2, "0"); }
  function fmtDate(iso) { if (!iso) return "—"; const d = new Date(iso); return pad(d.getDate()) + "/" + pad(d.getMonth() + 1) + "/" + d.getFullYear(); }
  function fmtDateTime(iso) { if (!iso) return "—"; const d = new Date(iso); return pad(d.getDate()) + "/" + pad(d.getMonth() + 1) + "/" + d.getFullYear() + " " + pad(d.getHours()) + ":" + pad(d.getMinutes()); }
  function timeAgo(iso) {
    if (!iso) return ""; const s = (Date.now() - new Date(iso).getTime()) / 1000;
    if (s < 60) return "vừa xong"; if (s < 3600) return Math.floor(s / 60) + " phút trước";
    if (s < 86400) return Math.floor(s / 3600) + " giờ trước"; return Math.floor(s / 86400) + " ngày trước";
  }
  const STATUS_VI = {
    active: "Hoạt động", disabled: "Vô hiệu", archived: "Lưu trữ", published: "Đã xuất bản",
    open: "Đang mở", draft: "Bản nháp", submitted: "Đã nộp", pending: "Chờ xử lý",
    graded: "Đã chấm", completed: "Hoàn thành", rejected: "Từ chối", error: "Lỗi"
  };
  function statusLabel(s) { return STATUS_VI[s] || s; }
  function statusEl(s) { return '<span class="status ' + esc(s) + '">' + esc(statusLabel(s)) + "</span>"; }

  /* ---------- Điều hướng (chỉ gồm 6 màn hình Khách & Quản trị) ---------- */
  const GUEST_NAV = [
    { href: "index.html", label: "Trang chủ" },
    { href: "visitor-preview.html", label: "Xem trước tác phẩm" },
    { href: "index.html#thu-vien", label: "Thư viện học liệu" }
  ];
  const NAV = {
    guest: GUEST_NAV,
    student: GUEST_NAV,
    teacher: GUEST_NAV,
    admin: [
      { href: "admin-dashboard.html", label: "Tổng quan" },
      { href: "admin-user-management.html", label: "Tài khoản & lớp" },
      { href: "admin-config.html", label: "Cấu hình" }
    ]
  };
  const HOME = {
    guest: "index.html",
    student: "student/pages/student-dashboard.html",
    teacher: "teacher/pages/teacher-dashboard.html",
    admin: "admin-dashboard.html"
  };
  const ROLE_VI = { guest: "Khách", student: "Học sinh", teacher: "Giáo viên", admin: "Quản trị" };

  function currentFile() { return (location.pathname.split("/").pop() || "index.html"); }

  function renderNav() {
    const existing = qs("header.topnav");
    if (existing) existing.remove();

    const user = API.currentUser();
    const role = user ? user.role : "guest";
    const links = NAV[role] || NAV.guest;
    const file = currentFile();
    const unread = user ? API.notificationsFor(user.id).filter(n => !n.read).length : 0;

    const linksHtml = links.map(l => {
      const target = l.href.split("#")[0];
      const active = target === file && !l.href.includes("#") ? " active" : "";
      return '<a href="' + l.href + '" class="' + active.trim() + '">' + esc(l.label) + "</a>";
    }).join("");

    let right = "";
    if (user) {
      right =
        '<span class="role-chip">' + esc(ROLE_VI[role]) + (user.classId ? " · " + esc(className(user.classId)) : "") + "</span>" +
        '<button class="icon-btn" id="vf-notif-btn" type="button" title="Thông báo" aria-label="Thông báo">🔔' + (unread ? '<span class="dot"></span>' : "") + "</button>" +
        '<div class="row" style="gap:8px">' +
        '<button class="avatar" id="vf-profile-btn" type="button" title="Hồ sơ tài khoản" style="cursor:pointer">' + esc(user.avatar || VF.initials(user.name)) + "</button>" +
        '<button class="btn btn-outline btn-sm" id="vf-role-switch" type="button" title="Chuyển nhanh vai trò demo">Đổi vai trò ▾</button>' +
        '<button class="icon-btn" id="vf-logout" type="button" title="Đăng xuất" aria-label="Đăng xuất">⎋</button>' +
        "</div>";
    } else {
      right =
        '<button class="btn btn-outline btn-sm" id="vf-role-switch" type="button" title="Chuyển nhanh vai trò demo">Đổi vai trò ▾</button>' +
        '<a class="btn btn-ghost btn-sm" href="login.html">Đăng nhập</a>' +
        '<a class="btn btn-primary btn-sm" href="register.html">Đăng ký</a>';
    }

    const nav = document.createElement("header");
    nav.className = "topnav";
    nav.innerHTML =
      '<div class="inner">' +
      '<button class="icon-btn nav-toggle" id="vf-nav-toggle" type="button" aria-label="Mở menu">☰</button>' +
      '<a class="brand" href="' + HOME[role] + '"><span class="mark">❖</span>VănFlow</a>' +
      '<nav class="nav-links" id="vf-nav-links">' + linksHtml + "</nav>" +
      '<div class="nav-right">' + right + "</div>" +
      "</div>";
    document.body.prepend(nav);

    const toggle = qs("#vf-nav-toggle");
    if (toggle) toggle.addEventListener("click", () => qs("#vf-nav-links").classList.toggle("open"));

    const lo = qs("#vf-logout");
    if (lo) lo.addEventListener("click", () => {
      API.logout();
      toast("Đã đăng xuất.", "info");
      setTimeout(() => { location.href = "index.html"; }, 450);
    });

    const rs = qs("#vf-role-switch");
    if (rs) rs.addEventListener("click", openRoleSwitcher);

    const lb = qs("#vf-login-btn");
    if (lb) lb.addEventListener("click", openLoginModal);

    const nb = qs("#vf-notif-btn");
    if (nb) nb.addEventListener("click", openNotificationsDrawer);

    const pb = qs("#vf-profile-btn");
    if (pb) pb.addEventListener("click", openProfileModal);
  }

  function className(id) { const c = API._db().classes.find(x => x.id === id); return c ? c.name : ""; }

  function openRoleSwitcher() {
    const items = [
      { role: "guest", label: "Khách", desc: "Trang chủ, xem trước tác phẩm mẫu, đăng ký / đăng nhập" },
      { role: "student", label: "Học sinh · Minh Anh", desc: "Kiểm thử phân quyền (mở trang Admin sẽ sang 403.html)" },
      { role: "teacher", label: "Giáo viên · Phạm Thanh Hương", desc: "Kiểm thử phân quyền (mở trang Admin sẽ sang 403.html)" },
      { role: "admin", label: "Quản trị viên", desc: "Dashboard Admin, quản lý tài khoản/lớp, cấu hình hệ thống" }
    ];
    const body = items.map(i =>
      '<button class="quiz-option" data-role="' + i.role + '" style="margin-bottom:10px">' +
      '<span class="key">' + esc(i.label[0]) + "</span>" +
      '<span><b style="display:block">' + esc(i.label) + '</b><span class="small muted">' + esc(i.desc) + "</span></span></button>"
    ).join("");
    openModal({
      title: "Chuyển phân hệ (độc lập)",
      body: '<p class="small muted mb-2">Chọn nhóm màn hình bạn muốn trải nghiệm. Toàn bộ thao tác CRUD lưu trong LocalStorage.</p>' + body,
      onMount(root) {
        qsa("[data-role]", root).forEach(b => b.addEventListener("click", () => {
          const r = b.getAttribute("data-role");
          if (r === "guest") { API.logout(); location.href = "index.html"; return; }
          API.switchRole(r);
          location.href = HOME[r];
        }));
      }
    });
  }

  function openLoginModal() {
    const demos = [
      { role: "admin", label: "Quản trị viên", email: "admin@vanflow.vn", pass: "admin123" },
      { role: "student", label: "Học sinh · Minh Anh", email: "minhanh@vanflow.vn", pass: "hocsinh123" },
      { role: "teacher", label: "Giáo viên · Phạm Thanh Hương", email: "tranthib@vanflow.vn", pass: "giaovien123" }
    ];
    openModal({
      title: "Đăng nhập VănFlow",
      body:
        '<form id="vf-login-form" novalidate>' +
        '<div class="field"><label for="vfl-email">Email <span class="req">*</span></label><input class="input" id="vfl-email" type="email" required data-validate="email" placeholder="ban@truong.edu.vn"><div class="err-msg"></div></div>' +
        '<div class="field"><label for="vfl-pass">Mật khẩu <span class="req">*</span></label><input class="input" id="vfl-pass" type="password" required placeholder="••••••"><div class="err-msg"></div></div>' +
        '<button class="btn btn-primary btn-block" type="submit" id="vfl-submit">Đăng nhập →</button>' +
        '</form>' +
        '<div class="divider"></div>' +
        '<p class="eyebrow muted center mb-1">Tài khoản demo · bấm để điền nhanh</p>' +
        '<div class="col demo-accounts" style="gap:8px">' +
        demos.map((d, i) => '<button type="button" class="btn btn-outline btn-sm btn-block" data-demo="' + i + '" style="justify-content:space-between"><span>' + d.label + '</span><code>' + d.email + "</code></button>").join("") +
        "</div>",
      footer: '<span class="small muted">Chưa có tài khoản? <a href="register.html">Đăng ký</a></span><button class="btn btn-outline" data-close>Đóng</button>',
      onMount(root) {
        const form = qs("#vf-login-form", root);
        bindValidation(form);
        qsa("[data-demo]", root).forEach(b => b.addEventListener("click", () => {
          const d = demos[+b.getAttribute("data-demo")];
          qs("#vfl-email", root).value = d.email;
          qs("#vfl-pass", root).value = d.pass;
          qsa(".field", form).forEach(f => f.classList.remove("invalid"));
        }));
        form.addEventListener("submit", async e => {
          e.preventDefault();
          if (!validateForm(form)) { toast("Vui lòng nhập email và mật khẩu hợp lệ.", "error"); return; }
          const btn = qs("#vfl-submit", root);
          btn.disabled = true; btn.textContent = "Đang đăng nhập…";
          try {
            const u = await API.login(qs("#vfl-email", root).value, qs("#vfl-pass", root).value);
            toast("Xin chào " + u.name + "!", "success");
            closeModal();
            setTimeout(() => { location.href = HOME[u.role] || "index.html"; }, 450);
          } catch (err) {
            toast(err.message, "error");
            btn.disabled = false; btn.textContent = "Đăng nhập →";
          }
        });
      }
    });
  }

  function openNotificationsDrawer() {
    const db = API._db();
    const user = API.currentUser();
    const list = (user && user.role === "admin"
      ? db.notifications
      : API.notificationsFor(user ? user.id : "")
    ).slice().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    openDrawer({
      eyebrow: "Hoạt động hệ thống",
      title: "Thông báo",
      body: list.length
        ? '<ul class="list-clean">' + list.map(n => {
            const usr = db.users.find(x => x.id === n.userId);
            return '<li style="' + (n.read ? "opacity:.75" : "") + '">' +
              '<span class="dot-ico" style="background:var(--green-50)">' + (n.kind === "success" ? "✓" : n.kind === "warning" ? "!" : "i") + "</span>" +
              '<span style="flex:1"><b style="font-size:14px">' + esc(n.title) + "</b>" +
              '<div class="small muted">' + esc(n.body) + "</div>" +
              '<div class="tiny faint mt-1">' + esc(usr ? usr.name + " · " : "") + timeAgo(n.createdAt) + "</div></span></li>";
          }).join("") + "</ul>"
        : emptyState("🔔", "Chưa có thông báo", "Mọi hoạt động mới sẽ hiển thị tại đây.")
    });
  }

  function openProfileModal() {
    const u = API.currentUser();
    if (!u) return openLoginModal();
    openModal({
      title: "Hồ sơ tài khoản",
      body:
        '<div class="row mb-2" style="gap:14px">' +
        '<span class="avatar" style="width:48px;height:48px;font-size:16px">' + esc(u.avatar || initials(u.name)) + "</span>" +
        '<div><h4 class="display" style="font-size:20px">' + esc(u.name) + '</h4><div class="small muted">' + esc(u.email) + "</div></div>" +
        "</div>" +
        '<div class="panel-note green">' +
        '<div class="row between mb-1"><span class="small muted">Vai trò</span><b>' + esc(ROLE_VI[u.role] || u.role) + "</b></div>" +
        '<div class="row between mb-1"><span class="small muted">Lớp</span><b>' + esc(u.classId ? className(u.classId) : "—") + "</b></div>" +
        '<div class="row between"><span class="small muted">Trạng thái</span>' + statusEl(u.status) + "</div>" +
        "</div>"
    });
  }

  function renderFooter() {
    if (qs(".auth-wrap")) return;
    const f = document.createElement("footer");
    f.className = "footer";
    f.innerHTML =
      '<div class="inner">' +
      '<div class="row wrap" style="gap:10px"><span class="brand" style="font-size:18px"><span class="mark" style="width:28px;height:28px;font-size:14px">❖</span>' + esc(API.getConfig().siteName || "VănFlow") + '</span>' +
      '<span class="small muted">Nhóm 29 · BTL-08 (CSE122) · Hỗ trợ dạy và học Ngữ văn</span></div>' +
      '<div class="links"><a href="index.html">Trang chủ</a><a href="visitor-preview.html">Xem trước</a><a href="login.html">Đăng nhập</a><a href="register.html">Đăng ký</a><a href="admin-dashboard.html">Quản trị</a></div>' +
      "</div>";
    document.body.appendChild(f);
  }

  /* ---------- Toast ---------- */
  function toast(msg, kind, opts) {
    kind = kind || "success"; opts = opts || {};
    let stack = qs(".toast-stack");
    if (!stack) { stack = document.createElement("div"); stack.className = "toast-stack"; document.body.appendChild(stack); }
    const icons = { success: "✓", error: "✕", warning: "!", info: "i" };
    const t = document.createElement("div");
    t.className = "toast " + kind;
    t.innerHTML = '<span class="t-ico">' + icons[kind] + "</span><span>" + esc(msg) + "</span>" + (opts.undo ? '<button class="undo">Hoàn tác</button>' : "");
    stack.appendChild(t);
    if (opts.undo) qs(".undo", t).addEventListener("click", () => { opts.undo(); t.remove(); });
    setTimeout(() => { t.style.opacity = "0"; t.style.transition = "opacity .3s"; setTimeout(() => t.remove(), 320); }, opts.duration || 3600);
    return t;
  }

  /* ---------- Modal ---------- */
  let modalEl = null;
  function openModal(cfg) {
    closeModal();
    const ov = document.createElement("div");
    ov.className = "modal-overlay";
    ov.innerHTML =
      '<div class="modal' + (cfg.large ? " lg" : "") + '" role="dialog" aria-modal="true">' +
      '<div class="m-head"><h3>' + esc(cfg.title || "") + '</h3><button class="x" aria-label="Đóng">×</button></div>' +
      '<div class="m-body">' + (cfg.body || "") + "</div>" +
      (cfg.footer === false ? "" : '<div class="m-foot">' + (cfg.footer || '<button class="btn btn-outline" data-close>Đóng</button>') + "</div>") +
      "</div>";
    document.body.appendChild(ov);
    modalEl = ov;
    ov.addEventListener("click", e => { if (e.target === ov) closeModal(); });
    qs(".x", ov).addEventListener("click", closeModal);
    qsa("[data-close]", ov).forEach(b => b.addEventListener("click", closeModal));
    if (cfg.onMount) cfg.onMount(qs(".modal", ov));
    return qs(".modal", ov);
  }
  function closeModal() { if (modalEl) { modalEl.remove(); modalEl = null; } }

  function confirm(cfg) {
    return new Promise(resolve => {
      openModal({
        title: cfg.title || "Xác nhận",
        body: '<p style="margin:0">' + esc(cfg.message || "") + "</p>",
        footer: '<button class="btn btn-outline" data-no>Hủy</button><button class="btn ' + (cfg.danger ? "btn-danger" : "btn-primary") + '" data-yes>' + esc(cfg.okText || "Xác nhận") + "</button>",
        onMount(root) {
          qs("[data-no]", root).addEventListener("click", () => { closeModal(); resolve(false); });
          qs("[data-yes]", root).addEventListener("click", () => { closeModal(); resolve(true); });
        }
      });
    });
  }

  /* ---------- Drawer ---------- */
  let drawerEl = null, drawerOv = null;
  function openDrawer(cfg) {
    closeDrawer();
    drawerOv = document.createElement("div"); drawerOv.className = "drawer-overlay";
    drawerEl = document.createElement("aside"); drawerEl.className = "drawer"; drawerEl.setAttribute("role", "dialog");
    drawerEl.innerHTML =
      '<div class="d-head"><div><div class="eyebrow mb-0">' + esc(cfg.eyebrow || "") + '</div><h3 class="display" style="font-size:22px">' + esc(cfg.title || "") + '</h3></div><button class="x" aria-label="Đóng">×</button></div>' +
      '<div class="d-body">' + (cfg.body || "") + "</div>";
    document.body.appendChild(drawerOv); document.body.appendChild(drawerEl);
    drawerOv.addEventListener("click", closeDrawer);
    qs(".x", drawerEl).addEventListener("click", closeDrawer);
    if (cfg.onMount) cfg.onMount(drawerEl);
    return drawerEl;
  }
  function closeDrawer() { if (drawerEl) { drawerEl.remove(); drawerEl = null; } if (drawerOv) { drawerOv.remove(); drawerOv = null; } }

  document.addEventListener("keydown", e => { if (e.key === "Escape") { closeModal(); closeDrawer(); } });

  /* ---------- Xác thực biểu mẫu ---------- */
  function setFieldState(field, ok, msg) {
    field.classList.toggle("invalid", !ok);
    field.classList.toggle("valid", ok);
    const em = qs(".err-msg", field);
    if (em && msg) em.textContent = msg;
  }
  function validateField(input) {
    const field = input.closest(".field"); if (!field) return true;
    const v = input.value.trim();
    const type = input.getAttribute("data-validate");
    let ok = true, msg = "";
    if (input.required && !v) { ok = false; msg = "Trường này là bắt buộc."; }
    else if (v && type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { ok = false; msg = "Email không hợp lệ."; }
    else if (v && type === "min" && v.length < +input.getAttribute("data-min")) { ok = false; msg = "Tối thiểu " + input.getAttribute("data-min") + " ký tự."; }
    else if (v && type === "password" && v.length < 6) { ok = false; msg = "Mật khẩu tối thiểu 6 ký tự."; }
    else if (type === "match") { const other = qs(input.getAttribute("data-match")); if (other && v !== other.value) { ok = false; msg = "Mật khẩu xác nhận không khớp."; } }
    setFieldState(field, ok, msg);
    return ok;
  }
  function bindValidation(form) {
    qsa("[data-validate], [required]", form).forEach(inp => {
      inp.addEventListener("blur", () => validateField(inp));
      inp.addEventListener("input", () => { if (inp.closest(".field").classList.contains("invalid")) validateField(inp); });
    });
  }
  function validateForm(form) {
    let ok = true;
    qsa("[data-validate], [required]", form).forEach(inp => { if (!validateField(inp)) ok = false; });
    return ok;
  }

  /* ---------- Trạng thái ---------- */
  function emptyState(icon, title, sub, action) {
    return '<div class="state"><div class="ico">' + icon + '</div><h3>' + esc(title) + "</h3><p>" + esc(sub || "") + "</p>" + (action || "") + "</div>";
  }
  function loadingState(n) {
    let s = '<div class="col" style="gap:12px">';
    for (let i = 0; i < (n || 3); i++) s += '<div class="skeleton" style="height:' + (54 + i * 8) + 'px"></div>';
    return s + "</div>";
  }

  function renderAnnouncement(target, inAdmin) {
    const cfg = API.getConfig();
    const msg = (cfg.announcement || "").trim();
    if (!msg) return;
    const b = document.createElement("div");
    b.className = "system-banner" + (inAdmin ? " in-admin" : "");
    b.innerHTML = '<span>📢 <strong>Thông báo hệ thống:</strong> ' + esc(msg) + '</span>';
    if (inAdmin && target) {
      target.prepend(b);
    } else {
      b.style.marginTop = "var(--nav-h)";
      document.body.insertBefore(b, document.body.children[1] || null);
      const hero = qs(".hero");
      const page = qs(".page");
      if (hero) hero.style.paddingTop = "36px";
      if (page) page.style.paddingTop = "28px";
    }
  }

  function renderAdminShell(opts) {
    opts = opts || {};
    const mainEl = qs("main.admin-body-target") || qs("main");
    if (!mainEl) return;
    const user = API.currentUser();
    const file = currentFile();
    const unread = user ? API._db().notifications.filter(n => !n.read).length : 0;

    document.body.classList.add("admin-layout");
    const links = [
      { href: "admin-dashboard.html", ico: "⊞", label: "Tổng quan" },
      { href: "admin-user-management.html", ico: "👥", label: "Tài khoản & lớp" },
      { href: "admin-config.html", ico: "⚙", label: "Cấu hình nội dung" }
    ];
    const extraLinks = [
      { href: "visitor-preview.html", ico: "📖", label: "Xem trước tác phẩm" },
      { href: "index.html", ico: "⌂", label: "Trang chủ Khách" }
    ];

    const shell = document.createElement("div");
    shell.className = "admin-shell";
    shell.innerHTML =
      '<div class="sidebar-backdrop" id="vf-sidebar-backdrop"></div>' +
      '<aside class="admin-sidebar" id="vf-admin-sidebar" aria-label="Điều hướng quản trị">' +
      '<a class="brand" href="admin-dashboard.html"><span class="mark">❖</span>' + esc(API.getConfig().siteName || "VănFlow") + '</a>' +
      '<div class="sidebar-section-label">Quản trị hệ thống</div>' +
      '<nav class="sidebar-nav">' +
      links.map(l => '<a href="' + l.href + '" class="' + (l.href === file ? "active" : "") + '"><span class="s-ico">' + l.ico + '</span><span>' + esc(l.label) + '</span></a>').join("") +
      '<div class="sidebar-divider"></div>' +
      '<div class="sidebar-section-label">Liên kết nhanh</div>' +
      extraLinks.map(l => '<a href="' + l.href + '"><span class="s-ico">' + l.ico + '</span><span>' + esc(l.label) + '</span></a>').join("") +
      '<button type="button" id="vf-side-notif"><span class="s-ico">🔔</span><span>Hoạt động & thông báo' + (unread ? ' (' + unread + ')' : '') + '</span></button>' +
      '</nav>' +
      '<div class="sidebar-profile">' +
      '<button type="button" class="avatar" id="vf-profile-btn" title="Hồ sơ tài khoản" style="cursor:pointer">' + esc(user ? (user.avatar || initials(user.name)) : "AD") + '</button>' +
      '<div class="meta"><b>' + esc(user ? user.name : "Khách") + '</b><span>' + esc(user ? (ROLE_VI[user.role] || user.role) : "Chưa đăng nhập") + '</span></div>' +
      '<button class="icon-btn" id="vf-logout" type="button" title="Đăng xuất" aria-label="Đăng xuất" style="width:32px;height:32px">⎋</button>' +
      '</div>' +
      '</aside>' +
      '<div class="admin-main">' +
      '<header class="admin-topbar">' +
      '<button class="icon-btn admin-mobile-toggle" id="vf-admin-toggle" type="button" aria-label="Mở menu quản trị">☰</button>' +
      '<div class="crumb"><a href="index.html">' + esc(API.getConfig().siteName || "VănFlow") + '</a><span class="sep">/</span><b>' + esc(opts.pageTitle || "Quản trị") + '</b></div>' +
      '<div class="top-actions">' +
      '<button class="btn btn-outline btn-sm" id="vf-notif-btn" type="button">🔔 Thông báo' + (unread ? ' <span class="badge peach" style="padding:1px 6px">' + unread + '</span>' : '') + '</button>' +
      '<button class="btn btn-outline btn-sm" id="vf-role-switch" type="button">Đổi vai trò ▾</button>' +
      '</div>' +
      '</header>' +
      '<div class="admin-content" id="vf-admin-content"></div>' +
      '</div>';

    mainEl.parentNode.insertBefore(shell, mainEl);
    const content = qs("#vf-admin-content", shell);
    content.appendChild(mainEl);
    renderAnnouncement(content, true);

    const sidebar = qs("#vf-admin-sidebar", shell);
    const backdrop = qs("#vf-sidebar-backdrop", shell);
    const closeSide = () => { sidebar.classList.remove("open"); backdrop.classList.remove("open"); };
    qs("#vf-admin-toggle", shell).addEventListener("click", () => { sidebar.classList.toggle("open"); backdrop.classList.toggle("open"); });
    backdrop.addEventListener("click", closeSide);
    qs("#vf-notif-btn", shell).addEventListener("click", openNotificationsDrawer);
    qs("#vf-side-notif", shell).addEventListener("click", () => { closeSide(); openNotificationsDrawer(); });
    qs("#vf-role-switch", shell).addEventListener("click", openRoleSwitcher);
    qs("#vf-profile-btn", shell).addEventListener("click", openProfileModal);
    qs("#vf-logout", shell).addEventListener("click", () => {
      API.logout();
      toast("Đã đăng xuất.", "info");
      setTimeout(() => { location.href = "index.html"; }, 350);
    });
  }

  /* ---------- Phân quyền thật (VF-CH-01 / VF-QA-05) ---------- */
  function requireRole(roles) {
    const u = API.currentUser();
    if (!u) {
      const next = encodeURIComponent(currentFile() + location.search);
      location.href = "login.html?next=" + next;
      return null;
    }
    if (roles && roles.indexOf(u.role) < 0) {
      location.href = "403.html?from=" + encodeURIComponent(currentFile());
      return null;
    }
    return u;
  }
  function initPage(opts) {
    opts = opts || {};
    if (opts.layout === "admin") {
      renderAdminShell(opts);
      return;
    }
    if (opts.nav !== false) renderNav();
    if (opts.banner !== false && opts.nav !== false) renderAnnouncement(null, false);
    if (opts.footer !== false) renderFooter();
  }

  function initials(name) { return API.initials(name); }

  return {
    qs, qsa, esc, debounce, fmtDate, fmtDateTime, timeAgo, statusLabel, statusEl,
    toast, openModal, closeModal, confirm, openDrawer, closeDrawer,
    openLoginModal, openNotificationsDrawer, openProfileModal, openRoleSwitcher,
    bindValidation, validateForm, validateField, setFieldState,
    emptyState, loadingState, initPage, requireRole, renderNav, renderFooter,
    currentFile, initials, NAV, HOME, ROLE_VI
  };
})();

(function loadVanFlowHub() {
  if (window.__VANFLOW_HUB_MOUNTED__ || document.getElementById("vf-hub-script")) return;
  const s = document.createElement("script");
  s.id = "vf-hub-script";
  s.src = "./js/vanflow-hub.js";
  document.head.appendChild(s);
})();
