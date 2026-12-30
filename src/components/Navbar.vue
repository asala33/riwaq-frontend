<template>
  <header
    id="top"
    dir="rtl"
    class="sticky top-0 z-40 bg-[#F4EFEA]/95 backdrop-blur-md border-b border-[#E3DACF]"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
      <!-- الشعار الخطي لمتحف رِواق -->
      <a
        href="#top"
        class="flex items-center gap-3 select-none group shrink-0"
        aria-label="رِواق - المتحف الرقمي لتراث وعمارة غزة"
      >
        <div
          class="w-10 h-10 rounded-xl bg-[#4A5D4E] text-[#F4EFEA] flex items-center justify-center shadow-sm transition-transform duration-300 group-hover:scale-105"
        >
          <svg viewBox="0 0 36 36" class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M7 30V18a11 11 0 0 1 22 0v12" />
            <path d="M12 30v-9a6 6 0 0 1 12 0v9" opacity="0.75" />
          </svg>
        </div>

        <div class="flex flex-col leading-none text-right">
          <svg
            viewBox="0 0 190 56"
            class="h-10 w-auto text-[#2C2C2C] transition-colors duration-300 group-hover:text-[#8C4A32]"
            role="img"
            aria-label="رِوَاق"
          >
            <text
              x="95"
              y="40"
              text-anchor="middle"
              fill="currentColor"
              font-family="'Aref Ruqaa', 'Amiri', 'Scheherazade New', serif"
              font-size="40"
              font-weight="700"
              letter-spacing="1"
            >
              رِوَاق
            </text>
            <path
              d="M28 48 Q95 43 162 48"
              fill="none"
              stroke="#8C4A32"
              stroke-width="2"
              stroke-linecap="round"
              opacity="0.8"
            />
          </svg>
          <span class="text-[11px] tracking-wide text-[#6B5E53] -mt-1">
            RIWAQ · المتحف الرقمي لتراث وعمارة غزة
          </span>
        </div>
      </a>

      <!-- روابط التنقل (سطح المكتب) -->
      <nav class="hidden md:flex items-center gap-7 text-sm font-semibold text-[#2C2C2C]">
        <a href="#halls" class="hover:text-[#8C4A32] transition-colors">القاعات</a>
<a href="#timeline" class="hover:text-[#8C4A32] transition-colors">الخط الزمني</a>
        <a href="#about" @click.prevent="aboutOpen = true; isMenuOpen = false; mobileMenuOpen = false; menuOpen = false" class="hover:text-[#8C4A32] transition-colors">عن المتحف</a>
      </nav>

      <!-- الإجراءات وزر القائمة للموبايل -->
      <div class="flex items-center gap-2.5">
        <button
          type="button"
          @click="$router.push('/admin')"
          class="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-[#4A5D4E] text-[#F4EFEA] hover:bg-[#3B4B3E] transition-colors cursor-pointer"
        >
          <span>إدارة الأرشيف</span>
        </button>

        <button
          type="button"
          @click="mobileMenuOpen = !mobileMenuOpen"
          class="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#D8CEC2] text-[#2C2C2C] hover:bg-[#EAE3DA] transition-colors cursor-pointer"
          :aria-expanded="mobileMenuOpen"
          aria-label="فتح القائمة"
        >
          <svg v-if="!mobileMenuOpen" viewBox="0 0 24 24" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 7h16M4 12h16M4 17h16" />
          </svg>
          <svg v-else viewBox="0 0 24 24" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>

    <!-- قائمة الموبايل -->
    <div
      v-if="mobileMenuOpen"
      class="md:hidden border-t border-[#E3DACF] bg-[#FAF7F2] px-4 py-4 space-y-3 text-sm font-semibold text-[#2C2C2C]"
    >
      <a
        href="#halls"
        @click="mobileMenuOpen = false"
        class="block py-1.5 hover:text-[#8C4A32] transition-colors"
      >
        القاعات
      </a>
<a
        href="#timeline"
        @click="mobileMenuOpen = false"
        class="block py-1.5 hover:text-[#8C4A32] transition-colors"
      >
        الخط الزمني
      </a>
      <a
        href="#about" @click.prevent="aboutOpen = true; isMenuOpen = false; mobileMenuOpen = false; menuOpen = false"
        @click="mobileMenuOpen = false"
        class="block py-1.5 hover:text-[#8C4A32] transition-colors"
      >
        عن المتحف
      </a>
      <button
        type="button"
        @click="mobileMenuOpen = false; $router.push('/admin')"
        class="w-full mt-2 px-4 py-2.5 rounded-lg text-xs font-semibold bg-[#4A5D4E] text-[#F4EFEA] hover:bg-[#3B4B3E] transition-colors cursor-pointer"
      >
        إدارة الأرشيف
      </button>
    </div>
  </header>
  <AboutModal :open="aboutOpen" @close="aboutOpen = false" />
</template>

<script setup>
import AboutModal from "./AboutModal.vue";
const aboutOpen = ref(false);
import { ref } from 'vue';


const mobileMenuOpen = ref(false);
</script>
