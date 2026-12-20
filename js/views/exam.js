(function () {
  window.AIStudyHub = window.AIStudyHub || {};
  window.AIStudyHub.views = window.AIStudyHub.views || {};

  let activeTimerId = null;

  function clearActiveTimer() {
    if (activeTimerId !== null) {
      window.clearInterval(activeTimerId);
      activeTimerId = null;
    }
  }

  function shuffle(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  window.AIStudyHub.cleanupExamTimer = clearActiveTimer;

  window.AIStudyHub.views.exam = function renderExam(root, params) {
    clearActiveTimer();

    const {
      store,
      router,
      icons,
      escapeHtml,
      formatOptionLetter,
      formatDuration,
      showToast,
    } = window.AIStudyHub;

    const readyFiles = store.getFiles().filter((f) => f.questions.length > 0);
    const savedSettings = store.getSettings();
    const retakeConfig = window.AIStudyHub._retakeConfig || null;
    window.AIStudyHub._retakeConfig = null;

    let selectedScope = "all";
    if (retakeConfig && retakeConfig.scope) {
      selectedScope = retakeConfig.scope;
    } else if (
      params &&
      params.fileId &&
      readyFiles.some((f) => f.id === params.fileId)
    ) {
      selectedScope = params.fileId;
    } else if (
      savedSettings.lastExamScope === "all" ||
      readyFiles.some((f) => f.id === savedSettings.lastExamScope)
    ) {
      selectedScope = savedSettings.lastExamScope;
    }

    function getPoolForScope(scope) {
      if (scope === "all") {
        const all = [];
        readyFiles.forEach((f) => {
          f.questions.forEach((q) => {
            all.push(Object.assign({}, q, { fileCode: f.code, fileTitle: f.title }));
          });
        });
        return all;
      }
      const found = readyFiles.find((f) => f.id === scope);
      if (!found) return [];
      return found.questions.map((q) =>
        Object.assign({}, q, { fileCode: found.code, fileTitle: found.title })
      );
    }

    function getScopeLabel(scope) {
      if (scope === "all") return "جميع الملفات";
      const found = readyFiles.find((f) => f.id === scope);
      return found ? `${found.code} — ${found.title}` : "امتحان تدريبي";
    }

    let selectedCount = Math.min(
      retakeConfig ? retakeConfig.count : savedSettings.lastExamCount || 20,
      getPoolForScope(selectedScope).length
    );
    if (selectedCount < 1) {
      selectedCount = Math.min(10, getPoolForScope(selectedScope).length);
    }
    let shuffleQuestions =
      retakeConfig != null
        ? Boolean(retakeConfig.shuffle)
        : savedSettings.shuffleExamQuestions !== false;

    let session = null;

    function startExamSession() {
      const pool = getPoolForScope(selectedScope);
      if (pool.length === 0) return;
      const clampedCount = Math.max(1, Math.min(selectedCount, pool.length));
      store.updateSettings({
        lastExamScope: selectedScope,
        lastExamCount: clampedCount,
        shuffleExamQuestions: shuffleQuestions,
      });

      const prepared = (shuffleQuestions ? shuffle(pool) : pool).slice(0, clampedCount);

      session = {
        scope: selectedScope,
        scopeLabel: getScopeLabel(selectedScope),
        shuffle: shuffleQuestions,
        questions: prepared,
        answers: {},
        flagged: new Set(),
        currentIndex: 0,
        startedAt: Date.now(),
        elapsedSec: 0,
        showReviewModal: false,
      };

      clearActiveTimer();
      activeTimerId = window.setInterval(() => {
        if (!session) {
          clearActiveTimer();
          return;
        }
        session.elapsedSec = Math.floor((Date.now() - session.startedAt) / 1000);
        const timerEl = root.querySelector("#examTimerValue");
        if (timerEl) timerEl.textContent = formatDuration(session.elapsedSec);
      }, 1000);

      renderActiveExam();
    }

    function submitExam() {
      if (!session) return;
      clearActiveTimer();
      const durationSec = Math.floor((Date.now() - session.startedAt) / 1000);

      let correct = 0;
      let wrong = 0;
      let unanswered = 0;

      const items = session.questions.map((q, idx) => {
        const hasAns = Object.prototype.hasOwnProperty.call(session.answers, idx);
        const userAnswer = hasAns ? session.answers[idx] : null;
        const isCorrect = hasAns && userAnswer === q.correctAnswer;
        if (!hasAns) unanswered += 1;
        else if (isCorrect) correct += 1;
        else wrong += 1;

        return {
          id: q.id,
          number: q.number,
          fileCode: q.fileCode,
          question: q.question,
          type: q.type,
          options: q.options,
          correctAnswer: q.correctAnswer,
          explanation: q.explanation,
          difficulty: q.difficulty || null,
          needsReview: Boolean(q.needsReview),
          reviewNote: q.reviewNote || "",
          userAnswer,
          isCorrect,
        };
      });

      const total = items.length;
      const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;

      store.saveExamResult({
        id: "exam-" + Date.now(),
        dateIso: new Date().toISOString(),
        scope: session.scope,
        scopeLabel: session.scopeLabel,
        shuffle: session.shuffle,
        total,
        correct,
        wrong,
        unanswered,
        percentage,
        durationSec,
        items,
      });

      session = null;
      router.navigate("/exam/results");
    }

    function renderSetup() {
      const poolLen = getPoolForScope(selectedScope).length;
      if (selectedCount > poolLen) selectedCount = poolLen;
      if (selectedCount < 1 && poolLen > 0) selectedCount = Math.min(10, poolLen);

      const presets = [10, 20, 30, 60].filter((n) => n < poolLen);
      const history = store.getExamHistory();
      const lastResult = store.getLastExamResult();

      root.innerHTML = `
        <div class="container">
          <div class="page-banner">
            <div class="breadcrumb">
              <a href="#/">الرئيسية</a>
              <span>/</span>
              <span>الامتحان</span>
            </div>
            <h1 class="study-title">وضع الامتحان</h1>
            <p class="section-desc">سؤال واحد في كل مرة دون إظهار الإجابات حتى التسليم.</p>
          </div>

          <div class="exam-setup-grid">
            <section class="panel-card">
              <div class="form-group">
                <label class="form-label">اختر الملف</label>
                <div class="scope-grid">
                  <button
                    type="button"
                    class="scope-option ${selectedScope === "all" ? "selected" : ""}"
                    data-scope="all"
                  >
                    <div class="scope-option-title">جميع الملفات</div>
                    <div class="scope-option-sub">${getPoolForScope("all").length} سؤال</div>
                  </button>

                  ${readyFiles
                    .map(
                      (f) => `
                      <button
                        type="button"
                        class="scope-option ${selectedScope === f.id ? "selected" : ""}"
                        data-scope="${escapeHtml(f.id)}"
                      >
                        <div class="scope-option-title">${escapeHtml(f.code)} · ${f.questions.length} سؤال</div>
                        <div class="scope-option-sub" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(f.title)}</div>
                      </button>
                    `
                    )
                    .join("")}
                </div>
              </div>

              <div class="form-group">
                <label class="form-label" for="customCountInput">عدد الأسئلة</label>
                <div class="count-pills">
                  ${presets
                    .map(
                      (n) => `
                      <button
                        type="button"
                        class="count-pill ${selectedCount === n ? "selected" : ""}"
                        data-count="${n}"
                      >${n}</button>
                    `
                    )
                    .join("")}
                  <button
                    type="button"
                    class="count-pill ${selectedCount === poolLen ? "selected" : ""}"
                    data-count="${poolLen}"
                    style="font-family:var(--font-ar);"
                  >الكل (${poolLen})</button>
                </div>

                <div style="display:flex;align-items:center;gap:10px;max-width:220px;">
                  <input
                    id="customCountInput"
                    type="number"
                    class="input ltr"
                    min="1"
                    max="${poolLen}"
                    value="${selectedCount}"
                  />
                  <span style="font-size:13.5px;color:var(--ink-500);">سؤال</span>
                </div>
              </div>

              <div class="form-group">
                <label class="checkbox-row">
                  <input type="checkbox" id="shuffleExamCheck" ${shuffleQuestions ? "checked" : ""} />
                  <span>ترتيب عشوائي للأسئلة</span>
                </label>
              </div>

              <div style="display:flex;flex-wrap:wrap;gap:10px;">
                <button type="button" class="btn btn-primary btn-lg" id="startExamBtn">
                  ${icons.clipboard(18)}
                  <span>ابدأ الامتحان (${selectedCount} سؤال)</span>
                </button>
                ${
                  lastResult
                    ? `<a href="#/exam/results" class="btn btn-secondary btn-lg">آخر نتيجة</a>`
                    : ""
                }
              </div>
            </section>

            <aside class="panel-card">
              <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
                <h3 style="margin:0;font-size:17px;color:var(--navy-900);">الامتحانات السابقة</h3>
                ${
                  history.length > 0
                    ? `<button type="button" class="btn btn-ghost btn-sm" id="clearHistoryBtn" style="color:var(--red-700);">مسح</button>`
                    : ""
                }
              </div>
              ${
                history.length === 0
                  ? `<p style="margin:0;font-size:14px;color:var(--ink-500);">لا توجد محاولات سابقة بعد.</p>`
                  : `<div class="history-list">
                      ${history
                        .slice(0, 6)
                        .map(
                          (h) => `
                        <div class="history-item">
                          <div style="min-width:0;">
                            <div style="font-weight:700;font-size:13.5px;color:var(--navy-900);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(h.scopeLabel)}</div>
                            <div style="font-size:12px;color:var(--ink-500);">${formatDuration(h.durationSec || 0)} · ${h.total} سؤال</div>
                          </div>
                          <span class="badge ${h.percentage >= 60 ? "badge-easy" : "badge-hard"} ltr">${h.percentage}%</span>
                        </div>
                      `
                        )
                        .join("")}
                    </div>`
              }
            </aside>
          </div>
        </div>
      `;

      root.querySelectorAll("[data-scope]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedScope = btn.getAttribute("data-scope");
          const maxLen = getPoolForScope(selectedScope).length;
          if (selectedCount > maxLen) selectedCount = maxLen;
          renderSetup();
        });
      });

      root.querySelectorAll("[data-count]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedCount = parseInt(btn.getAttribute("data-count"), 10);
          renderSetup();
        });
      });

      const customInput = root.querySelector("#customCountInput");
      customInput.addEventListener("input", () => {
        const val = parseInt(customInput.value, 10);
        if (!Number.isNaN(val)) {
          selectedCount = Math.max(1, Math.min(val, poolLen));
          const startBtn = root.querySelector("#startExamBtn span");
          if (startBtn) startBtn.textContent = `ابدأ الامتحان (${selectedCount} سؤال)`;
        }
      });
      customInput.addEventListener("blur", () => {
        customInput.value = String(selectedCount);
      });

      root.querySelector("#shuffleExamCheck").addEventListener("change", (e) => {
        shuffleQuestions = e.target.checked;
      });

      root.querySelector("#startExamBtn").addEventListener("click", startExamSession);

      const clearHistoryBtn = root.querySelector("#clearHistoryBtn");
      if (clearHistoryBtn) {
        clearHistoryBtn.addEventListener("click", () => {
          if (window.confirm("مسح سجل الامتحانات السابقة؟")) {
            store.clearExamHistory();
            renderSetup();
            showToast("تم مسح السجل");
          }
        });
      }
    }

    function renderActiveExam() {
      if (!session) return;
      const total = session.questions.length;
      const idx = session.currentIndex;
      const q = session.questions[idx];
      const answeredCount = Object.keys(session.answers).length;
      const unansweredCount = total - answeredCount;
      const chosen = Object.prototype.hasOwnProperty.call(session.answers, idx)
        ? session.answers[idx]
        : null;
      const isFlagged = session.flagged.has(idx);
      const pct = Math.round((answeredCount / total) * 100);

      root.innerHTML = `
        <div class="container">
          <div class="exam-topbar">
            <div>
              <div style="font-size:12.5px;color:#bfdbfe;font-weight:700;">${escapeHtml(session.scopeLabel)}</div>
              <div style="font-weight:800;font-size:17px;">السؤال ${idx + 1} من ${total}</div>
            </div>
            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
              <div class="exam-timer">
                ${icons.clock(16)}
                <span id="examTimerValue">${formatDuration(session.elapsedSec)}</span>
              </div>
              <button type="button" class="btn btn-sm" style="background:#fff;color:var(--navy-900);" id="openReviewBtn">
                <span>تسليم</span>
              </button>
            </div>
          </div>

          <div class="exam-active-grid">
            <section class="panel-card">
              <div class="q-card-head">
                <div class="q-badges">
                  <span class="q-num-badge" style="font-family:var(--font-ar);">سؤال ${idx + 1} / ${total}</span>
                  <span class="badge badge-type" style="font-family:var(--font-ar);">${escapeHtml(q.fileCode)} · رقم ${q.number}</span>
                  <span class="badge badge-type" style="font-family:var(--font-ar);">${q.type === "MCQ" ? "اختيار من متعدد" : "صح / خطأ"}</span>
                </div>

                <button
                  type="button"
                  class="btn btn-sm ${isFlagged ? "btn-danger" : "btn-secondary"}"
                  id="flagQuestionBtn"
                >
                  ${icons.flag(14)}
                  <span>${isFlagged ? "للمراجعة" : "تحديد للمراجعة"}</span>
                </button>
              </div>

              <p class="q-text ltr" style="font-size:18px;margin-bottom:20px;">${escapeHtml(q.question)}</p>

              <div class="options-list ltr">
                ${q.options
                  .map(
                    (opt, optIdx) => `
                  <button
                    type="button"
                    class="exam-choice-btn ${chosen === optIdx ? "selected" : ""}"
                    data-choose-opt="${optIdx}"
                  >
                    <span class="option-letter">${formatOptionLetter(q.type, optIdx)}</span>
                    <span>${escapeHtml(opt)}</span>
                  </button>
                `
                  )
                  .join("")}
              </div>

              <div class="exam-nav-footer">
                <button
                  type="button"
                  class="btn btn-secondary"
                  id="prevQuestionBtn"
                  ${idx === 0 ? "disabled" : ""}
                >
                  ${icons.arrowRight(16)}
                  <span>السابق</span>
                </button>

                <div>
                  ${
                    idx < total - 1
                      ? `<button type="button" class="btn btn-primary" id="nextQuestionBtn">
                          <span>التالي</span>
                          ${icons.arrowLeft(16)}
                        </button>`
                      : `<button type="button" class="btn btn-primary" id="finishExamBtn">
                          ${icons.checkCircle(16)}
                          <span>مراجعة وتسليم</span>
                        </button>`
                  }
                </div>
              </div>
            </section>

            <aside class="panel-card">
              <div class="progress-label-row" style="margin-bottom:6px;">
                <span>المُجاب</span>
                <span class="ltr">${answeredCount} / ${total} (${pct}%)</span>
              </div>
              <div class="progress-track" style="margin-bottom:14px;">
                <div class="progress-bar" style="width:${pct}%"></div>
              </div>

              <div class="legend-list">
                <span class="legend-item"><span class="legend-dot" style="background:var(--navy-900);"></span>مُجاب</span>
                <span class="legend-item"><span class="legend-dot" style="background:var(--bg-subtle);border:1px solid var(--border-strong);"></span>فارغ</span>
                <span class="legend-item"><span class="legend-dot" style="background:var(--amber-600);"></span>مراجعة</span>
              </div>

              <div class="navigator-grid" role="navigation" aria-label="التنقل بين الأسئلة">
                ${session.questions
                  .map((_, i) => {
                    const cls = ["nav-num-btn"];
                    if (i === idx) cls.push("current");
                    if (Object.prototype.hasOwnProperty.call(session.answers, i)) cls.push("answered");
                    if (session.flagged.has(i)) cls.push("flagged");
                    return `<button type="button" class="${cls.join(" ")}" data-jump-idx="${i}">${i + 1}</button>`;
                  })
                  .join("")}
              </div>

              <button type="button" class="btn btn-primary" style="width:100%;margin-top:8px;" id="sidebarReviewBtn">
                <span>تسليم الامتحان</span>
              </button>
              <button type="button" class="btn btn-ghost btn-sm" style="width:100%;margin-top:6px;color:var(--red-700);" id="cancelExamBtn">
                إلغاء
              </button>
            </aside>
          </div>
        </div>

        ${
          session.showReviewModal
            ? `
            <div class="modal-backdrop" id="reviewModalBackdrop">
              <div class="modal-box">
                <h2 style="margin:0 0 12px;color:var(--navy-900);">تأكيد التسليم</h2>
                <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:16px;">
                  <div class="breakdown-card correct"><strong>${answeredCount}</strong><span style="font-size:13px;color:var(--ink-500);">مُجاب</span></div>
                  <div class="breakdown-card skipped"><strong>${unansweredCount}</strong><span style="font-size:13px;color:var(--ink-500);">بدون إجابة</span></div>
                  <div class="breakdown-card"><strong style="color:var(--navy-900);">${session.flagged.size}</strong><span style="font-size:13px;color:var(--ink-500);">للمراجعة</span></div>
                </div>
                <div style="display:flex;justify-content:flex-end;gap:10px;flex-wrap:wrap;">
                  <button type="button" class="btn btn-secondary" id="closeReviewModalBtn">رجوع</button>
                  <button type="button" class="btn btn-primary" id="confirmSubmitExamBtn">
                    ${icons.checkCircle(16)}
                    <span>تسليم وعرض النتيجة</span>
                  </button>
                </div>
              </div>
            </div>
          `
            : ""
        }
      `;

      root.querySelectorAll("[data-choose-opt]").forEach((btn) => {
        btn.addEventListener("click", () => {
          session.answers[idx] = parseInt(btn.getAttribute("data-choose-opt"), 10);
          renderActiveExam();
        });
      });

      root.querySelector("#flagQuestionBtn").addEventListener("click", () => {
        if (session.flagged.has(idx)) session.flagged.delete(idx);
        else session.flagged.add(idx);
        renderActiveExam();
      });

      const prevBtn = root.querySelector("#prevQuestionBtn");
      const nextBtn = root.querySelector("#nextQuestionBtn");
      if (prevBtn) {
        prevBtn.addEventListener("click", () => {
          if (session.currentIndex > 0) {
            session.currentIndex -= 1;
            renderActiveExam();
          }
        });
      }
      if (nextBtn) {
        nextBtn.addEventListener("click", () => {
          if (session.currentIndex < total - 1) {
            session.currentIndex += 1;
            renderActiveExam();
          }
        });
      }

      const openModal = () => {
        session.showReviewModal = true;
        renderActiveExam();
      };
      ["#openReviewBtn", "#finishExamBtn", "#sidebarReviewBtn"].forEach((sel) => {
        const el = root.querySelector(sel);
        if (el) el.addEventListener("click", openModal);
      });

      root.querySelectorAll("[data-jump-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          session.currentIndex = parseInt(btn.getAttribute("data-jump-idx"), 10);
          renderActiveExam();
        });
      });

      root.querySelector("#cancelExamBtn").addEventListener("click", () => {
        if (window.confirm("إلغاء الامتحان الحالي؟")) {
          clearActiveTimer();
          session = null;
          renderSetup();
        }
      });

      const backdrop = root.querySelector("#reviewModalBackdrop");
      const closeModalBtn = root.querySelector("#closeReviewModalBtn");
      const confirmSubmitBtn = root.querySelector("#confirmSubmitExamBtn");
      if (backdrop) {
        backdrop.addEventListener("click", (e) => {
          if (e.target === backdrop) {
            session.showReviewModal = false;
            renderActiveExam();
          }
        });
      }
      if (closeModalBtn) {
        closeModalBtn.addEventListener("click", () => {
          session.showReviewModal = false;
          renderActiveExam();
        });
      }
      if (confirmSubmitBtn) confirmSubmitBtn.addEventListener("click", submitExam);
    }

    if (retakeConfig && retakeConfig.autoStart) startExamSession();
    else renderSetup();
  };
})();
