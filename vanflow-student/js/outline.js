/**
 * Drag-and-Drop + Keyboard Accessible Outline Builder (student-outline.html)
 */
document.addEventListener("DOMContentLoaded", async () => {
  const api = window.vanflowAPI;
  const { escapeHTML, showToast } = window.VanFlowUI;

  const SECTIONS = [
    { key: "intro", label: "I. Mở bài", hint: "Dẫn dắt, giới thiệu tác giả, tác phẩm & luận đề" },
    { key: "body", label: "II. Thân bài", hint: "Triển khai các luận điểm, phân tích dẫn chứng & nghệ thuật" },
    { key: "conclusion", label: "III. Kết bài", hint: "Khái quát giá trị, nâng cao & liên hệ bản thân" }
  ];

  await api.init();
  const [works, allOutlines] = await Promise.all([api.getWorks(), api.getOutlines()]);
  const params = new URLSearchParams(window.location.search);
  let activeWorkId = params.get("work") || (works[0] && works[0].id);
  let currentOutline = null;
  let draggedId = null;

  const workSelect = document.getElementById("outline-work-select");
  const titleInput = document.getElementById("outline-title");
  const boardEl = document.getElementById("outline-board");
  const itemForm = document.getElementById("add-item-form");
  const countEl = document.getElementById("outline-item-count");

  workSelect.innerHTML = works.map((w) => `<option value="${escapeHTML(w.id)}">${escapeHTML(w.title)} — ${escapeHTML(w.author)}</option>`).join("");
  workSelect.value = activeWorkId;

  function loadOutlineForWork(workId) {
    activeWorkId = workId;
    const work = works.find((w) => w.id === workId);
    const existing = allOutlines.find((o) => o.workId === workId);
    if (existing) {
      currentOutline = JSON.parse(JSON.stringify(existing));
    } else {
      currentOutline = {
        id: null,
        workId,
        userId: api.currentUserId,
        title: `Dàn ý: ${work ? work.title : "Tác phẩm mới"}`,
        updatedAt: new Date().toISOString(),
        items: (work?.keyPoints || []).map((kp, i) => ({
          id: `oi-init-${Date.now()}-${i}`,
          section: i === 0 ? "intro" : i === work.keyPoints.length - 1 ? "conclusion" : "body",
          title: kp,
          note: "Bổ sung dẫn chứng cụ thể từ văn bản khi viết bài."
        }))
      };
    }
    titleInput.value = currentOutline.title;
    renderBoard();
  }

  function renderBoard() {
    const items = currentOutline.items || [];
    countEl.textContent = `${items.length} ý`;

    boardEl.innerHTML = SECTIONS.map((sec) => {
      const secItems = items.filter((i) => i.section === sec.key);
      return `
        <section class="outline-group" data-section="${sec.key}" aria-label="${sec.label}">
          <div class="outline-group-header">
            <div>
              <h3 style="font-size:1rem; margin:0; color:var(--text-primary);">${sec.label}</h3>
              <p style="font-size:var(--text-xs); color:var(--text-muted); margin:2px 0 0;">${sec.hint}</p>
            </div>
            <span class="badge badge-forest">${secItems.length} ý</span>
          </div>
          <div class="outline-dropzone" data-section="${sec.key}">
            ${secItems.length ? secItems.map((item) => `
              <article class="outline-item" draggable="true" data-item-id="${escapeHTML(item.id)}">
                <div class="drag-handle" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor"><circle cx="7" cy="5" r="1.4"/><circle cx="13" cy="5" r="1.4"/><circle cx="7" cy="10" r="1.4"/><circle cx="13" cy="10" r="1.4"/><circle cx="7" cy="15" r="1.4"/><circle cx="13" cy="15" r="1.4"/></svg>
                </div>
                <div class="outline-item-body">
                  <div class="outline-item-title">${escapeHTML(item.title)}</div>
                  ${item.note ? `<div class="outline-item-note">${escapeHTML(item.note)}</div>` : ""}
                </div>
                <div class="outline-controls">
                  <button type="button" class="btn btn-ghost btn-sm" data-move="up" data-id="${escapeHTML(item.id)}" aria-label="Di chuyển lên" title="Lên">↑</button>
                  <button type="button" class="btn btn-ghost btn-sm" data-move="down" data-id="${escapeHTML(item.id)}" aria-label="Di chuyển xuống" title="Xuống">↓</button>
                  <button type="button" class="btn btn-danger-soft btn-sm" data-delete="${escapeHTML(item.id)}" aria-label="Xóa ý" title="Xóa">×</button>
                </div>
              </article>
            `).join("") : `<div style="font-size:var(--text-xs); color:var(--text-muted); padding:0.75rem; text-align:center;">Kéo thả luận điểm vào đây hoặc thêm ý mới ở cột bên phải.</div>`}
          </div>
        </section>
      `;
    }).join("");

    bindDragEvents();
  }

  function moveItemToSection(itemId, targetSection) {
    const idx = currentOutline.items.findIndex((i) => i.id === itemId);
    if (idx === -1) return;
    const [item] = currentOutline.items.splice(idx, 1);
    item.section = targetSection;
    currentOutline.items.push(item);
    renderBoard();
  }

  function shiftItem(itemId, direction) {
    const items = currentOutline.items;
    const idx = items.findIndex((i) => i.id === itemId);
    if (idx === -1) return;
    const item = items[idx];
    const sameSecIndices = items
      .map((it, i) => (it.section === item.section ? i : -1))
      .filter((i) => i !== -1);
    const pos = sameSecIndices.indexOf(idx);
    if (direction === "up" && pos > 0) {
      const swapIdx = sameSecIndices[pos - 1];
      [items[idx], items[swapIdx]] = [items[swapIdx], items[idx]];
      renderBoard();
    } else if (direction === "down" && pos < sameSecIndices.length - 1) {
      const swapIdx = sameSecIndices[pos + 1];
      [items[idx], items[swapIdx]] = [items[swapIdx], items[idx]];
      renderBoard();
    } else {
      const sIdx = SECTIONS.findIndex((s) => s.key === item.section);
      const nextSecIdx = direction === "up" ? sIdx - 1 : sIdx + 1;
      if (nextSecIdx >= 0 && nextSecIdx < SECTIONS.length) {
        item.section = SECTIONS[nextSecIdx].key;
        renderBoard();
      }
    }
  }

  function bindDragEvents() {
    boardEl.querySelectorAll(".outline-item").forEach((el) => {
      el.addEventListener("dragstart", (e) => {
        draggedId = el.dataset.itemId;
        el.classList.add("dragging");
        e.dataTransfer.effectAllowed = "move";
        e.dataTransfer.setData("text/plain", draggedId);
      });
      el.addEventListener("dragend", () => {
        el.classList.remove("dragging");
        boardEl.querySelectorAll(".outline-group").forEach((g) => g.classList.remove("drag-over"));
      });
    });

    boardEl.querySelectorAll(".outline-group").forEach((group) => {
      group.addEventListener("dragover", (e) => {
        e.preventDefault();
        group.classList.add("drag-over");
      });
      group.addEventListener("dragleave", () => group.classList.remove("drag-over"));
      group.addEventListener("drop", (e) => {
        e.preventDefault();
        group.classList.remove("drag-over");
        const id = e.dataTransfer.getData("text/plain") || draggedId;
        if (id) moveItemToSection(id, group.dataset.section);
      });
    });
  }

  boardEl.addEventListener("click", (e) => {
    const moveBtn = e.target.closest("[data-move]");
    if (moveBtn) {
      shiftItem(moveBtn.dataset.id, moveBtn.dataset.move);
      return;
    }
    const delBtn = e.target.closest("[data-delete]");
    if (delBtn) {
      currentOutline.items = currentOutline.items.filter((i) => i.id !== delBtn.dataset.delete);
      renderBoard();
      showToast("Đã xóa ý khỏi dàn ý.");
    }
  });

  itemForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const section = document.getElementById("new-item-section").value;
    const title = document.getElementById("new-item-title").value.trim();
    const note = document.getElementById("new-item-note").value.trim();
    if (!title) return;
    currentOutline.items.push({ id: api.uid("oi"), section, title, note });
    itemForm.reset();
    renderBoard();
    showToast("Đã thêm luận điểm mới.");
  });

  document.getElementById("btn-save-outline").addEventListener("click", async () => {
    currentOutline.title = titleInput.value.trim() || "Dàn ý chưa đặt tên";
    currentOutline.updatedAt = new Date().toISOString();
    if (currentOutline.id) {
      const updated = await api.update("outlines", currentOutline.id, currentOutline);
      const idx = allOutlines.findIndex((o) => o.id === currentOutline.id);
      if (idx >= 0) allOutlines[idx] = updated;
    } else {
      const created = await api.create("outlines", currentOutline);
      currentOutline.id = created.id;
      allOutlines.push(created);
    }
    showToast("Đã lưu dàn ý thành công!");
  });

  document.getElementById("btn-export-md").addEventListener("click", () => {
    const mdLines = [`# ${titleInput.value.trim() || "Dàn ý bài viết"}`, ""];
    SECTIONS.forEach((sec) => {
      mdLines.push(`## ${sec.label}`);
      const list = (currentOutline.items || []).filter((i) => i.section === sec.key);
      if (!list.length) mdLines.push("- *(Trống)*");
      list.forEach((it) => {
        mdLines.push(`- **${it.title}**${it.note ? ` — ${it.note}` : ""}`);
      });
      mdLines.push("");
    });
    const blob = new Blob([mdLines.join("\n")], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `dan-y-${activeWorkId}.md`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Đã xuất tệp Markdown (.md).");
  });

  document.getElementById("btn-go-writing").addEventListener("click", () => {
    window.location.href = `./student-writing.html?work=${encodeURIComponent(activeWorkId)}`;
  });

  workSelect.addEventListener("change", () => loadOutlineForWork(workSelect.value));
  loadOutlineForWork(activeWorkId);
});
