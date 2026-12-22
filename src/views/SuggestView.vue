<template>
  <div class="min-h-screen bg-[#F4EFEA] text-[#1F2421]" dir="rtl">
    <div class="max-w-4xl mx-auto px-4 pt-6 flex items-center justify-between">
      <h1 class="text-lg font-bold">ساهم في أرشيف رواق</h1>
      <router-link to="/" class="px-4 py-2 rounded-lg text-xs font-semibold bg-[#4A5D4E] text-[#F4EFEA] hover:bg-[#3B4B3E]">العودة للمتحف</router-link>
    </div>
    <SuggestionForm />
  </div>
</template>
<script setup>
import SuggestionForm from '../components/SuggestionForm.vue';
</script>
