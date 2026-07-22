/* ==============================================================
   storage.js — shared helpers used by every page:
   - the master account list (one login per section/strand/track)
   - session handling (who is logged in right now)
   - waste disposal records (localStorage)
   - small formatting / toast utilities
   ============================================================== */

const WMMS = (() => {
  const SESSION_KEY = 'wmms_session';
  const RECORDS_KEY = 'wmms_records';

  /* ---- Accounts -------------------------------------------------
     Username and password are steady numeric codes (unchanged style).
     The "label" field is ONLY used for display on the public Records
     page, e.g. "Grade 7 - Section A". Grade 7-9 each have Sections
     A/B/C. Grade 10 has Sections A/B only. Grade 11 has two academic
     sections plus Tech-Pro. Grade 12 has the four SHS strands.
     ---------------------------------------------------------------- */
  const ACCOUNTS = [
    { grade: '7', section: 'A', label: 'Grade 7 - Section A', username: '701', password: '701' },
    { grade: '7', section: 'B', label: 'Grade 7 - Section B', username: '702', password: '702' },
    { grade: '7', section: 'C', label: 'Grade 7 - Section C', username: '703', password: '703' },

    { grade: '8', section: 'A', label: 'Grade 8 - Section A', username: '801', password: '801' },
    { grade: '8', section: 'B', label: 'Grade 8 - Section B', username: '802', password: '802' },
    { grade: '8', section: 'C', label: 'Grade 8 - Section C', username: '803', password: '803' },

    { grade: '9', section: 'A', label: 'Grade 9 - Section A', username: '901', password: '901' },
    { grade: '9', section: 'B', label: 'Grade 9 - Section B', username: '902', password: '902' },
    { grade: '9', section: 'C', label: 'Grade 9 - Section C', username: '903', password: '903' },

    { grade: '10', section: 'A', label: 'Grade 10 - Section A', username: '1001', password: '1001' },
    { grade: '10', section: 'B', label: 'Grade 10 - Section B', username: '1002', password: '1002' },

    { grade: '11', section: 'Academic A', label: 'Grade 11 - Academic A', username: '1101', password: '1101' },
    { grade: '11', section: 'Academic B', label: 'Grade 11 - Academic B', username: '1102', password: '1102' },
    { grade: '11', section: 'Tech-Pro', label: 'Grade 11 - Tech-Pro', username: '1103', password: '1103' },

    { grade: '12', section: 'STEM', label: 'Grade 12 - STEM', username: '1201', password: '1201' },
    { grade: '12', section: 'ABM', label: 'Grade 12 - ABM', username: '1202', password: '1202' },
    { grade: '12', section: 'HUMMS', label: 'Grade 12 - HUMMS', username: '1203', password: '1203' },
    { grade: '12', section: 'TVL', label: 'Grade 12 - TVL', username: '1204', password: '1204' },
  ];

  function findAccount(username, password) {
    const u = String(username || '').trim().toLowerCase();
    const p = String(password || '').trim().toLowerCase();
    return ACCOUNTS.find(a => a.username.toLowerCase() === u && a.password.toLowerCase() === p) || null;
  }

  /* ---- Session ---------------------------------------------------- */
  function getSession() {
    try { return JSON.parse(localStorage.getItem(SESSION_KEY)); }
    catch { return null; }
  }
  function setSession(account) {
    localStorage.setItem(SESSION_KEY, JSON.stringify({
      grade: account.grade,
      section: account.section,
      label: account.label,
      username: account.username,
    }));
  }
  function clearSession() {
    localStorage.removeItem(SESSION_KEY);
  }

  /* ---- Records ---------------------------------------------------- */
  function getRecords() {
    try { return JSON.parse(localStorage.getItem(RECORDS_KEY)) || []; }
    catch { return []; }
  }
  function addRecord(record) {
    const records = getRecords();
    records.push(record);
    localStorage.setItem(RECORDS_KEY, JSON.stringify(records));
    return record;
  }
  function hasCheckedInToday(grade, section) {
    const todayStr = new Date().toDateString();
    return getRecords().some(r =>
      r.grade === grade &&
      r.section === section &&
      new Date(r.timestamp).toDateString() === todayStr
    );
  }

  /* ---- Formatting --------------------------------------------------- */
  function formatDate(d = new Date()) {
    return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
  }
  function formatTime(d = new Date()) {
    return d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', second: '2-digit', hour12: true });
  }

  /* ---- Check-in window: 7:30 AM – 4:30 PM --------------------------- */
  function isWithinCheckinWindow(d = new Date()) {
    const minutes = d.getHours() * 60 + d.getMinutes();
    return minutes >= (7 * 60 + 30) && minutes <= (16 * 60 + 30);
  }

  /* ---- Toasts --------------------------------------------------------- */
  function toast(message, type = 'info') {
    const stack = document.getElementById('toast-stack');
    if (!stack) return;
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.textContent = message;
    stack.appendChild(el);
    setTimeout(() => {
      el.classList.add('leaving');
      setTimeout(() => el.remove(), 300);
    }, 3200);
  }

  return {
    ACCOUNTS, findAccount,
    getSession, setSession, clearSession,
    getRecords, addRecord, hasCheckedInToday,
    formatDate, formatTime, isWithinCheckinWindow,
    toast,
  };
})();
