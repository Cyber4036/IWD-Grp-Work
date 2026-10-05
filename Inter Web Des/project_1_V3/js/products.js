/**
 * IRMS - Products Management & Modal Dialogue Controller
 * Handles table rendering, category filtering, search, and CRUD modal dialog.
 */

document.addEventListener('DOMContentLoaded', () => {
  initProductsPage();
});

let currentEditingId = null;
let currentDeletingId = null;

function initProductsPage() {
  const session = window.irmsStorage ? window.irmsStorage.getSession() : null;
  if (!session) {
    window.location.replace('index.html');
    return;
  }
  populateCategoryFilter();
  renderProducts();
  setupFilterAndSearch();
  setupProductModal();
  setupDeleteModal();
}

/**
 * Populates category dropdowns
 */
function populateCategoryFilter() {
  const categoryFilter = document.getElementById('categories');
  const modalCategorySelect = document.getElementById('modal_product_category');
  const categories = window.irmsStorage.getCategories();

  if (categoryFilter) {
    const currentVal = categoryFilter.value;
    categoryFilter.innerHTML = '<option value="">All Categories</option>';
    categories.forEach(cat => {
      const opt = document.createElement('option');
      opt.value = cat;
      opt.textContent = cat;
      categoryFilter.appendChild(opt);
    });
    categoryFilter.value = currentVal;
  }

  if (modalCategorySelect) {
    modalCategorySelect.innerHTML = '<option value="">-- Select Category --</option>';
    categories.forEach(cat => {
      const opt = document.createElement('option');
      opt.value = cat;
      opt.textContent = cat;
      modalCategorySelect.appendChild(opt);
    });
    // Option to add new category
    const optNew = document.createElement('option');
    optNew.value = '__new__';
    optNew.textContent = '+ Add New Category...';
    modalCategorySelect.appendChild(optNew);
  }
}

/**
 * Filter & Search listeners
 */
function setupFilterAndSearch() {
  const searchInput = document.getElementById('search_input');
  const categoryFilter = document.getElementById('categories');

  if (searchInput) {
    searchInput.addEventListener('input', () => renderProducts());
  }
  if (categoryFilter) {
    categoryFilter.addEventListener('change', () => renderProducts());
  }
}

/**
 * Renders the products table & inventory statistics
 */
