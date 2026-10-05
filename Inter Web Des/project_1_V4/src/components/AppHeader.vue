<script setup>
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { storageService } from '../services/storage.js';

const props = defineProps({
  currentUser: {
    type: Object,
    default: null
  }
});

const emit = defineEmits(['logout']);
const router = useRouter();

const userInitials = computed(() => {
  if (!props.currentUser?.fullName) return 'U';
  return props.currentUser.fullName
    .split(' ')
    .map(p => p[0])
    .join('')
    .substring(0, 2)
    .toUpperCase();
});

const handleLogout = () => {
  storageService.clearSession();
  emit('logout');
  router.push('/');
};
</script>

<template>
  <header class="header">
    <router-link to="/" class="logo">
      <h1>IRMS</h1>
      <span>Iduka Ryajye MS</span>
    </router-link>

    <nav class="navbar">
      <router-link :to="currentUser ? '/products' : '/'">Home</router-link>
      <router-link to="/products" v-if="currentUser">Products</router-link>
      <router-link to="/register" v-if="!currentUser">Register</router-link>
    </nav>

    <div v-if="currentUser" class="user-menu">
      <div class="user-badge" :title="currentUser.contact">
        <span class="user-avatar-icon">{{ userInitials }}</span>
        <span>{{ currentUser.fullName }}</span>
      </div>
      <button class="logout-btn" type="button" @click="handleLogout">
        Sign Out
      </button>
    </div>
  </header>
</template>
