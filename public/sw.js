/* GH Pages "gimmick backend" service worker
   - Intercepts POST /api/generate-report
   - Returns JSON with {success, reportData: { htmlContent }} to keep frontend unchanged
*/
self.addEventListener('install', (event) => {
  self.skipWaiting();
});
self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

function buildReportHTML(studentId, reportType) {
  const now = new Date().toLocaleString();
  const safeReport = reportType || 'comprehensive';
  const riskScore = 85; // mock
  const riskLevel = 'High';
  const name = 'Sample Student';
  const dept = 'Computer Science';
  const year = '3rd Year';

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Report - ${name} (${studentId})</title>
<style>
  body{font-family:system-ui,-apple-system,Segoe UI,Roboto,Ubuntu,'Helvetica Neue',Arial; margin:24px; color:#111827; background:#ffffff}
  .header{display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #e5e7eb;padding-bottom:12px;margin-bottom:16px}
  .badge{padding:4px 10px;border-radius:999px;background:#e0f2fe;color:#0369a1;font-weight:600;font-size:12px}
  .grid{display:grid;grid-template-columns:repeat(2, minmax(0,1fr));gap:12px}
  .card{border:1px solid #e5e7eb;border-radius:12px;padding:16px;background:#fff}
  h1{font-size:20px;margin:0} h2{font-size:16px;margin:0 0 8px 0} p{margin:6px 0}
  .muted{color:#6b7280}
  .footer{margin-top:24px;border-top:1px dashed #e5e7eb;padding-top:8px;color:#6b7280;font-size:12px}
</style>
</head>
<body>
  <div class="header">
    <div>
      <h1>AI-Powered Student Risk Report</h1>
      <div class="muted">Generated: ${now}</div>
    </div>
    <span class="badge">${safeReport.toUpperCase()} REPORT</span>
  </div>

  <div class="grid">
    <div class="card">
      <h2>Student Details</h2>
      <p><strong>ID:</strong> ${studentId}</p>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Department:</strong> ${dept}</p>
      <p><strong>Year:</strong> ${year}</p>
    </div>
    <div class="card">
      <h2>Risk Overview</h2>
      <p><strong>Risk Score:</strong> ${riskScore} / 100</p>
      <p><strong>Risk Level:</strong> ${riskLevel}</p>
      <p class="muted">This is a mock report generated client-side for GitHub Pages.</p>
    </div>
  </div>

  <div class="card" style="margin-top:12px">
    <h2>Recommendations</h2>
    <ul>
      <li>Meet counsellor within 7 days</li>
      <li>Mandatory attendance improvement plan</li>
      <li>Weekly academic progress reviews</li>
    </ul>
  </div>

  <div class="footer">
    College Admin Portal — Confidential. Generated offline via Service Worker.
  </div>
</body>
</html>`;
}

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  // Only intercept same-origin calls
  if (url.origin === location.origin && url.pathname === '/api/generate-report' && event.request.method === 'POST') {
    event.respondWith((async () => {
      try {
        const data = await event.request.clone().json().catch(() => ({}));
        const { studentId = 'N/A', reportType = 'comprehensive' } = data || {};
        const html = buildReportHTML(String(studentId), String(reportType));
        const body = JSON.stringify({ success: true, reportData: { htmlContent: html } });
        return new Response(body, { status: 200, headers: { 'Content-Type': 'application/json' } });
      } catch (e) {
        const body = JSON.stringify({ success: false, error: 'Mock API failed.' });
        return new Response(body, { status: 500, headers: { 'Content-Type': 'application/json' } });
      }
    })());
  }
});
