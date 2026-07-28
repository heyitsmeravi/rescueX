import { apiClient } from '../services/apiClient';

export const analyticsService = {
  async getAnalytics(period = '7d') {
    return (await apiClient.get(`/analytics?period=${period}`)) || null;
  }
};
