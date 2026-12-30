<template>
  <section id="halls" class="py-12 px-4 max-w-6xl mx-auto" dir="rtl">
    <div id="artifacts"></div>
    <div class="space-y-2 mb-6">
      <p class="text-xs font-bold text-terracotta">جولة في الأقسام</p>
      <h2 class="text-2xl sm:text-3xl font-extrabold text-ink">قاعات العرض التراثية</h2>
      <p class="text-sm text-ink/75">
        اختر قاعة لعرض مقتنياتها، أو اضغطي على أي بطاقة لقراءة حكايتها وتفاصيلها.
      </p>
    </div>

    <!-- فاصل القوس الزخرفي -->
    <div class="flex items-center gap-3 my-6" aria-hidden="true">
      <span class="h-px flex-1 bg-olive/25"></span>
      <span class="text-xs text-terracotta">◆</span>
      <span class="px-3 py-1 rounded-full border border-olive/30 text-olive text-xs font-bold">
        ⋂
      </span>
      <span class="text-xs text-terracotta">◆</span>
      <span class="h-px flex-1 bg-olive/25"></span>
    </div>

    <!-- نظام التنقل بالنقاط مع اسم القاعة فوق كل نقطة -->
    <div
      v-if="halls.length"
      class="flex flex-wrap items-end justify-center gap-6 mb-8"
      role="tablist"
      aria-label="التنقل بين القاعات"
    >
      <button
        v-for="(hall, idx) in halls"
        :key="hallKey(hall, idx)"
        type="button"
        role="tab"
        :aria-selected="activeKey === hallKey(hall, idx)"
        :title="hallName(hall)"
        class="group flex flex-col items-center gap-2 focus:outline-none"
        @click="selectHall(hall, idx)"
      >
        <span
          class="text-xs font-bold transition-colors"
          :class="
            activeKey === hallKey(hall, idx)
              ? 'text-terracotta'
              : 'text-ink/65 group-hover:text-ink'
          "
        >
          {{ hallName(hall) }}
        </span>

        <span
          class="w-3.5 h-3.5 rounded-full border-2 transition-all"
          :class="
            activeKey === hallKey(hall, idx)
              ? 'bg-terracotta border-terracotta scale-125 ring-4 ring-terracotta/20'
              : 'bg-white border-olive/50 group-hover:border-terracotta'
          "
        ></span>
      </button>
    </div>

    <!-- عرض مقتنيات القاعة المحددة -->
    <div v-if="filteredArtifacts.length" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <article
        v-for="(item, i) in filteredArtifacts"
        :key="item.id ?? item.slug ?? item.title ?? i"
        class="rounded-2xl border border-olive/15 bg-white overflow-hidden shadow-sm hover:shadow-md transition cursor-pointer flex flex-col"
        @click="$emit('select-artifact', item)"
      >
        <img
          v-if="item.image"
          :src="item.image"
          :alt="item.title"
          class="w-full h-48 object-cover"
        />
        <div class="p-4 space-y-2 flex-1 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between text-xs text-terracotta font-bold mb-1">
              <span>{{ item.category || currentHallName }}</span>
              <span v-if="item.year">{{ item.year }}</span>
            </div>
            <h3 class="text-lg font-extrabold text-ink">{{ item.title }}</h3>
            <p class="text-xs text-ink/65 mt-0.5" v-if="item.location || item.period">
              {{ [item.location, item.period].filter(Boolean).join(' — ') }}
            </p>
            <p class="text-sm text-ink/80 mt-2 line-clamp-3">
              {{ item.description }}
            </p>
          </div>
        </div>
      </article>
    </div>

    <div v-else class="rounded-2xl border border-olive/20 bg-sand/50 p-8 text-center text-sm text-ink/75">
      لا توجد معالم مسجّلة في «{{ currentHallName || 'هذه القاعة' }}» حالياً.
    </div>
  </section>
</template>

<script setup>
import { computed, ref, watch } from 'vue';
import { useMuseumStore } from '../stores/museumStore';

defineEmits(['select-artifact']);

const store = useMuseumStore();
const activeKey = ref(null);
const activeHallObj = ref(null);

function hallName(hall) {
  return hall?.name || hall?.title || 'قاعة';
}

function hallKey(hall, idx) {
  return hall?.id ?? hall?.slug ?? hall?.name ?? idx;
}

const halls = computed(() => {
  return store.halls || store.dummyHalls || store.state?.halls || [];
});

const artifacts = computed(() => {
  return (
    store.artifacts ||
    store.filteredArtifacts ||
    store.dummyArtifacts ||
    store.state?.artifacts ||
    []
  );
});

watch(
  halls,
  (list) => {
    if (list.length && activeKey.value === null) {
      activeHallObj.value = list[0];
      activeKey.value = hallKey(list[0], 0);
    }
  },
  { immediate: true }
);

const currentHallName = computed(() => hallName(activeHallObj.value));

const filteredArtifacts = computed(() => {
  const hall = activeHallObj.value;
  if (!hall) return artifacts.value;

  const hallId = hall.id;
  const hallSlug = hall.slug;
  const name = hallName(hall);

  return artifacts.value.filter((item) => {
    const val = item.hallId ?? item.hall_id ?? item.hall ?? item.hallSlug ?? item.category;
    if (val === undefined || val === null) return false;
    return val === hallId || val === hallSlug || val === name;
  });
});

function selectHall(hall, idx) {
  activeHallObj.value = hall;
  activeKey.value = hallKey(hall, idx);
  if (typeof store.setActiveHall === 'function' && hall?.id !== undefined) {
    store.setActiveHall(hall.id);
  }
}
</script>
