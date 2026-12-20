(function () {
  window.AIStudyHub = window.AIStudyHub || {};
  window.AIStudyHub.views = window.AIStudyHub.views || {};

  window.AIStudyHub.views.home = function renderHome(root) {
    const { store, icons, renderFileCard, bindFileCardClicks, escapeHtml, formatDuration } =
      window.AIStudyHub;

    const files = store.getFiles();
    const overall = store.getOverallStats();
    const history = store.getExamHistory().slice(0, 3);

    root.innerHTML = `
      <div class="container">
        <section class="hero">
          <div class="hero-grid">
            <div>
              <div class="hero-badge">
                ${icons.sparkles(15)}
                <span>مادة الذكاء الاصطناعي</span>
              </div>
              <h1 class="hero-title" style="font-family:var(--font-ar);">منصتك للاستعداد للامتحان</h1>
              <p class="hero-subtitle-ar">
                ملفات المادة الأربعة والأسئلة التدريبية مع الشرح العربي في مكان واحد.
              </p>
              <div class="hero-actions">
                <a href="#/materials" class="btn btn-lg btn-hero-primary">
                  ${icons.books(18)}
                  <span>ملفات المذاكرة</span>
                </a>
                <a href="#/exam" class="btn btn-lg btn-hero-secondary">
                  ${icons.clipboard(18)}
                  <span>ابدأ امتحان</span>
                </a>
              </div>
            </div>

            <div class="hero-progress-card">
              <div class="hero-progress-top">
                <span>التقدم العام</span>
                <span>${icons.award(18)}</span>
              </div>
              <div class="hero-progress-pct">${overall.percent}%</div>
              <div class="hero-track">
                <div class="hero-fill" style="width:${overall.percent}%"></div>
              </div>
              <div class="hero-meta-row">
                <span>مكتمل ${overall.completedQuestions}</span>
                <span>متبقي ${Math.max(0, overall.totalQuestions - overall.completedQuestions)}</span>
              </div>
            </div>
          </div>
        </section>

        <section class="stats-grid" aria-label="إحصائيات المادة">
          <div class="stat-card">
            <div class="stat-icon navy">${icons.layers(22)}</div>
            <div>
              <div class="stat-label">ملفات المذاكرة</div>
              <div class="stat-value" style="font-family:var(--font-ar);">${overall.totalFiles} ملفات</div>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon blue">${icons.fileText(22)}</div>
            <div>
              <div class="stat-label">إجمالي الأسئلة</div>
              <div class="stat-value">${overall.totalQuestions}</div>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon green">${icons.checkCircle(22)}</div>
            <div>
              <div class="stat-label">الأسئلة المكتملة</div>
              <div class="stat-value">${overall.completedQuestions}</div>
            </div>
          </div>
        </section>

        <section aria-labelledby="study-materials-heading">
          <div class="section-header">
            <h2 id="study-materials-heading" class="section-title">ملفات المادة</h2>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn btn-soft btn-sm" id="downloadAllPdfHomeBtn">
                ${icons.download(15)}
                <span>تحميل كل الملفات PDF</span>
              </button>
              <a href="#/materials" class="btn btn-secondary btn-sm">
                <span>عرض الكل</span>
                ${icons.arrowLeft(14)}
              </a>
            </div>
          </div>

          <div class="files-grid">
            ${files.map((file) => renderFileCard(file)).join("")}
          </div>
        </section>

        ${
          history.length > 0
            ? `
            <section class="panel-card" aria-label="آخر الامتحانات">
              <div class="section-header" style="margin-bottom:12px;">
                <h2 class="section-title" style="font-size:18px;">
                  ${icons.award(18)}
                  <span>آخر الامتحانات</span>
                </h2>
                <a href="#/exam" class="btn btn-soft btn-sm">امتحان جديد</a>
              </div>
              <div class="history-list">
                ${history
                  .map(
                    (h) => `
                  <div class="history-item">
                    <div>
                      <div style="font-weight:800;color:var(--navy-900);">${escapeHtml(h.scopeLabel)}</div>
                      <div style="font-size:12.5px;color:var(--ink-500);">المدة ${formatDuration(h.durationSec || 0)}</div>
                    </div>
                    <span class="badge ${h.percentage >= 60 ? "badge-easy" : "badge-hard"} ltr" style="font-size:13.5px;padding:5px 12px;">
                      ${h.correct} / ${h.total} (${h.percentage}%)
                    </span>
                  </div>
                `
                  )
                  .join("")}
              </div>
            </section>
          `
            : ""
        }
      </div>
    `;

    bindFileCardClicks(root);
    const dlAllBtn = root.querySelector("#downloadAllPdfHomeBtn");
    if (dlAllBtn && window.AIStudyHub.pdf) {
      dlAllBtn.addEventListener("click", () => window.AIStudyHub.pdf.downloadAllFilesPdf());
    }
  };
})();
