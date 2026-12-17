window.PrepHire = window.PrepHire || {};
window.PrepHire.Views = window.PrepHire.Views || {};

window.PrepHire.Views.dashboard = function (container, app) {
  const state = window.PrepHire.State.get();
  const jobs = window.PrepHire.Data.jobs;
  const companies = window.PrepHire.Data.companies;
  const dsaSheet = window.PrepHire.Data.dsaSheet;
  const prep = window.PrepHire.Data.prep;

  const totalDSA = dsaSheet.reduce((sum, t) => sum + t.problems.length, 0);
  const solvedDSA = state.solvedDSA.length;
  const dsaPct = totalDSA ? Math.round((solvedDSA / totalDSA) * 100) : 0;

  const allMcqs = [
    ...prep.aptitude.problems,
    ...prep.dsa.problems,
    ...prep.technical.problems
  ];
  const answeredCount = allMcqs.filter((q) => state.prepAnswered[q.id]).length;
  const correctCount = allMcqs.filter((q) => state.prepAnswered[q.id]?.correct).length;
  const appliedCount = Object.keys(state.appliedJobs).length;

  container.innerHTML = `
    <section class="hero-card">
      <div>
        <h1>Your All-in-One Placement & Job Prep Hub</h1>
        <p>Discover curated tech jobs & internships, master Aptitude, DSA, Core CS & HR rounds, study company-specific exam patterns, and track your topic-wise DSA sheet.</p>
        <div class="hero-actions">
          <button class="btn hero-btn-light" data-go="jobs">Explore ${jobs.length} Open Roles</button>
          <button class="btn hero-btn-outline" data-go="dsa-sheet">Open DSA Sheet (${solvedDSA}/${totalDSA})</button>
          <button class="btn hero-btn-outline" data-go="companies">Company Exam Patterns</button>
        </div>
      </div>
    </section>

    <section class="grid-4" style="margin-bottom: 24px;">
      <div class="card stat-card">
        <span class="stat-label">Job Applications</span>
        <span class="stat-value">${appliedCount}</span>
        <span class="stat-meta">${state.savedJobs.length} saved · ${jobs.length} active roles</span>
      </div>
      <div class="card stat-card">
        <span class="stat-label">DSA Sheet Progress</span>
        <span class="stat-value">${solvedDSA} / ${totalDSA}</span>
        <div class="progress-track"><div class="progress-fill" style="width:${dsaPct}%"></div></div>
        <span class="stat-meta">${dsaPct}% completed · ${state.starredDSA.length} starred</span>
      </div>
      <div class="card stat-card">
        <span class="stat-label">Practice Quiz Accuracy</span>
        <span class="stat-value">${answeredCount ? Math.round((correctCount / answeredCount) * 100) + "%" : "—"}</span>
        <span class="stat-meta">${correctCount} correct out of ${answeredCount} attempted</span>
      </div>
      <div class="card stat-card">
        <span class="stat-label">Companies Covered</span>
        <span class="stat-value">${companies.length}</span>
        <span class="stat-meta">Exam pattern, syllabus & eligibility</span>
      </div>
    </section>

    <section class="grid-2" style="margin-bottom: 24px;">
      <div class="card">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
          <h3 style="margin:0;">4 Core Modules</h3>
          <span class="badge badge-primary">Quick Launch</span>
        </div>
        <div style="display:flex; flex-direction:column; gap:10px;">
          <button class="company-list-btn" data-go="jobs" style="border:1px solid var(--border);">
            <span class="company-avatar" style="background:#2563eb;">JP</span>
            <div>
              <div style="font-weight:600;">Job Portal & Application Tracker</div>
              <div style="font-size:13px; color:var(--text-muted);">Filter by role, remote/hybrid, salary & apply directly</div>
            </div>
          </button>
          <button class="company-list-btn" data-go="prep" style="border:1px solid var(--border);">
            <span class="company-avatar" style="background:#7c3aed;">PR</span>
            <div>
              <div style="font-weight:600;">Preparation: Aptitude, DSA, Technical & HR</div>
              <div style="font-size:13px; color:var(--text-muted);">Concise revision notes + interactive practice problems</div>
            </div>
          </button>
          <button class="company-list-btn" data-go="companies" style="border:1px solid var(--border);">
            <span class="company-avatar" style="background:#059669;">CH</span>
            <div>
              <div style="font-weight:600;">Companies Hiring Process</div>
              <div style="font-size:13px; color:var(--text-muted);">TCS, Amazon, Google, Infosys, Accenture, Microsoft, Zoho, Flipkart</div>
            </div>
          </button>
          <button class="company-list-btn" data-go="dsa-sheet" style="border:1px solid var(--border);">
            <span class="company-avatar" style="background:#d97706;">DS</span>
            <div>
              <div style="font-weight:600;">Dedicated Topic-Wise DSA Prep Sheet</div>
              <div style="font-size:13px; color:var(--text-muted);">57 curated problems across 10 topics with hints & notes</div>
            </div>
          </button>
        </div>
      </div>

      <div class="card">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
          <h3 style="margin:0;">DSA Topic Readiness</h3>
          <button class="btn btn-ghost btn-sm" data-go="dsa-sheet">View Sheet →</button>
        </div>
        <div style="display:flex; flex-direction:column; gap:11px;">
          ${dsaSheet.slice(0, 6).map((topic) => {
            const solvedInTopic = topic.problems.filter((p) => state.solvedDSA.includes(p.id)).length;
            const pct = Math.round((solvedInTopic / topic.problems.length) * 100);
            return `
              <div>
                <div style="display:flex; justify-content:space-between; font-size:13px; margin-bottom:4px;">
                  <span style="font-weight:500;">${topic.topic}</span>
                  <span style="color:var(--text-muted);">${solvedInTopic}/${topic.problems.length}</span>
                </div>
                <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    </section>

    <section class="card">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px;">
        <div>
          <h3 style="margin:0;">Featured Job Openings</h3>
          <p style="margin:2px 0 0; font-size:13px; color:var(--text-muted);">Fresh graduate & early-career roles open right now</p>
        </div>
        <button class="btn btn-secondary btn-sm" data-go="jobs">Browse All Jobs →</button>
      </div>
      <div class="grid-3">
        ${jobs.slice(0, 3).map((job) => {
          const isApplied = !!state.appliedJobs[job.id];
          return `
            <div class="card" style="padding:16px; display:flex; flex-direction:column; justify-content:space-between; gap:12px;">
              <div>
                <div style="display:flex; align-items:center; gap:10px; margin-bottom:10px;">
                  <div class="company-avatar" style="background:${job.logoBg}; width:38px; height:38px; font-size:12px;">${job.logoText}</div>
                  <div>
                    <div style="font-weight:600; font-size:14.5px;">${job.title}</div>
                    <div style="font-size:12.5px; color:var(--text-muted);">${job.company} · ${job.location}</div>
                  </div>
                </div>
                <div style="display:flex; flex-wrap:wrap; gap:6px;">
                  <span class="badge badge-primary">${job.type}</span>
                  <span class="badge">${job.salary}</span>
                  ${isApplied ? `<span class="badge badge-success">Applied</span>` : ""}
                </div>
              </div>
              <button class="btn btn-secondary btn-sm" data-go="jobs">View & Apply</button>
            </div>
          `;
        }).join("")}
      </div>
    </section>
  `;

  container.querySelectorAll("[data-go]").forEach((btn) => {
    btn.addEventListener("click", () => {
      app.navigate(btn.getAttribute("data-go"));
    });
  });
};
