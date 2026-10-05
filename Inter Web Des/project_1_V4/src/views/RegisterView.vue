<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import AppSidebar from '../components/AppSidebar.vue';
import { storageService } from '../services/storage.js';

const emit = defineEmits(['auth-change']);
const router = useRouter();

const fullName = ref('');
const contact = ref('');
const password = ref('');
const confirmPassword = ref('');
const alertMessage = ref('');
const alertType = ref('error');

const handleRegister = () => {
  alertMessage.value = '';

  if (!fullName.value.trim() || !contact.value.trim() || !password.value || !confirmPassword.value) {
    alertMessage.value = 'Please fill in all required fields.';
    alertType.value = 'error';
    return;
  }

  if (password.value.length < 6) {
    alertMessage.value = 'Password must be at least 6 characters long.';
    alertType.value = 'error';
    return;
  }

  if (password.value !== confirmPassword.value) {
    alertMessage.value = 'Passwords do not match. Please re-enter.';
    alertType.value = 'error';
    return;
  }

  const result = storageService.registerUser({
    fullName: fullName.value.trim(),
    contact: contact.value.trim(),
    password: password.value
  });

  if (!result.success) {
    alertMessage.value = result.message;
    alertType.value = 'error';
    return;
  }

  alertMessage.value = 'Account created successfully! Redirecting...';
  alertType.value = 'success';
  emit('auth-change');

  setTimeout(() => {
    router.push('/products');
  }, 500);
};
</script>

<template>
  <div class="page">
    <AppSidebar
      title="Start managing your shop today."
      description="Create your account and keep track of your products, stock levels, sales and business activities in one place."
    />

    <main class="main-content">
      <div class="login-container">
        <h2>Create an account</h2>
        <p class="subtitle">Register to start managing your shop.</p>

        <div
          v-if="alertMessage"
          class="form-alert"
          :class="alertType === 'success' ? 'form-alert-success' : 'form-alert-error'"
        >
          {{ alertMessage }}
        </div>

        <form @submit.prevent="handleRegister">
          <div class="form-group">
            <label for="v4_reg_name">Full name</label>
            <input
              id="v4_reg_name"
              v-model="fullName"
              type="text"
              placeholder="Enter your full name"
              required
              autocomplete="name"
            />
          </div>

          <div class="form-group">
            <label for="v4_reg_contact">Email or phone number</label>
            <input
              id="v4_reg_contact"
              v-model="contact"
              type="text"
              placeholder="Enter your email or phone number"
              required
              autocomplete="email"
            />
          </div>

          <div class="form-group">
            <label for="v4_reg_pwd">Password</label>
            <input
              id="v4_reg_pwd"
              v-model="password"
              type="password"
              placeholder="Create a password (min. 6 characters)"
              required
              minlength="6"
              autocomplete="new-password"
            />
          </div>

          <div class="form-group">
            <label for="v4_reg_confirm">Confirm password</label>
            <input
              id="v4_reg_confirm"
              v-model="confirmPassword"
              type="password"
              placeholder="Confirm your password"
              required
              autocomplete="new-password"
            />
          </div>

          <button class="sign-in-btn" type="submit">
            Create account
          </button>

          <div class="divider">
            <span>or</span>
          </div>

          <button
            class="register-btn"
            type="button"
            @click="router.push('/')"
          >
            Sign in
          </button>
        </form>
      </div>
    </main>
  </div>
</template>
