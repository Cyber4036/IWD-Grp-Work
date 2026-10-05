<script setup>
import { ref, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import AppSidebar from '../components/AppSidebar.vue';
import { storageService } from '../services/storage.js';

const emit = defineEmits(['auth-change']);
const router = useRouter();
const route = useRoute();

const contact = ref('');
const password = ref('');
const alertMessage = ref('');
const alertType = ref('error');

onMounted(() => {
  if (route.query.redirect) {
    alertMessage.value = 'Please sign in to access the products page.';
    alertType.value = 'error';
  }
});

const handleLogin = () => {
  alertMessage.value = '';

  if (!contact.value.trim() || !password.value) {
    alertMessage.value = 'Please enter both your email/phone and password.';
    alertType.value = 'error';
    return;
  }

  const result = storageService.authenticateUser(contact.value.trim(), password.value);
  if (!result.success) {
    alertMessage.value = result.message;
    alertType.value = 'error';
    password.value = '';
    return;
  }

  alertMessage.value = `Welcome back, ${result.user.fullName}! Redirecting...`;
  alertType.value = 'success';
  emit('auth-change');

  const destination = route.query.redirect || '/products';
  setTimeout(() => {
    router.push(destination);
  }, 500);
};
</script>

<template>
  <div class="page">
    <AppSidebar
      title="Manage your shop with ease."
      description="Keep track of your products, stock levels, sales and business activities in one place."
    />

    <main class="main-content">
      <div class="login-container">
        <h2>Welcome back</h2>
        <p class="subtitle">Sign in to continue to your account</p>

        <div
          v-if="alertMessage"
          class="form-alert"
          :class="alertType === 'success' ? 'form-alert-success' : 'form-alert-error'"
        >
          {{ alertMessage }}
        </div>

        <form @submit.prevent="handleLogin">
          <div class="form-group">
            <label for="v4_user_contact">Email or phone number</label>
            <input
              id="v4_user_contact"
              v-model="contact"
              type="text"
              placeholder="Enter your email or phone number"
              required
              autocomplete="username"
            />
          </div>

          <div class="form-group">
            <label for="v4_user_pwd">Password</label>
            <input
              id="v4_user_pwd"
              v-model="password"
              type="password"
              placeholder="Enter your password"
              required
              autocomplete="current-password"
            />
          </div>

          <button class="sign-in-btn" type="submit">
            Sign in
          </button>

          <div class="divider">
            <span>or</span>
          </div>

          <button
            class="register-btn"
            type="button"
            @click="router.push('/register')"
          >
            Create an account
          </button>
        </form>

        <div class="demo-hint">
          <strong>Demo credentials:</strong><br />
          User: <code>admin@irms.com</code><br />
          Pass: <code>password123</code>
        </div>
      </div>
    </main>
  </div>
</template>
