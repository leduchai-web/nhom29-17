/**
 * VanFlowAPI - Tầng dữ liệu thống nhất cho phân hệ Học sinh
 * Hỗ trợ 3 chế độ liền mạch:
 *   1. Mặc định offline (file://) -> đọc seed-data.js + lưu localStorage
 *   2. GitHub Pages / HTTP tĩnh -> tải db.json làm dữ liệu gốc + lưu thay đổi vào localStorage
 *   3. REST json-server -> bật qua localStorage.setItem('vanflow_api_mode', 'rest')
 */
class VanFlowAPI {
  constructor() {
    this.storageKey = "vanflow_student_db_v1";
    this.annotationsKey = "vanflow_student_annotations_v1";
    this.restBase = "http://localhost:3000";
    this.mode = localStorage.getItem("vanflow_api_mode") || "local";
    this.readyPromise = null;
    this.db = null;
    this.currentUserId = "u-sv-01"; // tài khoản demo mặc định khi mở độc lập, không qua đăng nhập
    this.realUser = null;

    /* Nếu trang này được mở sau khi đăng nhập ở hệ thống chính (login.html),
       dùng đúng tài khoản học sinh thật đó thay vì luôn hiện dữ liệu demo "Trần Đức Bảo". */
    this.realClassName = null;
    try {
      if (typeof API !== "undefined" && API.currentUser) {
        const real = API.currentUser();
        if (real && real.role === "student") {
          this.realUser = real;
          this.currentUserId = real.id;
          if (real.classId) {
            const cls = API._db().classes.find((c) => c.id === real.classId);
            this.realClassName = cls ? cls.name : null;
          }
        }
      }
    } catch (e) { /* mở trực tiếp bằng file:// hoặc chưa đăng nhập ở hệ thống chính */ }
  }

  getBasePrefix() {
    const path = window.location.pathname.replace(/\\/g, "/");
    return path.includes("/pages/") ? "../" : "./";
  }

  clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  async init() {
    if (this.readyPromise) return this.readyPromise;
    this.readyPromise = (async () => {
      if (this.mode === "rest") {
        try {
          const res = await fetch(`${this.restBase}/works`, { method: "GET" });
          if (res.ok) {
            this.modeLabel = "REST API (:3000)";
            return;
          }
        } catch (err) {
          console.warn("[VanFlowAPI] Không kết nối được json-server, chuyển sang chế độ localStorage.");
          this.mode = "local";
        }
      }

      const cached = localStorage.getItem(this.storageKey);
      if (cached) {
        try {
          this.db = JSON.parse(cached);
          this.modeLabel = "LocalStorage (đã đồng bộ)";
          return;
        } catch (_) {
          localStorage.removeItem(this.storageKey);
        }
      }

      if (window.location.protocol !== "file:") {
        try {
          const res = await fetch(`${this.getBasePrefix()}db.json`);
          if (res.ok) {
            this.db = await res.json();
            this.persist();
            this.modeLabel = "db.json + LocalStorage";
            return;
          }
        } catch (_) {
          /* Fallback xuống seed-data.js bên dưới */
        }
      }

      if (window.VANFLOW_SEED_DATA) {
        this.db = this.clone(window.VANFLOW_SEED_DATA);
        this.persist();
        this.modeLabel = "Offline Seed + LocalStorage";
      } else {
        throw new Error("Không tìm thấy nguồn dữ liệu db.json hoặc seed-data.js.");
      }
    })();
    await this.readyPromise;
    this.ensureReadingProgressEntity();
    this.ensureWorksContentSynced();
    return this.db;
  }

  /** Đồng bộ nội dung bài đọc mới nhất từ seed-data.js / db.json (khi contentVersion tăng)
   *  mà KHÔNG làm mất tiến độ đọc, dàn ý, bài luận hay lịch sử trắc nghiệm của người dùng. */
  ensureWorksContentSynced() {
    if (!this.db || this.mode === "rest" || !window.VANFLOW_SEED_DATA) return;
    const seedWorks = window.VANFLOW_SEED_DATA.works || [];
    if (!Array.isArray(this.db.works)) {
      this.db.works = this.clone(seedWorks);
      this.persist();
      return;
    }
    let changed = false;
    seedWorks.forEach((sw) => {
      const idx = this.db.works.findIndex((w) => w.id === sw.id);
      if (idx === -1) {
        this.db.works.push(this.clone(sw));
        changed = true;
      } else {
        const cur = this.db.works[idx];
        const curVer = Number(cur.contentVersion || 1);
        const seedVer = Number(sw.contentVersion || 1);
        if (seedVer > curVer || (sw.excerpt?.length || 0) > (cur.excerpt?.length || 0)) {
          this.db.works[idx] = this.clone(sw);
          changed = true;
        }
      }
    });
    if (changed) this.persist();
  }

