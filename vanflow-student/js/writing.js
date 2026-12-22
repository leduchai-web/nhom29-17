/**
 * Essay Editor synced with Outline & Rubric Checklist (student-writing.html)
 */
document.addEventListener("DOMContentLoaded", async () => {
  const api = window.vanflowAPI;
  const { escapeHTML, formatDateVN, showToast } = window.VanFlowUI;

  await api.init();
  const [works, outlines, essays, rubrics] = await Promise.all([
    api.getWorks(),
    api.getOutlines(),
    api.getEssays(),
    api.getRubrics()
  ]);

  const params = new URLSearchParams(window.location.search);
  let activeWorkId = params.get("work") || (works[0] && works[0].id);
  let currentEssay = null;

  const workSelect = document.getElementById("writing-work-select");
  const titleInput = document.getElementById("essay-title");
  const editor = document.getElementById("essay-content");
  const wordCountEl = document.getElementById("word-count");
  const readTimeEl = document.getElementById("reading-time");
  const statusBadgeEl = document.getElementById("essay-status-badge");
  const promptEl = document.getElementById("writing-prompt");
  const outlineRefEl = document.getElementById("outline-reference");
  const rubricListEl = document.getElementById("rubric-checklist");
  const rubricScoreEl = document.getElementById("rubric-total-score");
  const feedbackBoxEl = document.getElementById("teacher-feedback-box");

  workSelect.innerHTML = works.map((w) => `<option value="${escapeHTML(w.id)}">${escapeHTML(w.title)} — ${escapeHTML(w.author)}</option>`).join("");
  workSelect.value = activeWorkId;

  function updateStats() {
    const words = editor.value.trim() ? editor.value.trim().split(/\s+/).length : 0;
    wordCountEl.textContent = `${words} từ`;
    readTimeEl.textContent = `~${Math.max(1, Math.ceil(words / 200))} phút đọc`;
  }

  function renderRubric(checkedIds = []) {
    rubricListEl.innerHTML = rubrics.map((r) => `
      <div class="rubric-row">
        <label>
          <input type="checkbox" value="${escapeHTML(r.id)}" data-points="${r.maxPoints}" ${checkedIds.includes(r.id) ? "checked" : ""}>
          <span>${escapeHTML(r.label)} <span style="color:var(--brand-accent); font-weight:700;">(${r.maxPoints}đ)</span></span>
        </label>
        <div style="font-size:var(--text-xs); color:var(--text-muted); padding-left:1.5rem;">${escapeHTML(r.hint)}</div>
      </div>
    `).join("");
    recalcRubric();
  }

  function recalcRubric() {
    let total = 0;
    rubricListEl.querySelectorAll("input[type='checkbox']:checked").forEach((cb) => {
      total += parseFloat(cb.dataset.points || "0");
    });
    rubricScoreEl.textContent = `${total.toFixed(1)} / 10.0 điểm tự đánh giá`;
  }

  function loadWorkEssay(workId) {
    activeWorkId = workId;
    const work = works.find((w) => w.id === workId);
    promptEl.textContent = work ? work.writingPrompt : "";

    const matchedOutline = outlines.find((o) => o.workId === workId);
    if (matchedOutline && matchedOutline.items?.length) {
      outlineRefEl.innerHTML = matchedOutline.items.map((it) => `
        <li style="margin-bottom:6px; font-size:var(--text-xs);">
          <span class="badge ${it.section === "intro" ? "badge-forest" : it.section === "body" ? "badge-gold" : "badge-info"}" style="margin-right:4px;">
            ${it.section === "intro" ? "Mở" : it.section === "body" ? "Thân" : "Kết"}
          </span>
          <strong>${escapeHTML(it.title)}</strong>
        </li>
      `).join("");
    } else {
      outlineRefEl.innerHTML = '<li style="font-size:var(--text-xs); color:var(--text-muted);">Chưa có dàn ý đã lưu cho tác phẩm này.</li>';
    }

    const existing = essays.find((e) => e.workId === workId);
    if (existing) {
      currentEssay = JSON.parse(JSON.stringify(existing));
    } else {
      currentEssay = {
        id: null,
        workId,
        userId: api.currentUserId,
        outlineId: matchedOutline ? matchedOutline.id : null,
        title: work ? `Bài viết cảm nhận: ${work.title}` : "Bài viết mới",
        content: "",
        status: "draft",
        updatedAt: new Date().toISOString(),
        checkedRubric: [],
        teacherFeedback: null
      };
    }

    titleInput.value = currentEssay.title;
    editor.value = currentEssay.content;
    statusBadgeEl.textContent = currentEssay.status === "submitted" ? "Đã nộp bài" : "Bản nháp";
    statusBadgeEl.className = `badge ${currentEssay.status === "submitted" ? "badge-success" : "badge-warning"}`;
    renderRubric(currentEssay.checkedRubric || []);
    updateStats();

    if (currentEssay.teacherFeedback) {
      const fb = currentEssay.teacherFeedback;
      feedbackBoxEl.innerHTML = `
        <div class="card" style="background:var(--brand-primary-soft); border-color:var(--forest-600);">
          <div class="row-between" style="margin-bottom:6px;">
            <strong style="color:var(--text-primary);">Nhận xét từ ${escapeHTML(fb.reviewer)}</strong>
            <span class="badge badge-success">${fb.score}/10 điểm</span>
          </div>
          <p style="font-size:var(--text-sm); margin:0 0 4px;">${escapeHTML(fb.comment)}</p>
          <div style="font-size:var(--text-xs); color:var(--text-muted);">Chấm ngày ${formatDateVN(fb.reviewedAt)}</div>
        </div>
      `;
    } else {
      feedbackBoxEl.innerHTML = "";
    }
  }

  async function saveEssay(status) {
    const checked = [...rubricListEl.querySelectorAll("input[type='checkbox']:checked")].map((cb) => cb.value);
    const wordCount = editor.value.trim() ? editor.value.trim().split(/\s+/).length : 0;
    if (status === "submitted" && wordCount < 30) {
      showToast("Bài viết cần ít nhất 30 từ trước khi nộp.");
      return;
    }

    currentEssay.title = titleInput.value.trim() || "Bài viết không tiêu đề";
    currentEssay.content = editor.value;
    currentEssay.status = status;
    currentEssay.checkedRubric = checked;
    currentEssay.updatedAt = new Date().toISOString();

    if (currentEssay.id) {
      const updated = await api.update("essays", currentEssay.id, currentEssay);
      const idx = essays.findIndex((e) => e.id === currentEssay.id);
      if (idx >= 0) essays[idx] = updated;
    } else {
      const created = await api.create("essays", currentEssay);
      currentEssay.id = created.id;
      essays.push(created);
    }

    statusBadgeEl.textContent = status === "submitted" ? "Đã nộp bài" : "Bản nháp";
    statusBadgeEl.className = `badge ${status === "submitted" ? "badge-success" : "badge-warning"}`;
    showToast(status === "submitted" ? "Đã nộp bài luận thành công!" : "Đã lưu bản nháp vào hệ thống.");
  }

  editor.addEventListener("input", updateStats);
  rubricListEl.addEventListener("change", recalcRubric);
  workSelect.addEventListener("change", () => loadWorkEssay(workSelect.value));
  document.getElementById("btn-save-draft").addEventListener("click", () => saveEssay("draft"));
  document.getElementById("btn-submit-essay").addEventListener("click", () => saveEssay("submitted"));

  loadWorkEssay(activeWorkId);
});
