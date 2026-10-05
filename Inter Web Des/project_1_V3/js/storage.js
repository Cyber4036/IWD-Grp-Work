/**
 * IRMS - Simulated Backend Service
 * Uses localStorage for persistent data and sessionStorage for active session.
 */

const STORAGE_KEYS = {
  USERS: 'irms_users_v3',
  PRODUCTS: 'irms_products_v3',
  CATEGORIES: 'irms_categories_v3',
  SESSION: 'irms_session_v3'
};

const DEFAULT_USERS = [
  {
    id: 'usr_admin',
    fullName: 'Demo Manager',
    contact: 'admin@irms.com',
    password: 'password123',
    createdAt: '2026-01-15'
  }
];

const DEFAULT_CATEGORIES = [
  'Beverages',
  'Groceries',
  'Electronics',
  'Household',
  'Stationery'
];

const DEFAULT_PRODUCTS = [
  {
    id: 'prod_1',
    name: 'Inyange Fresh Milk 500ml',
    category: 'Beverages',
    initialQty: 100,
    currentQty: 85,
    cost: 0.60,
    sellingPrice: 0.85,
    regDate: '2026-03-15'
  },
  {
    id: 'prod_2',
    name: 'Basmati Rice Premium 5kg',
    category: 'Groceries',
    initialQty: 50,
    currentQty: 24,
    cost: 7.50,
    sellingPrice: 10.00,
    regDate: '2026-03-20'
  },
  {
    id: 'prod_3',
    name: 'Wireless Ergonomic Mouse',
    category: 'Electronics',
    initialQty: 30,
    currentQty: 12,
    cost: 8.50,
    sellingPrice: 15.00,
    regDate: '2026-03-22'
  },
  {
    id: 'prod_4',
    name: 'Ceramic Coffee Mug 350ml',
    category: 'Household',
    initialQty: 40,
    currentQty: 6,
    cost: 2.50,
    sellingPrice: 5.00,
    regDate: '2026-03-28'
  },
  {
    id: 'prod_5',
    name: 'Executive Notebook A5 Hardcover',
    category: 'Stationery',
    initialQty: 120,
    currentQty: 95,
    cost: 1.80,
    sellingPrice: 3.50,
    regDate: '2026-03-30'
  }
];

class StorageService {
  constructor() {
    this._initializeDefaults();
  }