  /** Di trú: dữ liệu đã lưu trong LocalStorage từ trước khi có mục "readingProgress"
   *  (tiến độ đọc riêng theo từng học sinh) sẽ được bổ sung mảng rỗng, và nếu tài khoản
   *  demo "u-sv-01" chưa có dữ liệu minh họa thì gán lại 4 mốc tiến độ gốc để không bị mất demo. */
  ensureReadingProgressEntity() {
    if (!this.db || this.mode === "rest") return;
    let changed = false;
    if (!Array.isArray(this.db.readingProgress)) {
      this.db.readingProgress = [];
      changed = true;
    }
    const hasDemoUser = (this.db.users || []).some((u) => u.id === "u-sv-01");
    const hasDemoProgress = this.db.readingProgress.some((p) => p.userId === "u-sv-01");
    if (hasDemoUser && !hasDemoProgress) {
      const demoSeed = [
        { workId: "w-chi-pheo", progress: 85 },
        { workId: "w-truyen-kieu", progress: 60 },
        { workId: "w-hai-dua-tre", progress: 40 },
        { workId: "w-tat-den", progress: 25 }
      ];
      demoSeed.forEach((d) => {
        if ((this.db.works || []).some((w) => w.id === d.workId)) {
          this.db.readingProgress.push({
            id: this.uid("rp"),
            userId: "u-sv-01",
            workId: d.workId,
            progress: d.progress,
            updatedAt: new Date().toISOString()
          });
          changed = true;
        }
      });
    }
    if (changed) this.persist();
  }

  persist() {
    if (this.db) {
      localStorage.setItem(this.storageKey, JSON.stringify(this.db));
    }
  }

  async resetDemoData() {
    localStorage.removeItem(this.storageKey);
    localStorage.removeItem(this.annotationsKey);
    this.readyPromise = null;
    this.db = null;
    await this.init();
  }

  uid(prefix) {
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  }

  async list(entity) {
    await this.init();
    if (this.mode === "rest") {
      const r = await fetch(`${this.restBase}/${entity}`);
      if (!r.ok) throw new Error(`Lỗi tải ${entity}`);
      return r.json();
    }
    return this.clone(this.db[entity] || []);
  }

  async getById(entity, id) {
    await this.init();
    if (this.mode === "rest") {
      const r = await fetch(`${this.restBase}/${entity}/${id}`);
      return r.ok ? r.json() : null;
    }
    const found = (this.db[entity] || []).find((item) => item.id === id);
    return found ? this.clone(found) : null;
  }

