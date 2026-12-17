window.PrepHire = window.PrepHire || {};
window.PrepHire.Views = window.PrepHire.Views || {};

window.PrepHire.Views.companies = function (container, app, params) {
  const companies = window.PrepHire.Data.companies;
  let selectedId = params?.companyId || companies[0].id;
  let filterTier = "All";

  function render() {
    const visibleCompanies = companies.filter((c) => filterTier === "All" || c.tier === filterTier);
    const active = companies.find((c) => c.id === selectedId) || visibleCompanies[0] || companies[0];
    selectedId = active.id;

    const tiers = ["All", ...new Set(companies.map((c) => c.tier))];

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Companies Hiring Process</h1>
          <p class="page-subtitle">Exam patterns, section-wise timings, syllabus, eligibility rules, and interview rounds for top recruiters.</p>
        </div>
        <select id="company-tier-filter" class="filter-select">
          ${tiers.map((t) => `<option value="${t}" ${filterTier === t ? "selected" : ""}>${t === "All" ? "All Company Tiers" : t}</option>`).join("")}
        </select>
      </div>

      <div class="company-layout">
        <aside class="card" style="padding:12px;">
          <div style="font-size:12px; font-weight:700; text-transform:uppercase; color:var(--text-faint); padding:6px 10px;">
            Recruiters (${visibleCompanies.length})
          </div>
          ${visibleCompanies.map((c) => `
            <button class="company-list-btn ${c.id === active.id ? "active" : ""}" data-company="${c.id}">
              <span class="company-avatar" style="background:${c.logoBg}; width:36px; height:36px; font-size:11px;">${c.logoText}</span>
              <div>
                <div style="font-weight:600; font-size:14px;">${c.name.split(" (")[0]}</div>
                <div style="font-size:12px; color:var(--text-muted);">${c.tier}</div>
              </div>
            </button>
          `).join("")}
        </aside>

        <section style="display:flex; flex-direction:column; gap:18px;">
          <!-- Header Card -->
          <div class="card">
            <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:flex-start; gap:14px;">
              <div style="display:flex; gap:14px; align-items:center;">
                <div class="company-avatar" style="background:${active.logoBg}; width:52px; height:52px; font-size:15px;">${active.logoText}</div>
                <div>
                  <h2 style="margin:0 0 4px; font-size:22px;">${active.name}</h2>
                  <div style="color:var(--text-muted); font-size:14px;">${active.shortTag}</div>
                </div>
              </div>
              <span class="badge badge-purple">${active.tier}</span>
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:8px; margin-top:16px;">
              ${active.roles.map((r) => `<span class="badge badge-primary">${r}</span>`).join("")}
            </div>
          </div>

          <!-- Eligibility Criteria -->
          <div class="card">
            <h3 style="margin:0 0 12px;">Eligibility Criteria</h3>
            <div class="grid-2">
              <div style="padding:12px; border-radius:var(--radius-sm); background:var(--surface-subtle);">
                <div style="font-size:12px; font-weight:700; color:var(--text-faint); text-transform:uppercase;">Academic Percentage / CGPA</div>
                <div style="margin-top:4px; font-size:14px;">${active.eligibility.cgpa}</div>
              </div>
              <div style="padding:12px; border-radius:var(--radius-sm); background:var(--surface-subtle);">
                <div style="font-size:12px; font-weight:700; color:var(--text-faint); text-transform:uppercase;">Active Backlogs</div>
                <div style="margin-top:4px; font-size:14px;">${active.eligibility.backlogs}</div>
              </div>
              <div style="padding:12px; border-radius:var(--radius-sm); background:var(--surface-subtle);">
                <div style="font-size:12px; font-weight:700; color:var(--text-faint); text-transform:uppercase;">Education Gap</div>
                <div style="margin-top:4px; font-size:14px;">${active.eligibility.gap}</div>
              </div>
              <div style="padding:12px; border-radius:var(--radius-sm); background:var(--surface-subtle);">
                <div style="font-size:12px; font-weight:700; color:var(--text-faint); text-transform:uppercase;">Eligible Branches</div>
                <div style="margin-top:4px; font-size:14px;">${active.eligibility.branches}</div>
              </div>
            </div>
          </div>

          <!-- Exam Pattern Table -->
          <div class="card">
            <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px; margin-bottom:12px;">
              <h3 style="margin:0;">Online Assessment / Exam Pattern</h3>
              <div style="display:flex; flex-wrap:wrap; gap:6px;">
                <span class="badge">Platform: ${active.examPattern.platform}</span>
                <span class="badge">Duration: ${active.examPattern.totalDuration}</span>
                <span class="badge badge-success">Negative Marking: ${active.examPattern.negativeMarking}</span>
              </div>
            </div>
            <div class="data-table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Section</th>
                    <th>Questions</th>
                    <th>Time Limit</th>
                    <th>Key Focus</th>
                  </tr>
                </thead>
                <tbody>
                  ${active.examPattern.sections.map((sec) => `
                    <tr>
                      <td style="font-weight:600;">${sec.name}</td>
                      <td>${sec.questions}</td>
                      <td>${sec.duration}</td>
                      <td style="color:var(--text-muted);">${sec.notes}</td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
          </div>

          <!-- Syllabus Breakdown -->
          <div class="card">
            <h3 style="margin:0 0 12px;">Detailed Syllabus</h3>
            <div class="grid-2">
              ${Object.entries(active.syllabus).map(([group, topics]) => `
                <div style="border:1px solid var(--border); border-radius:var(--radius-sm); padding:14px;">
                  <div style="font-weight:700; margin-bottom:8px; color:var(--primary);">${group}</div>
                  <ul style="margin:0; padding-left:18px; color:var(--text-muted); font-size:13.5px;">
                    ${topics.map((t) => `<li style="margin-bottom:4px;">${t}</li>`).join("")}
                  </ul>
                </div>
              `).join("")}
            </div>
          </div>

          <!-- Selection Rounds & Tips -->
          <div class="grid-2">
            <div class="card">
              <h3 style="margin:0 0 14px;">Selection Rounds</h3>
              <div class="timeline">
                ${active.rounds.map((r) => `
                  <div class="timeline-item">
                    <div style="font-weight:600; font-size:14.5px;">${r.title}</div>
                    <div style="font-size:13.5px; color:var(--text-muted); margin-top:2px;">${r.desc}</div>
                  </div>
                `).join("")}
              </div>
            </div>

            <div class="card">
              <h3 style="margin:0 0 14px;">Actionable Prep Tips</h3>
              <ul style="margin:0; padding-left:18px; color:var(--text-muted); font-size:14px;">
                ${active.tips.map((tip) => `<li style="margin-bottom:10px;">${tip}</li>`).join("")}
              </ul>
              <div style="margin-top:16px; padding-top:12px; border-top:1px solid var(--border); display:flex; gap:8px; flex-wrap:wrap;">
                <button class="btn btn-primary btn-sm" id="company-goto-dsa">Practice DSA Sheet</button>
                <button class="btn btn-secondary btn-sm" id="company-goto-prep">Take Prep Quizzes</button>
              </div>
            </div>
          </div>
        </section>
      </div>
    `;

    container.querySelector("#company-tier-filter")?.addEventListener("change", (e) => {
      filterTier = e.target.value;
      render();
    });

    container.querySelectorAll("[data-company]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedId = btn.getAttribute("data-company");
        render();
      });
    });

    container.querySelector("#company-goto-dsa")?.addEventListener("click", () => app.navigate("dsa-sheet"));
    container.querySelector("#company-goto-prep")?.addEventListener("click", () => app.navigate("prep"));
  }

  render();
};
