<script setup>
defineProps({
  title: {
    type: String,
    default: 'Manage your shop with ease.'
  },
  description: {
    type: String,
    default: 'Keep track of your products, stock levels, sales and business activities in one place.'
  }
});
</script>

<template>
  <aside class="sidebar">
    <div class="sidebar-content">
      <h2>{{ title }}</h2>
      <p>{{ description }}</p>
    </div>
  </aside>
</template>
