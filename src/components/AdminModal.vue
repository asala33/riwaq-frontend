<template>
  <Teleport to="body">
    <div
      v-if="store.isAdminModalOpen"
      @click.self="store.closeAdminModal()"
      class="fixed inset-0 z-50 bg-ink/75 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div class="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-olive/15 space-y-5 max-h-[88vh] overflow-y-auto">
        <div class="flex items-center justify-between border-b border-olive/10 pb-3">
          <div>
            <h3 class="text-xl font-extrabold text-ink">
              {{ store.editingArtifactId ? 'تعديل قطعة تراثية' : 'إضافة قطعة تراثية جديدة' }}
            </h3>
            <p class="text-xs text-ink/70">إدارة محتوى قاعات متحف رواق</p>
          </div>
          <button
            type="button"
            @click="store.closeAdminModal()"
            class="w-8 h-8 rounded-full bg-sand text-ink font-bold flex items-center justify-center hover:bg-terracotta hover:text-white transition-colors"
          >
            ✕
          </button>
        </div>

        <form @submit.prevent="submitForm" class="space-y-4 text-sm">
          <div>
            <label class="block font-bold text-ink mb-1">عنوان القطعة *</label>
            <input
              v-model.trim="form.title"
              type="text"
              required
              placeholder="مثال: باب حجري منقوش"
              class="w-full px-3.5 py-2 rounded-xl border border-olive/25 focus:outline-none focus:border-olive"
            />
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block font-bold text-ink mb-1">القاعة *</label>
              <select
                v-model="form.hall"
                class="w-full px-3.5 py-2 rounded-xl border border-olive/25 bg-white focus:outline-none focus:border-olive"
              >
                <option value="architecture">قاعة العمارة</option>
                <option value="embroidery">قاعة التطريز</option>
                <option value="manuscripts">المخطوطات</option>
              </select>
            </div>

            <div>
              <label class="block font-bold text-ink mb-1">الحقبة التاريخية</label>
              <input
                v-model.trim="form.era"
                type="text"
                placeholder="مثال: أواخر القرن التاسع عشر"
                class="w-full px-3.5 py-2 rounded-xl border border-olive/25 focus:outline-none focus:border-olive"
              />
            </div>
          </div>

          <div>
            <label class="block font-bold text-ink mb-1">رابط الصورة (URL)</label>
            <input
              v-model.trim="form.image"
              type="url"
              placeholder="https://..."
              class="w-full px-3.5 py-2 rounded-xl border border-olive/25 focus:outline-none focus:border-olive"
            />
          </div>

          <div>
            <label class="block font-bold text-ink mb-1">وصف مختصر</label>
            <input
              v-model.trim="form.shortDescription"
              type="text"
              placeholder="جملة قصيرة تظهر على البطاقة"
              class="w-full px-3.5 py-2 rounded-xl border border-olive/25 focus:outline-none focus:border-olive"
            />
          </div>

          <div>
            <label class="block font-bold text-ink mb-1">القصة الكاملة للقطعة *</label>
            <textarea
              v-model.trim="form.story"
              rows="4"
              required
              placeholder="اكتبي تفاصيل القطعة وحكايتها..."
              class="w-full px-3.5 py-2 rounded-xl border border-olive/25 focus:outline-none focus:border-olive"
            />
          </div>

          <div class="pt-2 flex items-center justify-end gap-2">
            <button
              type="button"
              @click="store.closeAdminModal()"
              class="px-4 py-2 rounded-xl border border-olive/20 text-ink font-bold hover:bg-sand transition-colors"
            >
              إلغاء
            </button>
            <button
              type="submit"
              class="px-5 py-2 rounded-xl bg-olive text-white font-bold hover:bg-olive/90 transition-colors"
            >
              {{ store.editingArtifactId ? 'حفظ التعديلات' : 'إضافة القطعة' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { reactive, watch } from 'vue';
import { useMuseumStore } from '../stores/museumStore';

const store = useMuseumStore();

const form = reactive({
  title: '',
  hall: 'architecture',
  era: '',
  image: '',
  shortDescription: '',
  story: '',
});

watch(
  () => [store.isAdminModalOpen, store.editingArtifactId],
  ([isOpen, editId]) => {
    if (!isOpen) return;
    if (editId !== null) {
      const existing = store.artifacts.find((a) => a.id === editId);
      if (existing) {
        form.title = existing.title;
        form.hall = existing.hall;
        form.era = existing.era || '';
        form.image = existing.image || '';
        form.shortDescription = existing.shortDescription || '';
        form.story = existing.story || '';
        return;
      }
    }
    form.title = '';
    form.hall = 'architecture';
    form.era = '';
    form.image = '';
    form.shortDescription = '';
    form.story = '';
  },
  { immediate: true }
);

const submitForm = () => {
  if (!form.title || !form.story) return;
  store.saveArtifact({ ...form });
};
</script>
