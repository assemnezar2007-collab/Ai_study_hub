(function () {
  window.AIStudyHub = window.AIStudyHub || {};

  function formatTypeBreakdown(types) {
    const parts = [];
    if (types.MCQ) parts.push(`${types.MCQ} اختياري`);
    if (types.TF) parts.push(`${types.TF} صح وخطأ`);
    Object.keys(types).forEach((k) => {
      if (k !== "MCQ" && k !== "TF") parts.push(`${types[k]} ${k}`);
    });
    return parts.join(" · ");
  }

  window.AIStudyHub.renderFileCard = function renderFileCard(file) {
    const { store, icons, escapeHtml } = window.AIStudyHub;
    const stats = store.getFileStats(file.id);
    const isComplete = stats.total > 0 && stats.completed === stats.total;
    const breakdown = formatTypeBreakdown(stats.types);

    return `
      <article
        class="file-card"
        data-open-file="${escapeHtml(file.id)}"
        tabindex="0"
        role="button"
        aria-label="${escapeHtml(file.code)} - ${escapeHtml(file.title)}"
      >
        <div class="file-card-top">
          <span class="file-code-badge" style="font-family:var(--font-ar);">${escapeHtml(file.code)}</span>
          <span class="file-status-chip ${isComplete ? "done" : ""}">${isComplete ? "مكتمل ✓" : `${stats.percent}%`}</span>
        </div>

        <div>
          <h3 class="file-title">${escapeHtml(file.title)}</h3>
          <p class="file-desc" style="margin-top:6px;">${escapeHtml(file.description)}</p>
        </div>

        <div class="file-metrics">
          <span class="file-metric">${icons.fileText(15)}<span>${stats.total} سؤال</span></span>
          <span class="file-metric">${icons.checkCircle(15)}<span>مكتمل ${stats.completed}</span></span>
          ${breakdown ? `<span class="file-metric" style="margin-inline-start:auto;color:var(--blue-600);font-size:12.5px;">${escapeHtml(breakdown)}</span>` : ""}
        </div>

        <div class="progress-block">
          <div class="progress-track">
            <div class="progress-bar ${isComplete ? "complete" : ""}" style="width: ${stats.percent}%"></div>
          </div>
        </div>

        <div class="file-card-footer">
          <a
            href="#/study/${escapeHtml(file.id)}"
            class="btn btn-primary"
            onclick="event.stopPropagation()"
          >
            <span>ابدأ المذاكرة</span>
            ${icons.arrowLeft(15)}
          </a>
          <div style="display:flex;gap:6px;">
            <button
              type="button"
              class="btn btn-secondary btn-sm"
              data-download-pdf="${escapeHtml(file.id)}"
              title="تحميل الملف PDF"
            >
              ${icons.download(15)}
              <span class="ltr">PDF</span>
            </button>
            <a
              href="#/exam/${escapeHtml(file.id)}"
              class="btn btn-soft btn-sm"
              onclick="event.stopPropagation()"
            >
              ${icons.clipboard(15)}
              <span>اختبار</span>
            </a>
          </div>
        </div>
      </article>
    `;
  };

  window.AIStudyHub.bindFileCardClicks = function bindFileCardClicks(container) {
    const { router, pdf } = window.AIStudyHub;
    container.querySelectorAll("[data-download-pdf]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const fileId = btn.getAttribute("data-download-pdf");
        if (pdf && typeof pdf.downloadFilePdf === "function") {
          pdf.downloadFilePdf(fileId);
        }
      });
    });
    container.querySelectorAll("[data-open-file]").forEach((card) => {
      const fileId = card.getAttribute("data-open-file");
      card.addEventListener("click", () => router.navigate(`/study/${fileId}`));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          router.navigate(`/study/${fileId}`);
        }
      });
    });
  };
})();
