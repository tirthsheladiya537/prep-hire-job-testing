window.PrepHire = window.PrepHire || {};
window.PrepHire.Views = window.PrepHire.Views || {};

window.PrepHire.Views.prep = function (container, app) {
  let activeCategory = "aptitude"; // 'aptitude' | 'dsa' | 'technical' | 'hr'
  let activeMode = "notes"; // 'notes' | 'practice'
  const revealedHR = new Set();

  function render() {
    const state = window.PrepHire.State.get();
    const prepData = window.PrepHire.Data.prep;
    const current = prepData[activeCategory];

    const categories = ["aptitude", "dsa", "technical", "hr"];

    // Compute stats for practice mode
    const mcqList = current.problems.filter((p) => p.type === "mcq");
    const answeredMcq = mcqList.filter((q) => state.prepAnswered[q.id]);
    const correctMcq = mcqList.filter((q) => state.prepAnswered[q.id]?.correct);

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Preparation Hub</h1>
          <p class="page-subtitle">Structured revision notes and interactive practice problems across Aptitude, DSA, Technical CS, and HR.</p>
        </div>
        ${activeCategory !== "hr" ? `
          <div style="display:flex; align-items:center; gap:8px;">
            <span class="badge badge-primary">Score: ${correctMcq.length}/${mcqList.length}</span>
            ${answeredMcq.length > 0 ? `<button class="btn btn-secondary btn-sm" id="reset-quiz-btn">Reset Quiz</button>` : ""}
          </div>
        ` : `
          <span class="badge badge-warning">${state.hrPracticed.length}/${current.problems.length} Prompts Practiced</span>
        `}
      </div>

      <div class="tabs-bar">
        ${categories.map((catKey) => {
          const cat = prepData[catKey];
          return `<button class="tab-btn ${activeCategory === catKey ? "active" : ""}" data-cat="${catKey}">${cat.title}</button>`;
        }).join("")}
      </div>

      <div class="card" style="margin-bottom:20px; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:14px; border-left:4px solid ${current.color};">
        <div>
          <h2 style="margin:0 0 4px; font-size:20px;">${current.title}</h2>
          <p style="margin:0; font-size:13.5px; color:var(--text-muted);">${current.subtitle}</p>
        </div>
        <div style="display:flex; gap:8px;">
          <button class="btn ${activeMode === "notes" ? "btn-primary" : "btn-secondary"} btn-sm" data-mode="notes">
            📘 Study Notes (${current.notes.length})
          </button>
          <button class="btn ${activeMode === "practice" ? "btn-primary" : "btn-secondary"} btn-sm" data-mode="practice">
            ✍️ Practice Problems (${current.problems.length})
          </button>
        </div>
      </div>

      ${activeMode === "notes" ? renderNotes(current, state) : renderPractice(current, state)}
    `;

    // Wire events
    container.querySelectorAll("[data-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.getAttribute("data-cat");
        render();
      });
    });

    container.querySelectorAll("[data-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeMode = btn.getAttribute("data-mode");
        render();
      });
    });

    container.querySelector("#reset-quiz-btn")?.addEventListener("click", () => {
      window.PrepHire.State.resetPrepQuiz(activeCategory);
      app.toast(`Reset ${current.title} practice quiz`);
      render();
    });

    container.querySelectorAll("[data-note-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const noteId = btn.getAttribute("data-note-toggle");
        const marked = window.PrepHire.State.toggleNoteRead(noteId);
        app.toast(marked ? "Note marked as revised" : "Note unmarked");
        render();
      });
    });

    container.querySelectorAll("[data-option]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qId = btn.getAttribute("data-qid");
        const optIdx = Number(btn.getAttribute("data-option"));
        const qObj = current.problems.find((p) => p.id === qId);
        if (!qObj || state.prepAnswered[qId]) return;
        const isCorrect = optIdx === qObj.answerIndex;
        window.PrepHire.State.recordPrepAnswer(qId, optIdx, isCorrect);
        render();
      });
    });

    container.querySelectorAll("[data-reveal-hr]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-reveal-hr");
        if (revealedHR.has(id)) revealedHR.delete(id);
        else revealedHR.add(id);
        render();
      });
    });

    container.querySelectorAll("[data-hr-done]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-hr-done");
        window.PrepHire.State.toggleHRPracticed(id);
        render();
      });
    });
  }

  function renderNotes(current, state) {
    return `
      <div class="grid-2">
        ${current.notes.map((note) => {
          const isRead = state.prepCompletedNotes.includes(note.id);
          return `
            <article class="card note-card" style="display:flex; flex-direction:column; justify-content:space-between; gap:14px;">
              <div>
                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px;">
                  <span class="badge badge-purple">${note.tag}</span>
                  <span style="font-size:12px; color:var(--text-faint);">⏱ ${note.readTime} read</span>
                </div>
                <h3 style="margin:0 0 6px; font-size:17px;">${note.title}</h3>
                <p style="margin:0; font-size:13.5px; color:var(--text-muted);">${note.summary}</p>
                <ul>
                  ${note.points.map((pt) => `<li>${pt}</li>`).join("")}
                </ul>
              </div>
              <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid var(--border); padding-top:10px;">
                <span style="font-size:12.5px; color:${isRead ? "var(--success)" : "var(--text-faint)"}; font-weight:600;">
                  ${isRead ? "✓ Revised" : "Not marked revised yet"}
                </span>
                <button class="btn ${isRead ? "btn-success" : "btn-secondary"} btn-sm" data-note-toggle="${note.id}">
                  ${isRead ? "Revised ✓" : "Mark Revised"}
                </button>
              </div>
            </article>
          `;
        }).join("")}
      </div>
    `;
  }

  function renderPractice(current, state) {
    if (activeCategory === "hr") {
      return `
        <div style="display:flex; flex-direction:column; gap:16px;">
          ${current.problems.map((item, idx) => {
            const isOpen = revealedHR.has(item.id);
            const isPracticed = state.hrPracticed.includes(item.id);
            return `
              <article class="card">
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
                  <div style="display:flex; gap:8px; align-items:center;">
                    <span class="badge badge-warning">Prompt ${idx + 1} · ${item.topic}</span>
                    <span class="badge">${item.difficulty}</span>
                  </div>
                  <button class="btn ${isPracticed ? "btn-success" : "btn-secondary"} btn-sm" data-hr-done="${item.id}">
                    ${isPracticed ? "Practiced ✓" : "Mark Practiced"}
                  </button>
                </div>
                <h3 style="margin:0 0 8px; font-size:17px;">"${item.question}"</h3>
                <p style="margin:0 0 12px; font-size:13.5px; color:var(--text-muted);"><strong>Framework Tip:</strong> ${item.hint}</p>
                <button class="btn btn-primary btn-sm" data-reveal-hr="${item.id}">
                  ${isOpen ? "Hide Sample Answer" : "Show Model STAR Answer"}
                </button>
                ${isOpen ? `
                  <div class="explanation-box" style="margin-top:12px;">
                    <strong>Model Answer:</strong><br />
                    ${item.sampleAnswer}
                  </div>
                ` : ""}
              </article>
            `;
          }).join("")}
        </div>
      `;
    }

    return `
      <div style="display:flex; flex-direction:column; gap:16px;">
        ${current.problems.map((q, idx) => {
          const record = state.prepAnswered[q.id];
          const diffBadge = q.difficulty === "Easy" ? "badge-success" : q.difficulty === "Medium" ? "badge-warning" : "badge-danger";
          return `
            <article class="card">
              <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
                <div style="display:flex; gap:8px; align-items:center;">
                  <span class="badge badge-primary">Q${idx + 1} · ${q.topic}</span>
                  <span class="badge ${diffBadge}">${q.difficulty}</span>
                </div>
                ${record ? `
                  <span class="badge ${record.correct ? "badge-success" : "badge-danger"}">
                    ${record.correct ? "✓ Correct" : "✗ Incorrect"}
                  </span>
                ` : `<span style="font-size:12.5px; color:var(--text-faint);">Select an option</span>`}
              </div>
              <p style="margin:0 0 14px; font-weight:600; font-size:15.5px;">${q.question}</p>
              <div>
                ${q.options.map((opt, optIdx) => {
                  let cls = "quiz-option";
                  if (record) {
                    if (optIdx === q.answerIndex) cls += " correct";
                    else if (optIdx === record.selectedIndex && !record.correct) cls += " wrong";
                  }
                  const letter = String.fromCharCode(65 + optIdx);
                  return `
                    <button class="${cls}" data-qid="${q.id}" data-option="${optIdx}" ${record ? "disabled" : ""}>
                      <strong>${letter}.</strong>
                      <span>${opt}</span>
                    </button>
                  `;
                }).join("")}
              </div>
              ${record ? `
                <div class="explanation-box">
                  <strong>Explanation:</strong> ${q.explanation}
                </div>
              ` : ""}
            </article>
          `;
        }).join("")}
      </div>
    `;
  }

  render();
};
