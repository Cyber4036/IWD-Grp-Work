<script setup>
import { watch, onUnmounted } from 'vue';

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false
  },
  title: {
    type: String,
    default: 'Confirm Deletion'
  },
  message: {
    type: String,
    default: 'Are you sure you want to proceed?'
  },
  subMessage: {
    type: String,
    default: 'This action cannot be undone.'
  },
  confirmText: {
    type: String,
    default: 'Delete'
  }
});

const emit = defineEmits(['update:modelValue', 'confirm']);

watch(
  () => props.modelValue,
  (open) => {
    if (open) {
      document.body.classList.add('modal-open');
    } else {
      document.body.classList.remove('modal-open');
    }
  }
);

onUnmounted(() => {
  document.body.classList.remove('modal-open');
});

const close = () => {
  emit('update:modelValue', false);
};

const handleConfirm = () => {
  emit('confirm');
  close();
};
</script>

<template>
  <div
    v-if="modelValue"
    class="modal-backdrop"
    role="dialog"
    aria-modal="true"
    @click.self="close"
    @keydown.esc="close"
  >
    <div class="modal-dialog confirm-dialog">
      <div class="modal-header">
        <h3 class="modal-title">{{ title }}</h3>
        <button class="modal-close-btn" type="button" @click="close">&times;</button>
      </div>

      <div class="modal-body">
        <p>{{ message }}</p>
        <p v-if="subMessage" style="font-size: 13px; color: #8f949a; margin-top: 8px;">
          {{ subMessage }}
        </p>
      </div>

      <div class="modal-footer">
        <button class="register-btn" type="button" @click="close">
          Cancel
        </button>
        <button class="btn-danger" type="button" @click="handleConfirm">
          {{ confirmText }}
        </button>
      </div>
    </div>
  </div>
</template>
