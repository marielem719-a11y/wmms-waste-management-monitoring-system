/* ==============================================================
   login.js — validates the username/password against WMMS.ACCOUNTS
   and starts a session.
   ============================================================== */
document.addEventListener('DOMContentLoaded', () => {
  // Already logged in? Skip straight to the dashboard.
  if (WMMS.getSession()) {
    window.location.href = 'dashboard.html';
    return;
  }

  const form = document.getElementById('login-form');
  const usernameInput = document.getElementById('username');
  const passwordInput = document.getElementById('password');
  const errorEl = document.getElementById('login-error');
  const btn = document.getElementById('login-btn');
  const btnText = document.getElementById('login-btn-text');

  function showError(msg) {
    errorEl.textContent = msg;
    errorEl.hidden = false;
    [usernameInput, passwordInput].forEach((input) => {
      input.classList.remove('shake');
      void input.offsetWidth; // restart the animation
      input.classList.add('shake');
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    errorEl.hidden = true;

    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    if (!username || !password) {
      showError('Please enter both your username and password.');
      return;
    }

    btn.disabled = true;
    btnText.textContent = 'Logging in…';

    // Small delay so the button state is visible — this is a local check,
    // not a network request.
    setTimeout(() => {
      const account = WMMS.findAccount(username, password);

      if (!account) {
        btn.disabled = false;
        btnText.textContent = 'Log In';
        showError('That username/password combination was not recognized.');
        return;
      }

      WMMS.setSession(account);
      WMMS.toast(`Welcome, Grade ${account.grade} · ${account.section}`, 'success');
      window.location.href = 'dashboard.html';
    }, 300);
  });
});
