window.PrepHire = window.PrepHire || {};

(function () {
  const routes = ["dashboard", "jobs", "prep", "companies", "dsa-sheet"];
  let currentRoute = "dashboard";

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const sun = document.getElementById("theme-icon-sun");
    const moon = document.getElementById("theme-icon-moon");
    if (theme === "dark") {
      sun?.classList.remove("hidden");
      moon?.classList.add("hidden");
    } else {
      sun?.classList.add("hidden");
      moon?.classList.remove("hidden");
    }
  }

  function toast(message) {
    const container = document.getElementById("toast-container");
    if (!container) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.remove();
    }, 2600);
  }

  function openModal(title, bodyHtml, onMount) {
    const backdrop = document.getElementById("modal-backdrop");
    const titleEl = document.getElementById("modal-title");
    const bodyEl = document.getElementById("modal-body");
    titleEl.textContent = title;
    bodyEl.innerHTML = bodyHtml;
    backdrop.classList.remove("hidden");
    if (typeof onMount === "function") onMount(bodyEl);
  }

  function closeModal() {
    document.getElementById("modal-backdrop")?.classList.add("hidden");
  }

  const appApi = {
    navigate,
    escapeHtml,
    toast,
    openModal,
    closeModal
  };

  function navigate(route, params) {
    if (!routes.includes(route)) route = "dashboard";
    currentRoute = route;
    if (window.location.hash !== `#${route}`) {
      history.replaceState(null, "", `#${route}`);
    }

    document.querySelectorAll("[data-route]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-route") === route);
    });
    document.getElementById("mobile-drawer")?.classList.add("hidden");

    const container = document.getElementById("app-content");
    container.innerHTML = "";
    window.scrollTo({ top: 0, behavior: "instant" });

    if (route === "dashboard") window.PrepHire.Views.dashboard(container, appApi, params);
    else if (route === "jobs") window.PrepHire.Views.jobs(container, appApi, params);
    else if (route === "prep") window.PrepHire.Views.prep(container, appApi, params);
    else if (route === "companies") window.PrepHire.Views.companies(container, appApi, params);
    else if (route === "dsa-sheet") window.PrepHire.Views.dsaSheet(container, appApi, params);
  }

  function setupGlobalSearch() {
    const input = document.getElementById("global-search");
    const dropdown = document.getElementById("global-search-results");
    if (!input || !dropdown) return;

    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      if (!q) {
        dropdown.classList.add("hidden");
        dropdown.innerHTML = "";
        return;
      }

      const matches = [];
      window.PrepHire.Data.jobs.forEach((j) => {
        if (`${j.title} ${j.company}`.toLowerCase().includes(q)) {
          matches.push({ label: `${j.title}`, sub: `Job · ${j.company}`, route: "jobs" });
        }
      });
      window.PrepHire.Data.companies.forEach((c) => {
        if (c.name.toLowerCase().includes(q)) {
          matches.push({ label: c.name, sub: "Company Hiring Process", route: "companies", params: { companyId: c.id } });
        }
      });
      window.PrepHire.Data.dsaSheet.forEach((t) => {
        t.problems.forEach((p) => {
          if (`${p.title} ${p.pattern}`.toLowerCase().includes(q)) {
            matches.push({ label: p.title, sub: `DSA · ${t.topic} (${p.difficulty})`, route: "dsa-sheet" });
          }
        });
      });

      const top = matches.slice(0, 8);
      if (top.length === 0) {
        dropdown.innerHTML = `<div style="padding:10px 12px; font-size:13px; color:var(--text-muted);">No matches found for "${escapeHtml(q)}"</div>`;
      } else {
        dropdown.innerHTML = top.map((m, i) => `
          <button class="search-result-item" data-search-idx="${i}">
            <div>
              <div style="font-weight:600; font-size:13.5px;">${escapeHtml(m.label)}</div>
              <div style="font-size:12px; color:var(--text-faint);">${escapeHtml(m.sub)}</div>
            </div>
            <span style="font-size:12px; color:var(--primary);">Open →</span>
          </button>
        `).join("");

        dropdown.querySelectorAll("[data-search-idx]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const item = top[Number(btn.getAttribute("data-search-idx"))];
            dropdown.classList.add("hidden");
            input.value = "";
            navigate(item.route, item.params);
          });
        });
      }
      dropdown.classList.remove("hidden");
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".global-search-wrap")) {
        dropdown.classList.add("hidden");
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    const initialState = window.PrepHire.State.get();
    applyTheme(initialState.theme);

    document.getElementById("theme-toggle")?.addEventListener("click", () => {
      const nextTheme = window.PrepHire.State.toggleTheme();
      applyTheme(nextTheme);
    });

    document.querySelectorAll("[data-route]").forEach((btn) => {
      btn.addEventListener("click", () => {
        navigate(btn.getAttribute("data-route"));
      });
    });

    document.querySelector("[data-nav='dashboard']")?.addEventListener("click", (e) => {
      e.preventDefault();
      navigate("dashboard");
    });

    document.getElementById("mobile-menu-btn")?.addEventListener("click", () => {
      document.getElementById("mobile-drawer")?.classList.toggle("hidden");
    });

    document.getElementById("modal-close")?.addEventListener("click", closeModal);
    document.getElementById("modal-backdrop")?.addEventListener("click", (e) => {
      if (e.target.id === "modal-backdrop") closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });

    setupGlobalSearch();

    const hashRoute = window.location.hash.replace("#", "");
    navigate(routes.includes(hashRoute) ? hashRoute : "dashboard");
  });
})();
