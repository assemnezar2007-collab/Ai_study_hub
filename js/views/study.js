(function () {
  window.AIStudyHub = window.AIStudyHub || {};
  window.AIStudyHub.views = window.AIStudyHub.views || {};

  const TYPE_LABELS = {
    MCQ: "أسئلة الاختيار من متعدد",
    TF: "أسئلة صح أم خطأ",
  };

  const TYPE_BADGE = {
    MCQ: "اختيار من متعدد",
    TF: "صح / خطأ",
  };

  const DIFF_LABELS = {
    Easy: "سهل",
    Moderate: "متوسط",
    Hard: "صعب",
  };

  function getTypeTitle(type) {
    return TYPE_LABELS[type] || type;
  }

  function getTypeBadge(type) {
    return TYPE_BADGE[type] || type;
  }

  function getDiffLabel(diff) {
    return DIFF_LABELS[diff] || diff;
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  window.AIStudyHub.views.study = function renderStudy(root, params) {
    const { store, icons, escapeHtml, formatOptionLetter, showToast } =
      window.AIStudyHub;

    const file = store.getFileById(params.fileId);
    if (!file) {
      root.innerHTML = `
        <div class="container">
          <div class="empty-state">
            <h2 style="color:var(--navy-900);margin-top:0;">الملف غير موجود</h2>
            <a href="#/materials" class="btn btn-primary">العودة للملفات</a>
          </div>
        </div>
      `;
      return;
    }

    const uiState = {
      search: "",
      typeFilter: "all",
      difficultyFilter: "all",
      statusFilter: "all",
      isShuffled: false,
      shuffledOrder: null,
      revealedIds: new Set(),
    };

    const availableTypes = Array.from(new Set(file.questions.map((q) => q.type)));
    const availableDifficulties = Array.from(
      new Set(file.questions.map((q) => q.difficulty).filter(Boolean))
    );
    const hasReviewItems = file.questions.some((q) => q.needsReview);

    root.innerHTML = `
      <div class="container">
        <div class="page-banner">
          <div class="breadcrumb">
            <a href="#/">الرئيسية</a>
            <span>/</span>
            <a href="#/materials">الملفات</a>
            <span>/</span>
            <span>${escapeHtml(file.code)}</span>
          </div>

          <div class="study-header-row">
            <div style="flex:1;min-width:240px;">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
                <span class="file-code-badge" style="font-family:var(--font-ar);">${escapeHtml(file.code)}</span>
                <span class="badge badge-type" style="font-family:var(--font-ar);">${escapeHtml(file.sourceLabel)}</span>
              </div>
              <h1 class="study-title">${escapeHtml(file.title)}</h1>
              <div style="margin-top:12px;display:flex;flex-wrap:wrap;gap:8px;">
                <a href="#/exam/${escapeHtml(file.id)}" class="btn btn-primary btn-sm">
                  ${icons.clipboard(15)}
                  <span>اختبر نفسك</span>
                </a>
                <button type="button" class="btn btn-soft btn-sm" id="downloadFilePdfBtn">
                  ${icons.download(15)}
                  <span>تحميل PDF</span>
                </button>
                <button type="button" class="btn btn-secondary btn-sm" id="printArabicPdfBtn">
                  ${icons.fileText(15)}
                  <span>PDF بالشرح العربي</span>
                </button>
                <button type="button" class="btn btn-ghost btn-sm" id="resetFileProgressBtn">
                  ${icons.refresh(15)}
                  <span>تصفير التقدم</span>
                </button>
              </div>
            </div>

            <div class="study-progress-summary" id="fileProgressBox"></div>
          </div>
        </div>

        <section class="study-toolbar" aria-label="أدوات المذاكرة">
          <div class="toolbar-row">
            <div class="search-box">
              ${icons.search(17)}
              <input
                type="search"
                id="studySearchInput"
                class="input"
                placeholder="ابحث في الأسئلة..."
                aria-label="ابحث في الأسئلة"
              />
            </div>

            ${
              availableTypes.length > 1
                ? `<select id="typeFilterSelect" class="select" aria-label="النوع">
                    <option value="all">كل الأنواع (${file.questions.length})</option>
                    ${availableTypes
                      .map((t) => {
                        const cnt = file.questions.filter((q) => q.type === t).length;
                        return `<option value="${escapeHtml(t)}">${escapeHtml(getTypeBadge(t))} (${cnt})</option>`;
                      })
                      .join("")}
                  </select>`
                : ""
            }

            ${
              availableDifficulties.length > 0
                ? `<select id="difficultyFilterSelect" class="select" aria-label="المستوى">
                    <option value="all">كل المستويات</option>
                    ${availableDifficulties
                      .map((d) => `<option value="${escapeHtml(d)}">${escapeHtml(getDiffLabel(d))}</option>`)
                      .join("")}
                  </select>`
                : ""
            }

            <select id="statusFilterSelect" class="select" aria-label="الحالة">
              <option value="all">كل الحالات</option>
              <option value="uncompleted">لم تُذاكر</option>
              <option value="completed">مكتملة</option>
              ${hasReviewItems ? '<option value="review">تحتاج مراجعة</option>' : ""}
            </select>
          </div>

          <div class="toolbar-actions">
            <div class="toolbar-btn-group">
              <button type="button" class="btn btn-soft btn-sm" id="showAllBtn">
                ${icons.eye(15)}
                <span>إظهار الكل</span>
              </button>
              <button type="button" class="btn btn-secondary btn-sm" id="hideAllBtn">
                ${icons.eyeOff(15)}
                <span>إخفاء الكل</span>
              </button>
              <button type="button" class="btn btn-secondary btn-sm" id="shuffleBtn">
                ${icons.shuffle(15)}
                <span id="shuffleBtnLabel">ترتيب عشوائي</span>
              </button>
            </div>
            <div class="results-counter" id="studyResultsCounter"></div>
          </div>
        </section>

        <div id="questionsContainer"></div>
      </div>
    `;

    const progressBox = root.querySelector("#fileProgressBox");
    const searchInput = root.querySelector("#studySearchInput");
    const typeSelect = root.querySelector("#typeFilterSelect");
    const diffSelect = root.querySelector("#difficultyFilterSelect");
    const statusSelect = root.querySelector("#statusFilterSelect");
    const showAllBtn = root.querySelector("#showAllBtn");
    const hideAllBtn = root.querySelector("#hideAllBtn");
    const shuffleBtn = root.querySelector("#shuffleBtn");
    const shuffleBtnLabel = root.querySelector("#shuffleBtnLabel");
    const resetFileProgressBtn = root.querySelector("#resetFileProgressBtn");
    const downloadFilePdfBtn = root.querySelector("#downloadFilePdfBtn");
    const printArabicPdfBtn = root.querySelector("#printArabicPdfBtn");
    if (downloadFilePdfBtn && window.AIStudyHub.pdf) {
      downloadFilePdfBtn.addEventListener("click", () =>
        window.AIStudyHub.pdf.downloadFilePdf(file.id)
      );
    }
    if (printArabicPdfBtn && window.AIStudyHub.pdf) {
      printArabicPdfBtn.addEventListener("click", () =>
        window.AIStudyHub.pdf.printArabicPdf(file.id)
      );
    }
    const counterEl = root.querySelector("#studyResultsCounter");
    const questionsContainer = root.querySelector("#questionsContainer");

    function getWorkingList() {
      const base =
        uiState.isShuffled && uiState.shuffledOrder
          ? uiState.shuffledOrder
          : file.questions;
      const term = uiState.search.trim().toLowerCase();

      return base.filter((q) => {
        if (uiState.typeFilter !== "all" && q.type !== uiState.typeFilter) return false;
        if (uiState.difficultyFilter !== "all" && q.difficulty !== uiState.difficultyFilter) {
          return false;
        }
        const done = store.isCompleted(q.id);
        if (uiState.statusFilter === "completed" && !done) return false;
        if (uiState.statusFilter === "uncompleted" && done) return false;
        if (uiState.statusFilter === "review" && !q.needsReview) return false;

        if (term) {
          const haystack = [
            "q" + q.number,
            String(q.number),
            q.question,
            q.options.join(" "),
          ]
            .join(" ")
            .toLowerCase();
          if (!haystack.includes(term)) return false;
        }
        return true;
      });
    }

    function renderProgressBox() {
      const stats = store.getFileStats(file.id);
      const isComplete = stats.total > 0 && stats.completed === stats.total;
      progressBox.innerHTML = `
        <div class="progress-label-row" style="margin-bottom:6px;">
          <span>الإنجاز</span>
          <span class="ltr">${stats.completed} / ${stats.total} (${stats.percent}%)</span>
        </div>
        <div class="progress-track">
          <div class="progress-bar ${isComplete ? "complete" : ""}" style="width:${stats.percent}%"></div>
        </div>
      `;
    }

    function renderQuestionCard(q) {
      const revealed = uiState.revealedIds.has(q.id);
      const completed = store.isCompleted(q.id);
      const correctLetter = formatOptionLetter(q.type, q.correctAnswer);
      const correctText = q.options[q.correctAnswer] || "";

      const diffClass =
        q.difficulty === "Easy"
          ? "badge-easy"
          : q.difficulty === "Moderate"
          ? "badge-moderate"
          : q.difficulty === "Hard"
          ? "badge-hard"
          : "";

      return `
        <article class="question-card ${completed ? "is-completed" : ""}" data-qid="${escapeHtml(q.id)}">
          <div class="q-card-head">
            <div class="q-badges">
              <span class="q-num-badge" style="font-family:var(--font-ar);">سؤال ${q.number}</span>
              <span class="badge badge-type" style="font-family:var(--font-ar);">${escapeHtml(getTypeBadge(q.type))}</span>
              ${q.difficulty ? `<span class="badge ${diffClass}" style="font-family:var(--font-ar);">${escapeHtml(getDiffLabel(q.difficulty))}</span>` : ""}
              ${q.needsReview ? `<span class="badge badge-review">تحتاج مراجعة</span>` : ""}
            </div>

            <button
              type="button"
              class="btn btn-sm btn-success ${completed ? "is-active" : ""}"
              data-action="toggle-complete"
              data-qid="${escapeHtml(q.id)}"
            >
              ${completed ? icons.checkCircle(15) : icons.circle(15)}
              <span>${completed ? "مكتمل ✓" : "تمت المذاكرة"}</span>
            </button>
          </div>

          <p class="q-text ltr">${escapeHtml(q.question)}</p>

          <div class="options-list ltr">
            ${q.options
              .map((opt, idx) => {
                const isCorrect = revealed && idx === q.correctAnswer;
                return `
                  <div class="option-item ${isCorrect ? "is-correct-highlight" : ""}">
                    <span class="option-letter">${formatOptionLetter(q.type, idx)}</span>
                    <span>${escapeHtml(opt)}</span>
                  </div>
                `;
              })
              .join("")}
          </div>

          <div class="q-card-actions">
            <button
              type="button"
              class="btn ${revealed ? "btn-secondary" : "btn-primary"} btn-sm"
              data-action="toggle-answer"
              data-qid="${escapeHtml(q.id)}"
              aria-expanded="${revealed ? "true" : "false"}"
            >
              ${revealed ? icons.eyeOff(15) : icons.eye(15)}
              <span>${revealed ? "إخفاء الإجابة" : "إظهار الإجابة والشرح"}</span>
            </button>
          </div>

          ${
            revealed
              ? `
              <div class="answer-panel rtl">
                <div class="answer-panel-head">
                  <span class="answer-correct-label">
                    ${icons.checkCircle(16)}
                    <span>الإجابة الصحيحة:</span>
                  </span>
                  <span class="answer-correct-value ltr">
                    ${q.type === "TF" ? escapeHtml(correctText) : `${correctLetter}) ${escapeHtml(correctText)}`}
                  </span>
                </div>
                <p class="answer-explanation">${escapeHtml(q.explanation)}</p>
                ${
                  q.needsReview && q.reviewNote
                    ? `<div class="review-callout"><strong>⚠ ملاحظة مراجعة:</strong> ${escapeHtml(q.reviewNote)}</div>`
                    : ""
                }
              </div>
            `
              : ""
          }
        </article>
      `;
    }

    function renderQuestions() {
      const filtered = getWorkingList();
      renderProgressBox();
      counterEl.textContent = `${filtered.length} / ${file.questions.length} سؤال`;

      if (filtered.length === 0) {
        questionsContainer.innerHTML = `
          <div class="empty-state">
            <p style="margin:0;">لا توجد أسئلة مطابقة.</p>
          </div>
        `;
        return;
      }

      if (uiState.isShuffled) {
        questionsContainer.innerHTML = `
          <div class="q-section">
            <div class="q-section-header">
              <div class="q-section-title">
                ${icons.shuffle(16)}
                <span>ترتيب عشوائي</span>
              </div>
              <span class="q-section-count" style="font-family:var(--font-ar);">${filtered.length} سؤال</span>
            </div>
            ${filtered.map(renderQuestionCard).join("")}
          </div>
        `;
        return;
      }

      const groups = new Map();
      filtered.forEach((q) => {
        if (!groups.has(q.type)) groups.set(q.type, []);
        groups.get(q.type).push(q);
      });

      let html = "";
      groups.forEach((items, type) => {
        html += `
          <section class="q-section">
            <div class="q-section-header">
              <div class="q-section-title">${escapeHtml(getTypeTitle(type))}</div>
              <span class="q-section-count" style="font-family:var(--font-ar);">${items.length} سؤال</span>
            </div>
            ${items.map(renderQuestionCard).join("")}
          </section>
        `;
      });

      questionsContainer.innerHTML = html;
    }

    searchInput.addEventListener("input", (e) => {
      uiState.search = e.target.value;
      renderQuestions();
    });
    if (typeSelect) {
      typeSelect.addEventListener("change", (e) => {
        uiState.typeFilter = e.target.value;
        renderQuestions();
      });
    }
    if (diffSelect) {
      diffSelect.addEventListener("change", (e) => {
        uiState.difficultyFilter = e.target.value;
        renderQuestions();
      });
    }
    statusSelect.addEventListener("change", (e) => {
      uiState.statusFilter = e.target.value;
      renderQuestions();
    });

    showAllBtn.addEventListener("click", () => {
      const visible = getWorkingList();
      visible.forEach((q) => uiState.revealedIds.add(q.id));
      renderQuestions();
      showToast(`تم إظهار ${visible.length} إجابة`);
    });

    hideAllBtn.addEventListener("click", () => {
      uiState.revealedIds.clear();
      renderQuestions();
      showToast("تم إخفاء الإجابات");
    });

    shuffleBtn.addEventListener("click", () => {
      if (!uiState.isShuffled) {
        uiState.isShuffled = true;
        uiState.shuffledOrder = shuffleArray(file.questions);
        shuffleBtn.classList.remove("btn-secondary");
        shuffleBtn.classList.add("btn-primary");
        shuffleBtnLabel.textContent = "الترتيب الأصلي";
        showToast("تم الترتيب عشوائيًا");
      } else {
        uiState.isShuffled = false;
        uiState.shuffledOrder = null;
        shuffleBtn.classList.remove("btn-primary");
        shuffleBtn.classList.add("btn-secondary");
        shuffleBtnLabel.textContent = "ترتيب عشوائي";
        showToast("تم استعادة الترتيب");
      }
      renderQuestions();
    });

    resetFileProgressBtn.addEventListener("click", () => {
      if (store.getFileStats(file.id).completed === 0) {
        showToast("لا يوجد تقدم محفوظ");
        return;
      }
      if (window.confirm(`تصفير تقدم ${file.code}؟`)) {
        store.markFileCompleted(file.id, false);
        renderQuestions();
        showToast("تم التصفير");
      }
    });

    questionsContainer.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-action]");
      if (!btn) return;
      const action = btn.getAttribute("data-action");
      const qid = btn.getAttribute("data-qid");

      if (action === "toggle-answer") {
        if (uiState.revealedIds.has(qid)) uiState.revealedIds.delete(qid);
        else uiState.revealedIds.add(qid);
        renderQuestions();
      } else if (action === "toggle-complete") {
        const nowDone = store.toggleCompleted(qid);
        renderQuestions();
        showToast(nowDone ? "تم التحديد كمكتمل ✓" : "تم إلغاء التحديد");
      }
    });

    renderQuestions();
  };
})();
