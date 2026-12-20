(function () {
  window.AIStudyHub = window.AIStudyHub || {};
  window.AIStudyHub.views = window.AIStudyHub.views || {};

  function getGradeLabel(pct) {
    if (pct >= 90) return { text: "ممتاز", cls: "pass" };
    if (pct >= 75) return { text: "جيد جدًا", cls: "pass" };
    if (pct >= 60) return { text: "جيد", cls: "pass" };
    return { text: "يحتاج مراجعة", cls: "warn" };
  }

  window.AIStudyHub.views.results = function renderResults(root) {
    const {
      store,
      router,
      icons,
      escapeHtml,
      formatOptionLetter,
      formatDuration,
    } = window.AIStudyHub;

    const result = store.getLastExamResult();
    if (!result || !Array.isArray(result.items)) {
      root.innerHTML = `
        <div class="container">
          <div class="empty-state">
            <h2 style="margin:0 0 12px;color:var(--navy-900);">لا توجد نتيجة حالية</h2>
            <a href="#/exam" class="btn btn-primary">ابدأ امتحانًا</a>
          </div>
        </div>
      `;
      return;
    }

    let filterMode = "all";
    const grade = getGradeLabel(result.percentage);

    function render() {
      const filteredItems = result.items
        .map((item, idx) => Object.assign({}, item, { examIndex: idx + 1 }))
        .filter((item) => {
          if (filterMode === "wrong") return !item.isCorrect;
          if (filterMode === "correct") return item.isCorrect;
          return true;
        });

      root.innerHTML = `
        <div class="container">
          <div class="breadcrumb" style="margin-bottom:14px;">
            <a href="#/">الرئيسية</a>
            <span>/</span>
            <a href="#/exam">الامتحان</a>
            <span>/</span>
            <span>النتيجة</span>
          </div>

          <section class="result-hero">
            <div class="score-circle ${grade.cls}">
              <strong>${result.percentage}%</strong>
              <span>${result.correct} / ${result.total}</span>
            </div>

            <div>
              <div style="font-size:13px;color:#bfdbfe;font-weight:700;margin-bottom:4px;">${escapeHtml(result.scopeLabel)}</div>
              <h1 style="margin:0 0 6px;font-size:clamp(22px,3.2vw,30px);">التقدير: ${grade.text}</h1>
              <p style="margin:0;color:#dbeafe;font-size:14.5px;">المدة: <strong>${formatDuration(result.durationSec || 0)}</strong></p>
            </div>

            <div style="display:flex;flex-direction:column;gap:8px;min-width:170px;">
              <button type="button" class="btn" style="background:#fff;color:var(--navy-900);" id="retakeExamBtn">
                ${icons.refresh(16)}
                <span>إعادة الامتحان</span>
              </button>
              <a href="#/exam" class="btn" style="background:rgba(255,255,255,0.14);color:#fff;border:1px solid rgba(255,255,255,0.28);">
                امتحان جديد
              </a>
            </div>
          </section>

          <section class="result-breakdown">
            <div class="breakdown-card">
              <strong style="color:var(--navy-900);">${result.total}</strong>
              <span style="font-size:13.5px;color:var(--ink-500);">الأسئلة</span>
            </div>
            <div class="breakdown-card correct">
              <strong>${result.correct}</strong>
              <span style="font-size:13.5px;color:var(--ink-500);">صحيحة</span>
            </div>
            <div class="breakdown-card wrong">
              <strong>${result.wrong}</strong>
              <span style="font-size:13.5px;color:var(--ink-500);">خاطئة</span>
            </div>
            <div class="breakdown-card skipped">
              <strong>${result.unanswered}</strong>
              <span style="font-size:13.5px;color:var(--ink-500);">بدون إجابة</span>
            </div>
          </section>

          <div class="section-header">
            <h2 class="section-title" style="font-size:20px;">مراجعة الإجابات</h2>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn btn-sm ${filterMode === "all" ? "btn-primary" : "btn-secondary"}" data-filter="all">
                الكل (${result.total})
              </button>
              <button type="button" class="btn btn-sm ${filterMode === "wrong" ? "btn-primary" : "btn-secondary"}" data-filter="wrong">
                الخاطئة (${result.wrong + result.unanswered})
              </button>
              <button type="button" class="btn btn-sm ${filterMode === "correct" ? "btn-primary" : "btn-secondary"}" data-filter="correct">
                الصحيحة (${result.correct})
              </button>
            </div>
          </div>

          ${
            filteredItems.length === 0
              ? `<div class="empty-state"><p style="margin:0;">لا توجد أسئلة هنا.</p></div>`
              : filteredItems
                  .map((item) => {
                    const correctLetter = formatOptionLetter(item.type, item.correctAnswer);
                    const correctText = item.options[item.correctAnswer] || "";
                    const userPicked = item.userAnswer !== null && item.userAnswer !== undefined;
                    const statusBadge = item.isCorrect
                      ? '<span class="badge badge-easy" style="font-family:var(--font-ar);">صحيحة ✓</span>'
                      : userPicked
                      ? '<span class="badge badge-hard" style="font-family:var(--font-ar);">خاطئة ✕</span>'
                      : '<span class="badge badge-review">بدون إجابة</span>';

                    return `
                      <article class="question-card ${item.isCorrect ? "review-card-correct" : "review-card-wrong"}">
                        <div class="q-card-head">
                          <div class="q-badges">
                            <span class="q-num-badge" style="font-family:var(--font-ar);">سؤال ${item.examIndex}</span>
                            <span class="badge badge-type" style="font-family:var(--font-ar);">${escapeHtml(item.fileCode || "")} · رقم ${item.number}</span>
                            ${statusBadge}
                          </div>
                        </div>

                        <p class="q-text ltr">${escapeHtml(item.question)}</p>

                        <div class="options-list ltr">
                          ${item.options
                            .map((opt, optIdx) => {
                              let cls = "option-item";
                              if (optIdx === item.correctAnswer) {
                                cls += " is-correct-highlight";
                              } else if (userPicked && optIdx === item.userAnswer && !item.isCorrect) {
                                cls += " is-wrong-picked";
                              }
                              return `
                                <div class="${cls}">
                                  <span class="option-letter">${formatOptionLetter(item.type, optIdx)}</span>
                                  <span>${escapeHtml(opt)}</span>
                                </div>
                              `;
                            })
                            .join("")}
                        </div>

                        <div class="answer-panel rtl">
                          <div class="answer-panel-head">
                            <span class="answer-correct-label">
                              ${icons.checkCircle(16)}
                              <span>الإجابة الصحيحة:</span>
                            </span>
                            <span class="answer-correct-value ltr">
                              ${item.type === "TF" ? escapeHtml(correctText) : `${correctLetter}) ${escapeHtml(correctText)}`}
                            </span>
                          </div>
                          <p class="answer-explanation">${escapeHtml(item.explanation)}</p>
                          ${
                            item.needsReview && item.reviewNote
                              ? `<div class="review-callout"><strong>⚠ ملاحظة مراجعة:</strong> ${escapeHtml(item.reviewNote)}</div>`
                              : ""
                          }
                        </div>
                      </article>
                    `;
                  })
                  .join("")
          }
        </div>
      `;

      root.querySelectorAll("[data-filter]").forEach((btn) => {
        btn.addEventListener("click", () => {
          filterMode = btn.getAttribute("data-filter");
          render();
        });
      });

      root.querySelector("#retakeExamBtn").addEventListener("click", () => {
        window.AIStudyHub._retakeConfig = {
          scope: result.scope,
          count: result.total,
          shuffle: result.shuffle !== false,
          autoStart: true,
        };
        router.navigate("/exam");
      });
    }

    render();
  };
})();