  async create(entity, payload) {
    await this.init();
    const record = { ...payload, id: payload.id || this.uid(entity.slice(0, 2)) };
    if (this.mode === "rest") {
      const r = await fetch(`${this.restBase}/${entity}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record)
      });
      return r.json();
    }
    if (!Array.isArray(this.db[entity])) this.db[entity] = [];
    this.db[entity].push(record);
    this.persist();
    return this.clone(record);
  }

  async update(entity, id, patch) {
    await this.init();
    if (this.mode === "rest") {
      const r = await fetch(`${this.restBase}/${entity}/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch)
      });
      return r.json();
    }
    const list = this.db[entity] || [];
    const idx = list.findIndex((item) => item.id === id);
    if (idx === -1) return null;
    list[idx] = { ...list[idx], ...patch, id };
    this.persist();
    return this.clone(list[idx]);
  }

  async remove(entity, id) {
    await this.init();
    if (this.mode === "rest") {
      await fetch(`${this.restBase}/${entity}/${id}`, { method: "DELETE" });
      return true;
    }
    this.db[entity] = (this.db[entity] || []).filter((item) => item.id !== id);
    this.persist();
    return true;
  }

  /* Tên viết tắt từ họ tên đầy đủ, dùng khi tài khoản thật chưa có hồ sơ demo sẵn */
  initialsOf(name) {
    const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
    const picked = parts.slice(-2);
    return picked.map((p) => p[0]).join("").toUpperCase() || "HS";
  }

  /* Domain Helpers */
  async getCurrentStudent() {
    const user = await this.getById("users", this.currentUserId);
    if (user) {
      // Có hồ sơ demo cục bộ khớp id — nếu đang đăng nhập tài khoản thật thì ghép tên/email thật lên trên,
      // giữ nguyên các số liệu minh họa còn lại (streak, targetScore...) để giao diện không bị trống.
      if (this.realUser) {
        return Object.assign({}, user, {
          name: this.realUser.name,
          email: this.realUser.email || user.email
        });
      }
      return user;
    }
    if (this.realUser) {
      // Tài khoản học sinh thật (mới lập hoặc chưa có dữ liệu demo riêng) — trả hồ sơ trống đúng với tài khoản này,
      // KHÔNG dùng lại dữ liệu của "Trần Đức Bảo" nữa.
      return {
        id: this.currentUserId,
        name: this.realUser.name,
        studentCode: "—",
        className: this.realClassName || "Chưa vào lớp",
        avatarInitials: this.initialsOf(this.realUser.name),
        streakDays: 0
      };
    }
    return { id: "u-sv-01", name: "Trần Đức Bảo", studentCode: "2551271125", className: "67ANM2", avatarInitials: "TB" };
  }

  // Tiến độ đọc (%) là dữ liệu RIÊNG của từng học sinh, tách khỏi "works" (nội dung tác phẩm dùng chung).
  async getWorks() {
    const works = await this.list("works");
    const mine = await this.getReadingProgress();
    const recordMap = Object.fromEntries(mine.map((p) => [p.workId, p]));
    return works.map((w) => {
      const rec = recordMap[w.id];
      return Object.assign({}, w, {
        progress: rec ? Number(rec.progress || 0) : 0,
        lastScrollPct: rec && typeof rec.lastScrollPct === "number" ? rec.lastScrollPct : (rec ? Number(rec.progress || 0) : 0),
        lastSectionIndex: rec && typeof rec.lastSectionIndex === "number" ? rec.lastSectionIndex : 0,
        lastReadAt: rec ? rec.updatedAt : null
      });
    });
  }
  async getReadingProgress() {
    const all = await this.list("readingProgress");
    return all.filter((p) => p.userId === this.currentUserId);
  }
  async setReadingProgress(workId, progress, extra = {}) {
    await this.init();
    const clamped = Math.max(0, Math.min(100, Math.round(progress)));
    if (!Array.isArray(this.db.readingProgress)) this.db.readingProgress = [];
    const idx = this.db.readingProgress.findIndex((p) => p.userId === this.currentUserId && p.workId === workId);
    const now = new Date().toISOString();
    const patch = {
      progress: clamped,
      updatedAt: now
    };
    if (typeof extra.lastScrollPct === "number") {
      patch.lastScrollPct = Math.max(0, Math.min(100, Math.round(extra.lastScrollPct)));
    }
    if (typeof extra.lastSectionIndex === "number") {
      patch.lastSectionIndex = Math.max(0, Math.floor(extra.lastSectionIndex));
    }
    if (idx === -1) {
      this.db.readingProgress.push(Object.assign({
        id: this.uid("rp"),
        userId: this.currentUserId,
        workId
      }, patch));
    } else {
      this.db.readingProgress[idx] = Object.assign({}, this.db.readingProgress[idx], patch);
    }
    this.persist();
    return clamped;
  }
  async getCharactersByWork(workId) {
    const all = await this.list("characters");
    return all.filter((c) => c.workId === workId);
  }
  // 3 hàm dưới đây là dữ liệu RIÊNG của từng học sinh (bài nộp, dàn ý, kết quả quiz),
  // nên luôn lọc theo đúng currentUserId — tránh hiện lẫn dữ liệu của tài khoản khác.
  async getOutlines() {
    const all = await this.list("outlines");
    return all.filter((o) => o.userId === this.currentUserId);
  }
  async getEssays() {
    const all = await this.list("essays");
    return all.filter((e) => e.userId === this.currentUserId);
  }
  async getRubrics() { return this.list("rubrics"); }
  async getQuizzes() { return this.list("quizzes"); }
  async getQuizResults() {
    const all = await this.list("quizResults");
    return all.filter((q) => q.userId === this.currentUserId);
  }

  /* Ghi chú đọc hiểu lưu riêng để giữ đúng 9 thực thể chuẩn trong db.json */
  getAnnotations(workId) {
    let all = [];
    try {
      all = JSON.parse(localStorage.getItem(this.annotationsKey) || "[]");
    } catch (_) {
      all = [];
    }
    if (!all.length) {
      all = [
        {
          id: "an-seed-1",
          workId: "w-chi-pheo",
          text: "Đối chiếu tiếng chửi mở đầu với tiếng chim hót buổi sáng để thấy bước chuyển tâm lý từ tha hóa sang tỉnh thức.",
          tag: "Luận điểm gợi ý",
          createdAt: "2026-12-21T10:20:00+07:00"
        }
      ];
      localStorage.setItem(this.annotationsKey, JSON.stringify(all));
    }
    return workId ? all.filter((a) => a.workId === workId) : all;
  }

  addAnnotation(workId, text, tag = "Ghi chú") {
    const all = this.getAnnotations();
    const item = { id: this.uid("an"), workId, text: text.trim(), tag, createdAt: new Date().toISOString() };
    all.unshift(item);
    localStorage.setItem(this.annotationsKey, JSON.stringify(all));
    return item;
  }

  deleteAnnotation(id) {
    const all = this.getAnnotations().filter((a) => a.id !== id);
    localStorage.setItem(this.annotationsKey, JSON.stringify(all));
    return true;
  }
}

window.vanflowAPI = new VanFlowAPI();
