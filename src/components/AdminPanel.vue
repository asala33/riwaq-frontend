<template>
  <div class="min-h-screen bg-[#F4EFEA] text-[#1F2421] p-4 md:p-8" dir="rtl">
    <div class="max-w-6xl mx-auto space-y-6">
      <!-- Header -->
      <div class="bg-white rounded-2xl p-5 shadow-sm border border-[#E5DDD3] flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 class="text-xl md:text-2xl font-bold">لوحة إدارة أرشيف رواق</h1>
          <p class="text-xs text-[#6B726E] mt-1">إحصائيات، مخططات، إدارة المعالم، ومراجعة اقتراحات الزوار</p>
        </div>
        <div class="flex items-center gap-2">
          <button
            v-if="token"
            type="button"
            @click="logout"
            class="px-4 py-2 rounded-lg text-xs font-semibold border border-[#D4C9BC] text-[#3B4B3E] hover:bg-[#F4EFEA] cursor-pointer"
          >
            تسجيل الخروج
          </button>
          <button
            type="button"
            @click="$emit('close')"
            class="px-4 py-2 rounded-lg text-xs font-semibold bg-[#4A5D4E] text-[#F4EFEA] hover:bg-[#3B4B3E] cursor-pointer"
          >
            العودة للمتحف
          </button>
        </div>
      </div>

      <!-- Login Box -->
      <div v-if="!token" class="max-w-md mx-auto bg-white rounded-2xl p-6 shadow-sm border border-[#E5DDD3] space-y-4">
        <div class="text-center">
          <h2 class="text-lg font-bold">تسجيل دخول الأدمن</h2>
          <p class="text-xs text-[#6B726E] mt-1">أدخلي بيانات الحساب لإدارة المقتنيات</p>
        </div>

        <div v-if="errorMsg" class="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs">
          {{ errorMsg }}
        </div>

        <form @submit.prevent="login" class="space-y-3">
          <div>
            <label class="block text-xs font-semibold mb-1">البريد الإلكتروني</label>
            <input v-model="email" type="email" required class="w-full px-3 py-2 rounded-lg border border-[#D4C9BC] text-sm" />
          </div>
          <div>
            <label class="block text-xs font-semibold mb-1">كلمة المرور</label>
            <input v-model="password" type="password" required class="w-full px-3 py-2 rounded-lg border border-[#D4C9BC] text-sm" />
          </div>
          <button
            type="submit"
            :disabled="loading"
            class="w-full py-2.5 rounded-lg bg-[#4A5D4E] text-white text-sm font-semibold hover:bg-[#3B4B3E] disabled:opacity-60 cursor-pointer"
          >
            {{ loading ? 'جاري الدخول...' : 'دخول إلى لوحة التحكم' }}
          </button>
        </form>
      </div>

      <!-- Dashboard -->
      <div v-else class="space-y-6">
        <!-- Tabs -->
        <div class="flex flex-wrap gap-2">
          <button
            type="button"
            @click="activeTab = 'stats'"
            :class="activeTab === 'stats' ? 'bg-[#4A5D4E] text-white' : 'bg-white text-[#1F2421] border border-[#E5DDD3]'"
            class="px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer"
          >
            الإحصائيات والمخططات
          </button>
          <button
            type="button"
            @click="activeTab = 'artifacts'"
            :class="activeTab === 'artifacts' ? 'bg-[#4A5D4E] text-white' : 'bg-white text-[#1F2421] border border-[#E5DDD3]'"
            class="px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer"
          >
            إدارة المعالم ({{ artifacts.length }})
          </button>
          <button
            type="button"
            @click="activeTab = 'suggestions'"
            :class="activeTab === 'suggestions' ? 'bg-[#4A5D4E] text-white' : 'bg-white text-[#1F2421] border border-[#E5DDD3]'"
            class="px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer"
          >
            اقتراحات الزوار ({{ pendingSuggestionsCount }} معلّق)
          </button>
        </div>

        <div v-if="statusMsg" class="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs">
          {{ statusMsg }}
        </div>
        <div v-if="errorMsg" class="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs">
          {{ errorMsg }}
        </div>

        <!-- Stats & Charts Tab -->
        <div v-if="activeTab === 'stats'" class="space-y-6">
          <div class="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div class="bg-white rounded-2xl p-4 border border-[#E5DDD3]">
              <p class="text-xs text-[#6B726E]">إجمالي الزيارات (أسبوع)</p>
              <p class="text-2xl font-bold mt-1">{{ stats.total_visits }}</p>
              <p class="text-[11px] text-[#6B726E] mt-1">يتحدّث مع الزيارات</p>
            </div>
            <div class="bg-white rounded-2xl p-4 border border-[#E5DDD3]">
              <p class="text-xs text-[#6B726E]">عدد المعالم</p>
              <p class="text-2xl font-bold mt-1">{{ artifacts.length }}</p>
            </div>
            <div class="bg-white rounded-2xl p-4 border border-[#E5DDD3]">
              <p class="text-xs text-[#6B726E]">عدد القاعات</p>
              <p class="text-2xl font-bold mt-1">{{ halls.length || stats.halls_count }}</p>
            </div>
            <div class="bg-white rounded-2xl p-4 border border-[#E5DDD3]">
              <p class="text-xs text-[#6B726E]">محطات الخط الزمني</p>
              <p class="text-2xl font-bold mt-1">{{ stats.timeline_count }}</p>
            </div>
            <div class="bg-white rounded-2xl p-4 border border-[#E5DDD3]">
              <p class="text-xs text-[#6B726E]">اقتراحات معلّقة</p>
              <p class="text-2xl font-bold mt-1 text-[#8C5A3C]">{{ pendingSuggestionsCount }}</p>
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div class="bg-white rounded-2xl p-5 border border-[#E5DDD3]">
              <h3 class="text-sm font-bold mb-4">مخطط عدد الزيارات اليومية</h3>
              <svg viewBox="0 0 420 200" class="w-full h-48">
                <g v-for="(item, idx) in stats.visits_by_day" :key="item.label">
                  <rect
                    :x="24 + idx * 55"
                    :y="160 - (item.visits / maxVisits) * 125"
                    width="34"
                    :height="(item.visits / maxVisits) * 125"
                    rx="6"
                    fill="#4A5D4E"
                  />
                  <text :x="41 + idx * 55" y="182" text-anchor="middle" font-size="11" fill="#4A5D4E">
                    {{ item.label }}
                  </text>
                  <text :x="41 + idx * 55" :y="152 - (item.visits / maxVisits) * 125" text-anchor="middle" font-size="10" fill="#1F2421">
                    {{ item.visits }}
                  </text>
                </g>
              </svg>
            </div>

            <div class="bg-white rounded-2xl p-5 border border-[#E5DDD3]">
              <h3 class="text-sm font-bold mb-4">توزيع المعالم حسب القاعة</h3>
              <div class="space-y-3">
                <div v-for="row in artifactsByHall" :key="row.name" class="space-y-1">
                  <div class="flex justify-between text-xs">
                    <span class="font-semibold">{{ row.name }}</span>
                    <span>{{ row.count }}</span>
                  </div>
                  <div class="w-full h-2.5 rounded-full bg-[#EFE9E2] overflow-hidden">
                    <div
                      class="h-full bg-[#8C5A3C] rounded-full"
                      :style="{ width: `${artifacts.length ? (row.count / artifacts.length) * 100 : 0}%` }"
                    />
                  </div>
                </div>
                <p v-if="!artifactsByHall.length" class="text-xs text-[#6B726E]">لا توجد بيانات كافية بعد.</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Artifacts CRUD Tab -->
        <div v-else-if="activeTab === 'artifacts'" class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div class="bg-white rounded-2xl p-5 border border-[#E5DDD3] h-fit">
            <h3 class="text-sm font-bold mb-3">
              {{ editingId ? 'تعديل معلم #' + editingId : 'إضافة معلم جديد' }}
            </h3>
            <form @submit.prevent="saveArtifact" class="space-y-3">
              <div>
                <label class="block text-xs font-semibold mb-1">العنوان</label>
                <input v-model="form.title" type="text" required class="w-full px-3 py-2 rounded-lg border border-[#D4C9BC] text-sm" />
              </div>
              <div>
                <label class="block text-xs font-semibold mb-1">القاعة</label>
                <select v-model="form.hall_id" class="w-full px-3 py-2 rounded-lg border border-[#D4C9BC] text-sm">
                  <option :value="null">بدون تحديد</option>
                  <option v-for="h in halls" :key="h.id" :value="h.id">{{ h.label || h.name || h.title }}</option>
                </select>
              </div>
              <div>
                <label class="block text-xs font-semibold mb-1">الفترة / التاريخ</label>
                <input v-model="form.period" type="text" class="w-full px-3 py-2 rounded-lg border border-[#D4C9BC] text-sm" />
              </div>
              <div>
                <label class="block text-xs font-semibold mb-1">الوصف</label>
                <textarea v-model="form.description" rows="3" class="w-full px-3 py-2 rounded-lg border border-[#D4C9BC] text-sm" />
              </div>
              <div class="flex gap-2">
                <button type="submit" class="flex-1 py-2 rounded-lg bg-[#4A5D4E] text-white text-xs font-semibold hover:bg-[#3B4B3E] cursor-pointer">
                  {{ editingId ? 'حفظ التعديلات' : 'إضافة المعلم' }}
                </button>
                <button v-if="editingId" type="button" @click="resetForm" class="px-3 py-2 rounded-lg border border-[#D4C9BC] text-xs cursor-pointer">
                  إلغاء
                </button>
              </div>
            </form>
          </div>

          <div class="lg:col-span-2 bg-white rounded-2xl p-5 border border-[#E5DDD3] space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <h3 class="text-sm font-bold">قائمة المعالم</h3>
              <input
                v-model="searchQuery"
                type="text"
                placeholder="ابحثي عن معلم أو فترة..."
                class="px-3 py-1.5 rounded-lg border border-[#D4C9BC] text-xs w-full sm:w-60"
              />
            </div>

            <div v-for="item in filteredArtifacts" :key="item.id" class="p-3.5 rounded-xl border border-[#EDE6DD] flex flex-wrap items-center justify-between gap-3">
              <div>
                <p class="font-bold text-sm">{{ item.title }}</p>
                <p class="text-xs text-[#6B726E]">{{ item.period || 'غير محدد' }}</p>
              </div>
              <div class="flex items-center gap-2">
                <button type="button" @click="startEdit(item)" class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#EFE9E2] text-[#1F2421] hover:bg-[#E2D8CC] cursor-pointer">
                  تعديل
                </button>
                <button type="button" @click="deleteArtifact(item.id)" class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-red-50 text-red-700 hover:bg-red-100 cursor-pointer">
                  حذف
                </button>
              </div>
            </div>
            <p v-if="!filteredArtifacts.length" class="text-xs text-[#6B726E]">لا توجد معالم مطابقة.</p>
          </div>
        </div>

        <!-- Suggestions Tab -->
        <div v-else class="bg-white rounded-2xl p-5 border border-[#E5DDD3] space-y-4">
          <div class="flex items-center justify-between">
            <h3 class="text-sm font-bold">اقتراحات وملاحظات الزوار</h3>
            <button type="button" @click="loadSuggestions" class="px-3 py-1.5 rounded-lg border border-[#D4C9BC] text-xs cursor-pointer">
              تحديث
            </button>
          </div>

          <div v-for="s in suggestions" :key="s.id" class="p-4 rounded-xl border border-[#EDE6DD] space-y-2">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-2">
                <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#4A5D4E]/10 text-[#4A5D4E]">
                  {{ s.type === 'artifact' ? 'اقتراح معلم' : 'ملاحظة' }}
                </span>
                <h4 class="font-bold text-sm">{{ s.title }}</h4>
              </div>
              <span class="text-xs font-semibold text-[#8C5A3C]">{{ statusLabel(s.status) }}</span>
            </div>

            <p class="text-xs text-[#4A554E] leading-relaxed">{{ s.description }}</p>
            <p class="text-[11px] text-[#6B726E]">المرسل: {{ s.name }} {{ s.email ? `(${s.email})` : '' }}</p>

            <div class="flex flex-wrap gap-2 pt-1">
              <button type="button" @click="updateSuggestionStatus(s.id, 'reviewed')" class="px-2.5 py-1 rounded-lg text-xs bg-[#EFE9E2] cursor-pointer">
                تمت المراجعة
              </button>
              <button type="button" @click="updateSuggestionStatus(s.id, 'approved')" class="px-2.5 py-1 rounded-lg text-xs bg-emerald-50 text-emerald-700 cursor-pointer">
                مقبول
              </button>
              <button type="button" @click="updateSuggestionStatus(s.id, 'rejected')" class="px-2.5 py-1 rounded-lg text-xs bg-amber-50 text-amber-800 cursor-pointer">
                مرفوض
              </button>
              <button type="button" @click="deleteSuggestion(s.id)" class="px-2.5 py-1 rounded-lg text-xs bg-red-50 text-red-700 cursor-pointer">
                حذف
              </button>
            </div>
          </div>

          <p v-if="!suggestions.length" class="text-xs text-[#6B726E]">لا توجد اقتراحات من الزوار حتى الآن.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue';
import api from '../services/api';

defineEmits(['close']);

const token = ref(localStorage.getItem('riwaq_token') || '');
const email = ref('admin@riwaq-gaza.local');
const password = ref('Admin12345');
const loading = ref(false);
const errorMsg = ref('');
const statusMsg = ref('');
const activeTab = ref('stats');
const searchQuery = ref('');

const stats = ref({
  halls_count: 0,
  artifacts_count: 0,
  timeline_count: 0,
  total_visits: 0,
  visits_by_day: [],
});
const halls = ref([]);
const artifacts = ref([]);
const suggestions = ref([]);
const editingId = ref(null);
const form = ref({ title: '', hall_id: null, period: '', description: '' });

const maxVisits = computed(() => {
  const vals = (stats.value.visits_by_day || []).map((d) => d.visits || 0);
  return Math.max(1, ...vals);
});

const pendingSuggestionsCount = computed(() =>
  suggestions.value.filter((s) => s.status === 'pending').length
);

const filteredArtifacts = computed(() => {
  const q = searchQuery.value.trim().toLowerCase();
  if (!q) return artifacts.value;
  return artifacts.value.filter((a) =>
    (a.title || '').toLowerCase().includes(q) ||
    (a.period || '').toLowerCase().includes(q)
  );
});

const artifactsByHall = computed(() => {
  const map = new Map();
  for (const h of halls.value) {
    map.set(h.id, { name: h.label || h.name || h.title || `قاعة ${h.id}`, count: 0 });
  }
  for (const a of artifacts.value) {
    const key = a.hall_id || 'other';
    if (!map.has(key)) {
      map.set(key, { name: a.hall_id ? `قاعة #${a.hall_id}` : 'بدون قاعة', count: 0 });
    }
    map.get(key).count += 1;
  }
  return Array.from(map.values());
});

const statusLabel = (st) => ({
  pending: 'بانتظار المراجعة',
  reviewed: 'تمت المراجعة',
  approved: 'مقبول',
  rejected: 'مرفوض',
}[st] || st);

const setAuthHeader = () => {
  if (token.value) {
    api.defaults.headers.common.Authorization = `Bearer ${token.value}`;
  } else {
    delete api.defaults.headers.common.Authorization;
  }
};

const loadSuggestions = async () => {
  try {
    const res = await api.get('/suggestions');
    suggestions.value = Array.isArray(res.data) ? res.data : (res.data.data || []);
  } catch {
    suggestions.value = [];
  }
};

const loadAll = async () => {
  errorMsg.value = '';
  try {
    const [statsRes, hallsRes, artifactsRes] = await Promise.all([
      api.get('/stats'),
      api.get('/halls'),
      api.get('/artifacts'),
    ]);
    stats.value = statsRes.data;
    halls.value = Array.isArray(hallsRes.data) ? hallsRes.data : (hallsRes.data.data || []);
    artifacts.value = Array.isArray(artifactsRes.data) ? artifactsRes.data : (artifactsRes.data.data || []);
    await loadSuggestions();
  } catch (e) {
    errorMsg.value = e?.response?.data?.message || 'تعذر تحميل بيانات اللوحة.';
  }
};

const login = async () => {
  loading.value = true;
  errorMsg.value = '';
  statusMsg.value = '';
  try {
    const res = await api.post('/login', { email: email.value, password: password.value });
    const receivedToken = res.data?.token || res.data?.access_token || '';
    if (!receivedToken) {
      errorMsg.value = 'تم الرد من الخادم لكن لم يتم استلام رمز الدخول.';
      return;
    }
    token.value = receivedToken;
    localStorage.setItem('riwaq_token', token.value);
    setAuthHeader();
    try {
      await loadAll();
      statusMsg.value = 'تم تسجيل الدخول وتحديث البيانات.';
    } catch (loadErr) {
      errorMsg.value = loadErr?.response?.data?.message || 'تم تسجيل الدخول لكن تعذّر تحميل البيانات.';
    }
  } catch (e) {
    const status = e?.response?.status;
    if (!e?.response) {
      errorMsg.value = 'تعذّر الاتصال بالخادم، تأكدي من تشغيل API وإعادة المحاولة.';
    } else if (status === 401 || status === 422) {
      errorMsg.value = e?.response?.data?.message || 'بيانات الدخول غير صحيحة.';
    } else {
      errorMsg.value = e?.response?.data?.message || 'حدث خطأ في الخادم أثناء تسجيل الدخول.';
    }
  } finally {
    loading.value = false;
  }
};

const logout = () => {
  token.value = '';
  editingId.value = null;
  errorMsg.value = '';
  statusMsg.value = '';
  localStorage.removeItem('riwaq_token');
  setAuthHeader();
};

const resetForm = () => {
  editingId.value = null;
  form.value = { title: '', hall_id: null, period: '', description: '' };
};

const startEdit = (item) => {
  editingId.value = item.id;
  form.value = {
    title: item.title || '',
    hall_id: item.hall_id ?? item.hall?.id ?? null,
    period: item.period || '',
    description: item.description || '',
  };
  activeTab.value = 'artifacts';
};

const saveArtifact = async () => {
  errorMsg.value = '';
  statusMsg.value = '';
  const payload = {
    title: (form.value.title || '').trim(),
    hall_id: form.value.hall_id ? Number(form.value.hall_id) : null,
    period: (form.value.period || '').trim(),
    description: (form.value.description || '').trim(),
  };
  try {
    if (editingId.value) {
      await api.put(`/artifacts/${editingId.value}`, payload);
      statusMsg.value = 'تم تحديث المعلم بنجاح.';
    } else {
      await api.post('/artifacts', payload);
      statusMsg.value = 'تم إضافة المعلم بنجاح.';
    }
    resetForm();
    await loadAll();
  } catch (e) {
    errorMsg.value = e?.response?.data?.message || 'تعذّر حفظ المعلم.';
  }
};

const deleteArtifact = async (id) => {
  errorMsg.value = '';
  statusMsg.value = '';
  try {
    await api.delete(`/artifacts/${id}`);
    statusMsg.value = 'تم حذف المعلم بنجاح.';
    await loadAll();
  } catch (e) {
    errorMsg.value = e?.response?.data?.message || 'تعذر حذف المعلم.';
  }
};

const updateSuggestionStatus = async (id, status) => {
  try {
    await api.patch(`/suggestions/${id}`, { status });
    statusMsg.value = 'تم تحديث حالة الاقتراح.';
    await loadSuggestions();
  } catch (e) {
    errorMsg.value = e?.response?.data?.message || 'تعذر تحديث حالة الاقتراح.';
  }
};

const deleteSuggestion = async (id) => {
  try {
    await api.delete(`/suggestions/${id}`);
    statusMsg.value = 'تم حذف الاقتراح.';
    await loadSuggestions();
  } catch (e) {
    errorMsg.value = e?.response?.data?.message || 'تعذر حذف الاقتراح.';
  }
};

onMounted(() => {
  setAuthHeader();
  if (token.value) loadAll();
});
</script>