function renderProducts() {
  const tableBody = document.getElementById('products_table_body');
  if (!tableBody) return;

  const searchInput = document.getElementById('search_input');
  const categoryFilter = document.getElementById('categories');

  const searchTerm = searchInput ? searchInput.value.trim().toLowerCase() : '';
  const selectedCategory = categoryFilter ? categoryFilter.value : '';

  const allProducts = window.irmsStorage.getProducts();

  // Filter products
  const filtered = allProducts.filter(p => {
    const matchesSearch = !searchTerm ||
      p.name.toLowerCase().includes(searchTerm) ||
      (p.category && p.category.toLowerCase().includes(searchTerm));

    const matchesCategory = !selectedCategory || p.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // Update summary metrics
  updateInventoryStats(allProducts);

  // Render rows
  tableBody.innerHTML = '';

  if (filtered.length === 0) {
    const emptyRow = document.createElement('tr');
    emptyRow.innerHTML = `
      <td colspan="9" class="table-empty-state">
        <h3>No products found</h3>
        <p>No inventory items match your current filter criteria.</p>
      </td>
    `;
    tableBody.appendChild(emptyRow);
    return;
  }

  filtered.forEach((p, index) => {
    const tr = document.createElement('tr');
    tr.id = `row_${p.id}`;

    const isLowStock = p.currentQty < 10;
    const qtyClass = isLowStock ? 'qty-low' : 'qty-highlight';
    const formattedCost = `$${Number(p.cost).toFixed(2)}`;
    const formattedPrice = `$${Number(p.sellingPrice).toFixed(2)}`;

    tr.innerHTML = `
      <td>${index + 1}</td>
      <td class="product-name">${escapeHtml(p.name)}</td>
      <td><span class="category-tag">${escapeHtml(p.category || 'General')}</span></td>
      <td>${p.initialQty}</td>
      <td class="${qtyClass}">${p.currentQty}${isLowStock ? ' (Low)' : ''}</td>
      <td>${formattedCost}</td>
      <td>${formattedPrice}</td>
      <td class="date-text">${escapeHtml(p.regDate || '-')}</td>
      <td class="text-right">
        <div class="table-actions">
          <button class="btn-table-action btn-edit" data-id="${p.id}" type="button">Edit</button>
          <button class="btn-table-action btn-delete" data-id="${p.id}" type="button">Delete</button>
        </div>
      </td>
    `;

    // Hook edit & delete
    const editBtn = tr.querySelector('.btn-edit');
    const deleteBtn = tr.querySelector('.btn-delete');

    editBtn.addEventListener('click', () => openEditProductModal(p.id));
    deleteBtn.addEventListener('click', () => openDeleteConfirmModal(p.id));

    tableBody.appendChild(tr);
  });
}

/**
 * Updates stats cards
 */
function updateInventoryStats(products) {
  const totalProductsEl = document.getElementById('stat_total_products');
  const totalStockEl = document.getElementById('stat_total_stock');
  const totalValuationEl = document.getElementById('stat_total_value');

  if (!totalProductsEl) return;

  const totalProducts = products.length;
  const totalStock = products.reduce((acc, p) => acc + (parseInt(p.currentQty, 10) || 0), 0);
  const totalValue = products.reduce((acc, p) => acc + ((parseInt(p.currentQty, 10) || 0) * (parseFloat(p.sellingPrice) || 0)), 0);

  totalProductsEl.textContent = totalProducts;
  if (totalStockEl) totalStockEl.textContent = totalStock;
  if (totalValuationEl) totalValuationEl.textContent = `$${totalValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

/**
 * Modal Dialogue Configuration (Add & Edit)
 */
function setupProductModal() {
  const modalBackdrop = document.getElementById('product_modal');
  const openAddBtn = document.getElementById('add_product');
  const closeBtn = document.getElementById('modal_close_btn');
  const cancelBtn = document.getElementById('modal_cancel_btn');
  const form = document.getElementById('product_modal_form');
  const categorySelect = document.getElementById('modal_product_category');
  const customCatGroup = document.getElementById('custom_category_group');

  if (!modalBackdrop || !form) return;

  // Open Add Modal
  if (openAddBtn) {
    openAddBtn.addEventListener('click', () => {
      openAddProductModal();
    });
  }

  // Handle category change (for custom category input)
  if (categorySelect && customCatGroup) {
    categorySelect.addEventListener('change', () => {
      if (categorySelect.value === '__new__') {
        customCatGroup.style.display = 'block';
        document.getElementById('modal_custom_category').focus();
      } else {
        customCatGroup.style.display = 'none';
      }
    });
  }

  // Close actions
  if (closeBtn) closeBtn.addEventListener('click', closeProductModal);
  if (cancelBtn) cancelBtn.addEventListener('click', closeProductModal);

  // Close on backdrop click
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) {
      closeProductModal();
    }
  });

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalBackdrop.classList.contains('open')) {
      closeProductModal();
    }
  });

  // Handle form submit
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    saveProductModal();
  });
}

function openAddProductModal() {
  currentEditingId = null;
  const modal = document.getElementById('product_modal');
  const modalTitle = document.getElementById('modal_title');
  const saveBtn = document.getElementById('modal_save_btn');
  const form = document.getElementById('product_modal_form');
  const customCatGroup = document.getElementById('custom_category_group');

  if (!modal || !form) return;

  form.reset();
  modalTitle.textContent = 'Add New Product';
  saveBtn.textContent = 'Save Product';

  if (customCatGroup) customCatGroup.style.display = 'none';

  // Set default reg date to today
  const regDateInput = document.getElementById('modal_product_reg_date');
  if (regDateInput) {
    regDateInput.value = new Date().toISOString().split('T')[0];
  }

  modal.classList.add('open');
  document.body.classList.add('modal-open');
  document.getElementById('modal_product_name').focus();
}

function openEditProductModal(id) {
  currentEditingId = id;
  const product = window.irmsStorage.getProductById(id);
  if (!product) return;

  const modal = document.getElementById('product_modal');
  const modalTitle = document.getElementById('modal_title');
  const saveBtn = document.getElementById('modal_save_btn');
  const form = document.getElementById('product_modal_form');
  const customCatGroup = document.getElementById('custom_category_group');

  if (!modal || !form) return;

  modalTitle.textContent = 'Edit Product';
  saveBtn.textContent = 'Update Product';

  // Fill form
  document.getElementById('modal_product_name').value = product.name;

  const catSelect = document.getElementById('modal_product_category');
  let catOptionExists = false;
  for (let opt of catSelect.options) {
    if (opt.value === product.category) {
      catOptionExists = true;
      break;
    }
  }

  if (catOptionExists) {
    catSelect.value = product.category;
    if (customCatGroup) customCatGroup.style.display = 'none';
  } else {
    // Custom category
    catSelect.value = '__new__';
    if (customCatGroup) customCatGroup.style.display = 'block';
    document.getElementById('modal_custom_category').value = product.category;
  }

  document.getElementById('modal_product_initial_qty').value = product.initialQty;
  document.getElementById('modal_product_current_qty').value = product.currentQty;
  document.getElementById('modal_product_cost').value = product.cost;
  document.getElementById('modal_product_price').value = product.sellingPrice;
  document.getElementById('modal_product_reg_date').value = product.regDate || '';

  modal.classList.add('open');
  document.body.classList.add('modal-open');
  document.getElementById('modal_product_name').focus();
}

function closeProductModal() {
  const modal = document.getElementById('product_modal');
  if (modal) modal.classList.remove('open');
  document.body.classList.remove('modal-open');
  currentEditingId = null;
}

function saveProductModal() {
  const name = document.getElementById('modal_product_name').value.trim();
  const catSelect = document.getElementById('modal_product_category');
  let category = catSelect.value;

  if (category === '__new__') {
    category = document.getElementById('modal_custom_category').value.trim();
  }

  const initialQty = parseInt(document.getElementById('modal_product_initial_qty').value, 10);
  const currentQty = parseInt(document.getElementById('modal_product_current_qty').value, 10);
  const cost = parseFloat(document.getElementById('modal_product_cost').value);
  const sellingPrice = parseFloat(document.getElementById('modal_product_price').value);
  const regDate = document.getElementById('modal_product_reg_date').value;

  // Validations
  if (!name) {
    window.showToast('Please enter a product name.', 'error');
    return;
  }

  if (!category) {
    window.showToast('Please select or specify a category.', 'error');
    return;
  }

  if (isNaN(initialQty) || initialQty < 0 || isNaN(currentQty) || currentQty < 0) {
    window.showToast('Quantities must be non-negative whole numbers.', 'error');
    return;
  }

  if (isNaN(cost) || cost < 0 || isNaN(sellingPrice) || sellingPrice < 0) {
    window.showToast('Cost and Selling price must be non-negative numbers.', 'error');
    return;
  }

  const payload = {
    name,
    category,
    initialQty,
    currentQty,
    cost,
    sellingPrice,
    regDate
  };

  if (currentEditingId) {
    // Update
    const result = window.irmsStorage.updateProduct(currentEditingId, payload);
    if (result.success) {
      window.showToast(`Updated "${name}" successfully.`, 'success');
    }
  } else {
    // Add
    const result = window.irmsStorage.addProduct(payload);
    if (result.success) {
      window.showToast(`Added "${name}" to inventory.`, 'success');
    }
  }

  closeProductModal();
  populateCategoryFilter();
  renderProducts();
}

/**
 * Delete Confirmation Modal
 */
function setupDeleteModal() {
  const deleteModal = document.getElementById('delete_confirm_modal');
  const confirmBtn = document.getElementById('delete_confirm_btn');
  const cancelBtn = document.getElementById('delete_cancel_btn');
  const closeBtn = document.getElementById('delete_modal_close');

  if (!deleteModal) return;

  const closeDelete = () => {
    deleteModal.classList.remove('open');
    document.body.classList.remove('modal-open');
    currentDeletingId = null;
  };

  if (cancelBtn) cancelBtn.addEventListener('click', closeDelete);
  if (closeBtn) closeBtn.addEventListener('click', closeDelete);

  deleteModal.addEventListener('click', (e) => {
    if (e.target === deleteModal) closeDelete();
  });

  if (confirmBtn) {
    confirmBtn.addEventListener('click', () => {
      if (!currentDeletingId) return;
      const product = window.irmsStorage.getProductById(currentDeletingId);
      const name = product ? product.name : 'Product';
      window.irmsStorage.deleteProduct(currentDeletingId);
      closeDelete();
      renderProducts();
      window.showToast(`Deleted "${name}".`, 'info');
    });
  }
}

function openDeleteConfirmModal(id) {
  currentDeletingId = id;
  const product = window.irmsStorage.getProductById(id);
  const modal = document.getElementById('delete_confirm_modal');
  const nameEl = document.getElementById('delete_product_target_name');

  if (!modal) return;
  if (nameEl) nameEl.textContent = product ? product.name : 'this item';

  modal.classList.add('open');
  document.body.classList.add('modal-open');
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
