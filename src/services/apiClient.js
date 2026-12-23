import axios from 'axios';
import { dummyArtifacts, dummyHalls, dummyTimeline } from '../data/dummyArtifacts';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'https://riwaq-api-zyfh.onrender.com',
  timeout: 8000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const museumService = {
  async fetchMuseumData() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          halls: dummyHalls,
          artifacts: dummyArtifacts,
          timeline: dummyTimeline,
        });
      }, 150);
    });
  },
};

export default apiClient;
