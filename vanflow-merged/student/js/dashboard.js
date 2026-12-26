/**
 * Dashboard Logic (student-dashboard.html)
 */
document.addEventListener("DOMContentLoaded", async () => {
  const api = window.vanflowAPI;
  const { escapeHTML, formatDateVN, showToast } = window.VanFlowUI;

  async function render() {
    await api.init();
    const [student, works, outlines, essays, quizzes, results] = await Promise.all([
      api.getCurrentStudent(),
      api.getWorks(),
      api.getOutlines(),
      api.getEssays(),
      api.getQuizzes(),
      api.getQuizResults()
    ]);

    const avgProgress = works.length
      ? Math.round(works.reduce((sum, w) => sum + (w.progress || 0), 0) / works.length)
      : 0;
    const submittedCount = essays.filter((e) => e.status === "submitted").length;
    const avgQuiz = results.length
      ? (results.reduce((sum, r) => sum + Number(r.score || 0), 0) / results.length).toFixed(1)
      : "—";

    document.getElementById("greeting-name").textContent = student.name;
    const classEl = document.getElementById("greeting-class");
    // Chỉ hiện tên lớp khi học sinh đã thực sự vào một lớp cụ thể (không hiện khi chưa vào lớp / dữ liệu demo gốc không có lớp).
    classEl.textContent = (student.className && student.className !== "Chưa vào lớp") ? ` - ${student.className}` : "";
    document.getElementById("kpi-progress").textContent = `${avgProgress}%`;
    document.getElementById("kpi-outlines").textContent = String(outlines.length);
    document.getElementById("kpi-essays").textContent = `${submittedCount}/${essays.length}`;
    document.getElementById("kpi-quiz").textContent = avgQuiz === "—" ? "—" : `${avgQuiz}/10`;
    document.getElementById("kpi-streak").textContent = `Chuỗi ${student.streakDays || 1} ngày học liên tiếp`;

    // Render work progress list
    const worksBox = document.getElementById("works-progress-list");
    worksBox.innerHTML = works.map((w) => {
      const pct = Number(w.progress || 0);
      const ctaLabel = pct >= 100 ? "Đọc lại" : pct > 0 ? "Đọc tiếp" : "Bắt đầu đọc";
      return `
      <article style="padding: 0.9rem 0; border-bottom: 1px solid var(--border-color);">
        <div class="row-between" style="margin-bottom: 0.45rem;">
          <div>
            <a href="./student-work-view.html?work=${encodeURIComponent(w.id)}" style="font-family: var(--font-serif); font-weight: 700; color: var(--text-primary); font-size: 1.02rem;">
              ${escapeHTML(w.title)}
            </a>
            <div style="font-size: var(--text-xs); color: var(--text-muted);">${escapeHTML(w.author)} • ${escapeHTML(w.genre)} • Hạn: ${formatDateVN(w.dueDate)}</div>
          </div>
          <div class="row" style="gap: 0.5rem;">
            <span class="badge ${pct >= 70 ? "badge-success" : pct >= 40 ? "badge-gold" : "badge-info"}">${pct}%</span>
            <a class="btn btn-secondary btn-sm" href="./student-work-view.html?work=${encodeURIComponent(w.id)}">${ctaLabel}</a>
          </div>
        </div>
        <div class="progress-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="Tiến độ ${escapeHTML(w.title)}">
          <div class="progress-fill" style="width:${pct}%"></div>
        </div>
      </article>
    `;
    }).join("");

    // Render deadlines & next tasks
    const deadlineBox = document.getElementById("deadline-list");
    const sorted = [...works].sort((a, b) => (a.dueDate || "").localeCompare(b.dueDate || ""));
    deadlineBox.innerHTML = sorted.map((w) => `
      <div class="row-between" style="padding: 0.65rem 0.85rem; border: 1px solid var(--border-color); border-radius: var(--radius-md); background: var(--bg-page);">
        <div>
          <div style="font-weight: 600; font-size: var(--text-sm); color: var(--text-primary);">${escapeHTML(w.title)}</div>
          <div style="font-size: var(--text-xs); color: var(--text-muted);">Hạn nộp bài viết: ${formatDateVN(w.dueDate)}</div>
        </div>
        <a href="./student-outline.html?work=${encodeURIComponent(w.id)}" class="badge badge-gold">Lập dàn ý</a>
      </div>
    `).join("");

    // Render recent quiz results table
    const quizMap = Object.fromEntries(quizzes.map((q) => [q.id, q.title]));
    const tbody = document.getElementById("recent-quiz-tbody");
    if (!results.length) {
      tbody.innerHTML = '<tr><td colspan="4" style="color:var(--text-muted); text-align:center;">Chưa có lịch sử làm bài.</td></tr>';
    } else {
      tbody.innerHTML = [...results].reverse().slice(0, 5).map((r) => `
        <tr>
          <td><strong>${escapeHTML(quizMap[r.quizId] || r.quizId)}</strong></td>
          <td>${r.correctCount}/${r.total} câu</td>
          <td><span class="badge ${r.score >= 8 ? "badge-success" : r.score >= 6.5 ? "badge-gold" : "badge-danger"}">${Number(r.score).toFixed(1)} điểm</span></td>
          <td style="color: var(--text-muted);">${formatDateVN(r.takenAt)}</td>
        </tr>
      `).join("");
    }

    // Recent essay status
    const essayBox = document.getElementById("recent-essays-list");
    if (!essays.length) {
      essayBox.innerHTML = '<p style="color:var(--text-muted); font-size:var(--text-sm);">Chưa có bài viết nào. Hãy bắt đầu tại mục Viết bài.</p>';
    } else {
      essayBox.innerHTML = [...essays].reverse().slice(0, 3).map((e) => `
        <div style="padding:0.75rem; border:1px solid var(--border-color); border-radius:var(--radius-md); background:var(--bg-page);">
          <div class="row-between" style="margin-bottom:4px;">
            <strong style="font-size:var(--text-sm); color:var(--text-primary);">${escapeHTML(e.title)}</strong>
            <span class="badge ${e.status === "submitted" ? "badge-success" : "badge-warning"}">${e.status === "submitted" ? "Đã nộp" : "Bản nháp"}</span>
          </div>
          <div style="font-size:var(--text-xs); color:var(--text-muted);">
            Cập nhật: ${formatDateVN(e.updatedAt)}
            ${e.teacherFeedback ? ` • Điểm GV: <strong>${e.teacherFeedback.score}/10</strong>` : ""}
          </div>
        </div>
      `).join("");
    }
  }

  document.getElementById("btn-reset-demo")?.addEventListener("click", async () => {
    await api.resetDemoData();
    await render();
    showToast("Đã khôi phục dữ liệu demo gốc từ db.json.");
  });

  // Đồng bộ trực tiếp khi tiến độ đọc được cập nhật từ tab Đọc hiểu tác phẩm
  window.addEventListener("storage", async (e) => {
    if (e.key === api.storageKey) {
      api.readyPromise = null;
      await render();
    }
  });

  await render();
});
