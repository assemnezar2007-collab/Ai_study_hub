(function () {
  window.AIStudyHub = window.AIStudyHub || {};
  window.AIStudyHub.views = window.AIStudyHub.views || {};

  window.AIStudyHub.views.materials = function renderMaterials(root) {
    const { store, icons, renderFileCard, bindFileCardClicks } = window.AIStudyHub;
    const files = store.getFiles();
    const overall = store.getOverallStats();

    root.innerHTML = `
      <div class="container">
        <div class="page-banner">
          <div class="breadcrumb">
            <a href="#/">الرئيسية</a>
            <span>/</span>
            <span>الملفات</span>
          </div>
          <div class="study-header-row">
            <div>
              <h1 class="study-title">ملفات المادة</h1>
              <p class="section-desc">اختر الملف للمذاكرة أو حمّله بصيغة PDF.</p>
              <div style="margin-top:12px;">
                <button type="button" class="btn btn-primary btn-sm" id="downloadAllPdfMaterialsBtn">
                  ${icons.download(15)}
                  <span>تحميل جميع الملفات (PDF)</span>
                </button>
              </div>
            </div>
            <div class="study-progress-summary">
              <div class="progress-label-row" style="margin-bottom:6px;">
                <span>التقدم العام</span>
                <span class="ltr">${overall.completedQuestions} / ${overall.totalQuestions} (${overall.percent}%)</span>
              </div>
              <div class="progress-track">
                <div class="progress-bar ${overall.percent === 100 && overall.totalQuestions > 0 ? "complete" : ""}" style="width:${overall.percent}%"></div>
              </div>
            </div>
          </div>
        </div>

        <div class="files-grid">
          ${files.map((file) => renderFileCard(file)).join("")}
        </div>

        <div class="panel-card" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:14px;">
          <h3 style="margin:0;color:var(--navy-900);font-size:17px;">اختبر نفسك في جميع الملفات</h3>
          <a href="#/exam" class="btn btn-primary">
            ${icons.clipboard(16)}
            <span>ابدأ الامتحان</span>
          </a>
        </div>
      </div>
    `;

    bindFileCardClicks(root);
    const dlAllBtn = root.querySelector("#downloadAllPdfMaterialsBtn");
    if (dlAllBtn && window.AIStudyHub.pdf) {
      dlAllBtn.addEventListener("click", () => window.AIStudyHub.pdf.downloadAllFilesPdf());
    }
  };
})();
