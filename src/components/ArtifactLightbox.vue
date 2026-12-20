<template>
  <Teleport to="body">
    <div
      v-if="artifact"
      @click.self="$emit('close')"
      class="fixed inset-0 z-50 bg-ink/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
    >
      <div class="bg-sand text-ink w-full max-w-2xl rounded-2xl shadow-2xl border border-olive/20 overflow-hidden my-auto max-h-[90vh] flex flex-col">
        <!-- شريط علوي للنافذة -->
        <div class="px-5 py-4 bg-white border-b border-olive/15 flex items-center justify-between gap-3 shrink-0">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="px-3 py-1 rounded-full bg-olive/15 text-olive text-xs font-extrabold">
              {{ artifact.hallName || 'أرشيف غزة' }}
            </span>
            <span
              v-if="artifact.featured"
              class="px-2.5 py-0.5 rounded-full bg-terracotta/15 text-terracotta text-xs font-bold"
            >
              معلم / مقتنى بارز
            </span>
          </div>

          <button
            type="button"
            @click="$emit('close')"
            aria-label="إغلاق نافذة التفاصيل"
            class="w-9 h-9 rounded-xl bg-sand hover:bg-terracotta hover:text-white text-ink font-extrabold flex items-center justify-center transition-colors cursor-pointer"
          >
            ✕
          </button>
        </div>

        <!-- محتوى التفاصيل القابل للتمرير -->
        <div class="p-5 sm:p-6 overflow-y-auto space-y-5">
          <!-- صورة المكان إن وُجدت -->
          <div v-if="artifact.image" class="space-y-2">
            <div class="rounded-xl overflow-hidden bg-white border border-olive/15 aspect-video">
              <img
                :src="artifact.image"
                :alt="artifact.title"
                @error="imgFailed = true"
                class="w-full h-full object-cover"
              />
            </div>
            <div class="flex items-center justify-between gap-2 text-xs">
              <span v-if="imgFailed" class="text-terracotta font-bold">
                تعذّر تحميل الصورة من هذا الرابط داخل المتصفح.
              </span>
              <span v-else class="text-ink/60">
                صورة موثّقة للمكان
              </span>
              <a
                :href="artifact.image"
                target="_blank"
                rel="noopener noreferrer"
                class="text-olive font-bold hover:underline shrink-0"
              >
                فتح الرابط ↗
              </a>
            </div>
          </div>

          <div
            v-else
            class="rounded-xl border border-dashed border-olive/30 bg-white/70 p-4 text-center text-xs text-ink/70"
          >
            لم يُضف رابط صورة لهذا المكان بعد.
          </div>

          <!-- العنوان -->
          <div>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-ink leading-snug">
              {{ artifact.title }}
            </h2>
          </div>

          <!-- شبكة بيانات تفصيلية -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="p-3.5 rounded-xl bg-white border border-olive/15">
              <p class="text-[11px] font-bold text-olive mb-0.5">الموقع الجغرافي</p>
              <p class="text-sm font-bold text-ink">{{ artifact.location || 'غزة' }}</p>
            </div>

            <div class="p-3.5 rounded-xl bg-white border border-olive/15">
              <p class="text-[11px] font-bold text-olive mb-0.5">الحقبة التاريخية</p>
              <p class="text-sm font-bold text-ink">{{ artifact.period || 'غير محددة' }}</p>
            </div>

            <div class="p-3.5 rounded-xl bg-white border border-olive/15">
              <p class="text-[11px] font-bold text-olive mb-0.5">التاريخ / المرحلة</p>
              <p class="text-sm font-bold text-ink">{{ artifact.year || 'توثيق تراثي' }}</p>
            </div>

            <div class="p-3.5 rounded-xl bg-white border border-olive/15">
              <p class="text-[11px] font-bold text-olive mb-0.5">الخامات / طبيعة المقتنى</p>
              <p class="text-sm font-bold text-ink">{{ artifact.material || 'غير محددة' }}</p>
            </div>
          </div>

          <!-- الملخص -->
          <div v-if="artifact.summary" class="p-4 rounded-xl bg-white/80 border border-olive/15 space-y-1.5">
            <h3 class="text-xs font-extrabold text-terracotta">ملخص تعريفي</h3>
            <p class="text-sm text-ink/85 leading-relaxed">
              {{ artifact.summary }}
            </p>
          </div>

          <!-- القصة والتقرير الكامل -->
          <div class="p-4 sm:p-5 rounded-xl bg-white border border-olive/15 space-y-2">
            <h3 class="text-sm font-extrabold text-olive">القصة والتقرير التاريخي</h3>
            <p class="text-sm sm:text-base text-ink/90 leading-8 whitespace-pre-line">
              {{ artifact.story || artifact.summary || 'لا يوجد تقرير تفصيلي مضاف لهذا العنصر حالياً.' }}
            </p>
          </div>
        </div>

        <!-- تذييل النافذة -->
        <div class="px-5 py-3.5 bg-white border-t border-olive/15 flex items-center justify-end gap-3 shrink-0">
          <button
            type="button"
            @click="$emit('close')"
            class="px-5 py-2 rounded-xl bg-olive text-white text-sm font-bold hover:bg-olive/90 transition-colors cursor-pointer"
          >
            إغلاق
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { ref, watch } from 'vue';

const props = defineProps({
  artifact: {
    type: Object,
    default: null,
  },
});

defineEmits(['close']);

const imgFailed = ref(false);

watch(
  () => props.artifact,
  () => {
    imgFailed.value = false;
  }
);
</script>
