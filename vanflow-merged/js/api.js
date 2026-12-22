/* VănFlow — Mock API trên LocalStorage (chế độ độc lập). Mọi thao tác CRUD/tra cứu đi qua đây. */
window.API = (function () {
  const KEY = "vanflow_standalone_db_v1";
  const SESSION = "vanflow_standalone_session_v1";
  const COLLECTIONS = ["users", "classes", "genres", "topics", "works", "characters", "workNodes", "workEdges", "outlines", "writingTasks", "essaySubmissions", "quizzes", "quizResults", "assignments", "notifications"];
  const memStore = {};

  function storeGet(k) {
    try { return localStorage.getItem(k); } catch (e) { return memStore[k] || null; }
  }
  function storeSet(k, v) {
    try { localStorage.setItem(k, v); } catch (e) { memStore[k] = String(v); }
  }
  function storeRemove(k) {
    try { localStorage.removeItem(k); } catch (e) { delete memStore[k]; }
  }

  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function now() { return new Date().toISOString(); }
  function uid(p) { return p + "-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function delay(ms) { return new Promise(r => setTimeout(r, ms == null ? 140 : ms)); }

  let db = load();
  function load() {
    try {
      const raw = storeGet(KEY);
      if (raw) {
        const d = JSON.parse(raw);
        if (d && d.meta && d.meta.version === window.VANFLOW_SEED.meta.version) {
          if (!Array.isArray(d.topics)) d.topics = clone(window.VANFLOW_SEED.topics);
          if (!d.config) d.config = clone(window.VANFLOW_SEED.config);
          if (typeof d.config.allowRegistration !== "boolean") d.config.allowRegistration = true;
          if (typeof d.config.announcement !== "string") d.config.announcement = "";
          return d;
        }
      }
    } catch (e) { /* rơi xuống seed */ }
    const fresh = clone(window.VANFLOW_SEED);
    storeSet(KEY, JSON.stringify(fresh));
    return fresh;
  }
  function persist() { storeSet(KEY, JSON.stringify(db)); }

  function reset() { db = clone(window.VANFLOW_SEED); persist(); return clone(db); }

  /* ---- CRUD chung ---- */
  async function list(col, opts) {
    await delay();
    opts = opts || {};
    let rows = clone(db[col] || []);
    if (!opts.includeArchived) rows = rows.filter(r => r.status !== "archived");
    if (opts.filters) {
      Object.keys(opts.filters).forEach(k => {
        const v = opts.filters[k];
        if (v === "" || v == null || v === "all") return;
        rows = rows.filter(r => String(r[k]) === String(v));
      });
    }
    if (opts.search) {
      const q = norm(opts.search);
      rows = rows.filter(r => Object.values(r).some(v => typeof v === "string" && norm(v).includes(q)));
    }
    if (opts.sort && opts.sort.key) {
      const { key, dir } = opts.sort; const m = dir === "desc" ? -1 : 1;
      rows.sort((a, b) => {
        const av = a[key], bv = b[key];
        if (typeof av === "number" && typeof bv === "number") return (av - bv) * m;
        return String(av == null ? "" : av).localeCompare(String(bv == null ? "" : bv), "vi") * m;
      });
    }
    return rows;
  }
  function norm(s) { return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d"); }

  async function get(col, id) { await delay(60); return clone((db[col] || []).find(r => r.id === id) || null); }

  async function create(col, data) {
    await delay();
    const row = Object.assign({ id: uid(col.slice(0, 2)), createdAt: now(), updatedAt: now() }, data);
    if (!row.status) row.status = "active";
    db[col].push(row); persist();
    return clone(row);
  }

  async function update(col, id, patch) {
    await delay();
    const row = (db[col] || []).find(r => r.id === id);
    if (!row) throw new Error("Không tìm thấy bản ghi.");
    Object.assign(row, patch, { updatedAt: now() });
    persist(); return clone(row);
  }

  /* Xóa nghiệp vụ: lưu trữ / vô hiệu hóa thay vì xóa cứng */
  async function archive(col, id) { return update(col, id, { status: "archived" }); }
  async function restore(col, id) { return update(col, id, { status: "active" }); }
  async function remove(col, id) {
    await delay();
    const i = (db[col] || []).findIndex(r => r.id === id);
    if (i < 0) throw new Error("Không tìm thấy bản ghi.");
    db[col].splice(i, 1); persist(); return true;
  }

  /* ---- Auth / phiên ---- */
  async function login(email, password) {
    await delay(220);
    const u = db.users.find(x => x.email.toLowerCase() === String(email).toLowerCase().trim());
    if (!u) throw new Error("Email không tồn tại trong hệ thống.");
    if (u.password !== password) throw new Error("Mật khẩu không đúng.");
    if (u.status === "disabled") throw new Error("Tài khoản đã bị vô hiệu hóa. Liên hệ quản trị viên.");
    if (u.status === "archived") throw new Error("Tài khoản đã bị lưu trữ.");
    storeSet(SESSION, u.id);
    return clone(u);
  }
  async function register(data) {
    await delay(220);
    const email = String(data.email).toLowerCase().trim();
    if (db.users.some(x => x.email.toLowerCase() === email)) throw new Error("Email đã được đăng ký.");
    const u = await create("users", {
      name: data.name, email, password: data.password, role: data.role || "student",
      classId: data.classId || null, status: "active",
      avatar: initials(data.name)
    });
    storeSet(SESSION, u.id);
    return u;
  }
  function logout() { storeRemove(SESSION); }
  function currentUser() {
    const id = storeGet(SESSION);
    if (!id) return null;
    return clone(db.users.find(u => u.id === id) || null);
  }
  function switchRole(role) {
    const u = db.users.find(x => x.role === role && x.status === "active");
    if (u) storeSet(SESSION, u.id);
    return clone(u || null);
  }
  function initials(name) {
    const parts = String(name).trim().split(/\s+/);
    return (parts[parts.length - 1][0] + (parts[0][0] || "")).toUpperCase().slice(0, 2);
  }

  /* ---- Truy vấn nghiệp vụ ---- */
  const worksWithMeta = () => clone(db.works).map(w => Object.assign({}, w, {
    genre: db.genres.find(g => g.id === w.genreId) || null
  }));
  const charactersByWork = wid => clone(db.characters.filter(c => c.workId === wid));
  const nodesByWork = (wid, map) => clone(db.workNodes.filter(n => n.workId === wid && (!map || n.map === map)));
  const edgesByWork = wid => clone(db.workEdges.filter(e => {
    const a = db.workNodes.find(n => n.id === e.from); return a && a.workId === wid;
  }));
  const quizByWork = wid => clone(db.quizzes.find(q => q.workId === wid) || null);
  const outlineByWork = wid => clone(db.outlines.find(o => o.workId === wid) || null);
  const tasksByWork = wid => clone(db.writingTasks.filter(t => t.workId === wid));
  const submissionsByStudent = sid => clone(db.essaySubmissions.filter(s => s.studentId === sid));
  const submissionsByTask = tid => clone(db.essaySubmissions.filter(s => s.taskId === tid));
  const resultsByStudent = sid => clone(db.quizResults.filter(r => r.studentId === sid));
  const notificationsFor = uid => clone(db.notifications.filter(n => n.userId === uid));
  const getConfig = () => clone(db.config);
  async function setConfig(patch) { await delay(); Object.assign(db.config, patch); persist(); return clone(db.config); }

  async function markNotificationRead(id) { return update("notifications", id, { read: true }); }

  return {
    list, get, create, update, archive, restore, remove, reset,
    login, register, logout, currentUser, switchRole, initials,
    worksWithMeta, charactersByWork, nodesByWork, edgesByWork, quizByWork, outlineByWork,
    tasksByWork, submissionsByStudent, submissionsByTask, resultsByStudent,
    notificationsFor, getConfig, setConfig, markNotificationRead,
    _db: () => clone(db), COLLECTIONS
  };
})();
