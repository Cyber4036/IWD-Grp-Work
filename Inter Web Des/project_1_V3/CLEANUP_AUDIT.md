# IRMS Project Cleanup Audit Report

This report tracks features, CSS patterns, and HTML structures in `project_1_V3`. Following the initial removal of Toast Notifications and Delete Confirmation Dialogs (R1 & R2), the candidate audit list was reviewed, and items truly adding nothing or creating unnecessary JS overhead were removed or simplified.

---

## 1. Cleaned Up / Implemented Items

### ✅ 1.1 Removed Dead Method: `resetDemoData()`
- **Location**: `js/storage.js`
- **Action Taken**: Removed from `StorageService`. It was uncalled throughout the entire application.

### ✅ 1.2 Removed Unused CSS: `.field-error` and `.has-error`
- **Location**: `css/forms.css`
- **Action Taken**: Removed lines that defined `.form-group.has-error input`, `.field-error`, and `.form-group.has-error .field-error`. IRMS uses `.form-alert` banners exclusively for feedback, so these rules were 100% dead CSS.

### ✅ 1.3 Eliminated Redundant JS: `setupNavbarActiveState()`
- **Location**: `js/auth.js`, `index.html`, `products.html`, `register.html`
- **Action Taken**: Removed the JS function and event listener in `auth.js`. Hardcoded `class="active"` directly on the corresponding navigation link in each HTML file, shifting responsibility entirely to native HTML and CSS.

### ✅ 1.4 Converted Inline `onclick` Navigation to Semantic Anchor Links
- **Location**: `index.html`, `register.html`, `css/forms.css`
- **Action Taken**: Replaced `<button type="button" onclick="window.location.href='...'">` with standard semantic `<a href="..." class="register-btn">` links. Updated `css/forms.css` to style `a.register-btn` identically without inline scripts.

### ✅ 1.5 Implemented Route Guard for Guest Pages
- **Location**: `js/auth.js`
- **Action Taken**: Added `guardGuestPages()` to automatically redirect logged-in users attempting to access `index.html` (login) or `register.html` straight to `products.html`. Also binds to `pageshow` to handle browser bfcache navigation.

### ✅ 1.6 Cleaned Up Navigation Bar for Authenticated Users
- **Location**: `products.html`, `js/auth.js`
- **Action Taken**: Removed the "Register" link from the navigation bar on `products.html` and added dynamic removal in `setupHeaderSession()` in `auth.js`. Updated "Home" navigation links to route authenticated users directly to `products.html`.

---

## 2. Remaining Candidates (Available for Future Review)

### 2.1 Dynamically-Injected `.user-menu` Header Element
- **What it is**: `setupHeaderSession()` in `js/auth.js` builds avatar badge and "Sign Out" button dynamically via template literals.
- **Current status**: **Retained**. It is actively functional—it provides the user avatar and logout capability for authenticated sessions.
- **Possible future change**: If desired, static HTML placeholders `<div class="user-menu" hidden>...</div>` could be placed in HTML headers, with JS merely toggling visibility and inserting text.

### 2.2 `escapeHtml()` Sanitizer Utility
- **What it is**: Regex string replacer in `js/products.js` (`lines 375–383`).
- **Current status**: **Retained**. It actively escapes user input fields before rendering table row strings in `renderProducts()`.

### 2.3 Standalone `sidebar.css` & Global Media Queries in `footer.css`
- **What it is**: 31-line `sidebar.css` stylesheet for authentication pages, while responsive queries for the whole layout reside in `footer.css`.
- **Current status**: **Retained**. Both are actively applying styling and responsive layouts across the site.
- **Possible future change**: Could be consolidated or moved into a single `responsive.css` file if consolidating modular CSS files is preferred.

### 2.4 CSS `@import` in `style.css`
- **What it is**: Uses `@import url(...)` to import modular stylesheets.
- **Current status**: **Retained**. Part of the course's modular CSS structure.
