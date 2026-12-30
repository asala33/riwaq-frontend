<template>
  <div
    v-if="open"
    class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
    dir="rtl"
    @click.self="$emit('close')"
  >
    <div class="w-full max-w-lg rounded-2xl bg-[#FAF7F2] p-6 text-[#2C2C2C] shadow-xl border border-[#E3DACF]">
      <div class="flex items-center justify-between border-b border-[#E3DACF] pb-3">
        <h2 class="text-lg font-bold text-[#4A5D4E]">عن متحف رَواق</h2>
        <button
          type="button"
          class="rounded-lg px-2.5 py-1 text-sm font-semibold hover:bg-[#EAE3DA] cursor-pointer"
          @click="$emit('close')"
        >
          ✕
        </button>
      </div>
      <div class="mt-4 space-y-3 text-sm leading-relaxed">
        <p>
          <strong>رَواق</strong> متحف رقمي يُعنى بتوثيق التراث المعماري والثقافي في غزة، وحفظ ذاكرة القاعات والمقتنيات والحقب التاريخية في تجربة تفاعلية سهلة الوصول.
        </p>
        <p class="text-[#5C5C5C]">
          يجمع المشروع بين السرد التاريخي، الفهرسة البصرية للمقتنيات، والخط الزمني لتسهيل البحث والدراسة والاطلاع للأجيال القادمة.
        </p>
      </div>
      <div class="mt-5 flex justify-end">
        <button
          type="button"
          class="rounded-lg bg-[#4A5D4E] px-4 py-2 text-xs font-semibold text-[#F4EFEA] hover:bg-[#3B4B3E] cursor-pointer"
          @click="$emit('close')"
        >
          إغلاق
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  open: { type: Boolean, default: false },
});
defineEmits(['close']);
</script>
