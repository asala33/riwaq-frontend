import { defineStore } from 'pinia';
import { museumService } from '../services/apiClient';
import { dummyArtifacts, dummyHalls, dummyTimeline } from '../data/dummyArtifacts';

export const useMuseumStore = defineStore('museum', {
  state: () => ({
    halls: dummyHalls,
    artifacts: dummyArtifacts,
    timeline: dummyTimeline,
    activeHall: 'all',
    searchQuery: '',
    selectedArtifact: null,
    isLightboxOpen: false,
    isAdminModalOpen: false,
    editingArtifactId: null,
    isLoading: false,
  }),

  getters: {
    filteredArtifacts(state) {
      return state.artifacts.filter((item) => {
        const matchesHall = state.activeHall === 'all' || item.hall === state.activeHall;
        const q = state.searchQuery.trim().toLowerCase();
        const matchesSearch =
          !q ||
          item.title.toLowerCase().includes(q) ||
          item.shortDescription.toLowerCase().includes(q) ||
          item.hallLabel.toLowerCase().includes(q);
        return matchesHall && matchesSearch;
      });
    },
  },

  actions: {
    async loadMuseumData() {
      this.isLoading = true;
      try {
        const data = await museumService.fetchMuseumData();
      try {
        const todayKey = 'riwaq_visit_' + new Date().toISOString().slice(0, 10);
        if (!sessionStorage.getItem(todayKey)) {
          sessionStorage.setItem(todayKey, '1');
          const base = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api';
          fetch(base.replace(/\/$/, '') + '/visits', { method: 'POST', keepalive: true }).catch(() => {});
        }
      } catch (_) {}
        this.halls = data.halls;
        this.artifacts = data.artifacts;
        this.timeline = data.timeline;
      } finally {
        this.isLoading = false;
      }
    },

    setActiveHall(hallId) {
      this.activeHall = hallId;
    },

    setSearchQuery(query) {
      this.searchQuery = query;
    },

    openLightbox(artifact) {
      this.selectedArtifact = artifact;
      this.isLightboxOpen = true;
    },

    closeLightbox() {
      this.isLightboxOpen = false;
      this.selectedArtifact = null;
    },

    openAdminModal(artifact = null) {
      this.editingArtifactId = artifact ? artifact.id : null;
      this.isAdminModalOpen = true;
    },

    closeAdminModal() {
      this.isAdminModalOpen = false;
      this.editingArtifactId = null;
    },

    saveArtifact(payload) {
      const hallObj = this.halls.find((h) => h.id === payload.hall) || {
        id: 'architecture',
        label: 'قاعة العمارة',
      };

      if (this.editingArtifactId !== null) {
        const index = this.artifacts.findIndex((a) => a.id === this.editingArtifactId);
        if (index !== -1) {
          this.artifacts[index] = {
            ...this.artifacts[index],
            ...payload,
            hall: hallObj.id === 'all' ? 'architecture' : hallObj.id,
            hallLabel: hallObj.id === 'all' ? 'قاعة العمارة' : hallObj.label,
          };
        }
      } else {
        const newId = Date.now();
        this.artifacts.unshift({
          id: newId,
          title: payload.title,
          hall: hallObj.id === 'all' ? 'architecture' : hallObj.id,
          hallLabel: hallObj.id === 'all' ? 'قاعة العمارة' : hallObj.label,
          era: payload.era || 'غير محدد',
          image:
            payload.image ||
            'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=900&q=80',
          shortDescription: payload.shortDescription || payload.story.slice(0, 95) + '...',
          story: payload.story,
        });
      }

      this.closeAdminModal();
    },

    deleteArtifact(id) {
      this.artifacts = this.artifacts.filter((a) => a.id !== id);
      if (this.selectedArtifact?.id === id) {
        this.closeLightbox();
      }
    },
  },
});
