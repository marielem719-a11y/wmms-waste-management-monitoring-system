/* ==============================================================
   checkin.js — runs the moment checkin.html loads (from a QR scan
   or the "Open Check-In Page" button). No forms, no manual input:

   1. Is a section logged in? If not, back to Login.
   2. Is the current time inside 7:30 AM – 4:30 PM?
      - No  → show "Check-in is Closed", save nothing.
      - Yes → automatically create a record (Grade, Section, Date,
              Time) in localStorage, unless this section already
              checked in today.
   ============================================================== */
document.addEventListener('DOMContentLoaded', () => {
  const card = document.getElementById('checkin-card');
  const session = WMMS.getSession();

  if (!session) {
    WMMS.toast('Please log in first.', 'error');
    window.location.href = 'login.html';
    return;
  }

  const now = new Date();

  function render({ icon, status, statusClass, message, showDetails }) {
    card.innerHTML = `
      <div class="checkin-icon">${icon}</div>
      <div class="checkin-status ${statusClass}">${status}</div>
      <p class="checkin-message">${message}</p>
      ${showDetails ? `
        <div class="checkin-detail-grid">
          <div class="checkin-detail">
            <div class="checkin-detail-label">Grade</div>
            <div class="checkin-detail-value">${session.grade}</div>
          </div>
          <div class="checkin-detail">
            <div class="checkin-detail-label">Section</div>
            <div class="checkin-detail-value">${session.section}</div>
          </div>
          <div class="checkin-detail">
            <div class="checkin-detail-label">Date</div>
            <div class="checkin-detail-value">${WMMS.formatDate(now)}</div>
          </div>
          <div class="checkin-detail">
            <div class="checkin-detail-label">Time</div>
            <div class="checkin-detail-value">${WMMS.formatTime(now)}</div>
          </div>
        </div>
      ` : ''}
      <a href="dashboard.html" class="btn btn-lime btn-block">Back to Dashboard</a>
    `;
  }

  // 2. Time window check
  if (!WMMS.isWithinCheckinWindow(now)) {
    render({
      icon: '❌',
      status: 'Check-In is Closed',
      statusClass: 'error',
      message: 'Waste Disposal Check-in is Closed.<br>Allowed Schedule: <strong>7:30 AM – 4:30 PM</strong>',
      showDetails: false,
    });
    return; // do NOT save any record
  }

  // Avoid creating duplicate records if this section already checked in today
  if (WMMS.hasCheckedInToday(session.grade, session.section)) {
    render({
      icon: 'ℹ️',
      status: 'Already Checked In',
      statusClass: 'info',
      message: `Grade ${session.grade} · Section ${session.section} has already checked in today.`,
      showDetails: true,
    });
    return;
  }

  // 3. Automatically create the record — no form, no manual input.
  const record = {
    grade: session.grade,
    section: session.section,
    label: session.label,
    date: WMMS.formatDate(now),
    time: WMMS.formatTime(now),
    timestamp: now.toISOString(),
  };
  WMMS.addRecord(record);

  render({
    icon: '✔',
    status: 'Checked In!',
    statusClass: 'success',
    message: `Grade ${session.grade} · Section ${session.section}'s waste disposal check-in has been recorded.`,
    showDetails: true,
  });
});
