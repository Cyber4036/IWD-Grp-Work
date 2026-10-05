<script setup>
import { ref, watch, computed, onUnmounted } from 'vue';

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false
  },
  productToEdit: {
    type: Object,
    default: null
  },
  categories: {
    type: Array,
    default: () => []
  }
});

const emit = defineEmits(['update:modelValue', 'save']);

const isEditMode = computed(() => !!props.productToEdit);

const form = ref({
  name: '',
  category: '',
  customCategory: '',
  initialQty: 0,
  currentQty: 0,
  cost: 0,
  sellingPrice: 0,
  regDate: ''
});

const showCustomCategory = ref(false);

watch(
  () => props.modelValue,
  (open) => {
    if (open) {
      document.body.classList.add('modal-open');
      if (props.productToEdit) {
        const p = props.productToEdit;
        const exists = props.categories.includes(p.category);
        form.value = {
          name: p.name,
          category: exists ? p.category : '__new__',
          customCategory: exists ? '' : p.category,
          initialQty: p.initialQty,
          currentQty: p.currentQty,
          cost: p.cost,
          sellingPrice: p.sellingPrice,
          regDate: p.regDate || new Date().toISOString().split('T')[0]
        };
        showCustomCategory.value = !exists;
      } else {
        form.value = {
          name: '',
          category: props.categories[0] || '',
          customCategory: '',
          initialQty: 0,
          currentQty: 0,
          cost: 0,
          sellingPrice: 0,
          regDate: new Date().toISOString().split('T')[0]
        };
        showCustomCategory.value = false;
      }
    } else {
      document.body.classList.remove('modal-open');
    }
  }
);

onUnmounted(() => {
  document.body.classList.remove('modal-open');
});

const onCategoryChange = () => {
  showCustomCategory.value = form.value.category === '__new__';
};

const close = () => {
  emit('update:modelValue', false);
};

const onBackdropClick = (e) => {
  if (e.target.classList.contains('modal-backdrop')) {
    close();
  }
};

const handleSave = () => {
  const finalCategory = form.value.category === '__new__'
    ? form.value.customCategory.trim()
    : form.value.category;

  if (!form.value.name.trim()) {
    alert('Please enter a product name.');
    return;
  }

  if (!finalCategory) {
    alert('Please choose or enter a category.');
    return;
  }

  emit('save', {
    name: form.value.name.trim(),
    category: finalCategory,
    initialQty: parseInt(form.value.initialQty, 10) || 0,
    currentQty: parseInt(form.value.currentQty, 10) || 0,
    cost: parseFloat(form.value.cost) || 0,
    sellingPrice: parseFloat(form.value.sellingPrice) || 0,
    regDate: form.value.regDate
  });

  close();
};
</script>

<template>
  <div
    v-if="modelValue"
    class="modal-backdrop"
    role="dialog"
    aria-modal="true"
    @click="onBackdropClick"
    @keydown.esc="close"
  >
    <div class="modal-dialog">
      <div class="modal-header">
        <h3 class="modal-title">
          {{ isEditMode ? 'Edit Product' : 'Add New Product' }}
        </h3>
        <button class="modal-close-btn" type="button" @click="close">&times;</button>
      </div>

      <form @submit.prevent="handleSave">
        <div class="modal-body">
          <div class="modal-grid">
            <!-- Product Name -->
            <div class="form-group full-width">
              <label for="v4_prod_name">Product Name *</label>
              <input
                id="v4_prod_name"
                v-model="form.name"
                type="text"
                placeholder="e.g. Inyange Fresh Milk 500ml"
                required
              />
            </div>

            <!-- Category -->
            <div class="form-group">
              <label for="v4_prod_cat">Category *</label>
              <select
                id="v4_prod_cat"
                v-model="form.category"
                required
                @change="onCategoryChange"
              >
                <option value="" disabled>-- Select Category --</option>
                <option v-for="cat in categories" :key="cat" :value="cat">
                  {{ cat }}
                </option>
                <option value="__new__">+ Add New Category...</option>
              </select>
            </div>

            <!-- Custom Category -->
            <div v-if="showCustomCategory" class="form-group">
              <label for="v4_prod_custom_cat">New Category Name *</label>
              <input
                id="v4_prod_custom_cat"
                v-model="form.customCategory"
                type="text"
                placeholder="Enter new category"
                required
              />
            </div>

            <!-- Reg Date -->
            <div class="form-group">
              <label for="v4_prod_reg_date">Registration Date</label>
              <input
                id="v4_prod_reg_date"
                v-model="form.regDate"
                type="date"
                required
              />
            </div>

            <!-- Initial Quantity -->
            <div class="form-group">
              <label for="v4_prod_init_qty">Initial Quantity *</label>
              <input
                id="v4_prod_init_qty"
                v-model.number="form.initialQty"
                type="number"
                min="0"
                step="1"
                required
              />
            </div>

            <!-- Current Quantity -->
            <div class="form-group">
              <label for="v4_prod_curr_qty">Current Quantity *</label>
              <input
                id="v4_prod_curr_qty"
                v-model.number="form.currentQty"
                type="number"
                min="0"
                step="1"
                required
              />
            </div>

            <!-- Cost Price -->
            <div class="form-group">
              <label for="v4_prod_cost">Unit Cost ($) *</label>
              <input
                id="v4_prod_cost"
                v-model.number="form.cost"
                type="number"
                min="0"
                step="0.01"
                required
              />
            </div>

            <!-- Selling Price -->
            <div class="form-group">
              <label for="v4_prod_price">Selling Price ($) *</label>
              <input
                id="v4_prod_price"
                v-model.number="form.sellingPrice"
                type="number"
                min="0"
                step="0.01"
                required
              />
            </div>
          </div>
        </div>

        <div class="modal-footer">
          <button class="register-btn" type="button" @click="close">
            Cancel
          </button>
          <button class="sign-in-btn" type="submit">
            {{ isEditMode ? 'Update Product' : 'Save Product' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>
