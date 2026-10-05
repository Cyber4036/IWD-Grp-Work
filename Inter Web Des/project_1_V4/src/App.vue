<script setup>
import { ref, onMounted, watch } from 'vue';
import { useRoute } from 'vue-router';
import AppHeader from './components/AppHeader.vue';
import AppFooter from './components/AppFooter.vue';
import { storageService } from './services/storage.js';

const route = useRoute();
const currentUser = ref(null);

const syncSession = () => {
  currentUser.value = storageService.getSession();
};

const handleLogout = () => {
  currentUser.value = null;
};

watch(() => route.path, () => {
  syncSession();
});

onMounted(() => {
  syncSession();
});
</script>

<template>
  <div class="app-layout">
    <AppHeader :current-user="currentUser" @logout="handleLogout" />

    <router-view @auth-change="syncSession" />

    <AppFooter />
  </div>
</template>

<style>
.app-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
</style>
