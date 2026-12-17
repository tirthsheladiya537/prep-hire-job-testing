window.PrepHire = window.PrepHire || {};
window.PrepHire.Views = window.PrepHire.Views || {};

window.PrepHire.Views.jobs = function (container, app) {
  const filters = {
    query: "",
    type: "All",
    workMode: "All",
    tab: "all" // 'all' | 'saved' | 'applied'
  };

  function render() {
    const state = window.PrepHire.State.get();
    const allJobs = window.PrepHire.Data.jobs;

    const filtered = allJobs.filter((job) => {
      if (filters.tab === "saved" && !state.savedJobs.includes(job.id)) return false;
      if (filters.tab === "applied" && !state.appliedJobs[job.id]) return false;
      if (filters.type !== "All" && job.type !== filters.type) return false;
      if (filters.workMode !== "All" && job.workMode !== filters.workMode) return false;
      if (filters.query.trim()) {
        const q = filters.query.toLowerCase();
        const hay = `${job.title} ${job.company} ${job.location} ${job.category} ${job.skills.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const appliedCount = Object.keys(state.appliedJobs).length;

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Job Portal</h1>
          <p class="page-subtitle">Explore curated full-time roles and internships, inspect eligibility, and track applications.</p>
        </div>
        <div style="display:flex; gap:8px;">
          <span class="badge badge-primary">${allJobs.length} Active Jobs</span>
          <span class="badge badge-success">${appliedCount} Applied</span>
        </div>
      </div>

      <div class="tabs-bar">
        <button class="tab-btn ${filters.tab === "all" ? "active" : ""}" data-tab="all">All Roles (${allJobs.length})</button>
        <button class="tab-btn ${filters.tab === "saved" ? "active" : ""}" data-tab="saved">Saved (${state.savedJobs.length})</button>
        <button class="tab-btn ${filters.tab === "applied" ? "active" : ""}" data-tab="applied">My Applications (${appliedCount})</button>
      </div>

      <div class="filters-bar">
        <input type="search" id="job-search-input" class="filter-input" placeholder="Search by role, company, or skill (e.g. React, Java, Amazon)..." value="${app.escapeHtml(filters.query)}" />
        <select id="job-type-select" class="filter-select">
          <option value="All" ${filters.type === "All" ? "selected" : ""}>All Job Types</option>
          <option value="Full-Time" ${filters.type === "Full-Time" ? "selected" : ""}>Full-Time</option>
          <option value="Internship" ${filters.type === "Internship" ? "selected" : ""}>Internship</option>
        </select>
        <select id="job-mode-select" class="filter-select">
          <option value="All" ${filters.workMode === "All" ? "selected" : ""}>All Work Modes</option>
          <option value="Remote" ${filters.workMode === "Remote" ? "selected" : ""}>Remote</option>
          <option value="Hybrid" ${filters.workMode === "Hybrid" ? "selected" : ""}>Hybrid</option>
          <option value="Onsite" ${filters.workMode === "Onsite" ? "selected" : ""}>Onsite</option>
        </select>
        ${filters.query || filters.type !== "All" || filters.workMode !== "All"
          ? `<button class="btn btn-ghost btn-sm" id="clear-job-filters">Reset</button>`
          : ""}
      </div>

      ${filtered.length === 0 ? `
        <div class="card" style="text-align:center; padding:42px 20px;">
          <h3 style="margin:0 0 6px;">No matching roles found</h3>
          <p style="margin:0 0 14px; color:var(--text-muted);">Try adjusting your filters or explore all open roles.</p>
          <button class="btn btn-primary btn-sm" id="reset-empty-jobs">Show All Jobs</button>
        </div>
      ` : `
        <div class="grid-2">
          ${filtered.map((job) => {
            const isSaved = state.savedJobs.includes(job.id);
            const appInfo = state.appliedJobs[job.id];
            return `
              <article class="card job-card">
                <div>
                  <div class="job-card-top">
                    <div style="display:flex; gap:12px; align-items:flex-start;">
                      <div class="company-avatar" style="background:${job.logoBg};">${job.logoText}</div>
                      <div>
                        <h3 style="margin:0 0 3px; font-size:17px;">${job.title}</h3>
                        <div style="font-size:13.5px; color:var(--text-muted); font-weight:500;">${job.company} · ${job.category}</div>
                      </div>
                    </div>
                    <button class="icon-btn" data-save="${job.id}" title="${isSaved ? "Unsave Job" : "Save Job"}">
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="${isSaved ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" style="${isSaved ? "color:var(--primary);" : ""}"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
                    </button>
                  </div>

                  <div class="job-meta-row" style="margin:12px 0;">
                    <span>📍 ${job.location}</span>
                    <span>💼 ${job.experience}</span>
                    <span>💰 <strong>${job.salary}</strong></span>
                  </div>

                  <div style="display:flex; flex-wrap:wrap; gap:6px; margin-bottom:12px;">
                    <span class="badge badge-primary">${job.type}</span>
                    <span class="badge">${job.workMode}</span>
                    <span class="badge">${job.postedAgo}</span>
                    ${appInfo ? `<span class="badge badge-success">✓ Applied (${appInfo.appliedAt})</span>` : ""}
                  </div>

                  <p style="margin:0 0 12px; font-size:13.5px; color:var(--text-muted);">${job.description}</p>

                  <div class="skills-row">
                    ${job.skills.map((s) => `<span class="skill-chip">${s}</span>`).join("")}
                  </div>
                </div>

                <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid var(--border); padding-top:12px; gap:10px;">
                  <span style="font-size:12px; color:var(--text-faint);">Apply before ${job.deadline}</span>
                  <div style="display:flex; gap:8px;">
                    <button class="btn btn-secondary btn-sm" data-details="${job.id}">Details</button>
                    ${appInfo
                      ? `<button class="btn btn-success btn-sm" data-details="${job.id}">Applied ✓</button>`
                      : `<button class="btn btn-primary btn-sm" data-apply="${job.id}">Apply Now</button>`}
                  </div>
                </div>
              </article>
            `;
          }).join("")}
        </div>
      `}
    `;

    // Wire events
    container.querySelectorAll("[data-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        filters.tab = btn.getAttribute("data-tab");
        render();
      });
    });

    const searchInput = container.querySelector("#job-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        filters.query = e.target.value;
        const pos = e.target.selectionStart;
        render();
        const nextInput = container.querySelector("#job-search-input");
        if (nextInput) {
          nextInput.focus();
          nextInput.setSelectionRange(pos, pos);
        }
      });
    }

    container.querySelector("#job-type-select")?.addEventListener("change", (e) => {
      filters.type = e.target.value;
      render();
    });

    container.querySelector("#job-mode-select")?.addEventListener("change", (e) => {
      filters.workMode = e.target.value;
      render();
    });

    const resetFn = () => {
      filters.query = "";
      filters.type = "All";
      filters.workMode = "All";
      filters.tab = "all";
      render();
    };
    container.querySelector("#clear-job-filters")?.addEventListener("click", resetFn);
    container.querySelector("#reset-empty-jobs")?.addEventListener("click", resetFn);

    container.querySelectorAll("[data-save]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-save");
        const saved = window.PrepHire.State.toggleSaveJob(id);
        app.toast(saved ? "Job saved to bookmarks" : "Removed from saved jobs");
        render();
      });
    });

    container.querySelectorAll("[data-details]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const job = allJobs.find((j) => j.id === btn.getAttribute("data-details"));
        if (job) openJobDetailsModal(job);
      });
    });

    container.querySelectorAll("[data-apply]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const job = allJobs.find((j) => j.id === btn.getAttribute("data-apply"));
        if (job) openApplyModal(job);
      });
    });
  }

  function openJobDetailsModal(job) {
    const state = window.PrepHire.State.get();
    const appInfo = state.appliedJobs[job.id];
    const html = `
      <div style="display:flex; align-items:center; gap:12px; margin-bottom:14px;">
        <div class="company-avatar" style="background:${job.logoBg};">${job.logoText}</div>
        <div>
          <div style="font-weight:700; font-size:17px;">${job.company}</div>
          <div style="font-size:13px; color:var(--text-muted);">${job.location} · ${job.workMode} · ${job.type}</div>
        </div>
      </div>

      <div style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:16px;">
        <span class="badge badge-primary">Compensation: ${job.salary}</span>
        <span class="badge">Experience: ${job.experience}</span>
        <span class="badge">Deadline: ${job.deadline}</span>
      </div>

      <p style="margin:0 0 14px;">${job.description}</p>

      ${job.eligibility ? `
        <div class="explanation-box" style="margin-bottom:16px;">
          <strong>Eligibility:</strong> ${job.eligibility}
        </div>
      ` : ""}

      <h4 style="margin:0 0 8px;">Key Responsibilities</h4>
      <ul style="margin:0 0 16px; padding-left:20px; color:var(--text-muted);">
        ${job.responsibilities.map((r) => `<li style="margin-bottom:5px;">${r}</li>`).join("")}
      </ul>

      <h4 style="margin:0 0 8px;">Required Skills</h4>
      <div class="skills-row" style="margin-bottom:16px;">
        ${job.skills.map((s) => `<span class="skill-chip">${s}</span>`).join("")}
      </div>

      <h4 style="margin:0 0 8px;">Benefits & Perks</h4>
      <div class="skills-row" style="margin-bottom:18px;">
        ${job.perks.map((p) => `<span class="badge badge-success">${p}</span>`).join("")}
      </div>

      ${appInfo ? `
        <div class="card" style="background:var(--success-soft); border-color:var(--success); padding:14px;">
          <strong>Application Submitted on ${appInfo.appliedAt}</strong>
          <div style="font-size:13px; color:var(--text-muted); margin-top:4px;">
            Applicant: ${app.escapeHtml(appInfo.name)} (${app.escapeHtml(appInfo.email)}) · Status: <strong>${appInfo.status}</strong>
          </div>
        </div>
      ` : `
        <div style="display:flex; justify-content:flex-end; gap:10px;">
          <button class="btn btn-primary" id="modal-open-apply">Apply for this Role →</button>
        </div>
      `}
    `;

    app.openModal(job.title, html, (modalEl) => {
      modalEl.querySelector("#modal-open-apply")?.addEventListener("click", () => {
        openApplyModal(job);
      });
    });
  }

  function openApplyModal(job) {
    const html = `
      <p style="margin:0 0 14px; color:var(--text-muted);">Applying for <strong>${job.title}</strong> at <strong>${job.company}</strong></p>
      <form id="job-apply-form">
        <div class="form-group">
          <label for="apply-name">Full Name *</label>
          <input id="apply-name" class="form-control" type="text" required placeholder="e.g. Aarav Sharma" />
        </div>
        <div class="form-group">
          <label for="apply-email">Email Address *</label>
          <input id="apply-email" class="form-control" type="email" required placeholder="aarav@example.com" />
        </div>
        <div class="form-group">
          <label for="apply-resume">Resume / Portfolio / GitHub Link *</label>
          <input id="apply-resume" class="form-control" type="url" required placeholder="https://github.com/username" />
        </div>
        <div class="form-group">
          <label for="apply-note">Why are you a strong fit? (Optional)</label>
          <textarea id="apply-note" class="form-control" rows="3" placeholder="Highlight relevant projects, DSA prep, or internships..."></textarea>
        </div>
        <div style="display:flex; justify-content:flex-end; gap:10px; margin-top:16px;">
          <button type="button" class="btn btn-secondary" id="cancel-apply">Cancel</button>
          <button type="submit" class="btn btn-primary">Submit Application</button>
        </div>
      </form>
    `;

    app.openModal(`Apply — ${job.company}`, html, (modalEl) => {
      modalEl.querySelector("#cancel-apply")?.addEventListener("click", app.closeModal);
      modalEl.querySelector("#job-apply-form")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = modalEl.querySelector("#apply-name").value.trim();
        const email = modalEl.querySelector("#apply-email").value.trim();
        const resumeUrl = modalEl.querySelector("#apply-resume").value.trim();
        const note = modalEl.querySelector("#apply-note").value.trim();
        window.PrepHire.State.applyToJob(job.id, { name, email, resumeUrl, note });
        app.closeModal();
        app.toast(`Application submitted to ${job.company}!`);
        render();
      });
    });
  }

  render();
};
