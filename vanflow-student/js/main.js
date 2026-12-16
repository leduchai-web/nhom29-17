/**
 * Điều hướng chung, thông báo Toast & tiện ích dùng chung cho toàn hệ thống VănFlow
 */
function showToast(message) {
  let toast = document.getElementById("vf-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "vf-toast";
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window.__vfToastTimer);
  window.__vfToastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

function escapeHTML(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function switchRoleDemo(selectEl) {
  const target = selectEl.value;
  if (target) {
    window.location.href = target;
  }
}

function handleResetDemo() {
  if (typeof VanFlowAPI !== "undefined") {
    VanFlowAPI.resetDB();
    showToast("Đã khôi phục dữ liệu mẫu ban đầu!");
    if (typeof initPage === "function") initPage();
  }
}

function initAdminShell() {
  const sidebar = document.getElementById("vfSidebar");
  const backdrop = document.getElementById("vfSidebarBackdrop");
  const toggleBtn = document.getElementById("vfSidebarToggle");

  if (toggleBtn && sidebar && backdrop) {
    const closeSidebar = () => {
      sidebar.classList.remove("is-open");
      backdrop.classList.remove("is-open");
      toggleBtn.setAttribute("aria-expanded", "false");
    };

    toggleBtn.addEventListener("click", () => {
      const open = sidebar.classList.toggle("is-open");
      backdrop.classList.toggle("is-open", open);
      toggleBtn.setAttribute("aria-expanded", String(open));
    });

    backdrop.addEventListener("click", closeSidebar);
    sidebar.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", closeSidebar);
    });
  }

  const notifyBtn = document.getElementById("vfAdminNotifyBtn");
  if (notifyBtn && typeof VanFlowAPI !== "undefined") {
    notifyBtn.addEventListener("click", () => {
      const pending = VanFlowAPI.getAll("essaySubmissions").filter((s) => s.status === "pending").length;
      const users = VanFlowAPI.getAll("users").length;
      showToast(`Hệ thống ổn định · ${users} tài khoản · ${pending} bài viết đang chờ chấm.`);
    });
  }

  const adminName = typeof VanFlowAPI !== "undefined"
    ? (VanFlowAPI.getAll("users").find((u) => u.role === "admin")?.name || "Quản trị VănFlow")
    : "Quản trị VănFlow";

  document.querySelectorAll("[data-admin-name]").forEach((el) => {
    el.textContent = adminName;
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initAdminShell);
} else {
  initAdminShell();
}
