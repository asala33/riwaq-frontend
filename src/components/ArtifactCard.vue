<template>
  <article
    class="group bg-[#FAF7F2] rounded-xl overflow-hidden border border-[#E3DACF] shadow-sm hover:shadow-md transition cursor-pointer"
    @click="$emit('select', artifact)"
  >
    <div class="relative w-full h-48 overflow-hidden bg-[#EAE3DA]">
      <img
        :src="artifact.image || artifact.fallbackImage"
        :alt="artifact.title"
        :data-fallback="artifact.fallbackImage || ''"
        loading="lazy"
        @error="handleImageError"
        class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
      />
    </div>

    <div class="p-4 text-right space-y-2">
      <div class="flex items-center justify-between text-xs text-[#6B5E53]">
        <span>{{ artifact.hallName || artifact.categoryLabel }}</span>
        <span v-if="artifact.year">{{ artifact.year }}</span>
      </div>

      <h3 class="text-base font-bold text-[#2C2C2C]">
        {{ artifact.title }}
      </h3>

      <p class="text-xs text-[#6B5E53]">
        {{ artifact.location }}<span v-if="artifact.period"> — {{ artifact.period }}</span>
      </p>

      <p class="text-sm text-[#4A443F] line-clamp-2">
        {{ artifact.summary }}
      </p>

      <p v-if="artifact.material" class="text-xs text-[#8C4A32]">
        {{ artifact.material }}
      </p>
    </div>
  </article>
</template>

<script setup>
defineProps({
  artifact: {
    type: Object,
    required: true,
  },
});

defineEmits(['select']);

const handleImageError = (event) => {
  const img = event.target;
  if (img.dataset.fallbackApplied) {
    img.style.display = 'none';
    return;
  }
  img.dataset.fallbackApplied = '1';
  const fallback = img.getAttribute('data-fallback');
  if (fallback && img.src !== fallback) {
    img.src = fallback;
  } else {
    img.style.display = 'none';
  }
};
</script>
