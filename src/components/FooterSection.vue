<template>
  <footer class="bg-ink text-sand border-t-4 border-terracotta mt-16">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <div class="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        <!-- الهوية والرسالة -->
        <div class="md:col-span-5 space-y-3">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-bold text-sand">
            <span>أرشيف رقمي تفاعلي</span>
            <span>•</span>
            <span>غزة</span>
          </div>
          <h3 class="text-2xl font-extrabold text-white">متحف رواق</h3>
          <p class="text-sm text-sand/80 leading-relaxed">
            منصة رقمية تُعنى بتوثيق تراث وعمارة غزة وحفظ ذاكرتها المعمارية، المخطوطية، الأثرية، والحرفية بأسلوب منظم وسهل التصفح.
          </p>
        </div>

        <!-- التنقل السريع -->
        <div class="md:col-span-3 space-y-3">
          <h4 class="text-sm font-extrabold text-white tracking-wide">استكشف المتحف</h4>
          <ul class="space-y-2 text-sm text-sand/80">
            <li>
              <a href="#hero" class="hover:text-white transition-colors">المقدمة والترحيب</a>
            </li>
            <li>
              <a href="#halls" class="hover:text-white transition-colors">قاعات غزة الأربعة</a>
            </li>
            <li>
              <a href="#timeline" class="hover:text-white transition-colors">الخط الزمني المرقّم</a>
            </li>
          </ul>
        </div>

        <!-- بطاقة التوثيق -->
        <div class="md:col-span-4 rounded-2xl bg-white/5 border border-white/10 p-5 space-y-2.5">
          <p class="text-xs font-bold text-terracotta">حفظ الذاكرة المحلية</p>
          <h4 class="text-base font-extrabold text-white">توثيق معالم غزة وحرفها</h4>
          <p class="text-xs text-sand/80 leading-relaxed">
            يجمع هذا الأرشيف المعالم المعمارية، المخطوطات والوثائق، المواقع الأثرية، والحِرف والمقتنيات التراثية في واجهة رقمية واحدة.
          </p>
        </div>
      </div>

      <!-- السطر السفلي -->
      <div class="mt-10 pt-5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-sand/70">
        <p>© {{ new Date().getFullYear() }} متحف رواق — توثيق تراث وعمارة غزة.</p>
        <p>تصميم وتطوير بواجهة عربية (RTL)</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
</script>
