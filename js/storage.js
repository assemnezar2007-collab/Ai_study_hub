(function () {
  window.AIStudyHub = window.AIStudyHub || {};

  const STORAGE_KEY = "ai_study_hub_state_v1";

  const defaultState = {
    completedIds: [],
    examHistory: [],
    lastExamResult: null,
    settings: {
      lastExamScope: "all",
      lastExamCount: 20,
      shuffleExamQuestions: true,
    },
  };

  let state = loadState();
  const listeners = new Set();

  function loadState() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredDefault();
      const parsed = JSON.parse(raw);
      return {
        completedIds: Array.isArray(parsed.completedIds) ? parsed.completedIds : [],
        examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : [],
        lastExamResult: parsed.lastExamResult || null,
        settings: Object.assign({}, defaultState.settings, parsed.settings || {}),
      };
    } catch (e) {
      return structuredDefault();
    }
  }

  function structuredDefault() {
    return {
      completedIds: [],
      examHistory: [],
      lastExamResult: null,
      settings: Object.assign({}, defaultState.settings),
    };
  }

  function persist() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore quota or private-mode errors gracefully
    }
    listeners.forEach((fn) => fn(state));
  }

  function getFiles() {
    return (window.AIStudyHubData && window.AIStudyHubData.files) || [];
  }

  function getFileById(fileId) {
    return getFiles().find((f) => f.id === fileId) || null;
  }

  function getAllQuestionIds() {
    const ids = new Set();
    getFiles().forEach((file) => {
      file.questions.forEach((q) => ids.add(q.id));
    });
    return ids;
  }

  function getCompletedSet() {
    const validIds = getAllQuestionIds();
    return new Set(state.completedIds.filter((id) => validIds.has(id)));
  }

  function isCompleted(questionId) {
    return state.completedIds.includes(questionId);
  }

  function toggleCompleted(questionId) {
    const idx = state.completedIds.indexOf(questionId);
    let nowDone;
    if (idx === -1) {
      state.completedIds.push(questionId);
      nowDone = true;
    } else {
      state.completedIds.splice(idx, 1);
      nowDone = false;
    }
    persist();
    return nowDone;
  }

  function markFileCompleted(fileId, completed) {
    const file = getFileById(fileId);
    if (!file) return;
    const fileIds = new Set(file.questions.map((q) => q.id));
    if (completed) {
      const merged = new Set(state.completedIds);
      fileIds.forEach((id) => merged.add(id));
      state.completedIds = Array.from(merged);
    } else {
      state.completedIds = state.completedIds.filter((id) => !fileIds.has(id));
    }
    persist();
  }

  function getFileStats(fileId) {
    const file = getFileById(fileId);
    if (!file) {
      return { total: 0, completed: 0, percent: 0, types: {} };
    }
    const completedSet = getCompletedSet();
    const total = file.questions.length;
    let completed = 0;
    const types = {};
    file.questions.forEach((q) => {
      if (completedSet.has(q.id)) completed += 1;
      types[q.type] = (types[q.type] || 0) + 1;
    });
    const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { total, completed, percent, types };
  }

  function getOverallStats() {
    const files = getFiles();
    const completedSet = getCompletedSet();
    let totalQuestions = 0;
    let readyFiles = 0;
    files.forEach((file) => {
      totalQuestions += file.questions.length;
      if (file.questions.length > 0) readyFiles += 1;
    });
    const completedQuestions = completedSet.size;
    const percent =
      totalQuestions > 0
        ? Math.round((completedQuestions / totalQuestions) * 100)
        : 0;
    return {
      totalFiles: files.length,
      readyFiles,
      totalQuestions,
      completedQuestions,
      percent,
    };
  }

  function saveExamResult(result) {
    state.lastExamResult = result;
    const summary = {
      id: result.id,
      dateIso: result.dateIso,
      scope: result.scope,
      scopeLabel: result.scopeLabel,
      total: result.total,
      correct: result.correct,
      wrong: result.wrong,
      unanswered: result.unanswered,
      percentage: result.percentage,
      durationSec: result.durationSec,
    };
    state.examHistory.unshift(summary);
    if (state.examHistory.length > 20) {
      state.examHistory = state.examHistory.slice(0, 20);
    }
    persist();
  }

  function getLastExamResult() {
    return state.lastExamResult;
  }

  function getExamHistory() {
    return state.examHistory;
  }

  function clearExamHistory() {
    state.examHistory = [];
    state.lastExamResult = null;
    persist();
  }

  function updateSettings(partial) {
    state.settings = Object.assign({}, state.settings, partial);
    persist();
  }

  function getSettings() {
    return Object.assign({}, state.settings);
  }

  function subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  }

  window.AIStudyHub.store = {
    getFiles,
    getFileById,
    isCompleted,
    toggleCompleted,
    markFileCompleted,
    getFileStats,
    getOverallStats,
    saveExamResult,
    getLastExamResult,
    getExamHistory,
    clearExamHistory,
    updateSettings,
    getSettings,
    subscribe,
  };
})();
