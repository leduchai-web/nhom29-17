/* VănFlow — bảng dữ liệu CRUD: tìm kiếm, lọc, sắp xếp, chọn hàng loạt, hoàn tác. */
window.DataTable = (function () {
  function create(container, cfg) {
    const state = { search: "", filters: {}, sort: cfg.sort || null, selected: new Set(), includeArchived: false };
    let rows = [];

    function shell() {
      const filterHtml = (cfg.filters || []).map(f =>
        '<select class="select" data-filter="' + f.key + '" style="width:auto;min-width:150px" aria-label="' + VF.esc(f.label) + '">' +
        '<option value="all">' + VF.esc(f.label) + ": tất cả</option>" +
        f.options.map(o => '<option value="' + VF.esc(o.value) + '">' + VF.esc(o.label) + "</option>").join("") + "</select>"
      ).join("");
      container.innerHTML =
        '<div class="row wrap between mb-2" style="gap:12px">' +
        '<div class="row wrap" style="gap:10px;flex:1">' +
        '<div class="search-box" style="min-width:220px;flex:1;max-width:340px"><input class="input" id="dt-search" placeholder="' + VF.esc(cfg.searchPlaceholder || "Tìm kiếm…") + '" aria-label="Tìm kiếm"></div>' +
        filterHtml +
        '<label class="check" style="align-items:center"><input type="checkbox" id="dt-archived"> Hiện lưu trữ</label>' +
        "</div>" +
        (cfg.onCreate ? '<button class="btn btn-primary" id="dt-create">' + VF.esc(cfg.createLabel || "+ Thêm mới") + "</button>" : "") +
        "</div>" +
        '<div id="dt-bulk"></div>' +
        '<div class="table-wrap"><table class="table"><thead><tr id="dt-head"></tr></thead><tbody id="dt-body"></tbody></table></div>' +
        '<div id="dt-foot" class="small muted mt-2"></div>';

      VF.qs("#dt-search", container).addEventListener("input", VF.debounce(e => { state.search = e.target.value; state.selected.clear(); reload(); }, 220));
      VF.qsa("[data-filter]", container).forEach(s => s.addEventListener("change", () => { state.filters[s.getAttribute("data-filter")] = s.value; state.selected.clear(); reload(); }));
      VF.qs("#dt-archived", container).addEventListener("change", e => { state.includeArchived = e.target.checked; reload(); });
      if (cfg.onCreate) VF.qs("#dt-create", container).addEventListener("click", cfg.onCreate);
    }

    function head() {
      const cols = cfg.columns;
      VF.qs("#dt-head", container).innerHTML =
        (cfg.bulk !== false ? '<th style="width:36px"><input type="checkbox" class="row-check" id="dt-all" aria-label="Chọn tất cả"></th>' : "") +
        cols.map(c => {
          const sorted = state.sort && state.sort.key === c.key;
          const arrow = sorted ? (state.sort.dir === "desc" ? "▼" : "▲") : "↕";
          return '<th class="' + (c.sortable ? "sortable" : "") + (sorted ? " sorted" : "") + '" data-sort="' + (c.sortable ? c.key : "") + '">' + VF.esc(c.label) + (c.sortable ? ' <span class="arrow">' + arrow + "</span>" : "") + "</th>";
        }).join("") +
        (cfg.rowActions ? '<th class="right">Thao tác</th>' : "");
      VF.qsa("[data-sort]", container).forEach(th => {
        const key = th.getAttribute("data-sort"); if (!key) return;
        th.addEventListener("click", () => {
          if (state.sort && state.sort.key === key) state.sort.dir = state.sort.dir === "asc" ? "desc" : "asc";
          else state.sort = { key, dir: "asc" };
          reload();
        });
      });
      const all = VF.qs("#dt-all", container);
      if (all) all.addEventListener("change", () => {
        if (all.checked) rows.forEach(r => state.selected.add(r.id)); else state.selected.clear();
        renderBody(); renderBulk();
      });
    }

    async function reload() {
      const body = VF.qs("#dt-body", container);
      body.innerHTML = '<tr><td colspan="20" style="padding:24px">' + VF.loadingState(3) + "</td></tr>";
      try {
        rows = await API.list(cfg.collection, { search: state.search, filters: state.filters, sort: state.sort, includeArchived: state.includeArchived });
        head(); renderBody(); renderBulk();
        VF.qs("#dt-foot", container).textContent = rows.length + " bản ghi" + (state.search || Object.values(state.filters).some(v => v && v !== "all") ? " (đã lọc)" : "");
      } catch (e) {
        body.innerHTML = '<tr><td colspan="20">' + VF.emptyState("⚠", "Lỗi tải dữ liệu", e.message) + "</td></tr>";
      }
    }

    function renderBody() {
      const body = VF.qs("#dt-body", container);
      if (!rows.length) { body.innerHTML = '<tr><td colspan="20">' + VF.emptyState(cfg.emptyIcon || "🗂", cfg.emptyTitle || "Chưa có dữ liệu", cfg.emptySub || "Thử đổi bộ lọc hoặc thêm bản ghi mới.") + "</td></tr>"; return; }
      body.innerHTML = rows.map(r => {
        const sel = state.selected.has(r.id);
        return '<tr data-id="' + r.id + '" class="' + (sel ? "selected" : "") + '">' +
          (cfg.bulk !== false ? '<td><input type="checkbox" class="row-check" data-check="' + r.id + '" ' + (sel ? "checked" : "") + ' aria-label="Chọn hàng"></td>' : "") +
          cfg.columns.map(c => "<td>" + (c.render ? c.render(r) : VF.esc(r[c.key])) + "</td>").join("") +
          (cfg.rowActions ? '<td><div class="actions">' + cfg.rowActions(r) + "</div></td>" : "") +
          "</tr>";
      }).join("");
      VF.qsa("[data-check]", body).forEach(cb => cb.addEventListener("change", () => {
        const id = cb.getAttribute("data-check");
        if (cb.checked) state.selected.add(id); else state.selected.delete(id);
        cb.closest("tr").classList.toggle("selected", cb.checked); renderBulk();
      }));
      VF.qsa("[data-action]", body).forEach(b => b.addEventListener("click", () => {
        const id = b.closest("tr").getAttribute("data-id");
        const row = rows.find(r => r.id === id);
        cfg.onAction && cfg.onAction(b.getAttribute("data-action"), row, api);
      }));
      if (cfg.onRowClick) VF.qsa("tbody tr", body).forEach(tr => tr.addEventListener("click", e => {
        if (e.target.closest("button,input,a")) return;
        cfg.onRowClick(rows.find(r => r.id === tr.getAttribute("data-id")));
      }));
    }

    function renderBulk() {
      const el = VF.qs("#dt-bulk", container);
      if (!state.selected.size) { el.innerHTML = ""; return; }
      el.innerHTML = '<div class="panel-note blue mb-2 row between wrap"><span>Đã chọn <b>' + state.selected.size + "</b> bản ghi.</span>" +
        '<div class="row">' + (cfg.bulkActions || []).map(a => '<button class="btn btn-sm ' + (a.danger ? "btn-soft-danger" : "btn-outline") + '" data-bulk="' + a.key + '">' + VF.esc(a.label) + "</button>").join("") +
        '<button class="btn btn-ghost btn-sm" data-bulk-clear>Bỏ chọn</button></div></div>';
      VF.qsa("[data-bulk]", el).forEach(b => b.addEventListener("click", () => cfg.onBulk && cfg.onBulk(b.getAttribute("data-bulk"), Array.from(state.selected), api)));
      VF.qs("[data-bulk-clear]", el).addEventListener("click", () => { state.selected.clear(); renderBody(); renderBulk(); });
    }

    const api = {
      reload,
      clearSelection: () => { state.selected.clear(); renderBody(); renderBulk(); },
      getRows: () => rows
    };
    shell(); reload();
    return api;
  }
  return { create };
})();
