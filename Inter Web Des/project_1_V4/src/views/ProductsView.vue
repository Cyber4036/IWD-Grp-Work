<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import ProductModal from '../components/ProductModal.vue';
import ConfirmModal from '../components/ConfirmModal.vue';
import { storageService } from '../services/storage.js';

const router = useRouter();
const products = ref([]);
const categories = ref([]);
const searchTerm = ref('');
const selectedCategory = ref('');

// Modal states
const isProductModalOpen = ref(false);
const editingProduct = ref(null);

const isConfirmDeleteOpen = ref(false);
const deletingProduct = ref(null);

// Toast feedback
const toastMessage = ref('');
const toastType = ref('info');
let toastTimer = null;

const showToast = (msg, type = 'info') => {
  toastMessage.value = msg;
  toastType.value = type;
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastMessage.value = '';
  }, 3000);
};

const loadData = () => {
  products.value = storageService.getProducts();
  categories.value = storageService.getCategories();
};

onMounted(() => {
  const session = storageService.getSession();
  if (!session) {
    router.replace({ name: 'login', query: { redirect: '/products' } });
    return;
  }
  loadData();
});

// Filtered products list
const filteredProducts = computed(() => {
  const query = searchTerm.value.trim().toLowerCase();
  const cat = selectedCategory.value;

  return products.value.filter(p => {
    const matchesSearch = !query ||
      p.name.toLowerCase().includes(query) ||
      (p.category && p.category.toLowerCase().includes(query));

    const matchesCategory = !cat || p.category === cat;

    return matchesSearch && matchesCategory;
  });
});

// Summary calculations
const totalProductsCount = computed(() => products.value.length);

const totalStockUnits = computed(() => {
  return products.value.reduce((acc, p) => acc + (parseInt(p.currentQty, 10) || 0), 0);
});

const estimatedValuation = computed(() => {
  const val = products.value.reduce((acc, p) => {
    return acc + ((parseInt(p.currentQty, 10) || 0) * (parseFloat(p.sellingPrice) || 0));
  }, 0);
  return `$${val.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
});

// Add / Edit Modal handlers
const handleAddClick = () => {
  editingProduct.value = null;
  isProductModalOpen.value = true;
};

const handleEditClick = (prod) => {
  editingProduct.value = { ...prod };
  isProductModalOpen.value = true;
};

const handleSaveProduct = (payload) => {
  if (editingProduct.value?.id) {
    const result = storageService.updateProduct(editingProduct.value.id, payload);
    if (result.success) {
      showToast(`Updated "${payload.name}" successfully!`, 'success');
    }
  } else {
    const result = storageService.addProduct(payload);
    if (result.success) {
      showToast(`Added "${payload.name}" to inventory!`, 'success');
    }
  }
  loadData();
};

// Delete Handlers
const handleDeleteClick = (prod) => {
  deletingProduct.value = prod;
  isConfirmDeleteOpen.value = true;
};

const handleConfirmDelete = () => {
  if (!deletingProduct.value) return;
  const name = deletingProduct.value.name;
  storageService.deleteProduct(deletingProduct.value.id);
  loadData();
  showToast(`Deleted "${name}".`, 'info');
  deletingProduct.value = null;
};
</script>

<template>
  <div class="page">
    <main class="main-content wide">
      <div class="products-container">

        <!-- Top Header & Controls -->
        <div class="products-header">
          <div>
            <h2>Products Management</h2>
            <p class="subtitle">Overview and control of your inventory</p>
          </div>

          <div class="products-actions">
            <!-- Search -->
            <input
              v-model="searchTerm"
              type="text"
              class="search-input"
              placeholder="Search by name or category..."
            />

            <!-- Category filter -->
            <select v-model="selectedCategory" class="category-select">
              <option value="">All Categories</option>
              <option v-for="cat in categories" :key="cat" :value="cat">
                {{ cat }}
              </option>
            </select>

            <!-- Add Product button -->
            <button class="btn-add-product" type="button" @click="handleAddClick">
              + Add Product
            </button>
          </div>
        </div>

        <!-- Inventory Stats -->
        <div class="inventory-stats">
          <div class="stat-card">
            <div class="stat-label">Total Products</div>
            <div class="stat-value">{{ totalProductsCount }}</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">Total Stock Units</div>
            <div class="stat-value">{{ totalStockUnits }}</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">Estimated Valuation</div>
            <div class="stat-value">{{ estimatedValuation }}</div>
          </div>
        </div>

        <!-- Table -->
        <div class="table-responsive">
          <table class="products-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Category</th>
                <th>Initial Qty</th>
                <th>Current Qty</th>
                <th>Cost</th>
                <th>Selling Price</th>
                <th>Reg Date</th>
                <th class="text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              <tr v-if="filteredProducts.length === 0">
                <td colspan="9" class="table-empty-state">
                  <h3>No products found</h3>
                  <p>No inventory items match your current filter criteria.</p>
                </td>
              </tr>
              <tr v-for="(prod, index) in filteredProducts" :key="prod.id">
                <td>{{ index + 1 }}</td>
                <td class="product-name">{{ prod.name }}</td>
                <td>
                  <span class="category-tag">{{ prod.category || 'General' }}</span>
                </td>
                <td>{{ prod.initialQty }}</td>
                <td :class="prod.currentQty < 10 ? 'qty-low' : 'qty-highlight'">
                  {{ prod.currentQty }}
                  <span v-if="prod.currentQty < 10">(Low)</span>
                </td>
                <td>${{ Number(prod.cost).toFixed(2) }}</td>
                <td>${{ Number(prod.sellingPrice).toFixed(2) }}</td>
                <td class="date-text">{{ prod.regDate || '-' }}</td>
                <td class="text-right">
                  <div class="table-actions">
                    <button
                      class="btn-table-action btn-edit"
                      type="button"
                      @click="handleEditClick(prod)"
                    >
                      Edit
                    </button>
                    <button
                      class="btn-table-action btn-delete"
                      type="button"
                      @click="handleDeleteClick(prod)"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

      </div>
    </main>

    <!-- Product Add / Edit Modal -->
    <ProductModal
      v-model="isProductModalOpen"
      :product-to-edit="editingProduct"
      :categories="categories"
      @save="handleSaveProduct"
    />

    <!-- Delete Confirmation Modal -->
    <ConfirmModal
      v-model="isConfirmDeleteOpen"
      title="Confirm Deletion"
      :message="`Are you sure you want to delete '${deletingProduct?.name}'?`"
      sub-message="This action cannot be undone."
      confirm-text="Delete Item"
      @confirm="handleConfirmDelete"
    />

    <!-- Toast message overlay -->
    <div v-if="toastMessage" class="toast-container">
      <div
        class="toast"
        :class="toastType === 'success' ? 'toast-success' : toastType === 'error' ? 'toast-error' : ''"
      >
        <span>{{ toastMessage }}</span>
      </div>
    </div>
  </div>
</template>
