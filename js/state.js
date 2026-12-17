window.PrepHire = window.PrepHire || {};

(function () {
  const STORAGE_KEY = "prephire_user_state_v1";

  const defaultState = {
    theme: "light",
    savedJobs: [],
    appliedJobs: {}, // { jobId: { appliedAt, name, email, resumeUrl, note, status } }
    solvedDSA: [], // array of problem IDs
    starredDSA: [], // array of problem IDs
    dsaNotes: {}, // { problemId: "personal note" }
    prepAnswered: {}, // { questionId: { selectedIndex, correct } }
    prepCompletedNotes: [], // array of note IDs read
    hrPracticed: [] // array of HR prompt IDs marked practiced
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(defaultState),
        ...parsed,
        appliedJobs: parsed.appliedJobs || {},
        dsaNotes: parsed.dsaNotes || {},
        prepAnswered: parsed.prepAnswered || {}
      };
    } catch {
      return structuredClone(defaultState);
    }
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("Unable to persist state:", e);
    }
  }

  window.PrepHire.State = {
    get() {
      return state;
    },
    toggleTheme() {
      state.theme = state.theme === "dark" ? "light" : "dark";
      saveState();
      return state.theme;
    },
    toggleSaveJob(jobId) {
      const idx = state.savedJobs.indexOf(jobId);
      if (idx >= 0) state.savedJobs.splice(idx, 1);
      else state.savedJobs.push(jobId);
      saveState();
      return idx < 0;
    },
    applyToJob(jobId, payload) {
      state.appliedJobs[jobId] = {
        ...payload,
        status: "Applied",
        appliedAt: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
      };
      saveState();
    },
    toggleDSASolved(problemId) {
      const idx = state.solvedDSA.indexOf(problemId);
      if (idx >= 0) state.solvedDSA.splice(idx, 1);
      else state.solvedDSA.push(problemId);
      saveState();
      return idx < 0;
    },
    toggleDSAStarred(problemId) {
      const idx = state.starredDSA.indexOf(problemId);
      if (idx >= 0) state.starredDSA.splice(idx, 1);
      else state.starredDSA.push(problemId);
      saveState();
      return idx < 0;
    },
    saveDSANote(problemId, text) {
      if (text && text.trim()) {
        state.dsaNotes[problemId] = text.trim();
      } else {
        delete state.dsaNotes[problemId];
      }
      saveState();
    },
    recordPrepAnswer(questionId, selectedIndex, isCorrect) {
      state.prepAnswered[questionId] = { selectedIndex, correct: isCorrect };
      saveState();
    },
    resetPrepQuiz(category) {
      const problems = window.PrepHire.Data.prep[category]?.problems || [];
      problems.forEach((p) => {
        delete state.prepAnswered[p.id];
      });
      saveState();
    },
    toggleNoteRead(noteId) {
      const idx = state.prepCompletedNotes.indexOf(noteId);
      if (idx >= 0) state.prepCompletedNotes.splice(idx, 1);
      else state.prepCompletedNotes.push(noteId);
      saveState();
      return idx < 0;
    },
    toggleHRPracticed(promptId) {
      const idx = state.hrPracticed.indexOf(promptId);
      if (idx >= 0) state.hrPracticed.splice(idx, 1);
      else state.hrPracticed.push(promptId);
      saveState();
      return idx < 0;
    },
    resetAllProgress() {
      const currentTheme = state.theme;
      state = structuredClone(defaultState);
      state.theme = currentTheme;
      saveState();
    }
  };
})();
