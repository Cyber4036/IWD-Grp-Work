/**
 * IRMS - Authentication & Session UI Handler
 * Integrates sessionStorage & localStorage with Login/Register forms.
 */

// Route guard: Redirect logged-in users away from guest-only pages (login & register)
if (guardGuestPages()) {
  // Page is redirecting to products.html
} else {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAuth);
  } else {
    initAuth();
  }
}

// Ensure pages restored via browser history/bfcache also enforce the guard
window.addEventListener('pageshow', () => {
  guardGuestPages();
});

function initAuth() {
  if (guardGuestPages()) return;
  setupHeaderSession();
  setupLoginForm();
  setupRegisterForm();
}

/**
 * Route guard: Prevents logged-in users from visiting guest-only pages (login and register)
 */
function guardGuestPages() {
  const session = window.irmsStorage ? window.irmsStorage.getSession() : null;
  if (!session || !session.fullName) return false;

  const path = window.location.pathname.toLowerCase();
  const isProducts = path.endsWith('products.html') || !!document.getElementById('products_table_body');
  if (isProducts) return false;

  const isLogin = path.endsWith('index.html') || path.endsWith('/') || path === '' || !!document.getElementById('login_form');
  const isRegister = path.endsWith('register.html') || !!document.getElementById('register_form');

  if (isLogin || isRegister) {
    window.location.replace('products.html');
    return true;
  }
  return false;
}

function setupHeaderSession() {
  const session = window.irmsStorage ? window.irmsStorage.getSession() : null;
  const navbar = document.querySelector('.navbar');

  if (!navbar) return;

  // Remove existing user-menu if any
  const existingMenu = document.querySelector('.user-menu');
  if (existingMenu) existingMenu.remove();

  if (session && session.fullName) {
    // Hide/remove Register link from navbar when logged in
    const registerLinks = navbar.querySelectorAll('a[href*="register.html"]');
    registerLinks.forEach(link => link.remove());

    // Update Home and Logo links to point to products.html when logged in
    const homeLinks = navbar.querySelectorAll('a[href*="index.html"]');
    homeLinks.forEach(link => link.setAttribute('href', 'products.html'));

    const header = navbar.closest('.header') || navbar.parentElement;
    if (header) {
      const logoLink = header.querySelector('a.logo[href*="index.html"]');
      if (logoLink) {
        logoLink.setAttribute('href', 'products.html');
      }
    }

    const userMenu = document.createElement('div');
    userMenu.className = 'user-menu';

    const initials = session.fullName
      .split(' ')
      .map(part => part[0])
      .join('')
      .substring(0, 2)
      .toUpperCase();

    userMenu.innerHTML = `
      <div class="user-badge" title="${session.contact}">
        <span class="user-avatar-icon">${initials}</span>
        <span>${session.fullName}</span>
      </div>
      <button class="logout-btn" id="logout_btn" type="button">Sign Out</button>
    `;

    navbar.parentElement.appendChild(userMenu);

    const logoutBtn = userMenu.querySelector('#logout_btn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        window.irmsStorage.clearSession();
        setTimeout(() => {
          window.location.href = 'index.html';
        }, 400);
      });
    }
  }
}

function setupLoginForm() {
  const loginForm = document.getElementById('login_form');
  if (!loginForm) return;

  const alertBox = document.getElementById('login_alert');
  const contactInput = document.getElementById('user_name');
  const passwordInput = document.getElementById('user_password');

  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const contact = contactInput.value.trim();
    const password = passwordInput.value;

    if (!contact || !password) {
      showAlert(alertBox, 'Please enter both your email/phone and password.', 'error');
      return;
    }

    const result = window.irmsStorage.authenticateUser(contact, password);
    if (!result.success) {
      showAlert(alertBox, result.message, 'error');
      passwordInput.value = '';
      passwordInput.focus();
      return;
    }

    showAlert(alertBox, 'Welcome back, ' + result.user.fullName + '! Redirecting...', 'success');

    setTimeout(() => {
      window.location.href = 'products.html';
    }, 600);
  });
}

function setupRegisterForm() {
  const registerForm = document.getElementById('register_form');
  if (!registerForm) return;

  const alertBox = document.getElementById('register_alert');
  const fullNameInput = document.getElementById('full_name');
  const contactInput = document.getElementById('user_contact');
  const passwordInput = document.getElementById('user_password');
  const confirmPasswordInput = document.getElementById('confirm_password');

  registerForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const fullName = fullNameInput.value.trim();
    const contact = contactInput.value.trim();
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;

    if (!fullName || !contact || !password || !confirmPassword) {
      showAlert(alertBox, 'Please fill in all required fields.', 'error');
      return;
    }

    if (password.length < 6) {
      showAlert(alertBox, 'Password must be at least 6 characters long.', 'error');
      passwordInput.focus();
      return;
    }

    if (password !== confirmPassword) {
      showAlert(alertBox, 'Passwords do not match. Please re-enter.', 'error');
      confirmPasswordInput.focus();
      return;
    }

    const result = window.irmsStorage.registerUser({
      fullName,
      contact,
      password
    });

    if (!result.success) {
      showAlert(alertBox, result.message, 'error');
      return;
    }

    showAlert(alertBox, 'Account created successfully! Redirecting to products...', 'success');

    setTimeout(() => {
      window.location.href = 'products.html';
    }, 700);
  });
}

function showAlert(alertEl, message, type = 'error') {
  if (!alertEl) return;
  alertEl.textContent = message;
  alertEl.className = `form-alert visible ${type === 'success' ? 'form-alert-success' : 'form-alert-error'}`;
}
