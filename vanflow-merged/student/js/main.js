/**
 * VănFlow Shared UI Utilities & Shell Navigation
 */
(function () {
  const THEME_KEY = "vanflow_theme";

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.setAttribute("aria-label", theme === "dark" ? "Chuyển sang giao diện sáng" : "Chuyển sang giao diện tối");
      btn.setAttribute("title", theme === "dark" ? "Chế độ sáng" : "Chế độ tối");
      btn.innerHTML = theme === "dark"
        ? '<svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="10" cy="10" r="3.6"/><path d="M10 2.5v1.8M10 15.7v1.8M2.5 10h1.8M15.7 10h1.8M4.7 4.7l1.3 1.3M14 14l1.3 1.3M15.3 4.7L14 6M6 14l-1.3 1.3"/></svg>'
        : '<svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M16.5 11.8A7 7 0 0 1 8.2 3.5a7 7 0 1 0 8.3 8.3Z"/></svg>';
    });
  }

  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    const preferred = saved || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    applyTheme(preferred);
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-theme-toggle]");
      if (!btn) return;
      const cur = document.documentElement.getAttribute("data-theme") || "light";
      applyTheme(cur === "dark" ? "light" : "dark");
    });
  }

  function initSidebar() {
    const sidebar = document.getElementById("sidebar");
    const backdrop = document.getElementById("sidebar-backdrop");
    const toggleBtn = document.getElementById("mobile-menu-btn");
    if (!sidebar || !backdrop || !toggleBtn) return;

    const close = () => {
      sidebar.classList.remove("open");
      backdrop.classList.remove("open");
      toggleBtn.setAttribute("aria-expanded", "false");
    };
    const open = () => {
      sidebar.classList.add("open");
      backdrop.classList.add("open");
      toggleBtn.setAttribute("aria-expanded", "true");
    };

    toggleBtn.addEventListener("click", () => (sidebar.classList.contains("open") ? close() : open()));
    backdrop.addEventListener("click", close);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
    });
  }

  function showToast(message) {
    let container = document.getElementById("toast-container");
    if (!container) {
      container = document.createElement("div");
      container.id = "toast-container";
      container.className = "toast-container";
      container.setAttribute("aria-live", "polite");
      document.body.appendChild(container);
    }
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transition = "opacity 220ms ease";
      setTimeout(() => toast.remove(), 230);
    }, 3000);
  }

  function formatDateVN(iso) {
    if (!iso) return "—";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" });
  }

  function escapeHTML(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  async function hydrateShell() {
    if (!window.vanflowAPI) return;
    try {
      await window.vanflowAPI.init();
      const student = await window.vanflowAPI.getCurrentStudent();
      document.querySelectorAll("[data-student-name]").forEach((el) => (el.textContent = student.name));
      document.querySelectorAll("[data-student-meta]").forEach((el) => (el.textContent = `${student.studentCode} • ${student.className}`));
      document.querySelectorAll("[data-student-initials]").forEach((el) => (el.textContent = student.avatarInitials || "SV"));
      document.querySelectorAll("[data-api-mode]").forEach((el) => (el.textContent = window.vanflowAPI.modeLabel || "LocalStorage"));
    } catch (err) {
      console.error(err);
    }
  }

  window.VanFlowUI = { showToast, formatDateVN, escapeHTML, applyTheme };

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initSidebar();
    hydrateShell();
  });

  (function loadVanFlowHub() {
    if (window.__VANFLOW_HUB_MOUNTED__ || document.getElementById("vf-hub-script")) return;
    const p = window.location.pathname.replace(/\\/g, "/");
    const prefix = p.includes("/pages/") ? "../../" : "../";
    const s = document.createElement("script");
    s.id = "vf-hub-script";
    s.src = prefix + "js/vanflow-hub.js";
    document.head.appendChild(s);
  })();
})();
