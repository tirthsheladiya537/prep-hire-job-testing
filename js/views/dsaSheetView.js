window.PrepHire = window.PrepHire || {};
window.PrepHire.Views = window.PrepHire.Views || {};

window.PrepHire.Views.dsaSheet = function (container, app) {
  const sheet = window.PrepHire.Data.dsaSheet;
  const openTopics = new Set([sheet[0].id, sheet[1].id]);
  const filters = {
    query: "",
    difficulty: "All",
    company: "All",
    status: "All" // 'All' | 'Unsolved' | 'Solved' | 'Starred'
  };

  function getAllProblems() {
    return sheet.flatMap((t) => t.problems.map((p) => ({ ...p, topicName: t.topic, topicId: t.id })));
  }

  function render() {
    const state = window.PrepHire.State.get();
    const allProblems = getAllProblems();

    const allCompanies = Array.from(new Set(allProblems.flatMap((p) => p.companies))).sort();

    // Global difficulty counts
    const counts = { Easy: [0, 0], Medium: [0, 0], Hard: [0, 0] };
    allProblems.forEach((p) => {
      counts[p.difficulty][1] += 1;
      if (state.solvedDSA.includes(p.id)) counts[p.difficulty][0] += 1;
    });

    const totalSolved = state.solvedDSA.length;
    const totalProblems = allProblems.length;
    const overallPct = totalProblems ? Math.round((totalSolved / totalProblems) * 100) : 0;

    // Filter topics & problems
    const hasActiveFilter = filters.query.trim() || filters.difficulty !== "All" || filters.company !== "All" || filters.status !== "All";

    const filteredTopics = sheet.map((topic) => {
      const matching = topic.problems.filter((p) => {
        const isSolved = state.solvedDSA.includes(p.id);
        const isStarred = state.starredDSA.includes(p.id);
        if (filters.difficulty !== "All" && p.difficulty !== filters.difficulty) return false;
        if (filters.company !== "All" && !p.companies.includes(filters.company)) return false;
        if (filters.status === "Solved" && !isSolved) return false;
        if (filters.status === "Unsolved" && isSolved) return false;
        if (filters.status === "Starred" && !isStarred) return false;
        if (filters.query.trim()) {
          const q = filters.query.toLowerCase();
          const hay = `${p.title} ${p.pattern} ${topic.topic} ${p.companies.join(" ")}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });
      return { ...topic, matching };
    }).filter((t) => t.matching.length > 0);

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Dedicated Topic-Wise DSA Prep Sheet</h1>
          <p class="page-subtitle">Curated high-frequency interview problems organized by pattern, with complexity targets, hints, and personal notes.</p>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button class="btn btn-primary btn-sm" id="random-dsa-btn">🎲 Pick Random Unsolved</button>
          <button class="btn btn-secondary btn-sm" id="expand-all-topics">Expand All</button>
          <button class="btn btn-secondary btn-sm" id="collapse-all-topics">Collapse All</button>
        </div>
      </div>

      <!-- Progress Dashboard -->
      <div class="grid-4" style="margin-bottom:20px;">
        <div class="card stat-card">
          <span class="stat-label">Overall Completion</span>
          <span class="stat-value">${totalSolved} / ${totalProblems}</span>
          <div class="progress-track"><div class="progress-fill" style="width:${overallPct}%"></div></div>
          <span class="stat-meta">${overallPct}% complete</span>
        </div>
        <div class="card stat-card">
          <span class="stat-label">Easy</span>
          <span class="stat-value" style="color:var(--success);">${counts.Easy[0]} / ${counts.Easy[1]}</span>
          <div class="progress-track"><div class="progress-fill" style="width:${counts.Easy[1] ? Math.round((counts.Easy[0] / counts.Easy[1]) * 100) : 0}%"></div></div>
        </div>
        <div class="card stat-card">
          <span class="stat-label">Medium</span>
          <span class="stat-value" style="color:var(--warning);">${counts.Medium[0]} / ${counts.Medium[1]}</span>
          <div class="progress-track"><div class="progress-fill" style="width:${counts.Medium[1] ? Math.round((counts.Medium[0] / counts.Medium[1]) * 100) : 0}%"></div></div>
        </div>
        <div class="card stat-card">
          <span class="stat-label">Hard</span>
          <span class="stat-value" style="color:var(--danger);">${counts.Hard[0]} / ${counts.Hard[1]}</span>
          <div class="progress-track"><div class="progress-fill" style="width:${counts.Hard[1] ? Math.round((counts.Hard[0] / counts.Hard[1]) * 100) : 0}%"></div></div>
        </div>
      </div>

      <!-- Filters -->
      <div class="filters-bar">
        <input type="search" id="dsa-search-input" class="filter-input" placeholder="Search problem, pattern (e.g. Sliding Window, DP)..." value="${app.escapeHtml(filters.query)}" />
        <select id="dsa-diff-filter" class="filter-select">
          <option value="All" ${filters.difficulty === "All" ? "selected" : ""}>All Difficulties</option>
          <option value="Easy" ${filters.difficulty === "Easy" ? "selected" : ""}>Easy</option>
          <option value="Medium" ${filters.difficulty === "Medium" ? "selected" : ""}>Medium</option>
          <option value="Hard" ${filters.difficulty === "Hard" ? "selected" : ""}>Hard</option>
        </select>
        <select id="dsa-company-filter" class="filter-select">
          <option value="All" ${filters.company === "All" ? "selected" : ""}>All Companies</option>
          ${allCompanies.map((c) => `<option value="${c}" ${filters.company === c ? "selected" : ""}>${c}</option>`).join("")}
        </select>
        <select id="dsa-status-filter" class="filter-select">
          <option value="All" ${filters.status === "All" ? "selected" : ""}>All Statuses</option>
          <option value="Unsolved" ${filters.status === "Unsolved" ? "selected" : ""}>Unsolved Only</option>
          <option value="Solved" ${filters.status === "Solved" ? "selected" : ""}>Solved Only</option>
          <option value="Starred" ${filters.status === "Starred" ? "selected" : ""}>Starred for Revision</option>
        </select>
        ${hasActiveFilter ? `<button class="btn btn-ghost btn-sm" id="reset-dsa-filters">Reset</button>` : ""}
      </div>

      <!-- Topic Accordions -->
      ${filteredTopics.length === 0 ? `
        <div class="card" style="text-align:center; padding:40px 20px;">
          <h3 style="margin:0 0 6px;">No problems match these filters</h3>
          <p style="margin:0 0 14px; color:var(--text-muted);">Try clearing your search or changing the difficulty/company filter.</p>
          <button class="btn btn-primary btn-sm" id="reset-dsa-empty">Clear Filters</button>
        </div>
      ` : filteredTopics.map((topic) => {
        const solvedInTopic = topic.problems.filter((p) => state.solvedDSA.includes(p.id)).length;
        const pct = Math.round((solvedInTopic / topic.problems.length) * 100);
        const isOpen = hasActiveFilter || openTopics.has(topic.id);

        return `
          <div class="topic-accordion">
            <button class="topic-header" data-toggle-topic="${topic.id}">
              <div>
                <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                  <span style="font-size:17px; font-weight:700;">${topic.topic}</span>
                  <span class="badge ${solvedInTopic === topic.problems.length ? "badge-success" : "badge-primary"}">
                    ${solvedInTopic} / ${topic.problems.length} Solved
                  </span>
                </div>
                <div style="font-size:13px; color:var(--text-muted); margin-top:2px;">${topic.description}</div>
              </div>
              <div style="display:flex; align-items:center; gap:14px; min-width:170px;">
                <div class="progress-track" style="width:120px;"><div class="progress-fill" style="width:${pct}%"></div></div>
                <span style="font-size:13px; font-weight:600; color:var(--text-muted);">${isOpen ? "▾" : "▸"}</span>
              </div>
            </button>

            ${isOpen ? `
              <div class="data-table-wrap" style="border:none; border-top:1px solid var(--border); border-radius:0;">
                <table class="data-table">
                  <thead>
                    <tr>
                      <th style="width:46px;">Done</th>
                      <th>Problem & Pattern</th>
                      <th style="width:90px;">Difficulty</th>
                      <th>Target Complexity</th>
                      <th>Asked At</th>
                      <th style="width:175px;">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${topic.matching.map((p) => {
                      const isSolved = state.solvedDSA.includes(p.id);
                      const isStarred = state.starredDSA.includes(p.id);
                      const hasNote = !!state.dsaNotes[p.id];
                      const diffBadge = p.difficulty === "Easy" ? "badge-success" : p.difficulty === "Medium" ? "badge-warning" : "badge-danger";
                      return `
                        <tr class="${isSolved ? "row-solved" : ""}">
                          <td>
                            <input type="checkbox" class="checkbox-solve" data-solve-dsa="${p.id}" ${isSolved ? "checked" : ""} aria-label="Mark ${p.title} solved" />
                          </td>
                          <td>
                            <div style="font-weight:600;">
                              <a href="${p.url}" target="_blank" rel="noopener noreferrer">${p.title} ↗</a>
                            </div>
                            <div style="font-size:12px; color:var(--text-faint);">${p.pattern}</div>
                          </td>
                          <td><span class="badge ${diffBadge}">${p.difficulty}</span></td>
                          <td style="font-family:var(--font-mono); font-size:12px; color:var(--text-muted);">${p.complexity}</td>
                          <td>
                            <div class="skills-row">
                              ${p.companies.map((c) => `<span class="skill-chip">${c}</span>`).join("")}
                            </div>
                          </td>
                          <td>
                            <div style="display:flex; gap:6px; align-items:center;">
                              <button class="btn btn-secondary btn-sm" data-hint-dsa="${p.id}" title="View Approach">Hint</button>
                              <button class="btn ${hasNote ? "btn-primary" : "btn-secondary"} btn-sm" data-note-dsa="${p.id}" title="Personal Note">
                                ${hasNote ? "Note ✓" : "Note"}
                              </button>
                              <button class="icon-btn" data-star-dsa="${p.id}" title="Star for Revision" style="width:30px; height:30px; ${isStarred ? "color:var(--warning); border-color:var(--warning);" : ""}">
                                ${isStarred ? "★" : "☆"}
                              </button>
                            </div>
                          </td>
                        </tr>
                      `;
                    }).join("")}
                  </tbody>
                </table>
              </div>
            ` : ""}
          </div>
        `;
      }).join("")}
    `;

    // Wire filter controls
    const searchInput = container.querySelector("#dsa-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        filters.query = e.target.value;
        const pos = e.target.selectionStart;
        render();
        const nextInput = container.querySelector("#dsa-search-input");
        if (nextInput) {
          nextInput.focus();
          nextInput.setSelectionRange(pos, pos);
        }
      });
    }

    container.querySelector("#dsa-diff-filter")?.addEventListener("change", (e) => {
      filters.difficulty = e.target.value;
      render();
    });
    container.querySelector("#dsa-company-filter")?.addEventListener("change", (e) => {
      filters.company = e.target.value;
      render();
    });
    container.querySelector("#dsa-status-filter")?.addEventListener("change", (e) => {
      filters.status = e.target.value;
      render();
    });

    const resetAll = () => {
      filters.query = "";
      filters.difficulty = "All";
      filters.company = "All";
      filters.status = "All";
      render();
    };
    container.querySelector("#reset-dsa-filters")?.addEventListener("click", resetAll);
    container.querySelector("#reset-dsa-empty")?.addEventListener("click", resetAll);

    container.querySelector("#expand-all-topics")?.addEventListener("click", () => {
      sheet.forEach((t) => openTopics.add(t.id));
      render();
    });
    container.querySelector("#collapse-all-topics")?.addEventListener("click", () => {
      openTopics.clear();
      render();
    });

    container.querySelector("#random-dsa-btn")?.addEventListener("click", () => {
      const unsolved = allProblems.filter((p) => !state.solvedDSA.includes(p.id));
      if (unsolved.length === 0) {
        app.toast("Congratulations! Every problem in the sheet is marked solved!");
        return;
      }
      const pick = unsolved[Math.floor(Math.random() * unsolved.length)];
      openHintModal(pick);
    });

    container.querySelectorAll("[data-toggle-topic]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-toggle-topic");
        if (openTopics.has(id)) openTopics.delete(id);
        else openTopics.add(id);
        render();
      });
    });

    container.querySelectorAll("[data-solve-dsa]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const id = cb.getAttribute("data-solve-dsa");
        const solved = window.PrepHire.State.toggleDSASolved(id);
        app.toast(solved ? "Problem marked solved!" : "Problem marked unsolved");
        render();
      });
    });

    container.querySelectorAll("[data-star-dsa]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-star-dsa");
        const starred = window.PrepHire.State.toggleDSAStarred(id);
        app.toast(starred ? "Starred for revision" : "Removed star");
        render();
      });
    });

    container.querySelectorAll("[data-hint-dsa]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = allProblems.find((x) => x.id === btn.getAttribute("data-hint-dsa"));
        if (p) openHintModal(p);
      });
    });

    container.querySelectorAll("[data-note-dsa]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = allProblems.find((x) => x.id === btn.getAttribute("data-note-dsa"));
        if (p) openNoteModal(p);
      });
    });
  }

  function openHintModal(problem) {
    const html = `
      <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:12px;">
        <span class="badge badge-primary">${problem.topicName || "DSA"}</span>
        <span class="badge">${problem.difficulty}</span>
        <span class="badge badge-purple">${problem.pattern}</span>
      </div>
      <div class="explanation-box" style="margin-bottom:14px;">
        <strong>Optimal Approach:</strong><br />
        ${problem.approach}
      </div>
      <p style="margin:0 0 12px; font-size:13.5px;">
        <strong>Target Complexity:</strong> <code style="font-family:var(--font-mono);">${problem.complexity}</code>
      </p>
      <p style="margin:0 0 16px; font-size:13.5px; color:var(--text-muted);">
        <strong>Frequently Asked By:</strong> ${problem.companies.join(", ")}
      </p>
      <div style="display:flex; justify-content:space-between; align-items:center; gap:10px;">
        <a href="${problem.url}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Solve on LeetCode ↗</a>
        <button class="btn btn-secondary btn-sm" id="close-hint-modal">Close</button>
      </div>
    `;
    app.openModal(problem.title, html, (modalEl) => {
      modalEl.querySelector("#close-hint-modal")?.addEventListener("click", app.closeModal);
    });
  }

  function openNoteModal(problem) {
    const existing = window.PrepHire.State.get().dsaNotes[problem.id] || "";
    const html = `
      <p style="margin:0 0 10px; font-size:13.5px; color:var(--text-muted);">
        Save your edge cases, mistake log, or key recurrence for <strong>${problem.title}</strong>.
      </p>
      <form id="dsa-note-form">
        <div class="form-group">
          <label for="dsa-note-text">Personal Revision Note</label>
          <textarea id="dsa-note-text" class="form-control" rows="5" placeholder="e.g. Watch out for integer overflow or duplicate skipping...">${app.escapeHtml(existing)}</textarea>
        </div>
        <div style="display:flex; justify-content:flex-end; gap:8px;">
          <button type="button" class="btn btn-secondary" id="cancel-dsa-note">Cancel</button>
          <button type="submit" class="btn btn-primary">Save Note</button>
        </div>
      </form>
    `;
    app.openModal(`Notes — ${problem.title}`, html, (modalEl) => {
      modalEl.querySelector("#cancel-dsa-note")?.addEventListener("click", app.closeModal);
      modalEl.querySelector("#dsa-note-form")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const text = modalEl.querySelector("#dsa-note-text").value;
        window.PrepHire.State.saveDSANote(problem.id, text);
        app.closeModal();
        app.toast("Revision note saved");
        render();
      });
    });
  }

  render();
};
