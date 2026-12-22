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
    this.currentUserId = "u-sv-01";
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
    return this.readyPromise;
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

  /* Domain Helpers */
  async getCurrentStudent() {
    const user = await this.getById("users", this.currentUserId);
    return user || { id: "u-sv-01", name: "Trần Đức Bảo", studentCode: "2551271125", className: "67ANM2", avatarInitials: "TB" };
  }

  async getWorks() { return this.list("works"); }
  async getCharactersByWork(workId) {
    const all = await this.list("characters");
    return all.filter((c) => c.workId === workId);
  }
  async getOutlines() { return this.list("outlines"); }
  async getEssays() { return this.list("essays"); }
  async getRubrics() { return this.list("rubrics"); }
  async getQuizzes() { return this.list("quizzes"); }
  async getQuizResults() { return this.list("quizResults"); }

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
