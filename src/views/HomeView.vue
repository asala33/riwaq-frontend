<template>
  <div class="min-h-screen flex flex-col bg-sand text-ink">
    <Navbar />

    <main class="flex-1">
      <HeroSection />
      <HallsSection />
      <TimelineSection />
        </main>

    <FooterSection />

    <ArtifactLightbox />
    <AdminModal />
  </div>
</template>

<script setup>
import SuggestionForm from '../components/SuggestionForm.vue';
import Navbar from '../components/Navbar.vue';
import HeroSection from '../components/HeroSection.vue';
import HallsSection from '../components/HallsSection.vue';
import TimelineSection from '../components/TimelineSection.vue';
import FooterSection from '../components/FooterSection.vue';
import ArtifactLightbox from '../components/ArtifactLightbox.vue';
import AdminModal from '../components/AdminModal.vue';
</script>