  _initializeDefaults() {
    try {
      if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
        localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(DEFAULT_USERS));
      }
      if (!localStorage.getItem(STORAGE_KEYS.CATEGORIES)) {
        localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(DEFAULT_CATEGORIES));
      }
      if (!localStorage.getItem(STORAGE_KEYS.PRODUCTS)) {
        localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(DEFAULT_PRODUCTS));
      }
    } catch (e) {
      console.error('Failed to initialize local storage defaults:', e);
    }
  }

  /* ---------------- Auth & User Backend Methods ---------------- */

  getUsers() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.USERS);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  }

  registerUser({ fullName, contact, password }) {
    const users = this.getUsers();
    const normalizedContact = contact.trim().toLowerCase();

    // Check uniqueness
    const exists = users.some(u => u.contact.toLowerCase() === normalizedContact);
    if (exists) {
      return { success: false, message: 'An account with this email or phone number already exists.' };
    }

    const newUser = {
      id: 'usr_' + Date.now(),
      fullName: fullName.trim(),
      contact: contact.trim(),
      password: password,
      createdAt: new Date().toISOString().split('T')[0]
    };

    users.push(newUser);
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));

    // Automatically set current session on register
    this.setSession(newUser);

    return { success: true, user: newUser };
  }

  authenticateUser(contact, password) {
    const users = this.getUsers();
    const normalizedContact = contact.trim().toLowerCase();

    const user = users.find(u => 
      u.contact.toLowerCase() === normalizedContact && u.password === password
    );

    if (!user) {
      return { success: false, message: 'Invalid credentials. Please verify your contact and password.' };
    }

    this.setSession(user);
    return { success: true, user };
  }

  /* ---------------- Session Backend Methods (sessionStorage) ---------------- */

  setSession(user) {
    try {
      const sessionData = {
        id: user.id,
        fullName: user.fullName,
        contact: user.contact,
        loginTime: new Date().toISOString()
      };
      sessionStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(sessionData));
    } catch (e) {
      console.error('Session write error:', e);
    }
  }

  getSession() {
    try {
      const session = sessionStorage.getItem(STORAGE_KEYS.SESSION);
      return session ? JSON.parse(session) : null;
    } catch (e) {
      return null;
    }
  }

  clearSession() {
    try {
      sessionStorage.removeItem(STORAGE_KEYS.SESSION);
    } catch (e) {
      console.error('Session remove error:', e);
    }
  }

  /* ---------------- Products CRUD Backend Methods ---------------- */

  getProducts() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  }

  getProductById(id) {
    const products = this.getProducts();
    return products.find(p => p.id === id) || null;
  }

  addProduct(productData) {
    const products = this.getProducts();
    const newProduct = {
      id: 'prod_' + Date.now(),
      name: productData.name.trim(),
      category: productData.category.trim() || 'General',
      initialQty: parseInt(productData.initialQty, 10) || 0,
      currentQty: parseInt(productData.currentQty, 10) || 0,
      cost: parseFloat(productData.cost) || 0,
      sellingPrice: parseFloat(productData.sellingPrice) || 0,
      regDate: productData.regDate || new Date().toISOString().split('T')[0]
    };

    products.unshift(newProduct);
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));

    // Ensure category exists
    this.addCategory(newProduct.category);

    return { success: true, product: newProduct };
  }

  updateProduct(id, updatedData) {
    const products = this.getProducts();
    const index = products.findIndex(p => p.id === id);

    if (index === -1) {
      return { success: false, message: 'Product not found.' };
    }

    products[index] = {
      ...products[index],
      name: updatedData.name.trim(),
      category: updatedData.category.trim() || 'General',
      initialQty: parseInt(updatedData.initialQty, 10) || 0,
      currentQty: parseInt(updatedData.currentQty, 10) || 0,
      cost: parseFloat(updatedData.cost) || 0,
      sellingPrice: parseFloat(updatedData.sellingPrice) || 0,
      regDate: updatedData.regDate || products[index].regDate
    };

    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    this.addCategory(products[index].category);

    return { success: true, product: products[index] };
  }

  deleteProduct(id) {
    let products = this.getProducts();
    const initialCount = products.length;
    products = products.filter(p => p.id !== id);

    if (products.length === initialCount) {
      return { success: false, message: 'Product not found.' };
    }

    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    return { success: true };
  }

  /* ---------------- Categories Backend Methods ---------------- */

  getCategories() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CATEGORIES);
      return data ? JSON.parse(data) : DEFAULT_CATEGORIES;
    } catch (e) {
      return DEFAULT_CATEGORIES;
    }
  }

  addCategory(categoryName) {
    if (!categoryName || typeof categoryName !== 'string') return;
    const clean = categoryName.trim();
    if (!clean) return;

    const categories = this.getCategories();
    if (!categories.some(c => c.toLowerCase() === clean.toLowerCase())) {
      categories.push(clean);
      localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(categories));
    }
  }

  /* ---------------- Reset / Demo utility ---------------- */
  resetDemoData() {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(DEFAULT_USERS));
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(DEFAULT_PRODUCTS));
    localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(DEFAULT_CATEGORIES));
    this.clearSession();
  }
}

// Global singleton instance
window.irmsStorage = new StorageService();

// UI Toast Notification helper
window.showToast = function(message, type = 'info') {
  let container = document.getElementById('toast_container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast_container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast ${type === 'error' ? 'toast-error' : type === 'success' ? 'toast-success' : ''}`;
  toast.innerHTML = `<span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    setTimeout(() => toast.remove(), 300);
  }, 3200);
};
