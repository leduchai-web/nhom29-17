/**
 * Interactive Quiz Module with Timer, Explanations & History (student-quiz.html)
 */
document.addEventListener("DOMContentLoaded", async () => {
  const api = window.vanflowAPI;
  const { escapeHTML, formatDateVN, showToast } = window.VanFlowUI;

  await api.init();
  const quizzes = await api.getQuizzes();
  let results = await api.getQuizResults();

  let activeQuiz = quizzes[0] || null;
  let currentQuestions = [];
  let answers = {};
  let submitted = false;
  let timerId = null;
  let secondsElapsed = 0;

  const listEl = document.getElementById("quiz-selector");
  const titleEl = document.getElementById("active-quiz-title");
  const metaEl = document.getElementById("active-quiz-meta");
  const timerEl = document.getElementById("quiz-timer");
  const bodyEl = document.getElementById("quiz-questions-wrap");
  const resultEl = document.getElementById("quiz-result-banner");
  const submitBtn = document.getElementById("btn-submit-quiz");
  const retryWrongBtn = document.getElementById("btn-retry-wrong");
  const restartBtn = document.getElementById("btn-restart-quiz");
  const historyBodyEl = document.getElementById("quiz-history-tbody");

  function fmtTime(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  function startTimer() {
    clearInterval(timerId);
    secondsElapsed = 0;
    timerEl.textContent = fmtTime(0);
    timerId = setInterval(() => {
      if (submitted) return;
      secondsElapsed += 1;
      timerEl.textContent = fmtTime(secondsElapsed);
    }, 1000);
  }

  function renderSelector() {
    listEl.innerHTML = quizzes.map((q) => `
      <button type="button" class="pill-tab ${activeQuiz && q.id === activeQuiz.id ? "active" : ""}" data-quiz-id="${escapeHTML(q.id)}">
        ${escapeHTML(q.title)}
      </button>
    `).join("");
  }

  function renderHistory() {
    const map = Object.fromEntries(quizzes.map((q) => [q.id, q.title]));
    if (!results.length) {
      historyBodyEl.innerHTML = '<tr><td colspan="4" style="text-align:center; color:var(--text-muted);">Chưa có lượt làm bài nào.</td></tr>';
      return;
    }
    historyBodyEl.innerHTML = [...results].reverse().map((r) => `
      <tr>
        <td><strong>${escapeHTML(map[r.quizId] || r.quizId)}</strong></td>
        <td>${r.correctCount}/${r.total}</td>
        <td><span class="badge ${r.score >= 8 ? "badge-success" : r.score >= 6.5 ? "badge-gold" : "badge-danger"}">${Number(r.score).toFixed(1)}</span></td>
        <td style="color:var(--text-muted);">${fmtTime(r.durationSec || 0)} • ${formatDateVN(r.takenAt)}</td>
      </tr>
    `).join("");
  }

  function renderQuestions() {
    if (!activeQuiz) return;
    titleEl.textContent = activeQuiz.title;
    metaEl.textContent = `${currentQuestions.length} câu hỏi • Thời gian gợi ý: ${activeQuiz.durationMinutes} phút`;
    const letters = ["A", "B", "C", "D"];

    bodyEl.innerHTML = currentQuestions.map((q, qIdx) => {
      const chosen = answers[q.id];
      return `
        <article class="card" style="padding:var(--space-4);">
          <div style="font-size:var(--text-xs); font-weight:700; color:var(--brand-accent); margin-bottom:4px;">Câu ${qIdx + 1}</div>
          <h3 style="font-size:1.02rem; margin-bottom:var(--space-3);">${escapeHTML(q.question)}</h3>
          <div class="stack-sm">
            ${q.options.map((opt, optIdx) => {
              let cls = "quiz-option";
              if (!submitted && chosen === optIdx) cls += " selected";
              if (submitted) {
                if (optIdx === q.correctIndex) cls += " correct";
                else if (chosen === optIdx && chosen !== q.correctIndex) cls += " wrong";
              }
              return `
                <button type="button" class="${cls}" ${submitted ? "disabled" : ""} data-qid="${escapeHTML(q.id)}" data-opt="${optIdx}">
                  <span class="quiz-letter">${letters[optIdx] || optIdx + 1}</span>
                  <span>${escapeHTML(opt)}</span>
                </button>
              `;
            }).join("")}
          </div>
          ${submitted ? `
            <div style="margin-top:var(--space-3); padding:0.7rem 0.9rem; border-radius:var(--radius-md); background:var(--bg-page); border-left:3px solid ${chosen === q.correctIndex ? "var(--status-success)" : "var(--status-danger)"}; font-size:var(--text-xs);">
              <strong>Giải thích:</strong> ${escapeHTML(q.explanation)}
            </div>
          ` : ""}
        </article>
      `;
    }).join("");
  }

  function loadQuiz(quiz, customSubset = null) {
    activeQuiz = quiz;
    currentQuestions = customSubset || quiz.questions;
    answers = {};
    submitted = false;
    resultEl.innerHTML = "";
    submitBtn.style.display = "inline-flex";
    retryWrongBtn.style.display = "none";
    renderSelector();
    renderQuestions();
    startTimer();
  }

  listEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-quiz-id]");
    if (!btn) return;
    const found = quizzes.find((q) => q.id === btn.dataset.quizId);
    if (found) loadQuiz(found);
  });

  bodyEl.addEventListener("click", (e) => {
    if (submitted) return;
    const optBtn = e.target.closest("[data-qid]");
    if (!optBtn) return;
    answers[optBtn.dataset.qid] = Number(optBtn.dataset.opt);
    renderQuestions();
  });

  submitBtn.addEventListener("click", async () => {
    if (!currentQuestions.length || submitted) return;
    const unanswered = currentQuestions.filter((q) => answers[q.id] === undefined).length;
    if (unanswered > 0) {
      showToast(`Còn ${unanswered} câu chưa chọn đáp án — hệ thống vẫn chấm điểm các câu đã chọn.`);
    }
    submitted = true;
    clearInterval(timerId);
    const correctCount = currentQuestions.filter((q) => answers[q.id] === q.correctIndex).length;
    const score = Number(((correctCount / currentQuestions.length) * 10).toFixed(1));
    const wrongSubset = currentQuestions.filter((q) => answers[q.id] !== q.correctIndex);

    const record = await api.create("quizResults", {
      quizId: activeQuiz.id,
      userId: api.currentUserId,
      score,
      correctCount,
      total: currentQuestions.length,
      durationSec: secondsElapsed,
      takenAt: new Date().toISOString()
    });
    results.push(record);

    resultEl.innerHTML = `
      <div class="card" style="background:${score >= 8 ? "var(--status-success-bg)" : score >= 5 ? "var(--brand-accent-soft)" : "var(--status-danger-bg)"}; border-color:var(--border-strong);">
        <div class="row-between">
          <div>
            <h3 style="margin:0 0 4px;">Kết quả: ${score}/10 điểm (${correctCount}/${currentQuestions.length} câu đúng)</h3>
            <p style="font-size:var(--text-sm); margin:0;">Thời gian hoàn thành: ${fmtTime(secondsElapsed)}. Xem phần giải thích ngay bên dưới từng câu hỏi.</p>
          </div>
          <span class="badge ${score >= 8 ? "badge-success" : "badge-gold"}">${score >= 8 ? "Xuất sắc" : score >= 6.5 ? "Đạt yêu cầu" : "Cần ôn thêm"}</span>
        </div>
      </div>
    `;

    submitBtn.style.display = "none";
    if (wrongSubset.length > 0) {
      retryWrongBtn.style.display = "inline-flex";
      retryWrongBtn.onclick = () => loadQuiz(activeQuiz, wrongSubset);
    }
    renderQuestions();
    renderHistory();
    showToast(`Đã lưu kết quả Quiz: ${score}/10 điểm.`);
  });

  restartBtn.addEventListener("click", () => {
    if (activeQuiz) loadQuiz(activeQuiz);
  });

  renderHistory();
  if (activeQuiz) loadQuiz(activeQuiz);
});
