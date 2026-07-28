import { apiClient } from '../services/apiClient';

export const mlService = {
  async getMLPrediction() {
    return (await apiClient.get('/ml/prediction')) || null;
  },

  async getMLInsights() {
    return (await apiClient.get('/ml/insights')) || null;
  }
};
