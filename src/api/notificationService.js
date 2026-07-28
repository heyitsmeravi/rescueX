import { apiClient } from '../services/apiClient';

export const notificationService = {
  async getNotifications() {
    return (await apiClient.get('/notifications')) || [];
  },

  async clearNotifications() {
    return (await apiClient.delete('/notifications')) || { success: false };
  }
};
