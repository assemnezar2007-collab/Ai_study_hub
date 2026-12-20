(function () {
  window.AIStudyHub = window.AIStudyHub || {};

  const FILE_PDF_META = {
    "file-01": {
      pdfTitle: "File 01: AI and Digital Transformation",
      pdfSubtitle: "Data, Information & Knowledge Management (60 MCQ)",
      filename: "AI-File-01-Data-Information-Knowledge.pdf",
    },
    "file-02": {
      pdfTitle: "File 02: Chapter 1 - Fourth Industrial Revolution",
      pdfSubtitle: "Industry 4.0, Quality 4.0, IoT, Cloud & Big Data (60 MCQ)",
      filename: "AI-File-02-Fourth-Industrial-Revolution.pdf",
    },
    "file-03": {
      pdfTitle: "File 03: AI Techniques, Soft Computing & Systems",
      pdfSubtitle: "30 Multiple Choice + 30 True or False (60 Questions)",
      filename: "AI-File-03-AI-Soft-Computing-Systems.pdf",
    },
    "file-04": {
      pdfTitle: "File 04: Comprehensive Review (Chapters 1 to 5)",
      pdfSubtitle: "Digital Transformation, AI Foundations & Future Tech (42 MCQ)",
      filename: "AI-File-04-Comprehensive-Chapters-1-5.pdf",
    },
  };

  function toPdfAscii(text) {
    return String(text == null ? "" : text)
      .replace(/→/g, "->")
      .replace(/[’‘]/g, "'")
      .replace(/[“”]/g, '"')
      .replace(/[–—]/g, "-")
      .replace(/·/g, "-")
      .replace(/°/g, " deg ")
      .replace(/[^\x20-\x7E]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function escapePdfStr(str) {
    return str
      .replace(/\\/g, "\\\\")
      .replace(/\(/g, "\\(")
      .replace(/\)/g, "\\)");
  }

  function wrapLines(text, maxChars) {
    const clean = toPdfAscii(text);
    if (!clean) return [""];
    const words = clean.split(" ");
    const lines = [];
    let current = "";

    for (let i = 0; i < words.length; i++) {
      let word = words[i];
      while (word.length > maxChars) {
        if (current) {
          lines.push(current);
          current = "";
        }
        lines.push(word.slice(0, maxChars));
        word = word.slice(maxChars);
      }
      if (!current) {
        current = word;
      } else if (current.length + 1 + word.length <= maxChars) {
        current += " " + word;
      } else {
        lines.push(current);
        current = word;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  function buildPdfBinary(filesList, docTitle, docSubtitle) {
    const PAGE_W = 595;
    const PAGE_H = 842;
    const MARGIN_X = 46;
    const TOP_Y = 786;
    const BOTTOM_Y = 58;

    const pages = [];
    let cmds = [];
    let y = TOP_Y;

    function startNewPage() {
      if (cmds.length > 0) pages.push(cmds);
      cmds = [];
      y = TOP_Y;
    }

    function ensureSpace(heightNeeded) {
      if (y - heightNeeded < BOTTOM_Y) {
        startNewPage();
      }
    }

    function drawText(x, yPos, text, fontKey, size, rgb) {
      const color = rgb || "0.08 0.12 0.22";
      cmds.push(
        `BT /${fontKey} ${size} Tf ${color} rg 1 0 0 1 ${x} ${yPos} Tm (${escapePdfStr(
          toPdfAscii(text)
        )}) Tj ET`
      );
    }

    function drawRect(x, yPos, w, h, rgb) {
      cmds.push(`${rgb} rg ${x} ${yPos} ${w} ${h} re f`);
    }

    function drawLine(x1, y1, x2, y2, rgb) {
      cmds.push(`${rgb || "0.85 0.88 0.93"} RG 0.6 w ${x1} ${y1} m ${x2} ${y2} l S`);
    }

    function drawBanner(title, subtitle) {
      drawRect(MARGIN_X, y - 54, PAGE_W - MARGIN_X * 2, 62, "0.06 0.15 0.34");
      drawText(MARGIN_X + 16, y - 18, title, "F2", 14, "1 1 1");
      drawText(MARGIN_X + 16, y - 38, subtitle, "F1", 10, "0.84 0.90 0.99");
      y -= 76;
    }

    const letters = ["A", "B", "C", "D", "E", "F"];

    filesList.forEach((file, fileIdx) => {
      if (fileIdx > 0) startNewPage();

      const meta = FILE_PDF_META[file.id] || {
        pdfTitle: file.code + ": " + file.title,
        pdfSubtitle: `${file.questions.length} Questions`,
      };

      if (filesList.length > 1 && fileIdx === 0) {
        drawBanner(docTitle, docSubtitle);
      }

      drawBanner(meta.pdfTitle, meta.pdfSubtitle);

      // Group by type (MCQ, TF)
      const groups = new Map();
      file.questions.forEach((q) => {
        if (!groups.has(q.type)) groups.set(q.type, []);
        groups.get(q.type).push(q);
      });

      groups.forEach((items, type) => {
        const secLabel =
          type === "MCQ"
            ? `Multiple Choice Questions (${items.length})`
            : type === "TF"
            ? `True or False Questions (${items.length})`
            : `${type} (${items.length})`;

        ensureSpace(34);
        drawRect(MARGIN_X, y - 18, PAGE_W - MARGIN_X * 2, 22, "0.93 0.96 1");
        drawText(MARGIN_X + 10, y - 11, secLabel, "F2", 11, "0.06 0.15 0.34");
        y -= 32;

        items.forEach((q) => {
          const qPrefix = `Q${q.number}. `;
          const qLines = wrapLines(qPrefix + q.question, 84);
          const optBlocks = q.options.map((opt, idx) => {
            const marker =
              q.type === "TF" ? (idx === 0 ? "(T) " : "(F) ") : `${letters[idx]}) `;
            return wrapLines(marker + opt, 82);
          });

          const totalOptLines = optBlocks.reduce((acc, arr) => acc + arr.length, 0);
          const neededH = qLines.length * 14 + totalOptLines * 13 + 18;
          ensureSpace(neededH);

          qLines.forEach((line) => {
            drawText(MARGIN_X, y, line, "F2", 10.2, "0.06 0.11 0.22");
            y -= 14;
          });

          y -= 2;
          optBlocks.forEach((oLines) => {
            oLines.forEach((line, lIdx) => {
              drawText(
                MARGIN_X + (lIdx === 0 ? 14 : 26),
                y,
                line,
                "F1",
                9.6,
                "0.20 0.26 0.36"
              );
              y -= 13;
            });
          });

          y -= 4;
          drawLine(MARGIN_X, y, PAGE_W - MARGIN_X, y, "0.90 0.92 0.96");
          y -= 12;
        });
      });

      // Answer Key section at the end of each file
      ensureSpace(64);
      y -= 4;
      drawRect(MARGIN_X, y - 18, PAGE_W - MARGIN_X * 2, 22, "0.06 0.15 0.34");
      drawText(
        MARGIN_X + 10,
        y - 11,
        `Answer Key - ${meta.pdfTitle}`,
        "F2",
        10.5,
        "1 1 1"
      );
      y -= 32;

      const cols = 4;
      const colW = (PAGE_W - MARGIN_X * 2) / cols;
      for (let i = 0; i < file.questions.length; i += cols) {
        ensureSpace(16);
        for (let c = 0; c < cols && i + c < file.questions.length; c++) {
          const q = file.questions[i + c];
          const ansLabel =
            q.type === "TF"
              ? q.options[q.correctAnswer] || ""
              : letters[q.correctAnswer] || "";
          const cellText = `Q${q.number}: ${ansLabel}`;
          drawText(
            MARGIN_X + c * colW + 4,
            y,
            cellText,
            "F2",
            9.5,
            "0.08 0.45 0.24"
          );
        }
        y -= 15;
      }
    });

    if (cmds.length > 0) pages.push(cmds);

    // Add clean page footers
    const totalPages = pages.length;
    pages.forEach((pageCmds, pIdx) => {
      pageCmds.push(
        `0.85 0.88 0.93 RG 0.5 w ${MARGIN_X} 40 m ${PAGE_W - MARGIN_X} 40 l S`
      );
      pageCmds.push(
        `BT /F1 8.5 Tf 0.40 0.46 0.56 rg 1 0 0 1 ${MARGIN_X} 26 Tm (AI Study Hub - Artificial Intelligence) Tj ET`
      );
      pageCmds.push(
        `BT /F1 8.5 Tf 0.40 0.46 0.56 rg 1 0 0 1 ${
          PAGE_W - MARGIN_X - 58
        } 26 Tm (Page ${pIdx + 1} of ${totalPages}) Tj ET`
      );
    });

    // Assemble PDF 1.4 objects
    const objects = [];
    // 1: Catalog, 2: Pages, 3: F1 Helvetica, 4: F2 Helvetica-Bold
    objects.push("<< /Type /Catalog /Pages 2 0 R >>");
    objects.push(""); // placeholder for Pages object 2
    objects.push("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>");
    objects.push("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>");

    const pageObjIds = [];
    pages.forEach((pageCmds) => {
      const streamData = pageCmds.join("\n");
      const contentObjId = objects.length + 1;
      objects.push(
        `<< /Length ${streamData.length} >>\nstream\n${streamData}\nendstream`
      );
      const pageObjId = objects.length + 1;
      pageObjIds.push(pageObjId);
      objects.push(
        `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentObjId} 0 R >>`
      );
    });

    objects[1] = `<< /Type /Pages /Kids [${pageObjIds
      .map((id) => `${id} 0 R`)
      .join(" ")}] /Count ${pageObjIds.length} >>`;

    let pdf = "%PDF-1.4\n";
    const offsets = [0];

    for (let i = 0; i < objects.length; i++) {
      offsets.push(pdf.length);
      pdf += `${i + 1} 0 obj\n${objects[i]}\nendobj\n`;
    }

    const xrefOffset = pdf.length;
    pdf += `xref\n0 ${objects.length + 1}\n`;
    pdf += "0000000000 65535 f \n";
    for (let i = 1; i <= objects.length; i++) {
      pdf += String(offsets[i]).padStart(10, "0") + " 00000 n \n";
    }
    pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;
    return pdf;
  }

  function triggerDownload(pdfString, filename) {
    const blob = new Blob([pdfString], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  function downloadFilePdf(fileId) {
    const { store, showToast } = window.AIStudyHub;
    const file = store.getFileById(fileId);
    if (!file || !file.questions.length) return;
    const meta = FILE_PDF_META[file.id] || {
      pdfTitle: file.code,
      pdfSubtitle: `${file.questions.length} Questions`,
      filename: `${file.id}.pdf`,
    };
    const pdf = buildPdfBinary([file], meta.pdfTitle, meta.pdfSubtitle);
    triggerDownload(pdf, meta.filename);
    if (showToast) showToast(`تم تحميل ${file.code} بصيغة PDF`);
  }

  function downloadAllFilesPdf() {
    const { store, showToast } = window.AIStudyHub;
    const files = store.getFiles().filter((f) => f.questions.length > 0);
    if (!files.length) return;
    const total = files.reduce((sum, f) => sum + f.questions.length, 0);
    const pdf = buildPdfBinary(
      files,
      "AI Study Hub - Complete Exam Study Pack",
      `All ${files.length} Study Files - ${total} Verified Questions + Answer Keys`
    );
    triggerDownload(pdf, "AI-Study-Hub-All-4-Files.pdf");
    if (showToast) showToast("تم تحميل جميع الملفات الأربعة بصيغة PDF");
  }

  function printArabicPdf(fileId) {
    const { store, escapeHtml, formatOptionLetter, showToast } = window.AIStudyHub;
    const file = store.getFileById(fileId);
    if (!file || !file.questions.length) return;

    const win = window.open("", "_blank");
    if (!win) {
      if (showToast) showToast("يرجى السماح بالنوافذ المنبثقة لحفظ نسخة الشرح");
      return;
    }

    const html = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<title>${escapeHtml(file.code)} — ${escapeHtml(file.title)}</title>
<style>
  body { font-family: "Cairo", "Segoe UI", Tahoma, Arial, sans-serif; color: #0f172a; margin: 24px; line-height: 1.7; }
  .head { background: #0f2557; color: #fff; padding: 18px 22px; border-radius: 12px; margin-bottom: 20px; }
  .head h1 { margin: 0 0 4px; font-size: 22px; }
  .head p { margin: 0; opacity: 0.9; font-size: 14px; }
  .card { border: 1px solid #dbe4f0; border-radius: 10px; padding: 14px 16px; margin-bottom: 12px; break-inside: avoid; }
  .q { direction: ltr; text-align: left; font-weight: 700; margin: 0 0 8px; font-size: 14.5px; }
  .opts { direction: ltr; text-align: left; margin: 0 0 10px; padding: 0; list-style: none; font-size: 13.5px; }
  .opts li { padding: 3px 8px; border-radius: 6px; margin-bottom: 3px; }
  .opts li.ok { background: #dcfce7; font-weight: 700; color: #14532d; }
  .exp { background: #f8fafd; border-right: 3px solid #2563eb; padding: 8px 12px; font-size: 13.5px; color: #1e293b; border-radius: 6px; }
  @media print { .no-print { display: none; } body { margin: 10px; } }
</style>
</head>
<body>
  <div class="no-print" style="margin-bottom:14px;text-align:left;">
    <button onclick="window.print()" style="background:#0f2557;color:#fff;border:0;padding:10px 18px;border-radius:8px;font-weight:700;cursor:pointer;">حفظ كملف PDF / طباعة</button>
  </div>
  <div class="head">
    <h1>${escapeHtml(file.code)} — ${escapeHtml(file.title)}</h1>
    <p>${escapeHtml(file.sourceLabel)} · مع الإجابات والشرح العربي</p>
  </div>
  ${file.questions
    .map(
      (q) => `
    <div class="card">
      <p class="q">Q${q.number}. ${escapeHtml(q.question)}</p>
      <ul class="opts">
        ${q.options
          .map(
            (opt, idx) =>
              `<li class="${idx === q.correctAnswer ? "ok" : ""}">${formatOptionLetter(q.type, idx)}) ${escapeHtml(opt)}</li>`
          )
          .join("")}
      </ul>
      <div class="exp">${escapeHtml(q.explanation)}</div>
    </div>`
    )
    .join("")}
  <script>window.onload = function(){ setTimeout(function(){ window.print(); }, 250); };<\/script>
</body>
</html>`;

    win.document.open();
    win.document.write(html);
    win.document.close();
  }

  window.AIStudyHub.pdf = {
    downloadFilePdf,
    downloadAllFilesPdf,
    printArabicPdf,
  };
})();
