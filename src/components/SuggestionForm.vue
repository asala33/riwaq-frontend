<template>
  <section id="suggest" class="py-16 px-4 bg-[#EFE9E2]/60 border-t border-[#E5DDD3]" dir="rtl">
    <div class="max-w-2xl mx-auto bg-white rounded-3xl border border-[#E5DDD3] p-6 sm:p-8 shadow-sm space-y-6">
      <div class="space-y-2 text-right">
        <h2 class="text-2xl md:text-3xl font-bold text-[#1F2421]">
          اقترح معلماً أو أرسِل ملاحظة
        </h2>
        <p class="text-sm text-[#1F2421]/75 leading-relaxed">
          ابدأ بتحديد نوع المشاركة أولاً، ثم املأ الحقول الخاصة باختيارك.
        </p>
      </div>

      <!-- اختيار نوع المشاركة أولاً -->
      <div class="grid grid-cols-2 gap-3" role="tablist" aria-label="نوع المشاركة">
        <button
          type="button"
          role="tab"
          :aria-selected="form.type === 'artifact'"
          class="py-3 px-4 rounded-2xl text-sm font-bold border transition"
          :class="
            form.type === 'artifact'
              ? 'bg-[#8B3A2B] text-white border-[#8B3A2B]'
              : 'bg-[#EFE9E2] text-[#1F2421] border-[#E5DDD3]'
          "
          @click="selectType('artifact')"
        >
          اقتراح معلم
        </button>
        <button
          type="button"
          role="tab"
          :aria-selected="form.type === 'note'"
          class="py-3 px-4 rounded-2xl text-sm font-bold border transition"
          :class="
            form.type === 'note'
              ? 'bg-[#8B3A2B] text-white border-[#8B3A2B]'
              : 'bg-[#EFE9E2] text-[#1F2421] border-[#E5DDD3]'
          "
          @click="selectType('note')"
        >
          كتابة ملاحظة
        </button>
      </div>

      <form @submit.prevent="submitForm" class="space-y-4 text-right">
        <!-- حقول اقتراح معلم -->
        <template v-if="form.type === 'artifact'">
          <div>
            <label class="block text-xs font-semibold mb-1.5 text-[#1F2421]">
              اسم المعلم أو الأثر *
            </label>
            <input
              v-model.trim="form.title"
              type="text"
              required
              placeholder="مثال: سبيل الرفاعية"
              class="w-full rounded-xl border border-[#D8CFC4] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#8B3A2B]"
            />
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-semibold mb-1.5 text-[#1F2421]">
                العصر أو الحقبة
              </label>
              <input
                v-model.trim="form.period"
                type="text"
                placeholder="مثال: العصر العثماني"
                class="w-full rounded-xl border border-[#D8CFC4] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#8B3A2B]"
              />
            </div>
            <div>
              <label class="block text-xs font-semibold mb-1.5 text-[#1F2421]">
                الموقع في غزة
              </label>
              <input
                v-model.trim="form.location"
                type="text"
                placeholder="مثال: حي الدرج"
                class="w-full rounded-xl border border-[#D8CFC4] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#8B3A2B]"
              />
            </div>
          </div>

          <div>
            <label class="block text-xs font-semibold mb-1.5 text-[#1F2421]">
              وصف المعلم وأهميته *
            </label>
            <textarea
              v-model.trim="form.description"
              rows="4"
              required
              placeholder="اكتب نبذة مختصرة عن المعلم أو القطعة المقترحة..."
              class="w-full rounded-xl border border-[#D8CFC4] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#8B3A2B]"
            ></textarea>
          </div>
        </template>

        <!-- حقول كتابة ملاحظة -->
        <template v-else>
          <div>
            <label class="block text-xs font-semibold mb-1.5 text-[#1F2421]">
              المعلم أو القسم المرتبط بالملاحظة
            </label>
            <input
              v-model.trim="form.title"
              type="text"
              placeholder="مثال: الخط الزمني أو المسجد العمري"
              class="w-full rounded-xl border border-[#D8CFC4] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#8B3A2B]"
            />
          </div>

          <div>
            <label class="block text-xs font-semibold mb-1.5 text-[#1F2421]">
              نص الملاحظة *
            </label>
            <textarea
              v-model.trim="form.description"
              rows="4"
              required
              placeholder="اكتب ملاحظتك أو تصحيحك هنا..."
              class="w-full rounded-xl border border-[#D8CFC4] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#8B3A2B]"
            ></textarea>
          </div>
        </template>

        <!-- حقل اختياري مشترك للاسم -->
        <div>
          <label class="block text-xs font-semibold mb-1.5 text-[#1F2421]">
            اسم المُرسل (اختياري)
          </label>
          <input
            v-model.trim="form.senderName"
            type="text"
            placeholder="يمكن تركه فارغاً"
            class="w-full rounded-xl border border-[#D8CFC4] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#8B3A2B]"
          />
        </div>

        <p v-if="successMsg" class="text-sm font-semibold text-emerald-700">
          {{ successMsg }}
        </p>
        <p v-if="errorMsg" class="text-sm font-semibold text-red-700">
          {{ errorMsg }}
        </p>

        <button
          type="submit"
          :disabled="submitting"
          class="w-full py-3 rounded-xl bg-[#4A5D4E] text-white font-bold text-sm hover:opacity-95 disabled:opacity-60"
        >
          {{ submitting ? 'جارٍ الإرسال...' : 'إرسال المشاركة' }}
        </button>
      </form>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue';
import api from '../services/api';

const form = ref({
  type: 'artifact',
  title: '',
  period: '',
  location: '',
  description: '',
  senderName: '',
});

const submitting = ref(false);
const successMsg = ref('');
const errorMsg = ref('');

function selectType(type) {
  form.value.type = type;
  successMsg.value = '';
  errorMsg.value = '';
  if (type === 'note') {
    form.value.period = '';
    form.value.location = '';
  }
}

async function submitForm() {
  submitting.value = true;
  successMsg.value = '';
  errorMsg.value = '';
  try {
    const sender = form.value.senderName || "زائر";
    const payload =
      form.value.type === "artifact"
        ? { ...form.value, name: sender }
        : {
            type: "note",
            name: sender,
            title: form.value.title,
            description: form.value.description,
            senderName: form.value.senderName,
          };

    const res = await api.post('/suggestions', payload, { timeout: 15000 });
    successMsg.value = res?.data?.message || 'تم إرسال المشاركة بنجاح.';
    form.value = {
      type: form.value.type,
      title: '',
      period: '',
      location: '',
      description: '',
      senderName: '',
    };
  } catch (e) {
    if (e?.code === 'ECONNABORTED') {
      errorMsg.value = 'انتهت مهلة الاتصال بالخادم، قد يكون الخادم قيد التشغيل؛ حاول مرة أخرى.';
    } else {
      const rawMsg = e?.response?.data?.message || "";
      errorMsg.value = /name field is required/i.test(rawMsg)
        ? "يرجى إدخال اسم المُرسل قبل الإرسال."
        : rawMsg || "تعذر إرسال المشاركة، تحقق من الاتصال وحاول مرة أخرى.";
    }
  } finally {
    submitting.value = false;
  }
}
</script>
