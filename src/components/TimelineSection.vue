<template>
  <section id="timeline" class="py-14 sm:py-20 bg-white border-y border-olive/10">
    <div class="max-w-6xl mx-auto px-4 sm:px-6">
      <!-- العنوان -->
      <div class="max-w-2xl mb-10">
        <span class="inline-block px-3 py-1 rounded-full bg-terracotta/10 text-terracotta text-xs font-bold mb-2">
          التسلسل التاريخي
        </span>
        <h2 class="text-2xl sm:text-4xl font-extrabold text-ink">
          الخط الزمني لتراث وعمارة غزة
        </h2>
        <p class="text-sm sm:text-base text-ink/75 mt-2">
          محطات تاريخية مرقّمة بملامح بصرية وزخارف تعبّر عن كل حقبة في غزة.
        </p>
      </div>

      <!-- بطاقات العصور -->
      <div class="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <div
          v-for="(item, index) in store.timeline"
          :key="item.id || index"
          class="group relative overflow-hidden rounded-2xl border border-olive/20 p-5 flex flex-col justify-between transition-all hover:-translate-y-1 hover:shadow-md"
          :class="cardThemeClass(index)"
        >
          <!-- زخرفة خلفية خفيفة لكل عصر -->
          <div
            aria-hidden="true"
            class="pointer-events-none absolute -bottom-6 -left-6 w-36 h-36 rounded-full opacity-15 transition-transform duration-300 group-hover:scale-110"
            :class="orbClass(index)"
          ></div>

          <div
            aria-hidden="true"
            class="pointer-events-none absolute top-3 left-3 w-20 h-20 opacity-10"
          >
            <svg viewBox="0 0 100 100" class="w-full h-full fill-none stroke-current" stroke-width="2">
              <circle cx="50" cy="50" r="38" stroke-dasharray="5 5" />
              <path d="M20 75 Q50 20 80 75" />
            </svg>
          </div>

          <!-- محتوى البطاقة -->
          <div class="relative z-10">
            <div class="flex items-center justify-between gap-2 mb-4">
              <span
                class="w-9 h-9 rounded-full text-white font-extrabold text-sm flex items-center justify-center shrink-0 shadow-xs"
                :class="badgeClass(index)"
              >
                {{ item.step || (index + 1) }}
              </span>
              <span class="px-2.5 py-1 rounded-md bg-white/85 text-ink text-[11px] font-bold border border-olive/15">
                {{ item.years }}
              </span>
            </div>

            <p class="text-xs font-extrabold mb-1" :class="eraTextClass(index)">
              {{ item.era }}
            </p>
            <h3 class="text-base font-extrabold text-ink leading-snug mb-2">
              {{ item.title }}
            </h3>
            <p class="text-xs sm:text-sm text-ink/80 leading-relaxed">
              {{ item.description }}
            </p>
          </div>

          <!-- رسمة مميزة في أسفل بطاقة العصر -->
          <div class="relative z-10 mt-5 pt-3 border-t border-olive/15 flex items-center justify-between">
            <button type="button" class="text-[11px] font-bold text-ink/80 underline hover:text-olive cursor-pointer" @click.stop="selectedEra = item">ملامح الحقبة</button>

            <div class="w-16 h-9 text-olive/80" :class="iconColorClass(index)">
              <!-- 1: ميناء وتلال قديمة -->
              <svg v-if="index === 0" viewBox="0 0 120 60" class="w-full h-full fill-none stroke-current" stroke-width="2.5" stroke-linecap="round">
                <path d="M10 46 Q35 18 60 46 T110 46" />
                <path d="M22 53 Q60 42 98 53" stroke-dasharray="4 4" />
              </svg>

              <!-- 2: قوس وعمارة مملوكية -->
              <svg v-else-if="index === 1" viewBox="0 0 120 60" class="w-full h-full fill-none stroke-current" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M25 52 V28 Q60 6 95 28 V52" />
                <path d="M42 52 V34 Q60 20 78 34 V52" />
                <line x1="15" y1="52" x2="105" y2="52" />
              </svg>

              <!-- 3: قبة وزخرفة عثمانية -->
              <svg v-else-if="index === 2" viewBox="0 0 120 60" class="w-full h-full fill-none stroke-current" stroke-width="2.5" stroke-linecap="round">
                <path d="M28 50 C28 22, 92 22, 92 50" />
                <line x1="60" y1="12" x2="60" y2="24" />
                <circle cx="60" cy="10" r="2.5" class="fill-current" />
                <line x1="20" y1="50" x2="100" y2="50" />
              </svg>

              <!-- 4: نسيج وتوثيق مستمر -->
              <svg v-else viewBox="0 0 120 60" class="w-full h-full fill-none stroke-current" stroke-width="2.5" stroke-linecap="round">
                <path d="M20 22 L40 42 L60 22 L80 42 L100 22" />
                <circle cx="60" cy="48" r="3" class="fill-current" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <!-- شريط رسم زخرفي متصل أسفل الخط الزمني -->
      <div class="mt-8 pt-4 border-t border-dashed border-olive/25 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ink/70">
        <div class="flex items-center gap-2 font-bold text-olive">
          <span class="w-2.5 h-2.5 rounded-full bg-terracotta"></span>
          <span>تسلسل حضاري ومعماري يمتد عبر العصور في غزة</span>
        </div>

        <svg viewBox="0 0 240 20" class="w-48 h-5 text-terracotta/70 fill-none stroke-current" stroke-width="2">
          <path d="M0 10 Q15 2 30 10 T60 10 T90 10 T120 10 T150 10 T180 10 T210 10 T240 10" />
        </svg>
      </div>
    </div>
  </section>
  <EraReportModal :era="selectedEra" @close="selectedEra = null" />
</template>

<script setup>
import { ref } from "vue";
import EraReportModal from "./EraReportModal.vue";
const selectedEra = ref(null);
import { useMuseumStore } from '../stores/museumStore';

const store = useMuseumStore();

const cardThemeClass = (index) => {
  const themes = [
    'bg-gradient-to-br from-sand via-sand to-olive/10',
    'bg-gradient-to-br from-sand via-white to-terracotta/10',
    'bg-gradient-to-br from-olive/10 via-sand to-white',
    'bg-gradient-to-br from-terracotta/10 via-sand to-olive/10',
  ];
  return themes[index % themes.length];
};

const orbClass = (index) => {
  const orbs = ['bg-olive', 'bg-terracotta', 'bg-ink', 'bg-terracotta'];
  return orbs[index % orbs.length];
};

const badgeClass = (index) => {
  const badges = ['bg-olive', 'bg-terracotta', 'bg-ink', 'bg-olive'];
  return badges[index % badges.length];
};

const eraTextClass = (index) => {
  const texts = ['text-olive', 'text-terracotta', 'text-ink', 'text-terracotta'];
  return texts[index % texts.length];
};

const iconColorClass = (index) => {
  const colors = ['text-olive', 'text-terracotta', 'text-ink/80', 'text-terracotta'];
  return colors[index % colors.length];
};
</script>
