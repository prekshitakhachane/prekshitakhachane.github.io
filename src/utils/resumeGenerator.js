function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Generates an ATS-friendly, hiring-manager-ready HTML resume from portfolio.json
 * when no static PDF file is available, and triggers print-to-PDF or HTML download.
 */
export function generateResumeFromData(data) {
  const { profile, about, skills, experience, projects, education, certifications, socialLinks } =
    data;

  const github = (socialLinks || []).find((s) => s.id === 'github' && s.url)?.url || '';
  const linkedin = (socialLinks || []).find((s) => s.id === 'linkedin' && s.url)?.url || '';

  const contactParts = [
    profile.location && escapeHtml(profile.location),
    profile.phone && escapeHtml(profile.phone),
    profile.email && escapeHtml(profile.email),
    github && escapeHtml(github.replace(/^https?:\/\//, '')),
    linkedin && escapeHtml(linkedin.replace(/^https?:\/\//, '')),
  ].filter(Boolean);

  const summaryHtml = (about?.paragraphs || [])
    .map((p) => `<p>${escapeHtml(p)}</p>`)
    .join('');

  const skillsHtml = (skills?.categories || [])
    .map(
      (cat) => `
      <li>
        <strong>${escapeHtml(cat.title)}:</strong>
        ${(cat.items || []).map((i) => escapeHtml(i.name)).join(', ')}
      </li>`
    )
    .join('');

  const expHtml = (experience?.items || [])
    .map(
      (exp) => `
      <div class="block">
        <div class="row-head">
          <strong>${escapeHtml(exp.role)}</strong> | <span>${escapeHtml(exp.company)}</span>
        </div>
        <div class="sub-head">
          ${escapeHtml(exp.startDate)} – ${escapeHtml(exp.endDate)}${
            exp.project ? ` | ${escapeHtml(exp.project)}` : ''
          }
        </div>
        <ul>
          ${(exp.responsibilities || []).map((r) => `<li>${escapeHtml(r)}</li>`).join('')}
        </ul>
      </div>`
    )
    .join('');

  const projHtml = (projects?.items || [])
    .map(
      (proj) => `
      <div class="block">
        <div class="row-head"><strong>${escapeHtml(proj.title)}</strong></div>
        <div class="sub-head">
          Technologies: ${(proj.technologies || [])
            .map((t) => escapeHtml(t.name || t))
            .join(', ')}
        </div>
        <ul>
          ${(proj.contributions || []).map((c) => `<li>${escapeHtml(c)}</li>`).join('')}
        </ul>
      </div>`
    )
    .join('');

  const eduHtml = (education?.items || [])
    .map(
      (edu) => `
      <div class="edu-row">
        <strong>${escapeHtml(edu.degree)}</strong> | ${escapeHtml(edu.institution)}
      </div>`
    )
    .join('');

  const certHtml = (certifications?.items || [])
    .map(
      (cert) =>
        `<li>${escapeHtml(cert.name)}${cert.issuer ? ` – ${escapeHtml(cert.issuer)}` : ''}</li>`
    )
    .join('');

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(profile.fullName)} — Resume</title>
  <style>
    * { box-sizing: border-box; }
    body {
      font-family: 'Segoe UI', Arial, Helvetica, sans-serif;
      color: #111827;
      max-width: 820px;
      margin: 28px auto;
      padding: 0 24px 36px;
      line-height: 1.48;
      font-size: 13.5px;
    }
    header { text-align: center; margin-bottom: 18px; }
    h1 { margin: 0 0 4px; font-size: 24px; letter-spacing: 0.04em; color: #0f294a; }
    .tagline { font-weight: 700; font-size: 12.5px; color: #1e3a8a; letter-spacing: 0.03em; margin-bottom: 6px; }
    .contact { font-size: 12.5px; color: #374151; }
    h2 {
      font-size: 14px;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: #0f294a;
      border-bottom: 1.5px solid #1e3a8a;
      padding-bottom: 4px;
      margin: 18px 0 10px;
    }
    p { margin: 0 0 8px; }
    ul { margin: 4px 0 10px 18px; padding: 0; }
    li { margin-bottom: 3px; }
    .block { margin-bottom: 12px; }
    .row-head { font-size: 13.8px; }
    .sub-head { font-size: 12.5px; font-weight: 600; color: #374151; margin-bottom: 4px; }
    .edu-row { margin-bottom: 5px; }
    .print-bar {
      display: flex; justify-content: flex-end; gap: 8px; margin-bottom: 16px;
    }
    .print-btn {
      background: #1e3a8a; color: #fff; border: none; border-radius: 6px;
      padding: 8px 14px; font-size: 13px; font-weight: 600; cursor: pointer;
    }
    @media print {
      .print-bar { display: none; }
      body { margin: 0; padding: 0; }
    }
  </style>
</head>
<body>
  <div class="print-bar">
    <button class="print-btn" onclick="window.print()">Save as PDF / Print</button>
  </div>
  <header>
    <h1>${escapeHtml(profile.fullName)}</h1>
    <div class="tagline">${escapeHtml(profile.tagline || profile.designation)}</div>
    <div class="contact">${contactParts.join(' | ')}</div>
  </header>

  ${summaryHtml ? `<section><h2>Professional Summary</h2>${summaryHtml}</section>` : ''}
  ${skillsHtml ? `<section><h2>Technical Skills</h2><ul>${skillsHtml}</ul></section>` : ''}
  ${expHtml ? `<section><h2>Professional Experience</h2>${expHtml}</section>` : ''}
  ${projHtml ? `<section><h2>Key Projects</h2>${projHtml}</section>` : ''}
  ${eduHtml ? `<section><h2>Education</h2>${eduHtml}</section>` : ''}
  ${certHtml ? `<section><h2>Certifications</h2><ul>${certHtml}</ul></section>` : ''}
</body>
</html>`;

  const printWin = window.open('', '_blank', 'noopener,noreferrer');
  if (printWin) {
    printWin.document.open();
    printWin.document.write(html);
    printWin.document.close();
    printWin.focus();
    setTimeout(() => {
      try {
        printWin.print();
      } catch {
        // User can click "Save as PDF / Print" button inside the window
      }
    }, 350);
    return 'print';
  }

  // Fallback if popup blocker prevents opening a new tab
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${(profile.fullName || 'Resume').replace(/\s+/g, '_')}_Resume.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
  return 'download';
}
