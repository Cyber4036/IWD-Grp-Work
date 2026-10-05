/**
 * IRMS - Authentication & Session UI Handler
 * Integrates sessionStorage & localStorage with Login/Register forms.
 */

document.addEventListener('DOMContentLoaded', () => {
  setupNavbarActiveState();
  setupHeaderSession();
  setupLoginForm();
  setupRegisterForm();
});

function setupNavbarActiveState() {
  const currentPath = window.location.pathname.toLowerCase();
  const navLinks = document.querySelectorAll('.navbar a');

  navLinks.forEach(link => {
    const href = link.getAttribute('href').toLowerCase();
    if (currentPath.endsWith(href) || (href === 'index.html' && (currentPath.endsWith('/') || currentPath === ''))) {
      link.classList.add('active');
    }
  });
}

function setupHeaderSession() {
  const session = window.irmsStorage ? window.irmsStorage.getSession() : null;
  const navbar = document.querySelector('.navbar');

  if (!navbar) return;

  // Remove existing user-menu if any
  const existingMenu = document.querySelector('.user-menu');
  if (existingMenu) existingMenu.remove();

  if (session && session.fullName) {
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
        window.showToast('You have signed out.', 'info');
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
    window.showToast('Logged in successfully!', 'success');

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
    window.showToast('Account created! Welcome to IRMS.', 'success');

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
