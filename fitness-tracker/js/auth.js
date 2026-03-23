// =============================================
// AUTH.JS – Login & Registration Logic
// =============================================

/** Toggle password visibility */
function togglePw(inputId, btn) {
  const input = document.getElementById(inputId);
  if (input.type === 'password') {
    input.type = 'text';
    btn.textContent = '🙈';
  } else {
    input.type = 'password';
    btn.textContent = '👁';
  }
}

/** Password strength meter */
function updatePwStrength() {
  const pw = document.getElementById('password').value;
  const bars = ['bar1', 'bar2', 'bar3', 'bar4'];
  let strength = 0;

  if (pw.length >= 8)           strength++;
  if (/[A-Z]/.test(pw))         strength++;
  if (/[0-9]/.test(pw))         strength++;
  if (/[^A-Za-z0-9]/.test(pw))  strength++;

  bars.forEach((id, i) => {
    const bar = document.getElementById(id);
    bar.className = 'pw-bar';
    if (i < strength) {
      if (strength <= 1) bar.classList.add('weak');
      else if (strength <= 2) bar.classList.add('medium');
      else bar.classList.add('strong');
    }
  });
}

/** Show toast notification */
function showToast(msg) {
  const toast = document.getElementById('toast');
  if (msg) toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
}

/** Show error message */
function showError(msg) {
  const el = document.getElementById('errorMsg');
  if (msg) el.textContent = msg;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 4000);
}

/** Validate email format */
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/** Simulate loading state on button */
function setLoading(btn, state) {
  if (state) {
    btn.classList.add('loading');
    btn.dataset.original = btn.textContent;
    btn.textContent = '';
  } else {
    btn.classList.remove('loading');
    btn.textContent = btn.dataset.original || btn.textContent;
  }
}

// =============================================
// REGISTER
// =============================================
function handleRegister(e) {
  e.preventDefault();

  const firstName = document.getElementById('firstName').value.trim();
  const lastName  = document.getElementById('lastName').value.trim();
  const email     = document.getElementById('email').value.trim();
  const password  = document.getElementById('password').value;
  const confirm   = document.getElementById('confirmPassword').value;

  // Validation
  if (!firstName || !lastName) {
    showError('Please enter your first and last name.'); return;
  }
  if (!isValidEmail(email)) {
    showError('Please enter a valid email address.'); return;
  }
  if (password.length < 6) {
    showError('Password must be at least 6 characters.'); return;
  }
  if (password !== confirm) {
    showError("Passwords don't match. Please try again."); return;
  }

  const btn = document.getElementById('submitBtn');
  setLoading(btn, true);

  // Simulate async registration
  setTimeout(() => {
    setLoading(btn, false);

    // Store user in sessionStorage (no real DB)
    const user = { firstName, lastName, email, createdAt: new Date().toISOString() };
    sessionStorage.setItem('fitpulse_user', JSON.stringify(user));

    showToast('🎉 Account created! Redirecting…');
    setTimeout(() => {
      window.location.href = 'dashboard.html';
    }, 1800);
  }, 1600);
}

// =============================================
// LOGIN
// =============================================
function handleLogin(e) {
  e.preventDefault();

  const email    = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;

  if (!isValidEmail(email)) {
    showError('Please enter a valid email address.'); return;
  }
  if (!password) {
    showError('Please enter your password.'); return;
  }

  const btn = document.getElementById('submitBtn');
  setLoading(btn, true);

  // Simulate async login
  setTimeout(() => {
    setLoading(btn, false);

    // Accept any credentials for demo
    const user = { firstName: 'Alex', lastName: 'Johnson', email, loggedInAt: new Date().toISOString() };
    sessionStorage.setItem('fitpulse_user', JSON.stringify(user));

    showToast('✅ Welcome back! Loading dashboard…');
    setTimeout(() => {
      window.location.href = 'dashboard.html';
    }, 1800);
  }, 1400);
}
