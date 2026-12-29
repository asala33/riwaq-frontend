<template>
  <div
    v-if="era"
    class="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center p-4"
    @click.self="$emit('close')"
  >
    <div class="bg-white rounded-2xl max-w-xl w-full p-6 space-y-4 shadow-xl text-right" dir="rtl">
      <div class="flex items-start justify-between gap-3">
        <div>
          <p class="text-xs font-bold text-terracotta">
            {{ era.period || era.era || 'حقبة تاريخية' }}
          </p>
          <h3 class="text-xl font-extrabold text-ink">{{ era.title }}</h3>
        </div>
        <button
          type="button"
          class="px-3 py-1 rounded-lg bg-sand text-ink font-bold"
          @click="$emit('close')"
        >
          إغلاق
        </button>
      </div>

      <p class="border-t border-olive/15 pt-3 text-sm leading-relaxed text-ink/85">
        {{ uniqueNote }}
      </p>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  era: { type: Object, default: null },
});
defineEmits(['close']);

const eraNotes = [
  {
    match: 'العجول',
    note: 'عُثر في الموقع على أوانٍ فخارية وحُلي ذهبية وموازين برونزية تكشف عن شبكة تبادل مبكرة ربطت مصر ببلاد الشام.',
  },
  {
    match: 'الأنثيدون',
    note: 'تشير الحفريات الساحلية إلى أرصفة حجرية ومخازن أمفورات كانت تُستخدم لتصدير النبيذ والغلال عبر المتوسط.',
  },
  {
    match: 'هيلاريون',
    note: 'تُظهر أرضيات الفسيفساء الهندسية والكتابات اليونانية كيف تحوّل الدير إلى مركز تعليمي واستشفائي إقليمي.',
  },
  {
    match: 'كنيسة',
    note: 'تجمع عناصرها المعمارية بين الحجر المحلي وتفاصيل الأقواس التي توثّق الحضور الديني والمجتمعي في المدينة.',
  },
  {
    match: 'العمري',
    note: 'تُبرز مآذنه وأروقته تراكب العصور من كنيسة بيزنطية إلى جامع إسلامي توسّع في العصرين المملوكي والعثماني.',
  },
  {
    match: 'برقوق',
    note: 'تعكس أبراجها الحجرية السميكة دور غزة الدفاعي كمحطة رئيسية على طريق البريد والقوافل المملوكية.',
  },
  {
    match: 'السمرة',
    note: 'يُعد نموذجاً للحمامات التقليدية بنظام تسخين المياه والقباب المثقوبة التي كانت تخدم حي الزيتون.',
  },
  {
    match: 'الباشا',
    note: 'يمثل قصره وقاعاته المزخرفة ملامح الإدارة المحلية والضيافة الرسمية خلال الفترات المملوكية والعثمانية.',
  },
  {
    match: 'الذهب',
    note: 'يحافظ السوق على نسقه الخطي الضيق ودكاكينه المتقابلة التي ارتبطت بصياغة الذهب والحرف التراثية.',
  },
  {
    match: 'الأحمدية',
    note: 'تجمع الزاوية بين الوظيفة الصوفية والتعليمية وتُظهر ارتباط الأوقاف بالحياة اليومية للأحياء.',
  },
];

const uniqueNote = computed(() => {
  const e = props.era;
  if (!e) return '';
  if (e.report || e.details) {
    return e.report || e.details;
  }
  const title = e.title || '';
  const hit = eraNotes.find((item) => title.includes(item.match));
  if (hit) return hit.note;

  const period = e.period || e.era || 'مرحلة تاريخية';
  return `معلومة خاصة بـ «${title || 'هذه الحقبة'}» ضمن سجل ${period}، مستقلة عن الوصف المختصر الظاهر في البطاقة.`;
});
</script>
