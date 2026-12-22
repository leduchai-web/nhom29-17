/**
 * Reading View + Interactive Character Map + Annotations (student-work-view.html)
 */
document.addEventListener("DOMContentLoaded", async () => {
  const api = window.vanflowAPI;
  const { escapeHTML, formatDateVN, showToast } = window.VanFlowUI;

  await api.init();
  const works = await api.getWorks();
  const params = new URLSearchParams(window.location.search);
  let activeWorkId = params.get("work") || (works[0] && works[0].id);
  let readerFontSize = 17;
  let showHighlights = true;

  const tabsEl = document.getElementById("work-tabs");
  const articleEl = document.getElementById("reader-content");
  const metaEl = document.getElementById("work-meta");
  const keyPointsEl = document.getElementById("work-keypoints");
  const mapSvgEl = document.getElementById("character-map-svg");
  const charDetailEl = document.getElementById("character-detail");
  const noteListEl = document.getElementById("annotations-list");
  const noteForm = document.getElementById("annotation-form");

  function renderTabs() {
    tabsEl.innerHTML = works.map((w) => `
      <button type="button" role="tab" aria-selected="${w.id === activeWorkId}" class="pill-tab ${w.id === activeWorkId ? "active" : ""}" data-work-id="${escapeHTML(w.id)}">
        ${escapeHTML(w.title)}
      </button>
    `).join("");
  }

  function highlightDevices(paragraph) {
    let html = escapeHTML(paragraph.text);
    if (!showHighlights || !paragraph.devices?.length) return html;
    paragraph.devices.forEach((d) => {
      const target = escapeHTML(d.phrase);
      if (html.includes(target)) {
        html = html.replace(
          target,
          `<mark class="device-highlight" title="${escapeHTML(d.type + ": " + d.note)}" tabindex="0">${target}</mark>`
        );
      }
    });
    return html;
  }

  function renderCharacterMap(characters) {
    if (!characters.length) {
      mapSvgEl.innerHTML = '<text x="280" y="160" text-anchor="middle" fill="#636D66">Chưa có dữ liệu nhân vật</text>';
      return;
    }
    const charById = Object.fromEntries(characters.map((c) => [c.id, c]));

    const lines = [];
    characters.forEach((src) => {
      (src.relations || []).forEach((rel) => {
        const dst = charById[rel.to];
        if (!dst) return;
        const mx = (src.x + dst.x) / 2;
        const my = (src.y + dst.y) / 2 - 6;
        lines.push(`
          <line x1="${src.x}" y1="${src.y}" x2="${dst.x}" y2="${dst.y}" stroke="#C9BFA9" stroke-width="2" stroke-dasharray="5 4"/>
          <rect x="${mx - 58}" y="${my - 10}" width="116" height="19" rx="9" fill="#FFFDF9" stroke="#DDD3C0"/>
          <text x="${mx}" y="${my + 3}" text-anchor="middle" fill="#424B45" font-size="9.5" font-family="Inter, sans-serif" font-weight="600">${escapeHTML(rel.label)}</text>
        `);
      });
    });

    const nodes = characters.map((c, idx) => `
      <g class="char-node ${idx === 0 ? "selected" : ""}" data-char-id="${escapeHTML(c.id)}" role="button" tabindex="0" aria-label="Nhân vật ${escapeHTML(c.name)}">
        <circle cx="${c.x}" cy="${c.y}" r="${idx === 0 ? 34 : 27}" fill="${c.color}" stroke="#FAF6EE" stroke-width="2.5"/>
        <text x="${c.x}" y="${c.y + 4}" text-anchor="middle" fill="#FAF6EE" font-family="Georgia, serif" font-size="11.5" font-weight="700">${escapeHTML(c.name.split(" ").slice(-1)[0])}</text>
        <text x="${c.x}" y="${c.y + (idx === 0 ? 50 : 43)}" text-anchor="middle" fill="#1B3B2B" font-family="Inter, sans-serif" font-size="11" font-weight="700">${escapeHTML(c.name)}</text>
      </g>
    `).join("");

    mapSvgEl.innerHTML = lines.join("") + nodes;
    showCharacterDetail(characters[0]);

    mapSvgEl.querySelectorAll(".char-node").forEach((node) => {
      const selectNode = () => {
        mapSvgEl.querySelectorAll(".char-node").forEach((n) => n.classList.remove("selected"));
        node.classList.add("selected");
        const found = charById[node.dataset.charId];
        if (found) showCharacterDetail(found);
      };
      node.addEventListener("click", selectNode);
      node.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectNode();
        }
      });
    });
  }

  function showCharacterDetail(c) {
    charDetailEl.innerHTML = `
      <div class="row-between" style="margin-bottom:6px;">
        <strong style="font-family:var(--font-serif); font-size:1.05rem; color:var(--text-primary);">${escapeHTML(c.name)}</strong>
        <span class="badge badge-gold">${escapeHTML(c.role)}</span>
      </div>
      <p style="font-size:var(--text-sm); color:var(--text-secondary); margin:0;">${escapeHTML(c.traits)}</p>
    `;
  }

  function renderAnnotations() {
    const notes = api.getAnnotations(activeWorkId);
    if (!notes.length) {
      noteListEl.innerHTML = '<p style="font-size:var(--text-xs); color:var(--text-muted); margin:0;">Chưa có ghi chú nào cho tác phẩm này.</p>';
      return;
    }
    noteListEl.innerHTML = notes.map((n) => `
      <div class="annotation-item">
        <div class="row-between" style="margin-bottom:4px;">
          <span class="badge badge-forest">${escapeHTML(n.tag)}</span>
          <button type="button" class="btn btn-ghost btn-sm" data-del-note="${escapeHTML(n.id)}" aria-label="Xóa ghi chú">Xóa</button>
        </div>
        <p style="font-size:var(--text-sm); margin:0 0 4px;">${escapeHTML(n.text)}</p>
        <div style="font-size:0.72rem; color:var(--text-muted);">${formatDateVN(n.createdAt)}</div>
      </div>
    `).join("");
  }

  async function renderWork() {
    const work = works.find((w) => w.id === activeWorkId) || works[0];
    if (!work) return;
    activeWorkId = work.id;
    renderTabs();

    metaEl.innerHTML = `
      <div class="row" style="gap:0.5rem; margin-bottom:var(--space-2);">
        <span class="badge badge-forest">${escapeHTML(work.period)}</span>
        <span class="badge badge-gold">${escapeHTML(work.genre)}</span>
        <span class="badge">${escapeHTML(work.readingTime)}</span>
      </div>
      <h2 style="font-size:var(--text-xl); margin-bottom:4px;">${escapeHTML(work.title)}</h2>
      <p style="color:var(--text-muted); font-size:var(--text-sm); margin-bottom:var(--space-3);">Tác giả: <strong>${escapeHTML(work.author)}</strong> (${work.year})</p>
      <p style="font-size:var(--text-sm); margin:0;">${escapeHTML(work.summary)}</p>
    `;

    articleEl.style.setProperty("--reader-font-size", `${readerFontSize}px`);
    articleEl.innerHTML = work.excerpt.map((p) => `
      <p class="literary-paragraph">${highlightDevices(p)}</p>
      ${showHighlights && p.devices?.length ? `
        <div style="margin:-0.5rem 0 1.2rem; display:flex; flex-direction:column; gap:6px;">
          ${p.devices.map((d) => `
            <div style="font-size:var(--text-xs); background:var(--brand-accent-soft); color:var(--text-primary); padding:0.45rem 0.75rem; border-radius:var(--radius-sm);">
              <strong>${escapeHTML(d.type)}:</strong> "${escapeHTML(d.phrase)}" — ${escapeHTML(d.note)}
            </div>
          `).join("")}
        </div>
      ` : ""}
    `).join("");

    keyPointsEl.innerHTML = work.keyPoints.map((kp) => `<li style="margin-bottom:6px; font-size:var(--text-sm);">${escapeHTML(kp)}</li>`).join("");

    document.getElementById("link-to-outline").href = `./student-outline.html?work=${encodeURIComponent(work.id)}`;
    document.getElementById("link-to-writing").href = `./student-writing.html?work=${encodeURIComponent(work.id)}`;

    const characters = await api.getCharactersByWork(work.id);
    renderCharacterMap(characters);
    renderAnnotations();
  }

  tabsEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-work-id]");
    if (!btn) return;
    activeWorkId = btn.dataset.workId;
    renderWork();
  });

  document.getElementById("btn-font-dec").addEventListener("click", () => {
    readerFontSize = Math.max(14, readerFontSize - 1);
    articleEl.style.setProperty("--reader-font-size", `${readerFontSize}px`);
  });

  document.getElementById("btn-font-inc").addEventListener("click", () => {
    readerFontSize = Math.min(23, readerFontSize + 1);
    articleEl.style.setProperty("--reader-font-size", `${readerFontSize}px`);
  });

  document.getElementById("btn-toggle-highlights").addEventListener("click", (e) => {
    showHighlights = !showHighlights;
    e.currentTarget.textContent = showHighlights ? "Ẩn chú giải tu từ" : "Hiện chú giải tu từ";
    renderWork();
  });

  noteForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("annotation-text");
    const tag = document.getElementById("annotation-tag").value;
    if (!input.value.trim()) return;
    api.addAnnotation(activeWorkId, input.value, tag);
    input.value = "";
    renderAnnotations();
    showToast("Đã lưu ghi chú đọc hiểu.");
  });

  noteListEl.addEventListener("click", (e) => {
    const delBtn = e.target.closest("[data-del-note]");
    if (!delBtn) return;
    api.deleteAnnotation(delBtn.dataset.delNote);
    renderAnnotations();
    showToast("Đã xóa ghi chú.");
  });

  document.getElementById("btn-mark-read").addEventListener("click", async () => {
    const work = works.find((w) => w.id === activeWorkId);
    if (!work) return;
    const nextProgress = Math.min(100, Math.max(work.progress || 0, 100));
    work.progress = nextProgress;
    await api.update("works", work.id, { progress: nextProgress });
    showToast(`Đã đánh dấu hoàn thành đọc hiểu "${work.title}".`);
  });

  await renderWork();
});
