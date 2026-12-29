<template>
  <section id="halls" class="py-14 sm:py-20 bg-sand">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
      <!-- العنوان وأزرار تصفية القاعات -->
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div class="space-y-1.5">
          <span class="text-xs sm:text-sm font-bold text-terracotta">جولة في الأقسام</span>
          <h2 class="text-2xl sm:text-4xl font-extrabold text-ink">قاعات العرض التراثية</h2>
          <p class="text-sm sm:text-base text-ink/75">
            اختاري قاعة لعرض مقتنياتها، أو اضغطي على أي بطاقة لقراءة حكايتها وتفاصيلها.
          </p>
        </div>

        <div class="flex items-center gap-3 py-3 w-full" aria-hidden="true">
  <span class="h-[1.5px] flex-1 bg-gradient-to-l from-olive/60 to-olive/15"></span>
  <span class="inline-flex items-center gap-1.5 text-olive">
    <span class="w-1.5 h-1.5 rotate-45 bg-terracotta/80"></span>
    <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
      <path d="M4 20V11a8 8 0 0 1 16 0v9" />
      <path d="M12 4v4" />
      <path d="M9 20v-5a3 3 0 0 1 6 0v5" />
    </svg>
    <span class="w-1.5 h-1.5 rotate-45 bg-terracotta/80"></span>
  </span>
  <span class="h-[1.5px] flex-1 bg-gradient-to-r from-olive/60 to-olive/15"></span>
</div>
      </div>

      <!-- حالة التحميل -->
      <div v-if="store.isLoading" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="n in 3"
          :key="n"
          class="h-72 rounded-2xl bg-white/70 border border-olive/10 animate-pulse"
        />
      </div>

      <!-- شبكة البطاقات -->
      <div
        v-else-if="store.filteredArtifacts.length > 0"
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <ArtifactCard
          v-for="item in store.filteredArtifacts"
          :key="item.id"
          :artifact="item"
        />
      </div>

      <!-- حالة عدم وجود نتائج -->
      <div
        v-else
        class="bg-white rounded-2xl border border-olive/15 p-10 text-center space-y-3"
      >
        <p class="text-lg font-bold text-ink">لا توجد قطع مطابقة لبحثكِ أو القاعة المحددة</p>
        <p class="text-sm text-ink/70">جرّبي مسح كلمة البحث أو العودة إلى عرض جميع القاعات.</p>
        <button
          type="button"
          @click="store.setActiveHall('all'); store.setSearchQuery('')"
          class="mt-2 px-5 py-2 rounded-xl bg-terracotta text-white text-sm font-bold hover:bg-terracotta/90 transition-colors"
        >
          عرض جميع القطع
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useMuseumStore } from '../stores/museumStore';
import ArtifactCard from './ArtifactCard.vue';

const store = useMuseumStore();
</script>
