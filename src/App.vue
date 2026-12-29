<template>
  <div dir="rtl" class="min-h-screen flex flex-col bg-sand text-ink font-arabic">
    <router-view />
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { useMuseumStore } from './stores/museumStore';

const store = useMuseumStore();

onMounted(() => {
  window.scrollTo(0, 0);
  store.loadMuseumData();
});
</script>
