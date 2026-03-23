// =============================================
// DASHBOARD.JS
// =============================================

document.addEventListener('DOMContentLoaded', () => {
  loadUser();
  setDate();
  buildActivityChart();
  animateGoalBars();
});

/** Load user from sessionStorage */
function loadUser() {
  const raw = sessionStorage.getItem('fitpulse_user');
  if (!raw) return;
  try {
    const user = JSON.parse(raw);
    const name = `${user.firstName || 'Alex'} ${user.lastName || 'Johnson'}`;
    const initials = (user.firstName?.[0] || 'A') + (user.lastName?.[0] || 'J');

    const nameEl = document.getElementById('sidebarName');
    const avatarEl = document.getElementById('sidebarAvatar');
    if (nameEl) nameEl.textContent = name;
    if (avatarEl) avatarEl.textContent = initials;

    const subtitle = document.getElementById('pageSubtitle');
    if (subtitle) subtitle.textContent = `Good to see you, ${user.firstName || 'Alex'} 👋 You're on a 3-day streak!`;
  } catch(e) {}
}

/** Display today's date */
function setDate() {
  const el = document.getElementById('todayDate');
  if (!el) return;
  el.textContent = new Date().toLocaleDateString('en-US', { weekday:'short', month:'short', day:'numeric' });
}

/** Build activity bar chart */
function buildActivityChart() {
  const container = document.getElementById('activityChart');
  if (!container) return;

  const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  const data = [65, 82, 0, 90, 55, 100, 78]; // % heights

  container.innerHTML = days.map((day, i) => `
    <div class="bar-wrap">
      <div class="bar ${data[i] > 0 ? 'active' : ''}"
           style="height:${Math.max(data[i], 4)}%; opacity:${data[i] === 0 ? 0.3 : 1};"
           title="${data[i]}% intensity"></div>
      <span class="bar-label">${day}</span>
    </div>
  `).join('');
}

/** Animate goal bar widths on load */
function animateGoalBars() {
  const fills = document.querySelectorAll('.goal-fill');
  fills.forEach(f => {
    const target = f.style.width;
    f.style.width = '0%';
    requestAnimationFrame(() => {
      setTimeout(() => { f.style.width = target; }, 100);
    });
  });
}

// =============================================
// SECTION NAVIGATION
// =============================================
function showSection(name, btn) {
  // Hide all
  document.querySelectorAll('[id^="section-"]').forEach(el => el.style.display = 'none');
  // Show target
  const target = document.getElementById('section-' + name);
  if (target) target.style.display = 'block';

  // Update active nav
  document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
  if (btn) btn.classList.add('active');

  // Update title
  const titles = {
    dashboard: ['DASHBOARD', 'Your weekly overview at a glance'],
    workouts:  ['WORKOUTS', 'Log and manage your exercises'],
    nutrition: ['NUTRITION', 'Track your daily food intake'],
    progress:  ['PROGRESS', 'See how far you've come'],
    goals:     ['GOALS', 'Set targets and crush them'],
    schedule:  ['SCHEDULE', 'Plan your training week'],
    settings:  ['SETTINGS', 'Manage your account'],
  };
  const [h, p] = titles[name] || ['DASHBOARD', ''];
  const titleEl = document.getElementById('pageTitle');
  const subtitleEl = document.getElementById('pageSubtitle');
  if (titleEl) titleEl.textContent = h;
  if (subtitleEl && name !== 'dashboard') subtitleEl.textContent = p;

  // Re-run animations if going to dashboard
  if (name === 'dashboard') {
    buildActivityChart();
    animateGoalBars();
  }

  // Close sidebar on mobile
  document.getElementById('sidebar').classList.remove('open');
}

// =============================================
// LOG WORKOUT MODAL
// =============================================
function openLogModal() {
  const modal = document.getElementById('logModal');
  modal.style.display = 'flex';
}

function closeLogModal() {
  const modal = document.getElementById('logModal');
  modal.style.display = 'none';
}

function saveWorkout() {
  closeLogModal();
  showToast('✅ Workout saved successfully!');
}

// Close modal on backdrop click
document.addEventListener('click', (e) => {
  const modal = document.getElementById('logModal');
  if (e.target === modal) closeLogModal();
});

// =============================================
// TOAST
// =============================================
function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}
