/* ==============================================================
   dashboard.js — session guard, live clock, QR modal, logout.
   ============================================================== */
document.addEventListener('DOMContentLoaded', () => {
  const session = WMMS.getSession();
  if (!session) {
    window.location.href = 'login.html';
    return;
  }

  document.getElementById('dash-grade').textContent = `Grade ${session.grade}`;
  document.getElementById('dash-section').textContent = session.section;

  // ---- Live date & time ----
  function tick() {
    const now = new Date();
    document.getElementById('dash-date').textContent = WMMS.formatDate(now);
    document.getElementById('dash-time').textContent = WMMS.formatTime(now);
  }
  tick();
  setInterval(tick, 1000);

  // ---- QR modal ----
  const qrModal = document.getElementById('qr-modal');
  const qrBox = document.getElementById('qr-box');
  const openBtn = document.getElementById('open-qr-btn');
  const closeBtn = document.getElementById('close-qr-btn');

  let qrRendered = false;
  function openModal() {
    qrModal.hidden = false;
    if (!qrRendered) {
      const checkinUrl = new URL('checkin.html', window.location.href).href;
      new QRCode(qrBox, {
        text: checkinUrl,
        width: 180,
        height: 180,
        colorDark: '#1A3C2B',
        colorLight: '#ffffff',
      });
      qrRendered = true;
    }
  }
  function closeModal() {
    qrModal.hidden = true;
  }

  openBtn.addEventListener('click', openModal);
  closeBtn.addEventListener('click', closeModal);
  qrModal.addEventListener('click', (e) => {
    if (e.target === qrModal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !qrModal.hidden) closeModal();
  });

  // ---- Logout ----
  function logout() {
    WMMS.clearSession();
    WMMS.toast('Logged out.', 'info');
    window.location.href = 'login.html';
  }
  document.getElementById('logout-btn').addEventListener('click', logout);
  document.getElementById('logout-link').addEventListener('click', (e) => {
    e.preventDefault();
    logout();
  });
});
