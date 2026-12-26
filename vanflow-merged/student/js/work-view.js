/**
 * Reading View + Auto-Tracking Reading Progress + Interactive Character Map + Annotations
 * (student-work-view.html)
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
  let showAnalysis = true;

  // Reading progress tracking state
  let scrollRafId = null;
  let saveTimer = null;
  let lastLivePct = 0;
  let lastActiveSectionIdx = 0;
  let isSwitchingWork = false;
  let completedToastShownFor = new Set();

  const tabsEl = document.getElementById("work-tabs");
  const articleEl = document.getElementById("reader-content");
  const metaEl = document.getElementById("work-meta");
  const tocEl = document.getElementById("reader-toc");
  const resumeBannerEl = document.getElementById("resume-banner");
  const keyPointsEl = document.getElementById("work-keypoints");
  const artisticEl = document.getElementById("work-artistic-features");
  const artisticCardEl = document.getElementById("work-artistic-card");
  const questionsEl = document.getElementById("work-questions");
  const questionsCardEl = document.getElementById("work-questions-card");
  const mapSvgEl = document.getElementById("character-map-svg");
  const charDetailEl = document.getElementById("character-detail");
  const noteListEl = document.getElementById("annotations-list");
  const noteForm = document.getElementById("annotation-form");

  // Sticky progress HUD elements
  const progressBarWrapEl = document.getElementById("reading-progress-bar-wrap");
  const progressRoleEl = document.getElementById("reading-progress-role");
  const progressFillEl = document.getElementById("reading-progress-fill");
  const hudTitleEl = document.getElementById("hud-work-title");
  const hudSectionEl = document.getElementById("hud-section-label");
  const hudSavedBadgeEl = document.getElementById("hud-saved-badge");
  const hudLivePctEl = document.getElementById("hud-live-pct");
  const endStatusEl = document.getElementById("reader-end-status");

  function getActiveWork() {
    return works.find((w) => w.id === activeWorkId) || works[0];
  }

  function renderTabs() {
    tabsEl.innerHTML = works.map((w) => {
      const pct = Number(w.progress || 0);
      return `
        <button type="button" role="tab" aria-selected="${w.id === activeWorkId}" class="pill-tab ${w.id === activeWorkId ? "active" : ""}" data-work-id="${escapeHTML(w.id)}">
          ${escapeHTML(w.title)}<span class="tab-pct" data-tab-pct="${escapeHTML(w.id)}">${pct}%</span>
        </button>
      `;
    }).join("");
  }

  function updateTabBadge(workId, pct) {
    const badge = tabsEl.querySelector(`[data-tab-pct="${CSS.escape(workId)}"]`);
    if (badge) badge.textContent = `${pct}%`;
  }

  function highlightDevicesText(rawText, devices) {
    let html = escapeHTML(rawText);
    if (!showHighlights || !devices?.length) return html;
    devices.forEach((d) => {
      const target = escapeHTML(d.phrase);
      if (target && html.includes(target)) {
        html = html.replace(
          target,
          `<mark class="device-highlight" title="${escapeHTML(d.type + ": " + d.note)}" tabindex="0">${target}</mark>`
        );
      }
    });
    return html;
  }

  function renderExcerptBody(p) {
    if (p.isVerse) {
      // Định dạng thơ lục bát: câu 6 sát lề, câu 8 thụt vào nhẹ
      const lines = p.text.split(/\s*\/\s*|\n/).filter(Boolean);
      const verseHtml = lines.map((line, i) => {
        const lineHtml = highlightDevicesText(line, p.devices);
        return `<span class="verse-line ${i % 2 === 1 ? "verse-line-8" : ""}">${lineHtml}</span>`;
      }).join("");
      return `<div class="literary-verse">${verseHtml}</div>`;
    }
    return `<p class="literary-paragraph">${highlightDevicesText(p.text, p.devices)}</p>`;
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

  function getHeaderOffset() {
    const topbar = document.querySelector(".topbar");
    const h1 = topbar ? topbar.getBoundingClientRect().height : 64;
    const h2 = progressBarWrapEl ? progressBarWrapEl.getBoundingClientRect().height : 40;
    return Math.round(h1 + h2 + 12);
  }

  function updateHudBadges(work, livePct) {
    const savedPct = Number(work.progress || 0);
    hudTitleEl.textContent = work.title;
    hudLivePctEl.textContent = `${livePct}%`;
    progressFillEl.style.width = `${livePct}%`;
    progressRoleEl.setAttribute("aria-valuenow", String(livePct));

    if (savedPct >= 100) {
      hudSavedBadgeEl.textContent = "Đã hoàn thành: 100%";
      hudSavedBadgeEl.className = "badge badge-success";
      endStatusEl.textContent = `Bạn đã hoàn thành đọc hiểu "${work.title}" (100%).`;
    } else if (savedPct > 0) {
      hudSavedBadgeEl.textContent = `Đã lưu: ${savedPct}%`;
      hudSavedBadgeEl.className = "badge badge-gold";
      endStatusEl.textContent = `Bạn đã đọc đến ${savedPct}% — cuộn hết phần văn bản để đạt 100%.`;
    } else {
      hudSavedBadgeEl.textContent = "Đã lưu: 0%";
      hudSavedBadgeEl.className = "badge badge-info";
      endStatusEl.textContent = "Tiếp tục cuộn để thanh tiến độ tự động cập nhật.";
    }
  }

  function detectActiveSectionIndex(sections, headerOffset) {
    if (!sections.length) return 0;
    const focusY = headerOffset + Math.min(180, window.innerHeight * 0.25);
    let activeIdx = 0;
    for (let i = 0; i < sections.length; i++) {
      const rect = sections[i].getBoundingClientRect();
      if (rect.top <= focusY) {
        activeIdx = i;
      } else {
        break;
      }
    }
    return activeIdx;
  }

  function updateSectionIndicators(work, activeIdx, livePct) {
    const sections = articleEl.querySelectorAll(".excerpt-section");
    const chips = tocEl.querySelectorAll(".reader-toc-chip");
    const total = sections.length;
    const reachedEnd = livePct >= 98;

    sections.forEach((sec, idx) => {
      sec.classList.toggle("is-active", idx === activeIdx);
    });
    chips.forEach((chip, idx) => {
      chip.classList.toggle("active", idx === activeIdx);
      chip.classList.toggle("read", reachedEnd ? true : idx < activeIdx);
    });

    if (total > 0) {
      const item = work.excerpt[activeIdx];
      const shortHeading = (item && item.heading) ? item.heading.replace(/^\d+\.\s*/, "") : `Đoạn ${activeIdx + 1}`;
      hudSectionEl.textContent = `• Phần ${activeIdx + 1}/${total}: ${shortHeading}`;
    } else {
      hudSectionEl.textContent = "";
    }
  }

  function persistProgressSoon(work, livePct, sectionIdx, immediate = false) {
    const prevSaved = Number(work.progress || 0);
    const nextMax = Math.max(prevSaved, livePct);
    const shouldCelebrate = prevSaved < 100 && nextMax >= 100 && !completedToastShownFor.has(work.id);

    work.progress = nextMax;
    work.lastScrollPct = livePct;
    work.lastSectionIndex = sectionIdx;
    updateTabBadge(work.id, nextMax);
    updateHudBadges(work, livePct);

    const doSave = async () => {
      await api.setReadingProgress(work.id, nextMax, {
        lastScrollPct: livePct,
        lastSectionIndex: sectionIdx
      });
      if (shouldCelebrate) {
        completedToastShownFor.add(work.id);
        showToast(`Đã tự động lưu hoàn thành đọc "${work.title}" (100%)!`);
      }
    };

    if (saveTimer) {
      clearTimeout(saveTimer);
      saveTimer = null;
    }
    if (immediate || nextMax >= 100) {
      doSave();
    } else {
      saveTimer = setTimeout(doSave, 350);
    }
  }

  function measureReadingScroll(shouldPersist = true) {
    if (isSwitchingWork) return;
    const work = getActiveWork();
    if (!work || !articleEl.children.length) return;

    const headerOffset = getHeaderOffset();
    const rect = articleEl.getBoundingClientRect();
    const viewportReadable = Math.max(120, window.innerHeight - headerOffset);
    const scrollableDist = rect.height - viewportReadable;

    let pct = 0;
    if (scrollableDist <= 0) {
      pct = rect.bottom <= window.innerHeight + 24 ? 100 : Math.max(0, ((headerOffset - rect.top) / Math.max(1, rect.height)) * 100);
    } else {
      pct = ((headerOffset - rect.top) / scrollableDist) * 100;
    }
    pct = Math.max(0, Math.min(100, pct));
    // Snap smoothly when user is right at the bottom of the excerpt
    if (pct >= 96 || rect.bottom <= window.innerHeight + 16) {
      pct = 100;
    }
    const rounded = Math.round(pct);
    const sections = articleEl.querySelectorAll(".excerpt-section");
    const activeIdx = detectActiveSectionIndex(sections, headerOffset);

    lastLivePct = rounded;
    lastActiveSectionIdx = activeIdx;
    updateHudBadges(work, rounded);
    updateSectionIndicators(work, activeIdx, rounded);

    if (shouldPersist && (rounded > 0 || work.lastScrollPct > 0)) {
      persistProgressSoon(work, rounded, activeIdx, false);
    }
  }

  function scheduleScrollMeasure() {
    if (scrollRafId !== null) return;
    scrollRafId = window.requestAnimationFrame(() => {
      scrollRafId = null;
      measureReadingScroll(true);
    });
  }

  function scrollToReadingPercent(pct) {
    const headerOffset = getHeaderOffset();
    const rect = articleEl.getBoundingClientRect();
    const articleTopDoc = rect.top + window.scrollY;
    const viewportReadable = Math.max(120, window.innerHeight - headerOffset);
    const scrollableDist = Math.max(0, rect.height - viewportReadable);
    const targetY = Math.max(0, articleTopDoc - headerOffset + (scrollableDist * pct) / 100);
    window.scrollTo({ top: targetY, behavior: "smooth" });
  }

  function renderResumeBanner(work) {
    const resumePct = Number(work.lastScrollPct || work.progress || 0);
    const resumeIdx = Number(work.lastSectionIndex || 0);
    if (resumePct > 5 && resumePct < 98) {
      const targetItem = work.excerpt[Math.min(resumeIdx, work.excerpt.length - 1)];
      const sectionHint = targetItem?.heading ? ` (${escapeHTML(targetItem.heading)})` : "";
      resumeBannerEl.hidden = false;
      resumeBannerEl.className = "resume-banner";
      resumeBannerEl.innerHTML = `
        <span>Bạn đã đọc đến <strong>${resumePct}%</strong>${sectionHint}.</span>
        <div class="row" style="gap:6px;">
          <button type="button" class="btn btn-primary btn-sm" id="btn-resume-scroll">Cuộn đến vị trí cũ</button>
          <button type="button" class="btn btn-ghost btn-sm" id="btn-dismiss-resume">Ẩn</button>
        </div>
      `;
      resumeBannerEl.querySelector("#btn-resume-scroll").addEventListener("click", () => {
        scrollToReadingPercent(resumePct);
        resumeBannerEl.hidden = true;
      });
      resumeBannerEl.querySelector("#btn-dismiss-resume").addEventListener("click", () => {
        resumeBannerEl.hidden = true;
      });
    } else {
      resumeBannerEl.hidden = true;
      resumeBannerEl.innerHTML = "";
    }
  }

  function renderToc(work) {
    const items = work.excerpt || [];
    if (items.length <= 1) {
      tocEl.style.display = "none";
      tocEl.innerHTML = "";
      return;
    }
    tocEl.style.display = "flex";
    tocEl.innerHTML = items.map((p, idx) => {
      const label = p.heading ? p.heading : `Đoạn ${idx + 1}`;
      return `<button type="button" class="reader-toc-chip" data-toc-idx="${idx}">${escapeHTML(label)}</button>`;
    }).join("");
  }

  async function renderWork(options = {}) {
    const { preserveScroll = false } = options;
    const work = getActiveWork();
    if (!work) return;
    activeWorkId = work.id;
    renderTabs();

    const totalWords = (work.excerpt || []).reduce((acc, p) => acc + String(p.text || "").trim().split(/\s+/).filter(Boolean).length, 0);

    metaEl.innerHTML = `
      <div class="row" style="gap:0.5rem; margin-bottom:var(--space-2);">
        <span class="badge badge-forest">${escapeHTML(work.period)}</span>
        <span class="badge badge-gold">${escapeHTML(work.genre)}</span>
        <span class="badge">${escapeHTML(work.readingTime)}</span>
        <span class="badge">${work.excerpt.length} phần • ~${totalWords} từ</span>
      </div>
      <h2 style="font-size:var(--text-xl); margin-bottom:4px;">${escapeHTML(work.title)}</h2>
      <p style="color:var(--text-muted); font-size:var(--text-sm); margin-bottom:var(--space-3);">Tác giả: <strong>${escapeHTML(work.author)}</strong> (${work.year}) • Chủ đề: ${escapeHTML(work.theme || "")}</p>
      <p style="font-size:var(--text-sm); margin:0;">${escapeHTML(work.summary)}</p>
      ${work.context ? `<div class="work-context-box"><strong>Hoàn cảnh &amp; bối cảnh:</strong> ${escapeHTML(work.context)}</div>` : ""}
    `;

    renderToc(work);

    articleEl.style.setProperty("--reader-font-size", `${readerFontSize}px`);
    articleEl.innerHTML = (work.excerpt || []).map((p, idx) => {
      const isQuote = p.kind === "quote";
      const badgeLabel = p.isVerse ? "Trích thơ" : isQuote ? "Trích đoạn" : "Diễn biến & tóm lược";
      const badgeCls = p.isVerse ? "badge-gold" : isQuote ? "badge-forest" : "";
      return `
        <section class="excerpt-section ${isQuote ? "is-quote" : ""}" data-section-idx="${idx}" id="excerpt-sec-${idx}">
          ${p.heading ? `
            <div class="excerpt-section-header">
              <h3 class="excerpt-heading">${escapeHTML(p.heading)}</h3>
              <span class="badge ${badgeCls}">${badgeLabel}</span>
            </div>
          ` : ""}
          ${renderExcerptBody(p)}
          ${showHighlights && p.devices?.length ? `
            <div class="excerpt-devices">
              ${p.devices.map((d) => `
                <div class="excerpt-device-note">
                  <strong>${escapeHTML(d.type)}:</strong> "${escapeHTML(d.phrase)}" — ${escapeHTML(d.note)}
                </div>
              `).join("")}
            </div>
          ` : ""}
          ${showAnalysis && p.analysis ? `
            <div class="excerpt-analysis">
              <strong>Phân tích nhanh:</strong> ${escapeHTML(p.analysis)}
            </div>
          ` : ""}
        </section>
      `;
    }).join("");

    keyPointsEl.innerHTML = (work.keyPoints || []).map((kp) => `<li style="margin-bottom:6px; font-size:var(--text-sm);">${escapeHTML(kp)}</li>`).join("");

    if (work.artisticFeatures?.length) {
      artisticCardEl.hidden = false;
      artisticEl.innerHTML = work.artisticFeatures.map((af) => `<li style="margin-bottom:6px;">${escapeHTML(af)}</li>`).join("");
    } else {
      artisticCardEl.hidden = true;
    }

    if (work.readingQuestions?.length) {
      questionsCardEl.hidden = false;
      questionsEl.innerHTML = work.readingQuestions.map((q) => `<li>${escapeHTML(q)}</li>`).join("");
    } else {
      questionsCardEl.hidden = true;
    }

    document.getElementById("link-to-outline").href = `./student-outline.html?work=${encodeURIComponent(work.id)}`;
    document.getElementById("link-to-writing").href = `./student-writing.html?work=${encodeURIComponent(work.id)}`;
    const quizLink = document.getElementById("link-to-quiz-bottom");
    if (quizLink) quizLink.href = `./student-quiz.html`;

    const characters = await api.getCharactersByWork(work.id);
    renderCharacterMap(characters);
    renderAnnotations();

    if (!preserveScroll) {
      renderResumeBanner(work);
    }

    // Measure current live position without inflating saved progress just from toggling highlights/font
    window.requestAnimationFrame(() => measureReadingScroll(false));
  }

  // Events
  tabsEl.addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-work-id]");
    if (!btn) return;
    const nextId = btn.dataset.workId;
    if (nextId === activeWorkId) return;

    // Flush pending progress save for the previous work before switching
    const prevWork = getActiveWork();
    if (prevWork && saveTimer) {
      clearTimeout(saveTimer);
      saveTimer = null;
      await api.setReadingProgress(prevWork.id, prevWork.progress, {
        lastScrollPct: lastLivePct,
        lastSectionIndex: lastActiveSectionIdx
      });
    }

    isSwitchingWork = true;
    activeWorkId = nextId;
    const url = new URL(window.location.href);
    url.searchParams.set("work", nextId);
    window.history.replaceState({}, "", url);

    await renderWork({ preserveScroll: false });
    window.scrollTo({ top: 0, behavior: "instant" });
    setTimeout(() => {
      isSwitchingWork = false;
      measureReadingScroll(false);
    }, 80);
  });

  tocEl.addEventListener("click", (e) => {
    const chip = e.target.closest("[data-toc-idx]");
    if (!chip) return;
    const target = document.getElementById(`excerpt-sec-${chip.dataset.tocIdx}`);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  document.getElementById("btn-font-dec").addEventListener("click", () => {
    readerFontSize = Math.max(14, readerFontSize - 1);
    articleEl.style.setProperty("--reader-font-size", `${readerFontSize}px`);
    window.requestAnimationFrame(() => measureReadingScroll(false));
  });

  document.getElementById("btn-font-inc").addEventListener("click", () => {
    readerFontSize = Math.min(23, readerFontSize + 1);
    articleEl.style.setProperty("--reader-font-size", `${readerFontSize}px`);
    window.requestAnimationFrame(() => measureReadingScroll(false));
  });

  document.getElementById("btn-toggle-highlights").addEventListener("click", (e) => {
    showHighlights = !showHighlights;
    e.currentTarget.textContent = showHighlights ? "Ẩn chú giải tu từ" : "Hiện chú giải tu từ";
    renderWork({ preserveScroll: true });
  });

  document.getElementById("btn-toggle-analysis").addEventListener("click", (e) => {
    showAnalysis = !showAnalysis;
    e.currentTarget.textContent = showAnalysis ? "Ẩn phân tích" : "Hiện phân tích";
    renderWork({ preserveScroll: true });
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
    const work = getActiveWork();
    if (!work) return;
    work.progress = 100;
    work.lastScrollPct = 100;
    work.lastSectionIndex = Math.max(0, (work.excerpt?.length || 1) - 1);
    completedToastShownFor.add(work.id);
    await api.setReadingProgress(work.id, 100, {
      lastScrollPct: 100,
      lastSectionIndex: work.lastSectionIndex
    });
    updateTabBadge(work.id, 100);
    updateHudBadges(work, lastLivePct);
    resumeBannerEl.hidden = true;
    showToast(`Đã đánh dấu hoàn thành đọc hiểu "${work.title}".`);
  });

  document.getElementById("btn-reset-read").addEventListener("click", async () => {
    const work = getActiveWork();
    if (!work) return;
    if (saveTimer) {
      clearTimeout(saveTimer);
      saveTimer = null;
    }
    work.progress = 0;
    work.lastScrollPct = 0;
    work.lastSectionIndex = 0;
    completedToastShownFor.delete(work.id);
    await api.setReadingProgress(work.id, 0, { lastScrollPct: 0, lastSectionIndex: 0 });
    updateTabBadge(work.id, 0);
    updateHudBadges(work, 0);
    resumeBannerEl.hidden = true;
    window.scrollTo({ top: 0, behavior: "smooth" });
    showToast(`Đã đặt lại tiến độ đọc "${work.title}" về 0%.`);
  });

  // Scroll & resize listeners for auto-tracking reading progress bar
  window.addEventListener("scroll", scheduleScrollMeasure, { passive: true });
  window.addEventListener("resize", () => measureReadingScroll(false), { passive: true });

  // Flush pending progress when user leaves tab or closes page
  const flushSave = () => {
    const work = getActiveWork();
    if (!work || !saveTimer) return;
    clearTimeout(saveTimer);
    saveTimer = null;
    api.setReadingProgress(work.id, work.progress, {
      lastScrollPct: lastLivePct,
      lastSectionIndex: lastActiveSectionIdx
    });
  };
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") flushSave();
  });
  window.addEventListener("beforeunload", flushSave);

  await renderWork({ preserveScroll: false });
});
