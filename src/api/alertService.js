import { apiClient } from '../services/apiClient';

export const alertService = {
  async getAlerts() {
    return (await apiClient.get('/alerts')) || [];
  },

  async triggerManualAlert(severity = 'Critical') {
    return (await apiClient.post('/alerts/trigger', { severity })) || { success: false };
  },

  async resolveAlert(alertId) {
    return (await apiClient.post('/alerts/resolve', { alertId })) || { success: false };
  }
};
