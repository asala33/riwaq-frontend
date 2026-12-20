<template>
  <AdminPanel @close="goHome" />
</template>

<script setup>
import { useRouter } from 'vue-router';
import AdminPanel from '../components/AdminPanel.vue';

const router = useRouter();

const goHome = () => {
  router.push('/');
};
</script>
