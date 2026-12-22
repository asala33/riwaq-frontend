<template>
  <section id="hero" class="relative overflow-hidden bg-gradient-to-b from-olive/10 via-sand to-sand py-14 sm:py-20 border-b border-olive/10">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      <!-- النص الترحيبي -->
      <div class="lg:col-span-7 space-y-5">
        <span class="inline-block px-3.5 py-1 rounded-full bg-olive/15 text-olive text-xs sm:text-sm font-bold">
          ذاكرة غزة المعمارية والحضارية
        </span>

        <h2 class="text-3xl sm:text-5xl font-extrabold text-ink leading-snug">
          اكتشف عراقة <span class="text-terracotta">تراث وعمارة غزة</span> في أرشيف رقمي تفاعلي
        </h2>

        <p class="text-base sm:text-lg text-ink/80 leading-relaxed max-w-2xl">
          يوثّق متحف رواق معالم غزة التاريخية، البيوت الحجرية الساحلية، الحِرف التقليدية كالفخار والتطريز، والمخطوطات النادرة لحفظ ذاكرة المدينة للأجيال.
        </p>

        <div class="flex flex-wrap items-center gap-3 pt-2">
          <a
            href="#halls"
            class="px-6 py-3 rounded-xl bg-olive text-white font-bold text-sm sm:text-base hover:bg-olive/90 transition-colors shadow-sm"
          >
            استكشف قاعات غزة
          </a>
          <a
            href="#timeline"
            class="px-6 py-3 rounded-xl bg-white text-ink border border-olive/25 font-bold text-sm sm:text-base hover:border-terracotta hover:text-terracotta transition-colors"
          >
            الخط الزمني للمدينة
            </a>
            <router-link to="/suggest" class="inline-flex items-center justify-center px-6 py-3 rounded-xl border border-[#4A5D4E] text-[#4A5D4E] text-sm font-semibold hover:bg-[#4A5D4E] hover:text-[#F4EFEA] transition-colors">اقترح معلماً أو أرسل ملاحظة</router-link>
        </div>
      </div>

      <!-- بطاقة بصرية تراثية -->
      <div class="lg:col-span-5">
        <div class="relative rounded-2xl overflow-hidden shadow-lg border-4 border-white bg-white">
          <img
            src="/images/hero-gaza.jpg"
            alt="العمارة الحجرية التراثية في غزة"
            class="w-full h-64 sm:h-80 object-cover"
          />
          <div class="p-4 bg-white flex items-center justify-between">
            <div>
              <p class="text-xs text-terracotta font-bold">معالم موثّقة</p>
              <p class="text-sm font-bold text-ink">العمارة الحجرية والبيوت الساحلية في غزة</p>
            </div>
            <span class="px-2.5 py-1 rounded-md bg-sand text-olive text-xs font-bold">
              {{ store.artifacts.length }} معلم ومقتنى
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useMuseumStore } from '../stores/museumStore';

const store = useMuseumStore();
</script>
