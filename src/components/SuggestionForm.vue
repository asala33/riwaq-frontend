<template>
  <section id="suggest" class="py-16 px-4 bg-[#EFE9E2]/60 border-t border-[#E5DDD3]" dir="rtl">
    <div class="max-w-3xl mx-auto">
      <div class="text-center mb-8">
        <span class="inline-block px-3 py-1 rounded-full bg-[#4A5D4E]/10 text-[#4A5D4E] text-xs font-semibold mb-3">
          ساهم في توثيق الذاكرة
        </span>
        <h2 class="text-2xl md:text-3xl font-bold text-[#1F2421]">اقترح معلماً أو أرسل ملاحظة</h2>
        <p class="text-sm text-[#6B726E] mt-2">
          هل تعرف معلماً أثرياً أو قصة تراثية تستحق التوثيق في رواق؟ أو لديك ملاحظة لتحسين المتحف؟ يسعدنا سماعك.
        </p>
      </div>

      <div class="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-[#E5DDD3]">
        <div v-if="successMsg" class="mb-5 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm">
          {{ successMsg }}
        </div>
        <div v-if="errorMsg" class="mb-5 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
          {{ errorMsg }}
        </div>

        <form @submit.prevent="submitSuggestion" class="space-y-4">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-semibold mb-1.5">الاسم الكامل *</label>
              <input
                v-model="form.name"
                type="text"
                required
                placeholder="مثال: أحمد خليل"
                class="w-full px-3.5 py-2.5 rounded-xl border border-[#D4C9BC] text-sm focus:outline-none focus:border-[#4A5D4E]"
              />
            </div>
            <div>
              <label class="block text-xs font-semibold mb-1.5">البريد الإلكتروني (اختياري)</label>
              <input
                v-model="form.email"
                type="email"
                placeholder="example@mail.com"
                class="w-full px-3.5 py-2.5 rounded-xl border border-[#D4C9BC] text-sm focus:outline-none focus:border-[#4A5D4E]"
              />
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-semibold mb-1.5">نوع المشاركة *</label>
              <select
                v-model="form.type"
                class="w-full px-3.5 py-2.5 rounded-xl border border-[#D4C9BC] text-sm bg-white focus:outline-none focus:border-[#4A5D4E]"
              >
                <option value="artifact">اقتراح إضافة معلم أو أثر</option>
                <option value="note">ملاحظة أو اقتراح للموقع</option>
              </select>
            </div>
            <div>
              <label class="block text-xs font-semibold mb-1.5">عنوان المعلم / الموضوع *</label>
              <input
                v-model="form.title"
                type="text"
                required
                placeholder="مثال: قصر الباشا"
                class="w-full px-3.5 py-2.5 rounded-xl border border-[#D4C9BC] text-sm focus:outline-none focus:border-[#4A5D4E]"
              />
            </div>
          </div>

          <div>
            <label class="block text-xs font-semibold mb-1.5">التفاصيل أو الملاحظة *</label>
            <textarea
              v-model="form.description"
              rows="4"
              required
              placeholder="اكتب نبذة عن المعلم، موقعه أو فترته التاريخية، أو اكتب ملاحظتك..."
              class="w-full px-3.5 py-2.5 rounded-xl border border-[#D4C9BC] text-sm focus:outline-none focus:border-[#4A5D4E]"
            />
          </div>

          <button
            type="submit"
            :disabled="submitting"
            class="w-full md:w-auto px-8 py-3 rounded-xl bg-[#4A5D4E] text-[#F4EFEA] text-sm font-semibold hover:bg-[#3B4B3E] disabled:opacity-60 transition-colors cursor-pointer"
          >
            {{ submitting ? 'جاري الإرسال...' : 'إرسال المشاركة' }}
          </button>
        </form>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue';
import api from '../services/api';

const submitting = ref(false);
const successMsg = ref('');
const errorMsg = ref('');

const form = ref({
  name: '',
  email: '',
  type: 'artifact',
  title: '',
  description: '',
});

const submitSuggestion = async () => {
  submitting.value = true;
  successMsg.value = '';
  errorMsg.value = '';
  try {
    const res = await api.post('/suggestions', form.value);
    successMsg.value = res.data?.message || 'تم إرسال اقتراحك بنجاح، شكراً لمساهمتك!';
    form.value = { name: '', email: '', type: 'artifact', title: '', description: '' };
  } catch (e) {
    errorMsg.value = e?.response?.data?.message || 'تعذر إرسال المشاركة، تأكد من تعبئة الحقول المطلوبة.';
  } finally {
    submitting.value = false;
  }
};
</script>
