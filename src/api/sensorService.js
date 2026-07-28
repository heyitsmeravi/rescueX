import { apiClient } from '../services/apiClient';

export const sensorService = {
  async getSensorData() {
    return (await apiClient.get('/sensors/live')) || null;
  },

  async getHistoricalSensorData(range = '1h') {
    return (await apiClient.get(`/sensors/history?range=${range}`)) || [];
  }
};
