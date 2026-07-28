import { apiClient } from '../services/apiClient';

export const settingsService = {
  async getSettings() {
    return (await apiClient.get('/settings')) || null;
  },

  async saveSettings(settingsData) {
    return (await apiClient.post('/settings', settingsData)) || { success: false };
  }
};
